// src/components/sections/Hero.tsx
"use client";

import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center text-center bg-gradient-to-b from-blue-50 to-white px-4"
    >
      <h1 className="text-4xl font-bold md:text-6xl">PoultryGuard</h1>
      <p className="text-lg mt-4 text-gray-600 max-w-xl">
        A software–hardware system for the detection and prevention of heat stress in chickens.
      </p>
      <div className="mt-6">
        <Button label="Get Started" onClick={() => alert("Welcome to PoultryGuard! 🐔")} />
      </div>
    </section>
  );
}
