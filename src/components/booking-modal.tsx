"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn, getDistance } from "@/lib/utils"; // Import getDistance
import { Mic, StopCircle, Check, Volume2, MapPin, Search, PhoneCall, MessageSquare } from "lucide-react"; // Removed Whatsapp, using MessageSquare
import { toast } from "sonner";
import { useRouter } from 'next/navigation'; // Import useRouter

type Language = 'english' | 'malayalam' | 'manglish';
type BookingStep = 'pickup' | 'destination' | 'confirm';
type BookingMode = 'options' | 'onlineCall' | 'offlineCallOptions'; // New state for overall booking mode

interface LocationData {
  name: string;
  coords: [number, number]; // [longitude, latitude]
}

interface BookingModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const MAPBOX_ACCESS_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
const SEARCH_RADIUS_KM = 20; // Define the 20km radius
const FAIRGO_PHONE_NUMBER = "+919446341766"; // FairGo's contact number

export function BookingModal({ isOpen, onOpenChange }: BookingModalProps) {
  const router = useRouter(); // Initialize useRouter
  const [bookingMode, setBookingMode] = useState<BookingMode>('options'); // New state for booking mode
  const [isRecording, setIsRecording] = useState(false);
  const [currentStep, setCurrentStep] = useState<BookingStep>('pickup');
  const [pickupLocation, setPickupLocation] = useState<LocationData | null>(null);
  const [destinationLocation, setDestinationLocation] = useState<LocationData | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('english');
  const [confirmationText, setConfirmationText] = useState("");
  const [destinationInput, setDestinationInput] = useState("");
  const [destinationSuggestions, setDestinationSuggestions] = useState<LocationData[]>([]);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setBookingMode('options'); // Reset to options view
      setIsRecording(false);
      setCurrentStep('pickup');
      setPickupLocation(null);
      setDestinationLocation(null);
      setConfirmationText("");
      setSelectedLanguage('english');
      setDestinationInput("");
      setDestinationSuggestions([]);
    }
  }, [isOpen]);

  const getLanguageCode = (lang: Language) => {
    switch (lang) {
      case 'malayalam': return 'ml-IN';
      case 'english': return 'en-US';
      case 'manglish': return 'en-US'; // Manglish will use English TTS for simulation
      default: return 'en-US';
    }
  };

  const speakText = (text: string, lang: Language) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = getLanguageCode(lang);
      window.speechSynthesis.speak(utterance);
    } else {
      toast.error("Text-to-speech not supported in this browser.");
    }
  };

  const getGeolocation = () => {
    if (!MAPBOX_ACCESS_TOKEN) {
      toast.error("Mapbox Access Token is not configured.");
      return;
    }
    if (navigator.geolocation) {
      setIsRecording(true); // Simulate "listening" while fetching GPS
      setConfirmationText("");
      toast.info("Fetching your current location...");

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${MAPBOX_ACCESS_TOKEN}`
            );
            const data = await response.json();
            if (data.features && data.features.length > 0) {
              const placeName = data.features[0].place_name;
              setPickupLocation({ name: placeName, coords: [longitude, latitude] });
              const confirmationMsg = `Your pickup location is: ${placeName}. Confirm?`;
              setConfirmationText(confirmationMsg);
              speakText(confirmationMsg, selectedLanguage);
              toast.success("Pickup location fetched.");
            } else {
              toast.error("Could not determine pickup location.");
            }
          } catch (error) {
            console.error("Error fetching location name:", error);
            toast.error("Error fetching location name.");
          } finally {
            setIsRecording(false);
          }
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast.error("Failed to get GPS location. Please enable location services.");
          setIsRecording(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
      );
    } else {
      toast.error("Geolocation is not supported by your browser.");
    }
  };

  const handleDestinationInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setDestinationInput(value);
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    if (value.length > 2) {
      searchTimeoutRef.current = setTimeout(() => {
        fetchDestinationSuggestions(value);
      }, 500);
    } else {
      setDestinationSuggestions([]);
    }
  };

  const fetchDestinationSuggestions = async (query: string) => {
    if (!MAPBOX_ACCESS_TOKEN) {
      toast.error("Mapbox Access Token is not configured.");
      return;
    }
    if (!pickupLocation) {
      toast.info("Please set your pickup location first to get radius-filtered destinations.");
      return;
    }

    try {
      const proximity = `&proximity=${pickupLocation.coords[0]},${pickupLocation.coords[1]}`;
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${MAPBOX_ACCESS_TOKEN}${proximity}&types=place,locality,neighborhood,address`
      );
      const data = await response.json();
      if (data.features && data.features.length > 0) {
        const rawSuggestions: LocationData[] = data.features.map((feature: any) => ({
          name: feature.place_name,
          coords: feature.center, // [longitude, latitude]
        }));

        // Filter suggestions within the 20km radius
        const filteredSuggestions = rawSuggestions.filter(suggestion => {
          if (pickupLocation && suggestion.coords) {
            const distance = getDistance(pickupLocation.coords, suggestion.coords);
            return distance <= SEARCH_RADIUS_KM;
          }
          return false;
        });

        setDestinationSuggestions(filteredSuggestions);
      } else {
        setDestinationSuggestions([]);
      }
    } catch (error) {
      console.error("Error fetching destination suggestions:", error);
      toast.error("Error fetching destination suggestions.");
    }
  };

  const selectDestination = (suggestion: LocationData) => {
    setDestinationLocation(suggestion);
    setDestinationInput(suggestion.name);
    setDestinationSuggestions([]);
    const confirmationMsg = `Your destination is: ${suggestion.name}. Confirm?`;
    setConfirmationText(confirmationMsg);
    speakText(confirmationMsg, selectedLanguage);
    toast.success("Destination selected.");
  };

  const confirmLocation = () => {
    if (currentStep === 'pickup') {
      if (pickupLocation) {
        setCurrentStep('destination');
        setConfirmationText("");
        toast.info("Please enter or speak your destination.");
      } else {
        toast.error("Please get your pickup location first.");
      }
    } else if (currentStep === 'destination') {
      if (pickupLocation && destinationLocation) {
        // Redirect to booking page with details
        router.push(
          `/booking?pickupName=${encodeURIComponent(pickupLocation.name)}&pickupCoords=${pickupLocation.coords[0]},${pickupLocation.coords[1]}&destinationName=${encodeURIComponent(destinationLocation.name)}&destinationCoords=${destinationLocation.coords[0]},${destinationLocation.coords[1]}`
        );
        onOpenChange(false); // Close modal
      } else {
        toast.error("Please select both pickup and destination locations.");
      }
    }
  };

  const renderBookingOptions = () => (
    <>
      <DialogHeader>
        <DialogTitle className="text-fairgo-neon text-2xl font-bold">Choose Booking Method</DialogTitle>
        <DialogDescription className="text-gray-400">
          Select how you'd like to book your ride.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <Button
          onClick={() => setBookingMode('onlineCall')}
          className={cn(
            "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-3 text-lg font-semibold",
            "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
            "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
          )}
        >
          <Mic className="mr-2 h-5 w-5" /> Online AI Agent Call
        </Button>

        <div className="flex flex-col gap-2">
          <Button
            onClick={() => setBookingMode('offlineCallOptions')}
            variant="outline"
            className={cn(
              "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-6 py-3 text-lg font-semibold",
              "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
              "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
            )}
          >
            <PhoneCall className="mr-2 h-5 w-5" /> Offline Call
          </Button>
          <Button
            onClick={() => window.open(`sms:${FAIRGO_PHONE_NUMBER}?body=Hi FairGo, I'd like to book a ride.`, '_self')}
            variant="outline"
            className={cn(
              "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-6 py-3 text-lg font-semibold",
              "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
              "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
            )}
          >
            <MessageSquare className="mr-2 h-5 w-5" /> SMS Booking
          </Button>
          <Button
            onClick={() => window.open(`https://wa.me/${FAIRGO_PHONE_NUMBER}?text=Hi FairGo, I'd like to book a ride.`, '_blank')}
            variant="outline"
            className={cn(
              "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-6 py-3 text-lg font-semibold",
              "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
              "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
            )}
          >
            <MessageSquare className="mr-2 h-5 w-5" /> WhatsApp Booking
          </Button>
        </div>
      </div>
    </>
  );

  const renderOfflineCallOptions = () => (
    <>
      <DialogHeader>
        <DialogTitle className="text-fairgo-neon text-2xl font-bold">Offline Call Options</DialogTitle>
        <DialogDescription className="text-gray-400">
          Choose how you'd like to make an offline call.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <Button
          onClick={() => window.open(`tel:${FAIRGO_PHONE_NUMBER}`, '_self')}
          className={cn(
            "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-3 text-lg font-semibold",
            "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
            "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
          )}
        >
          <PhoneCall className="mr-2 h-5 w-5" /> Call via Phone
        </Button>
        <Button
          onClick={() => window.open(`https://www.truecaller.com/search/in/${FAIRGO_PHONE_NUMBER.replace('+', '')}`, '_blank')}
          variant="outline"
          className={cn(
            "border-fairgo-blue text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon rounded-full px-6 py-3 text-lg font-semibold",
            "shadow-md shadow-fairgo-blue/20 hover:shadow-fairgo-neon/40",
            "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
          )}
        >
          <Search className="mr-2 h-5 w-5" /> Truecaller
        </Button>
        <Button
          onClick={() => setBookingMode('options')}
          variant="ghost"
          className="mt-4 text-gray-400 hover:text-fairgo-neon"
        >
          Back to Options
        </Button>
      </div>
    </>
  );

  const renderOnlineCallFlow = () => (
    <>
      <DialogHeader>
        <DialogTitle className="text-fairgo-neon text-2xl font-bold">AI Agent Booking</DialogTitle>
        <DialogDescription className="text-gray-400">
          Use voice or text to book your ride.
        </DialogDescription>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="space-y-2">
          <Label htmlFor="language" className="text-gray-300">Select Language</Label>
          <Select value={selectedLanguage} onValueChange={(value: Language) => setSelectedLanguage(value)}>
            <SelectTrigger className="w-full bg-fairgo-dark-background border-fairgo-blue/30 text-white
                                      shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]">
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent className="bg-fairgo-dark-background border-fairgo-blue/30 text-white">
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="malayalam">Malayalam</SelectItem>
              <SelectItem value="manglish">Manglish (English TTS)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {currentStep === 'pickup' && (
          <div className="space-y-2">
            <Label className="text-gray-300">Pickup Location</Label>
            <div className="relative flex items-center justify-center p-4 rounded-xl bg-fairgo-dark-background border border-fairgo-blue/30
                            shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]">
              {isRecording ? (
                <div className="flex items-center space-x-2 text-fairgo-neon animate-pulse">
                  <Mic className="h-6 w-6" />
                  <span>Getting GPS...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-gray-400">
                  <MapPin className="h-6 w-6" />
                  <span>{pickupLocation?.name || "Click 'Get GPS' to find your location"}</span>
                </div>
              )}
            </div>
            {confirmationText && (
              <p className="text-center text-gray-400 text-sm mt-2 flex items-center justify-center">
                <Volume2 className="h-4 w-4 mr-2 text-fairgo-neon" /> {confirmationText}
              </p>
            )}
          </div>
        )}

        {currentStep === 'destination' && (
          <div className="space-y-2">
            <Label htmlFor="destination" className="text-gray-300">Destination Location</Label>
            <div className="relative">
              <Input
                id="destination"
                type="text"
                placeholder="Enter your destination"
                value={destinationInput}
                onChange={handleDestinationInputChange}
                className="mt-2 bg-fairgo-dark-background border-fairgo-blue/30 text-white
                           shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]
                           focus:ring-fairgo-neon focus:border-fairgo-neon"
              />
              {destinationSuggestions.length > 0 && (
                <div className="absolute z-10 w-full bg-fairgo-dark-background border border-fairgo-blue/30 rounded-md mt-1
                                shadow-lg max-h-48 overflow-y-auto">
                  {destinationSuggestions.map((suggestion, index) => (
                    <div
                      key={index}
                      className="p-3 text-gray-300 hover:bg-fairgo-blue/20 cursor-pointer flex items-center space-x-2"
                      onClick={() => selectDestination(suggestion)}
                    >
                      <MapPin className="h-4 w-4 text-fairgo-neon" />
                      <span>{suggestion.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {confirmationText && (
              <p className="text-center text-gray-400 text-sm mt-2 flex items-center justify-center">
                <Volume2 className="h-4 w-4 mr-2 text-fairgo-neon" /> {confirmationText}
              </p>
            )}
          </div>
        )}

        <div className="flex justify-center gap-4 mt-4">
          {currentStep === 'pickup' && (
            <Button
              onClick={getGeolocation}
              disabled={isRecording}
              className={cn(
                "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-2 text-lg font-semibold",
                "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press",
                isRecording && "opacity-50 cursor-not-allowed"
              )}
            >
              <MapPin className="mr-2 h-5 w-5" /> {isRecording ? "Getting GPS..." : "Get GPS"}
            </Button>
          )}
          <Button
            onClick={confirmLocation}
            disabled={currentStep === 'pickup' ? !pickupLocation : !destinationLocation}
            className={cn(
              "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background rounded-full px-6 py-2 text-lg font-semibold",
              "shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
              "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press",
              (currentStep === 'pickup' ? !pickupLocation : !destinationLocation) && "opacity-50 cursor-not-allowed"
            )}
          >
            <Check className="mr-2 h-5 w-5" /> Confirm
          </Button>
        </div>
        <Button
          onClick={() => setBookingMode('options')}
          variant="ghost"
          className="mt-4 text-gray-400 hover:text-fairgo-neon"
        >
          Back to Options
        </Button>
      </div>
    </>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-fairgo-dark-background text-white border-fairgo-blue/20 rounded-3xl
                                shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
        {bookingMode === 'options' && renderBookingOptions()}
        {bookingMode === 'offlineCallOptions' && renderOfflineCallOptions()}
        {bookingMode === 'onlineCall' && renderOnlineCallFlow()}
      </DialogContent>
    </Dialog>
  );
}