import React from 'react'
import { motion } from 'framer-motion'

const AGIShowcase = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
      },
    }),
  }

  return (
    <section className="py-32 bg-gradient-to-br from-deepgreen via-gray-900 to-deepgreen text-white overflow-hidden relative">
      {/* Animated background grid */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '50px 50px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="container-1440 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - AGI Orb */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center"
          >
            {/* Main glowing orb */}
            <motion.div
              className="relative w-80 h-80 mx-auto"
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Outer glow rings */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: '2px solid rgba(165, 120, 101, 0.3)',
                  }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 0, 0.6],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 1,
                    ease: 'easeOut',
                  }}
                />
              ))}

              {/* Main orb */}
              <motion.div
                className="absolute inset-8 rounded-full bg-gradient-to-br from-primary via-gold to-teal"
                style={{
                  boxShadow: `
                    0 0 60px rgba(165, 120, 101, 0.6),
                    0 0 120px rgba(205, 178, 97, 0.4),
                    inset 0 0 60px rgba(255, 255, 255, 0.1)
                  `,
                }}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                {/* Inner pattern */}
                <motion.div
                  className="absolute inset-4 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>

              {/* Core light */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="w-24 h-24 rounded-full bg-white/90" />
              </motion.div>
            </motion.div>

            {/* Floating particles */}
            {[...Array(20)].map((_, i) => {
              const angle = (i / 20) * Math.PI * 2
              const radius = 180
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius

              return (
                <motion.div
                  key={i}
                  className="absolute w-2 h-2 bg-gold rounded-full"
                  style={{
                    left: '50%',
                    top: '50%',
                  }}
                  animate={{
                    x: [0, x, 0],
                    y: [0, y, 0],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    delay: i * 0.2,
                    ease: 'easeInOut',
                  }}
                />
              )
            })}

            {/* Orbital lines */}
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`orbit-${i}`}
                className="absolute inset-0 rounded-full border border-primary/20"
                style={{
                  width: `${100 + i * 30}%`,
                  height: `${100 + i * 30}%`,
                  left: `${-i * 15}%`,
                  top: `${-i * 15}%`,
                }}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 15 + i * 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            ))}
          </motion.div>

          {/* Right side - Text content */}
          <div className="space-y-8">
            <motion.div
              custom={0}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="inline-block px-4 py-2 bg-gold/20 rounded-full text-gold font-semibold text-sm mb-4">
                Powered by AGI
              </div>
            </motion.div>

            <motion.h2
              custom={1}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="h2"
            >
              Meet Baarez — Your Hotel's First{' '}
              <span className="text-gold">AGI Operations Partner.</span>
            </motion.h2>

            <motion.p
              custom={2}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-lg text-gray-300"
            >
              Baarez isn't just software — it's an artificial general intelligence designed
              specifically for hospitality. It learns, predicts, and optimizes every aspect
              of your hotel operations in real-time.
            </motion.p>

            <motion.div
              custom={3}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                {
                  title: 'Predictive Intelligence',
                  description: 'Anticipates guest needs and operational challenges before they occur',
                },
                {
                  title: 'Autonomous Optimization',
                  description: 'Continuously improves processes without manual intervention',
                },
                {
                  title: 'Natural Language Interface',
                  description: 'Communicate with your PMS like talking to a senior operations manager',
                },
                {
                  title: 'Learning System',
                  description: 'Gets smarter with every interaction, adapting to your hotel's unique needs',
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  custom={4 + index}
                  variants={textVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex gap-4 items-start"
                  whileHover={{ x: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-2 h-2 mt-2 rounded-full bg-gold flex-shrink-0"></div>
                  <div>
                    <div className="font-semibold text-lg mb-1">{feature.title}</div>
                    <div className="text-gray-400">{feature.description}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              custom={8}
              variants={textVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="pt-4"
            >
              <motion.button
                className="btn bg-gold text-gray-900 hover:bg-gold/90"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Experience Baarez AI
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative corner elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </section>
  )
}

export default AGIShowcase
