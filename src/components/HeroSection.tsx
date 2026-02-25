import React, { useRef, Children, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };
  const stats = [
  {
    value: '2011',
    label: 'Founded Year'
  },
  {
    value: '13+',
    label: 'Key Locations'
  },
  {
    value: '1800+',
    label: 'Staff of Industry Specialists'
  },
  {
    value: '8000+',
    label: 'MW of Power Capacity'
  }];

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 pt-20">

      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Animated Energy Lines */}
        <motion.div
          className="absolute top-[20%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/30 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 0.8,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute top-[50%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/20 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 1.0,
            ease: [0.22, 1, 0.36, 1]
          }} />

        <motion.div
          className="absolute top-[80%] left-0 h-px bg-gradient-to-r from-transparent via-[#C61B5A]/30 to-transparent w-full"
          initial={{
            scaleX: 0,
            opacity: 0
          }}
          animate={{
            scaleX: 1,
            opacity: 1
          }}
          transition={{
            duration: 1.5,
            delay: 1.2,
            ease: [0.22, 1, 0.36, 1]
          }} />


        {/* Hero Image */}
        <motion.img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1920&q=80"
          alt="Solar farm aerial view"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{
            opacity: 0.05
          }}
          animate={{
            opacity: 0.2
          }}
          transition={{
            duration: 2,
            ease: 'easeOut'
          }}
          loading="lazy" />


        {/* Light gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-white/80 to-white z-10" />

        {/* Geometric Grid Pattern */}
        <div
          className="absolute inset-0 opacity-30 z-10"
          style={{
            backgroundImage:
            'linear-gradient(#CBD5E1 1px, transparent 1px), linear-gradient(90deg, #CBD5E1 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }} />


        {/* Animated Accent Blob */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#C61B5A] rounded-full blur-[120px] z-10" />

      </div>

      <motion.div
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        style={{
          opacity,
          y
        }}>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible">

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 tracking-tight leading-tight">
            <motion.span variants={itemVariants} className="block">
              Empowering a
            </motion.span>
            <motion.span
              variants={itemVariants}
              className="block text-[#C61B5A]">

              Sustainable Future
            </motion.span>
            <motion.span variants={itemVariants} className="block">
              through Human Centric Engineering
            </motion.span>
          </h1>

          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl text-slate-600 mb-12 max-w-4xl mx-auto font-light leading-relaxed">

            From large scale thermal plants to innovative renewable solutions,
            we treat your assets with an owner’s mindset to ensure a brighter,
            more efficient tomorrow.
          </motion.p>

          {/* Stats Row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-y border-slate-200 py-8 bg-white/50 backdrop-blur-sm">

            {stats.map((stat, index) =>
            <div key={index} className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-bold text-[#C61B5A] mb-1">
                  {stat.value}
                </span>
                <span className="text-sm text-slate-600 uppercase tracking-wider font-medium text-center">
                  {stat.label}
                </span>
              </div>
            )}
          </motion.div>

          {/* CTA Buttons - Fixed overlap/hover issue with relative positioning and z-index */}
          <motion.div
            variants={itemVariants}
            whileInView={{
              scale: [0.95, 1]
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="relative z-30 flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">

            <Button
              variant="primary"
              size="lg"
              onClick={scrollToServices}
              className="group shadow-lg shadow-[#C61B5A]/20">

              Our Services
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1,
          y: [0, 10, 0]
        }}
        transition={{
          delay: 1,
          duration: 2,
          repeat: Infinity
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 hover:text-[#C61B5A] transition-colors z-20"
        aria-label="Scroll down">

        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>);

}