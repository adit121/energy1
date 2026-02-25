import React, { lazy } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
const indiaLocations = [
{
  name: 'Noida',
  isHQ: true,
  top: '32%',
  left: '52%'
},
{
  name: 'New Delhi',
  isHQ: false,
  top: '30%',
  left: '49%'
},
{
  name: 'Jewar',
  isHQ: false,
  top: '34%',
  left: '51%'
},
{
  name: 'Jhajjar',
  isHQ: false,
  top: '29%',
  left: '47%'
},
{
  name: 'Shahjahanpur',
  isHQ: false,
  top: '33%',
  left: '55%'
},
{
  name: 'Panki',
  isHQ: false,
  top: '35%',
  left: '56%'
},
{
  name: 'Obra',
  isHQ: false,
  top: '37%',
  left: '58%'
},
{
  name: 'Singrauli',
  isHQ: false,
  top: '40%',
  left: '57%'
},
{
  name: 'Bela',
  isHQ: false,
  top: '38%',
  left: '60%'
},
{
  name: 'Rajpura',
  isHQ: false,
  top: '26%',
  left: '46%'
},
{
  name: 'Khandwa',
  isHQ: false,
  top: '45%',
  left: '47%'
},
{
  name: 'Jamshedpur',
  isHQ: false,
  top: '43%',
  left: '62%'
},
{
  name: 'Haldia',
  isHQ: false,
  top: '45%',
  left: '65%'
},
{
  name: 'Vizag',
  isHQ: false,
  top: '55%',
  left: '58%'
}];

const globalLocations = [
{
  name: 'Turkey',
  detail: 'Celikler Project',
  top: '30%',
  left: '18%'
},
{
  name: 'Bahrain',
  detail: '',
  top: '42%',
  left: '25%'
}];

