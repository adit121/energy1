import React from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardList,
  PenTool,
  HardHat,
  CheckCircle,
  BarChart3 } from
'lucide-react';
export function WorkflowSection() {
  const steps = [
  {
    icon: ClipboardList,
    title: 'Feasibility',
    description: 'Site conditions & yield reports.'
  },
  {
    icon: PenTool,
    title: 'Engineering',
    description: 'Detailed plans & design reviews.'
  },
  {
    icon: HardHat,
    title: 'Construction',
    description: 'Precision erection & installation.'
  },
  {
    icon: CheckCircle,
    title: 'Testing',
    description: 'Rigorous grid-ready validation.'
  },
  {
    icon: BarChart3,
    title: 'O&M',
    description: 'Ongoing monitoring & diagnostics.'
  }];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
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

            Workflow followed for each Project
          </motion.h2>
        </div>

        {/* Horizontal Timeline Container */}
        <div className="relative">
          {/* Horizontal Connecting Line (Desktop) */}
          <motion.div
            className="hidden md:block absolute top-[24px] left-0 right-0 h-0.5 bg-slate-200 z-0"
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
              ease: [0.22, 1, 0.36, 1]
            }}
            style={{
              originX: 0
            }} />


          {/* Vertical Connecting Line (Mobile) */}
          <motion.div
            className="md:hidden absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200 z-0"
            initial={{
              scaleY: 0
            }}
            whileInView={{
              scaleY: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1.5,
              ease: [0.22, 1, 0.36, 1]
            }}
            style={{
              originY: 0
            }} />


          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-4 relative z-10">
            {steps.map((step, index) =>
            <motion.div
              key={index}
              className="flex flex-row md:flex-col items-start md:items-center gap-6 md:gap-6"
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
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}>

                {/* Icon Node */}
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-4 border-[#C61B5A] flex items-center justify-center shadow-md relative z-10">
                  <step.icon className="w-5 h-5 text-[#C61B5A]" />
                </div>

                {/* Content */}
                <div className="md:text-center pt-1 md:pt-0">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>);

}