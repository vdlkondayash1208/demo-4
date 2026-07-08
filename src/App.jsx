import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import CourseSection from './components/CourseSection.jsx';
import Features from './components/Features.jsx';

import Gallery from './components/Gallery.jsx';
import Testimonials from './components/Testimonials.jsx';
import Footer from './components/Footer.jsx';
import CourseCategoryPage from './components/CourseCategoryPage.jsx';
import CoursePage from './components/CoursePage.jsx';

const SECTION_IDS = ['hero', 'features', 'courses-carousel', 'gallery', 'testimonials', 'contact'];

function useActiveSection() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return activeSection;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses/:category" element={<CategoryPageLayout />} />
        <Route path="/courses/:category/:course" element={<CoursePageLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

function HomePage() {
  const activeSection = useActiveSection();

  return (
    <>
      <Navbar active={activeSection} />
      <main>
        <Hero />
        <CourseSection />
        <Features />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}

function CategoryPageLayout() {
  return (
    <>
      <Navbar />
      <CourseCategoryPage />
      <Footer />
    </>
  );
}

function CoursePageLayout() {
  return (
    <>
      <Navbar />
      <CoursePage />
      <Footer />
    </>
  );
}
