"use client";

import React, { useEffect, useCallback } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { cn } from '@/lib/utils';

interface HeroImageSliderProps {
  images: string[];
}

export function HeroImageSlider({ images }: HeroImageSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000, stopOnInteraction: false })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="embla h-full w-full overflow-hidden" ref={emblaRef}>
      <div className="embla__container flex h-full">
        {images.map((image, index) => (
          <div className="embla__slide relative flex-[0_0_100%] min-w-0 h-full" key={index}>
            <Image
              src={image}
              alt={`FAIRGO Hero Slide ${index + 1}`}
              fill
              style={{ objectFit: 'cover' }}
              priority={index === 0} // Prioritize loading the first image
              className="brightness-75" // Slightly dim the images to make text pop
            />
          </div>
        ))}
      </div>
    </div>
  );
}