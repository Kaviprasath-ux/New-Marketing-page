import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-beige/20 via-white to-primary/10">
      {/* Animated background shimmer */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(165, 120, 101, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(92, 155, 164, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 50% 80%, rgba(205, 178, 97, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(165, 120, 101, 0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="container-1440 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h1 className="h1 mb-6 text-gray-900">
                The Future of Hotel Operations,{' '}
                <span className="text-primary">Powered by AGI.</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            >
              <p className="body-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
                Glimmora PMS Suite revolutionizes hospitality management with AI-powered
                automation, real-time insights, and seamless operations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                className="btn-primary"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                animate={{ y: [-2, 2, -2] }}
                transition={{
                  y: {
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                Request Demo
              </motion.button>
              <motion.button
                className="btn-outline"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                View Product
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-12 flex items-center justify-center lg:justify-start gap-8"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">500+</div>
                <div className="text-sm text-gray-600">Hotels Powered</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">47%</div>
                <div className="text-sm text-gray-600">Efficiency Boost</div>
              </div>
              <div className="w-px h-12 bg-gray-300"></div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-gray-600">AI Support</div>
              </div>
            </motion.div>
          </div>

          {/* Right content - 3D Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              className="relative"
              animate={{ rotateY: [0, 2, 0], rotateX: [0, -1, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Main dashboard mockup */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 transform perspective-1000">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary"></div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Glimmora PMS</div>
                      <div className="text-xs text-gray-500">Admin Dashboard</div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-gold"></div>
                    <div className="w-3 h-3 rounded-full bg-teal"></div>
                    <div className="w-3 h-3 rounded-full bg-deepgreen"></div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <motion.div
                    className="bg-primary/10 rounded-xl p-4"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  >
                    <div className="text-2xl font-bold text-primary">94%</div>
                    <div className="text-xs text-gray-600">Occupancy</div>
                  </motion.div>
                  <motion.div
                    className="bg-teal/10 rounded-xl p-4"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  >
                    <div className="text-2xl font-bold text-teal">$24.5K</div>
                    <div className="text-xs text-gray-600">Revenue</div>
                  </motion.div>
                </div>

                {/* Chart representation */}
                <div className="space-y-3">
                  {[60, 80, 45, 90, 70].map((height, index) => (
                    <motion.div
                      key={index}
                      className="bg-beige/30 rounded-lg h-8 relative overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: `${height}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary to-teal"
                        animate={{ opacity: [0.6, 0.8, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                      ></motion.div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Floating AI badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-deepgreen text-white px-6 py-3 rounded-full shadow-xl"
                animate={{
                  y: [-5, 5, -5],
                  rotate: [-2, 2, -2],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <div className="text-sm font-semibold">AI Powered</div>
              </motion.div>
            </motion.div>

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-gold rounded-full"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 3) * 20}%`,
                }}
                animate={{
                  y: [-20, 20, -20],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 3 + i * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.2,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
