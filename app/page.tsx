'use client';

import React from 'react';
import Navbar from './sections/navbar';
import Hero from './sections/hero';
import Experience from './sections/experience';
import Work from './sections/work';
import More from './sections/more';
import ArtPortfolio from './sections/art';
import AboutSection from './sections/about';
import ContactMePage from './sections/contact';
import Footer from './components/footer';
import { AnimeDivider } from './components/animeDivider';
import { Marquee } from './components/marquee';
import { Konami } from './components/konami';
import { Testimonials } from './components/testimonials';
import { ScrollProgress } from './components/scrollProgress';
import { SmoothScroll } from './components/smooth';
import { Cursor } from './components/cursor';
import { PaintTrail } from './components/paintTrail';

// Sections with pinned or sticky scenes are not wrapped in transformed
// containers, which would stop them pinning.
const HomePage: React.FC = () => (
  <main className="bg-ink text-bone">
    <SmoothScroll />
    <Cursor />
    <PaintTrail />
    <ScrollProgress />
    <Konami />
    <Navbar />

    <section id="home">
      <Hero />
    </section>
    <section id="experience">
      <Experience />
    </section>

    <Marquee items={['Software developer', 'App builder', 'Artist']} />

    <section id="work">
      <Work />
    </section>
    <section id="more">
      <More />
    </section>

    <AnimeDivider character="animeGirl" label="An anime girl" />
    <section id="art">
      <ArtPortfolio />
    </section>

    <section id="about">
      <AboutSection />
    </section>
    <Testimonials />

    <section id="contact">
      <ContactMePage />
    </section>
    <Footer />
  </main>
);

export default HomePage;
