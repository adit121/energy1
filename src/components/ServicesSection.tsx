import React, { lazy } from 'react';
import {
  Zap,
  Activity,
  Sun,
  ClipboardCheck,
  Wrench,
  ArrowRight } from
'lucide-react';
import { motion } from 'framer-motion';
export function ServicesSection() {
  const services = [
  {
    icon: Zap,
    title: 'Power Generation',
    description:
    'Specialised Operation & Maintenance (O&M) for thermal and captive power plants, ensuring peak reliability.',
    image:
    'https://images.unsplash.com/photo-1581094794329-cd1361ddee2d?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Activity,
    title: 'Transmission & Distribution',
    description:
    'Expert design and maintenance of electrical assets, substations (up to 765 kV), and grid synchronization.',
    image:
    'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Sun,
    title: 'Renewable & Climate Change',
    description:
    'Full lifecycle support for Solar PV and Solar Thermal projects, from initial feasibility to long term monitoring.',
    image:
    'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: ClipboardCheck,
    title: 'Project Management',
    description:
    'Strategic oversight including contract management, project scheduling, and detailed engineering reviews.',
    image:
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80'
  },
  {
    icon: Wrench,
    title: 'Specialized Utility Services',
    description:
    'General MEP and mechanical services for critical infrastructure like international airports.',
    image:
    'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80'
  }];

  return (
    <section
      id="services"
      className="py-24 bg-slate-50 relative overflow-hidden">

      {/* Connecting Line (Desktop) */}
      <motion.div
        className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-slate-200 -z-10"
        initial={{
          scaleX: 0
        }}
        whileInView={{
          scaleX: 1
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1.5,
          delay: 0.5,
          ease: [0.22, 1, 0.36, 1]
        }} />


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

            A Comprehensive Spectrum of Expert Energy Solutions
          </motion.h2>
          <motion.p
            className="text-xl text-slate-600 max-w-3xl mx-auto"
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
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}>

            We offer a full lifecycle approach to energy infrastructure,
            combining technical mastery with strategic management to keep the
            world powered.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) =>
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              y: 40
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            whileHover="hover"
            className="h-full flex flex-col p-0 bg-white rounded-sm shadow-sm hover:shadow-lg transition-all border border-slate-100 group relative overflow-hidden">

              {/* Top Accent Line */}
              <motion.div
              className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#C61B5A] to-transparent z-30"
              initial={{
                scaleX: 0
              }}
              variants={{
                hover: {
                  scaleX: 1
                }
              }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1]
              }}
              style={{
                originX: 0
              }} />


              {/* Image Header */}
              <div className="relative h-48 w-full overflow-hidden">
                <motion.img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover"
                variants={{
                  hover: {
                    scale: 1.08
                  }
                }}
                transition={{
                  duration: 0.5
                }}
                loading="lazy" />

                <motion.div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors" />

                {/* Icon Badge overlapping image */}
                <motion.div
                className="absolute -bottom-6 left-6 w-12 h-12 bg-white rounded-sm flex items-center justify-center shadow-lg z-10 border border-slate-100"
                initial={{
                  scale: 0
                }}
                whileInView={{
                  scale: 1
                }}
                viewport={{
                  once: true
                }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2 + index * 0.1
                }}>

                  <service.icon className="w-6 h-6 text-[#C61B5A]" />
                </motion.div>
              </div>

              <div className="flex flex-col flex-grow p-8 pt-10">
                <div className="flex items-center justify-between mb-4">
                  <motion.h3
                  className="text-xl font-bold text-slate-900"
                  variants={{
                    hover: {
                      y: -2
                    }
                  }}>

                    {service.title}
                  </motion.h3>
                </div>
                <p className="text-slate-600 leading-relaxed flex-grow text-sm">
                  {service.description}
                </p>

                <motion.div
                className="mt-6 flex items-center text-[#C61B5A] font-medium text-sm"
                initial={{
                  opacity: 0,
                  x: -10
                }}
                variants={{
                  hover: {
                    opacity: 1,
                    x: 0
                  }
                }}>

                  Learn more <ArrowRight className="ml-2 w-4 h-4" />
                </motion.div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}