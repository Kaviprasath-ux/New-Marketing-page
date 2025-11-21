import React from 'react'
import { motion } from 'framer-motion'

const features = [
  {
    title: 'AI-Powered Admin Dashboard',
    description: 'Centralized command center with predictive analytics, automated reporting, and real-time operational insights powered by AGI.',
    icon: '📊',
    color: 'primary',
  },
  {
    title: 'Staff Portal for Every Employee',
    description: 'Unified platform for housekeeping, front desk, maintenance, and management teams to collaborate seamlessly.',
    icon: '👥',
    color: 'teal',
  },
  {
    title: 'Housekeeping Automation',
    description: 'Intelligent room assignment, automated task scheduling, and real-time status tracking to optimize cleaning operations.',
    icon: '🛏️',
    color: 'deepgreen',
  },
  {
    title: 'Guest Intelligence CRM',
    description: 'Deep guest insights, personalized experiences, and automated engagement powered by AI-driven analytics.',
    icon: '💎',
    color: 'gold',
  },
  {
    title: 'Revenue & Forecasting',
    description: 'Advanced revenue management with predictive pricing, demand forecasting, and real-time performance tracking.',
    icon: '📈',
    color: 'primary',
  },
  {
    title: 'Real-time Operations Insights',
    description: 'Live dashboards, automated alerts, and actionable intelligence to keep your hotel running at peak efficiency.',
    icon: '⚡',
    color: 'teal',
  },
]

const FeatureCards = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="py-24 bg-gradient-to-b from-white to-beige/20">
      <div className="container-1440">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="h2 mb-6 text-gray-900">
            Everything You Need to Run a{' '}
            <span className="text-primary">Modern Hotel</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            Glimmora PMS Suite brings together all essential hotel operations into one
            seamless, AI-powered platform.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -5 }}
              className="card group cursor-pointer"
            >
              <motion.div
                className={`w-16 h-16 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-6 text-3xl`}
                whileHover={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 0.5 }}
              >
                {feature.icon}
              </motion.div>

              <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>

              <p className="body-md text-gray-600">{feature.description}</p>

              <motion.div
                className="mt-6 flex items-center text-primary font-semibold"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
                transition={{ duration: 0.3 }}
              >
                Learn more
                <svg
                  className="w-5 h-5 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <motion.button
            className="btn-primary text-lg px-12 py-5"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore All Features
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default FeatureCards
