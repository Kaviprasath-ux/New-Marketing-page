import React from 'react'
import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "Glimmora reduced our housekeeping delays by 47% within 30 days. The AI-powered scheduling is simply revolutionary.",
    author: "Sarah Mitchell",
    position: "General Manager",
    hotel: "The Grand Meridian Resort",
    location: "Miami, FL",
    image: "👩‍💼",
    rating: 5,
  },
  {
    quote: "We've seen a 32% increase in guest satisfaction scores since implementing Glimmora. The CRM insights are invaluable.",
    author: "Michael Chen",
    position: "Director of Operations",
    hotel: "Luxe Boutique Hotel Group",
    location: "San Francisco, CA",
    image: "👨‍💼",
    rating: 5,
  },
  {
    quote: "Baarez AI predicted a maintenance issue before it became critical. It's like having an operations expert working 24/7.",
    author: "Emily Rodriguez",
    position: "Hotel Manager",
    hotel: "Coastal Haven Inn",
    location: "Charleston, SC",
    image: "👩‍💼",
    rating: 5,
  },
  {
    quote: "The revenue forecasting module helped us optimize pricing and increase ADR by 18% in Q1. Absolutely game-changing.",
    author: "David Thompson",
    position: "Revenue Manager",
    hotel: "Metropolitan Hotel & Spa",
    location: "New York, NY",
    image: "👨‍💼",
    rating: 5,
  },
]

const Testimonials = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-beige/20 via-white to-beige/20">
      <div className="container-1440">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary font-semibold text-sm mb-4">
            Trusted by Industry Leaders
          </div>
          <h2 className="h2 mb-6 text-gray-900">
            What Hotel Professionals Say About{' '}
            <span className="text-primary">Glimmora</span>
          </h2>
          <p className="body-lg text-gray-600 max-w-3xl mx-auto">
            Join hundreds of properties that have transformed their operations with Glimmora PMS.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: 'easeOut',
              }}
            >
              <motion.div
                className="card h-full relative overflow-hidden"
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                {/* Quote mark decoration */}
                <motion.div
                  className="absolute -top-4 -left-4 text-8xl text-primary/10 font-serif"
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  "
                </motion.div>

                {/* Rating stars */}
                <div className="flex gap-1 mb-4 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.05 }}
                      className="text-gold text-xl"
                    >
                      ★
                    </motion.span>
                  ))}
                </div>

                {/* Quote */}
                <motion.blockquote
                  className="font-serif text-xl lg:text-2xl text-gray-900 mb-8 leading-relaxed relative z-10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  {testimonial.quote}
                </motion.blockquote>

                {/* Author info */}
                <motion.div
                  className="flex items-center gap-4 relative z-10"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  {/* Avatar */}
                  <motion.div
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-teal flex items-center justify-center text-3xl flex-shrink-0"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    {testimonial.image}
                  </motion.div>

                  {/* Details */}
                  <div>
                    <div className="font-bold text-lg text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.position}
                    </div>
                    <div className="text-sm font-semibold text-primary">
                      {testimonial.hotel}
                    </div>
                    <div className="text-xs text-gray-500">
                      {testimonial.location}
                    </div>
                  </div>
                </motion.div>

                {/* Decorative accent */}
                <motion.div
                  className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-primary/5 to-transparent rounded-tl-full"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-4 gap-8 mt-16"
        >
          {[
            { value: '500+', label: 'Hotels Powered' },
            { value: '98%', label: 'Customer Satisfaction' },
            { value: '47%', label: 'Average Efficiency Gain' },
            { value: '24/7', label: 'AI Support' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <motion.div
                className="text-5xl font-bold text-primary mb-2"
                whileHover={{ scale: 1.1 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-gray-500 mb-6">Trusted by leading hotel brands</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['🏨', '🏛️', '🏰', '⭐', '💎', '🌟'].map((badge, index) => (
              <motion.div
                key={index}
                className="text-4xl opacity-40 hover:opacity-100 transition-opacity"
                whileHover={{ scale: 1.2, rotate: 5 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.4, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                {badge}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
