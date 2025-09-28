"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Mic, StopCircle, Check, Volume2, MapPin } from "lucide-react";
import { toast } from "sonner";

type Language = 'english' | 'malayalam' | 'manglish';
type BookingStep = 'pickup' | 'destination' | 'confirm';

interface BookingModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BookingModal({ isOpen, onOpenChange }: BookingModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [currentStep, setCurrentStep] = useState<BookingStep>('pickup');
  const [pickupLocation, setPickupLocation] = useState("");
  const [destinationLocation, setDestinationLocation] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('english');
  const [confirmationText, setConfirmationText] = useState("");

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setIsRecording(false);
      setCurrentStep('pickup');
      setPickupLocation("");
      setDestinationLocation("");
      setConfirmationText("");
      setSelectedLanguage('english');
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

  const startRecording = () => {
    setIsRecording(true);
    setConfirmationText("");
    toast.info(`Recording for ${currentStep} in ${selectedLanguage}...`);
    // Simulate recording for 3 seconds
    setTimeout(() => {
      stopRecording();
    }, 3000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    let transcribedText = "";
    if (currentStep === 'pickup') {
      transcribedText = selectedLanguage === 'malayalam' ? "കൊച്ചി നഗര കേന്ദ്രം" : "Kochi City Center";
      setPickupLocation(transcribedText);
    } else {
      transcribedText = selectedLanguage === 'malayalam' ? "തിരുവനന്തപുരം വിമാനത്താവളം" : "Trivandrum Airport";
      setDestinationLocation(transcribedText);
    }
    const confirmationMsg = `You said: ${transcribedText}. Confirm?`;
    setConfirmationText(confirmationMsg);
    speakText(confirmationMsg, selectedLanguage);
    toast.success("Recording stopped. Please confirm.");
  };

  const confirmLocation = () => {
    if (currentStep === 'pickup') {
      if (pickupLocation) {
        setCurrentStep('destination');
        setConfirmationText("");
        toast.info("Please speak your destination.");
      } else {
        toast.error("Please record your pickup location first.");
      }
    } else if (currentStep === 'destination') {
      if (destinationLocation) {
        toast.success(`Booking confirmed from ${pickupLocation} to ${destinationLocation}!`);
        speakText(`Booking confirmed from ${pickupLocation} to ${destinationLocation}!`, selectedLanguage);
        onOpenChange(false); // Close modal on successful booking
      } else {
        toast.error("Please record your destination location first.");
      }
    }
  };

  const currentSpokenText = currentStep === 'pickup' ? pickupLocation : destinationLocation;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] bg-fairgo-dark-background text-white border-fairgo-blue/20 rounded-3xl
                                shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
        <DialogHeader>
          <DialogTitle className="text-fairgo-neon text-2xl font-bold">AI Agent Booking</DialogTitle>
          <DialogDescription className="text-gray-400">
            Speak your pickup and destination locations.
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

          <div className="space-y-2">
            <Label className="text-gray-300">
              {currentStep === 'pickup' ? "Pickup Location" : "Destination Location"}
            </Label>
            <div className="relative flex items-center justify-center p-4 rounded-xl bg-fairgo-dark-background border border-fairgo-blue/30
                            shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]">
              {isRecording ? (
                <div className="flex items-center space-x-2 text-fairgo-neon animate-pulse">
                  <Mic className="h-6 w-6" />
                  <span>Listening...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-gray-400">
                  <MapPin className="h-6 w-6" />
                  <span>{currentSpokenText || `Speak your ${currentStep} location`}</span>
                </div>
              )}
            </div>
            {confirmationText && (
              <p className="text-center text-gray-400 text-sm mt-2 flex items-center justify-center">
                <Volume2 className="h-4 w-4 mr-2 text-fairgo-neon" /> {confirmationText}
              </p>
            )}
          </div>

          <div className="flex justify-center gap-4 mt-4">
            {!isRecording ? (
              <Button
                onClick={startRecording}
                className={cn(
                  "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-2 text-lg font-semibold",
                  "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                <Mic className="mr-2 h-5 w-5" /> Start Recording
              </Button>
            ) : (
              <Button
                onClick={stopRecording}
                className={cn(
                  "bg-destructive hover:bg-red-700 text-white rounded-full px-6 py-2 text-lg font-semibold",
                  "shadow-lg shadow-destructive/40 hover:shadow-red-700/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press"
                )}
              >
                <StopCircle className="mr-2 h-5 w-5" /> Stop Recording
              </Button>
            )}
            <Button
              onClick={confirmLocation}
              disabled={!currentSpokenText}
              className={cn(
                "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background rounded-full px-6 py-2 text-lg font-semibold",
                "shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press",
                !currentSpokenText && "opacity-50 cursor-not-allowed"
              )}
            >
              <Check className="mr-2 h-5 w-5" /> Confirm
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}