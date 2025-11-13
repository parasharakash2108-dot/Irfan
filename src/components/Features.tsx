import { motion } from 'framer-motion'
import {
  Sparkles,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Clock,
  Globe,
  BarChart3,
} from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI-Powered Automation',
      description:
        'Leverage cutting-edge AI technology to automate repetitive tasks and boost productivity',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Lightning Fast',
      description:
        'Experience blazing-fast performance with optimized AI models and infrastructure',
      gradient: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Enterprise Security',
      description:
        'Bank-level security with end-to-end encryption and compliance certifications',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Scalable Solutions',
      description:
        'Grow your business without limits with our infinitely scalable infrastructure',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Team Collaboration',
      description:
        'Work seamlessly with your team using built-in collaboration tools',
      gradient: 'from-red-500 to-rose-500',
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: '24/7 Support',
      description:
        'Round-the-clock support from our expert team whenever you need assistance',
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Reach',
      description:
        'Serve customers worldwide with multi-language and multi-region support',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Advanced Analytics',
      description:
        'Make data-driven decisions with comprehensive analytics and insights',
      gradient: 'from-violet-500 to-purple-500',
    },
  ]

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-6">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <span className="text-sm font-semibold text-gray-700">
              Why Choose Us
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Powerful Features for{' '}
            <span className="text-gradient">Modern Businesses</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to transform your business with AI-powered
            solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div
                className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
