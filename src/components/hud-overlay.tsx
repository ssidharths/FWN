"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Gauge, Wifi, BatteryCharging } from 'lucide-react';

export function HudOverlay() {
  return (
    <div className="absolute top-4 right-4 z-20 p-4 rounded-xl bg-fairgo-dark-background/70 backdrop-blur-sm
                    shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]
                    text-white text-sm font-mono space-y-3">
      <div className="flex items-center space-x-2">
        <Gauge className="h-4 w-4 text-fairgo-neon" />
        <span>Speed: <span className="text-fairgo-blue">120 km/h</span></span>
      </div>
      <div className="flex items-center space-x-2">
        <Wifi className="h-4 w-4 text-fairgo-neon" />
        <span>AI Status: <span className="text-fairgo-blue">Online</span></span>
      </div>
      <div className="flex items-center space-x-2">
        <BatteryCharging className="h-4 w-4 text-fairgo-neon" />
        <span>Battery: <span className="text-fairgo-blue">95%</span></span>
      </div>
      <div className="text-xs text-gray-400 pt-2">
        <span>ETA: <span className="text-gray-300">15 min</span></span>
      </div>
    </div>
  );
}