import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Projects from './components/sections/Projects';
import Process from './components/sections/Process';
import WhyChooseMe from './components/sections/WhyChooseMe';
import Testimonials from './components/sections/Testimonials';
import Contact from './components/sections/Contact';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'dark'; // Dark mode is default
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased selection:bg-primary selection:text-white">
      {/* Premium Glassmorphic Header */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Single Page Sections */}
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Process />
        <WhyChooseMe />
        <Testimonials />
        <Contact />
      </main>

      {/* Floating AI Assistant Widget */}
      <ChatbotWidget />

      {/* Footer */}
      <Footer />
    </div>
  );
}