function PulseMarker({
  size = 'sm',
  label,
  delay = 0




}: {size?: 'sm' | 'lg';label?: string;delay?: number;}) {
  const s = size === 'lg' ? 'h-4 w-4' : 'h-2.5 w-2.5';
  const pingS = size === 'lg' ? 'h-4 w-4' : 'h-2.5 w-2.5';
  return (
    <motion.div
      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group cursor-default"
      initial={{
        scale: 0,
        opacity: 0
      }}
      whileInView={{
        scale: 1,
        opacity: 1
      }}
      viewport={{
        once: true
      }}
      transition={{
        delay,
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }}>

      <span className="relative flex items-center justify-center">
        <span
          className={`animate-ping absolute inline-flex ${pingS} rounded-full bg-[#C61B5A] opacity-50`} />

        <span
          className={`relative inline-flex rounded-full ${s} bg-[#C61B5A] border-2 border-white shadow-lg shadow-[#C61B5A]/30`} />

      </span>
      {label &&
      <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
          <div className="bg-white px-2 py-1 rounded shadow-lg whitespace-nowrap border border-slate-200">
            <span className="text-[10px] font-bold text-slate-900">
              {label}
            </span>
          </div>
        </div>
      }
    </motion.div>);

}
export function OfficeLocationSection() {
  return (
    <section
      id="locations"
      className="py-24 bg-slate-900 relative overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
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
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Global Presence
          </motion.span>
          <motion.h2
            className="text-3xl md:text-5xl font-bold text-white mb-4"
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
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}>

            Headquartered in India, Operating Globally
          </motion.h2>
          <motion.p
            className="text-lg text-slate-400 max-w-2xl mx-auto"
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

            Our strategic locations across 13+ cities allow us to deploy
            engineering teams rapidly.
          </motion.p>
        </div>

        {/* Map + Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Map Area - takes 3 columns */}
          <motion.div
            className="lg:col-span-3 relative rounded-sm overflow-hidden border border-slate-700 shadow-2xl"
            style={{
              aspectRatio: '4/3'
            }}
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
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}>

            {/* Dark Map Background */}
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80"
              alt="Global map"
              className="w-full h-full object-cover opacity-40"
              loading="lazy" />


            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-slate-900/60" />

            {/* Gradient Edges */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/30 via-transparent to-slate-900/30" />

            {/* India Region Highlight */}
            <div className="absolute top-[15%] left-[35%] w-[40%] h-[55%] rounded-full bg-[#C61B5A]/5 blur-3xl" />

            {/* India Location Pins */}
            {indiaLocations.map((loc, i) =>
            <div
              key={loc.name}
              style={{
                position: 'absolute',
                top: loc.top,
                left: loc.left
              }}>

                <PulseMarker
                size={loc.isHQ ? 'lg' : 'sm'}
                label={loc.isHQ ? `${loc.name} (HQ)` : loc.name}
                delay={0.3 + i * 0.05} />

              </div>
            )}

            {/* Global Location Pins */}
            {globalLocations.map((loc, i) =>
            <div
              key={loc.name}
              style={{
                position: 'absolute',
                top: loc.top,
                left: loc.left
              }}>

                <PulseMarker
                size="sm"
                label={loc.detail ? `${loc.name} — ${loc.detail}` : loc.name}
                delay={1.0 + i * 0.15} />

              </div>
            )}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 flex items-center gap-4 bg-slate-900/80 backdrop-blur-sm px-4 py-2 rounded-sm border border-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#C61B5A] border-2 border-white" />
                <span className="text-[10px] text-slate-300 font-medium uppercase tracking-wider">
                  India
                </span>
              </div>
              <div className="w-px h-3 bg-slate-600" />
              <div className="flex items-center gap-2">
                <Globe className="w-3 h-3 text-[#C61B5A]" />
                <span className="text-[10px] text-slate-300 font-medium uppercase tracking-wider">
                  Global
                </span>
              </div>
            </div>

            {/* Location Count Badge */}
            <div className="absolute top-4 right-4 bg-[#C61B5A] px-3 py-1.5 rounded-sm shadow-lg">
              <span className="text-white font-bold text-sm">16 Locations</span>
            </div>
          </motion.div>

          {/* Info Panel - takes 2 columns */}
          <motion.div
            className="lg:col-span-2 space-y-8"
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1]
            }}>

            {/* HQ Card */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-sm border border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#C61B5A] rounded-sm flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-[#C61B5A] text-xs font-bold uppercase tracking-widest">
                    Headquarters
                  </span>
                  <h4 className="text-white font-bold">Noida, India</h4>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Encotec Energy (India) Pvt. Ltd.
                <br />
                Uttar Pradesh, India
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Phone className="w-4 h-4 text-[#C61B5A]" />
                  +91 120 456 7890
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Mail className="w-4 h-4 text-[#C61B5A]" />
                  info@encotec.com
                </div>
              </div>
            </div>

            {/* India Locations */}
            <div>
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C61B5A]" />
                India Locations
              </h4>
              <div className="flex flex-wrap gap-2">
                {indiaLocations.map((loc, i) =>
                <motion.span
                  key={loc.name}
                  className={`px-3 py-1.5 rounded-sm text-xs font-medium border ${loc.isHQ ? 'bg-[#C61B5A]/10 border-[#C61B5A]/30 text-[#C61B5A]' : 'bg-slate-800 border-slate-700 text-slate-300'}`}
                  initial={{
                    opacity: 0,
                    scale: 0.9
                  }}
                  whileInView={{
                    opacity: 1,
                    scale: 1
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    delay: 0.4 + i * 0.03,
                    duration: 0.3
                  }}>

                    {loc.name}
                    {loc.isHQ ? ' (HQ)' : ''}
                  </motion.span>
                )}
              </div>
            </div>

            {/* Global Locations */}
            <div>
              <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#C61B5A]" />
                Global Operations
              </h4>
              <div className="space-y-3">
                {globalLocations.map((loc, i) =>
                <motion.div
                  key={loc.name}
                  className="bg-slate-800 border border-slate-700 rounded-sm p-4 flex items-center gap-4"
                  initial={{
                    opacity: 0,
                    x: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0
                  }}
                  viewport={{
                    once: true
                  }}
                  transition={{
                    delay: 0.6 + i * 0.15,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1]
                  }}>

                    <div className="w-8 h-8 bg-[#C61B5A]/10 rounded-sm flex items-center justify-center shrink-0">
                      <Globe className="w-4 h-4 text-[#C61B5A]" />
                    </div>
                    <div>
                      <span className="text-white font-bold text-sm">
                        {loc.name}
                      </span>
                      {loc.detail &&
                    <span className="text-slate-400 text-xs block">
                          {loc.detail}
                        </span>
                    }
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}