import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWorks from './components/SelectedWorks';
import Experience from './components/Experience';
import Stats from './components/Stats';
import Contact from './components/Contact';
import SectionBridge from './components/SectionBridge';
import SocialRail from './components/SocialRail';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <SocialRail />
          <main>
            <SectionBridge>
              <Hero />
            </SectionBridge>
            <SectionBridge chapterDivider>
              <SelectedWorks />
            </SectionBridge>
            <SectionBridge>
              <Experience />
            </SectionBridge>
            <SectionBridge>
              <Stats />
            </SectionBridge>
            <SectionBridge>
              <Contact />
            </SectionBridge>
          </main>
        </>
      )}
    </>
  );
}
