import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const products = [
  {
    title: 'Admin Dashboard',
    subtitle: 'Command Center',
    description: 'Comprehensive oversight of all hotel operations with real-time analytics, performance metrics, and AI-driven insights.',
    features: ['Real-time Analytics', 'Performance Tracking', 'Predictive Alerts', 'Custom Reports'],
    color: 'primary',
    icon: '🎯',
  },
  {
    title: 'Staff Portal',
    subtitle: 'Team Collaboration',
    description: 'Unified workspace for all departments to communicate, coordinate tasks, and access the tools they need.',
    features: ['Task Management', 'Team Chat', 'Shift Scheduling', 'Document Sharing'],
    color: 'teal',
    icon: '👥',
  },
  {
    title: 'Housekeeping Planner',
    subtitle: 'Smart Cleaning',
    description: 'AI-optimized room assignments, automated workflows, and real-time status tracking for maximum efficiency.',
    features: ['Smart Assignment', 'Priority Queuing', 'Mobile Access', 'Quality Checks'],
    color: 'deepgreen',
    icon: '✨',
  },
  {
    title: 'Revenue Dashboard',
    subtitle: 'Financial Intelligence',
    description: 'Advanced revenue management with dynamic pricing, demand forecasting, and comprehensive financial analytics.',
    features: ['Dynamic Pricing', 'Demand Forecast', 'Revenue Reports', 'Profit Analysis'],
    color: 'gold',
    icon: '💰',
  },
  {
    title: 'CRM Suite',
    subtitle: 'Guest Intelligence',
    description: 'Deep guest profiles, preference tracking, automated engagement, and personalized experience management.',
    features: ['Guest Profiles', 'Preference Tracking', 'Auto Campaigns', 'Loyalty Program'],
    color: 'primary',
    icon: '💎',
  },
  {
    title: 'AI Insights',
    subtitle: 'Baarez Intelligence',
    description: 'AGI-powered recommendations, anomaly detection, and predictive analytics for proactive decision making.',
    features: ['Predictive Analytics', 'Anomaly Detection', 'Smart Recommendations', 'Trend Analysis'],
    color: 'teal',
    icon: '🧠',
  },
]

const ProductSlider = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container-1440">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="h2 mb-6 text-gray-900">
            The Complete <span className="text-primary">PMS Suite</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            Six integrated modules working together to power every aspect of your hotel operations.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scroll container */}
      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-8 px-6 lg:px-12 pb-8 snap-x snap-mandatory">
            {products.map((product, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex-shrink-0 w-[400px] lg:w-[480px] snap-center"
              >
                <motion.div
                  className="card h-full"
                  whileHover={{ scale: 1.02, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                        {product.subtitle}
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-3">
                        {product.title}
                      </h3>
                    </div>
                    <motion.div
                      className={`text-5xl`}
                      whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                    >
                      {product.icon}
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="body-md text-gray-600 mb-8">
                    {product.description}
                  </p>

                  {/* Features grid */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {product.features.map((feature, fIndex) => (
                      <motion.div
                        key={fIndex}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + fIndex * 0.05 }}
                        className={`bg-${product.color}/5 rounded-lg p-3 text-sm font-medium text-gray-700`}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full bg-${product.color}`}></div>
                          {feature}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA */}
                  <motion.button
                    className={`w-full btn-outline border-${product.color} text-${product.color} hover:bg-${product.color}`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Explore {product.title}
                  </motion.button>

                  {/* Decorative element */}
                  <motion.div
                    className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-${product.color} to-transparent`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {products.map((_, index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full bg-gray-300"
              whileInView={{ backgroundColor: '#A57865', scale: 1.5 }}
              viewport={{ margin: '-50%' }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      {/* Bottom section */}
      <div className="container-1440 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-beige/30 to-primary/10 rounded-2xl p-12 text-center"
        >
          <h3 className="h3 mb-4 text-gray-900">
            Everything Works Together, Seamlessly
          </h3>
          <p className="body-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            All modules are deeply integrated, sharing data in real-time to give you a complete,
            unified view of your hotel operations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              className="btn-primary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book a Demo
            </motion.button>
            <motion.button
              className="btn-outline"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View Integration Map
            </motion.button>
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  )
}

export default ProductSlider
