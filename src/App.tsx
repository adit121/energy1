import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WorkflowSection } from './components/WorkflowSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { OfficeLocationSection } from './components/OfficeLocationSection';
import { CTABlock } from './components/CTABlock';
import { Footer } from './components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
export function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#C61B5A] selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#C61B5A] z-[100] origin-left"
        style={{
          scaleX
        }} />


      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorkflowSection />
        <CaseStudiesSection />
        <TestimonialsSection />
        <OfficeLocationSection />
        <CTABlock />
      </main>
      <Footer />
    </div>);

}