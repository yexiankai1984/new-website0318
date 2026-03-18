import { useState, useCallback } from 'react';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { CourseShowcase } from './sections/CourseShowcase';
import { ReadingCarousel } from './sections/ReadingCarousel';
import { DruckerIntro } from './sections/DruckerIntro';
import { InstructorIntro } from './sections/InstructorIntro';
import { Testimonials } from './sections/Testimonials';
import { Guestbook } from './sections/Guestbook';
import { Footer } from './sections/Footer';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      <div className={`min-h-screen bg-white ${isLoading ? 'overflow-hidden max-h-screen' : ''}`}>
        <Navigation />

        <main>
          <Hero isReady={!isLoading} />
          <DruckerIntro />
          <CourseShowcase />
          <ReadingCarousel />
          <InstructorIntro />
          <Testimonials />
          <Guestbook />
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
