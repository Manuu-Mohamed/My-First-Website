"use client"

import Image from "next/image"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-white">
      <h1 className="text-7xl font-bold text-center text-amber-900 mb-8">Hey Manuu, welcome back!</h1>
      <Carousel className="w-full max-w-lg">
        <CarouselContent>
          <CarouselItem>
            <Image src="/1" alt="Image 1" width={400} height={300} className="rounded-lg" />
          </CarouselItem>
          <CarouselItem>
            <Image src="/2" alt="Image 2" width={400} height={300} className="rounded-lg" />
          </CarouselItem>
          <CarouselItem>
            <Image src="/3" alt="Image 3" width={400} height={300} className="rounded-lg" />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </main>
  );
}