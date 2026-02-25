import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
export function CaseStudiesSection() {
  const cases = [
  {
    title: 'Case Study 1: The Obra ‘C’ Thermal Success',
    description:
    'Executing complex IBR piping erection and commissioning for a massive 2x660 MW project in Uttar Pradesh.',
    image:
    'https://images.unsplash.com/photo-1585123388867-3bfe6dd4bdbf?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Case Study 2: Operational Mastery in Rajpura',
    description:
    'Providing seamless, ongoing O&M for a 2x700 MW Supercritical Power Plant, achieving peak efficiency through planning and overhauling support.',
    image:
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80'
  }];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Proven Excellence in Motion
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((study, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="group relative overflow-hidden rounded-sm bg-white shadow-md hover:shadow-xl transition-all duration-500">

              <div className="aspect-video overflow-hidden relative">
                <motion.img
                src={study.image}
                alt={study.title}
                className="w-full h-full object-cover"
                whileHover={{
                  scale: 1.05
                }}
                transition={{
                  duration: 0.6
                }} />

                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors" />
              </div>

              <div className="p-8 relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#C61B5A] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#C61B5A] transition-colors">
                  {study.title}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  {study.description}
                </p>

                <div className="flex items-center text-[#C61B5A] font-medium group-hover:translate-x-2 transition-transform duration-300">
                  Read Case Study <ArrowRight className="ml-2 w-4 h-4" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}