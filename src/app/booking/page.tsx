"use client";

import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Map, { Marker } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Car, MapPin, DollarSign } from 'lucide-react';
import { cn, getDistance } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

// Function to calculate ride fare based on distance (reused from RidePricingSection)
const calculateFare = (distanceKm: number): number => {
  if (distanceKm <= 1.5) {
    return 30; // Base rate for up to 1.5 km
  } else {
    const excessDistance = distanceKm - 1.5;
    const increments = Math.ceil(excessDistance / 0.5); // Each 0.5 km increment
    return 30 + (increments * 10); // Base rate + incremental cost
  }
};

interface Driver {
  id: string;
  name: string;
  avatar_url: string | null;
  rating: number;
  vehicle_model: string;
  vehicle_plate: string;
  location: {
    latitude: number;
    longitude: number;
  };
}

// Define interface for raw driver data from Supabase
interface RawDriver {
  id: string;
  name: string;
  avatar_url: string | null;
  rating: number;
  vehicle_model: string;
  vehicle_plate: string;
  location: {
    type: string;
    coordinates: [number, number]; // [longitude, latitude]
  } | null;
}

const MAPBOX_ACCESS_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function BookingPage() {
  const searchParams = useSearchParams();
  const pickupName = searchParams.get('pickupName');
  const pickupCoords = searchParams.get('pickupCoords'); // "lon,lat"
  const destinationName = searchParams.get('destinationName');
  const destinationCoords = searchParams.get('destinationCoords'); // "lon,lat"

  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [loadingDrivers, setLoadingDrivers] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const parsedPickupCoords = useMemo(() => {
    if (pickupCoords) {
      const [lon, lat] = pickupCoords.split(',').map(Number);
      return { longitude: lon, latitude: lat };
    }
    return null;
  }, [pickupCoords]);

  const parsedDestinationCoords = useMemo(() => {
    if (destinationCoords) {
      const [lon, lat] = destinationCoords.split(',').map(Number);
      return { longitude: lon, latitude: lat };
    }
    return null;
  }, [destinationCoords]);

  const rideDistance = useMemo(() => {
    if (parsedPickupCoords && parsedDestinationCoords) {
      return getDistance(
        [parsedPickupCoords.longitude, parsedPickupCoords.latitude],
        [parsedDestinationCoords.longitude, parsedDestinationCoords.latitude]
      );
    }
    return null;
  }, [parsedPickupCoords, parsedDestinationCoords]);

  const estimatedFare = useMemo(() => {
    if (rideDistance !== null) {
      return calculateFare(rideDistance);
    }
    return null;
  }, [rideDistance]);

  useEffect(() => {
    async function fetchDrivers() {
      setLoadingDrivers(true);
      setError(null);
      const { data, error } = await supabase
        .from('drivers')
        .select('*');

      if (error) {
        console.error('Error fetching drivers:', error);
        setError('Failed to load drivers.');
        toast.error('Failed to load drivers.');
      } else {
        const formattedDrivers: Driver[] = (data as RawDriver[]).map(driver => ({ // Cast data to RawDriver[]
          ...driver,
          location: {
            latitude: driver.location?.coordinates[1] || 0, // Provide default if null
            longitude: driver.location?.coordinates[0] || 0, // Provide default if null
          },
        }));
        setDrivers(formattedDrivers);
      }
      setLoadingDrivers(false);
    }

    fetchDrivers();
  }, []);

  if (!MAPBOX_ACCESS_TOKEN) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background text-white">
        <p className="text-lg text-red-500">Mapbox Access Token is not configured. Please check your .env.local file.</p>
      </div>
    );
  }

  if (!pickupName || !destinationName || !parsedPickupCoords || !parsedDestinationCoords) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-fairgo-dark-background text-white">
        <p className="text-lg text-gray-400">Booking details missing. Please go back and select your locations.</p>
      </div>
    );
  }

  const initialViewState = {
    longitude: (parsedPickupCoords.longitude + parsedDestinationCoords.longitude) / 2,
    latitude: (parsedPickupCoords.latitude + parsedDestinationCoords.latitude) / 2,
    zoom: 10,
  };

  return (
    <div className="min-h-screen bg-fairgo-dark-background text-white flex flex-col lg:flex-row">
      {/* Map Section */}
      <div className="relative flex-1 h-[50vh] lg:h-screen">
        {/* @ts-ignore */}
        <Map
          mapboxApiAccessToken={MAPBOX_ACCESS_TOKEN} // Corrected prop name to match outdated types
          // @ts-ignore
          initialViewState={initialViewState} // <-- TypeScript compiler error here
          style={{ width: '100%', height: '100%' }}
          mapStyle="mapbox://styles/mapbox/dark-v11" // Dark map style
        >
          {parsedPickupCoords && (
            <Marker longitude={parsedPickupCoords.longitude} latitude={parsedPickupCoords.latitude}>
              <MapPin className="h-8 w-8 text-fairgo-neon drop-shadow-lg -translate-x-1/2 -translate-y-full" />
            </Marker>
          )}
          {parsedDestinationCoords && (
            <Marker longitude={parsedDestinationCoords.longitude} latitude={parsedDestinationCoords.latitude}>
              <MapPin className="h-8 w-8 text-fairgo-blue drop-shadow-lg -translate-x-1/2 -translate-y-full" />
            </Marker>
          )}
          {drivers.map(driver => (
            <Marker key={driver.id} longitude={driver.location.longitude} latitude={driver.location.latitude}>
              <Car className="h-6 w-6 text-gray-300 animate-pulse -translate-x-1/2 -translate-y-1/2" />
            </Marker>
          ))}
        </Map>
      </div>

      {/* Booking Details & Drivers Section */}
      <div className="w-full lg:w-1/3 p-6 lg:p-8 space-y-8 overflow-y-auto">
        <h1 className="text-4xl font-bold text-fairgo-neon mb-6">Your Ride Details</h1>

        <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="text-fairgo-blue text-2xl flex items-center">
              <MapPin className="mr-2 h-6 w-6 text-fairgo-neon" /> Locations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-gray-300">
            <p><strong>Pickup:</strong> {pickupName}</p>
            <p><strong>Destination:</strong> {destinationName}</p>
            {rideDistance && <p><strong>Distance:</strong> {rideDistance.toFixed(2)} km</p>}
          </CardContent>
        </Card>

        <Card className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <CardHeader>
            <CardTitle className="text-fairgo-blue text-2xl flex items-center">
              <DollarSign className="mr-2 h-6 w-6 text-fairgo-neon" /> Estimated Fare
            </CardTitle>
          </CardHeader>
          <CardContent>
            {estimatedFare !== null ? (
              <p className="text-3xl font-bold text-fairgo-neon">Rs. {estimatedFare}</p>
            ) : (
              <p className="text-gray-400">Calculating...</p>
            )}
          </CardContent>
        </Card>

        <h2 className="text-3xl font-bold text-fairgo-blue mt-10 mb-6">Available Drivers</h2>
        {loadingDrivers ? (
          <p className="text-gray-400">Loading drivers...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : drivers.length === 0 ? (
          <p className="text-gray-400">No drivers found near your location.</p>
        ) : (
          <div className="space-y-4">
            {drivers.map(driver => (
              <Card key={driver.id} className="bg-fairgo-dark-background border-fairgo-blue/20 shadow-[inset_2px_2px_5px_rgba(0,0,0,0.3),inset_-2px_-2px_5px_rgba(255,255,255,0.05)]">
                <CardContent className="flex items-center p-4">
                  <Avatar className="h-12 w-12 mr-4">
                    <AvatarImage src={driver.avatar_url || undefined} alt={driver.name} />
                    <AvatarFallback className="bg-fairgo-blue/30 text-fairgo-neon">{driver.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-xl font-semibold text-fairgo-neon">{driver.name}</p>
                    <p className="text-gray-400 text-sm">{driver.vehicle_model} ({driver.vehicle_plate})</p>
                    <div className="flex items-center text-gray-500 text-sm">
                      <Star className="h-4 w-4 text-fairgo-neon mr-1" fill="currentColor" />
                      <span>{driver.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <Button className="bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background rounded-full px-4 py-2 text-sm">
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}