"use client";
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Hero from '@/components/sections/Hero';
import Objective from '@/components/sections/Objective';
import Demo from '@/components/sections/Demo';
import Results from '@/components/sections/Results';
import Team from '@/components/sections/Team';
import { use } from 'react';

export default function Home(){
  return(
    <section className='space-y-6'>
      <Hero />
      <Objective />
      <Demo />  
      <Results />  
      <Team />
    </section>
  )
}