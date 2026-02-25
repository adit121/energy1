import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
export function TestimonialsSection() {
  const testimonials = [
  {
    quote:
    "Encotec's engineering precision and owner's mindset have significantly optimized our plant's performance. Their team is truly world-class.",
    author: 'Rajesh Kumar',
    role: 'Plant Head, Thermal Power Corp'
  },
  {
    quote:
    'The seamless execution of our solar project, from feasibility to commissioning, demonstrated their deep expertise in renewable energy.',
    author: 'Sarah Jenkins',
    role: 'Director, Green Energy Solutions'
  },
  {
    quote:
    'Reliability is key in our sector, and Encotec has delivered consistently. Their O&M services are proactive and data-driven.',
    author: 'Amitabh Singh',
    role: 'VP Operations, Infrastructure Ltd'
  }];

  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
            'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }} />

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.span
            className="text-[#C61B5A] font-medium uppercase tracking-widest text-sm mb-2 block"
            initial={{
              opacity: 0,
              y: 10
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}>

            Testimonials
          </motion.span>
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white"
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
              delay: 0.1
            }}>

            Trusted by Industry Leaders
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) =>
          <motion.div
            key={index}
            className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-sm border border-slate-700 hover:border-[#C61B5A]/50 transition-colors relative group"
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
              delay: index * 0.15,
              duration: 0.6
            }}>

              <Quote className="w-10 h-10 text-[#C61B5A] mb-6 opacity-50 group-hover:opacity-100 transition-opacity" />
              <p className="text-lg text-slate-300 mb-8 leading-relaxed italic">
                "{item.quote}"
              </p>
              <div>
                <h4 className="text-white font-bold text-lg">{item.author}</h4>
                <p className="text-[#C61B5A] text-sm font-medium">
                  {item.role}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}