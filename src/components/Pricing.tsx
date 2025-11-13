import { motion } from 'framer-motion'
import {
  Bot,
  Users,
  Phone,
  Briefcase,
  Check,
  Star,
  Zap,
  Globe,
  Video,
  Image,
  Music,
  FileText,
  Film,
  Sparkles,
  Crown,
  TrendingUp,
  MessageSquare,
  BarChart3,
  PlayCircle,
  Settings,
  Languages,
} from 'lucide-react'

interface PricingCardProps {
  category: string
  title: string
  description: string
  price: string
  setupFee?: string
  features: string[]
  popular?: boolean
  icon: React.ReactNode
  gradient: string
  featured?: boolean
}

const PricingCard: React.FC<PricingCardProps> = ({
  title,
  description,
  price,
  setupFee,
  features,
  popular,
  icon,
  gradient,
  featured,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`relative bg-white rounded-2xl shadow-xl overflow-hidden card-hover ${
        popular ? 'ring-2 ring-primary-500' : ''
      }`}
    >
      {popular && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg flex items-center gap-1">
          <Star className="w-4 h-4" />
          Most Popular
        </div>
      )}

      {featured && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg flex items-center gap-1">
          <Crown className="w-4 h-4" />
          Premium
        </div>
      )}

      <div className={`p-8 bg-gradient-to-br ${gradient}`}>
        <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg mb-4">
          {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="mb-6">
          {setupFee && (
            <div className="text-sm text-gray-600 mb-1">
              Setup: <span className="font-semibold">{setupFee}</span>
            </div>
          )}
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-900">{price}</span>
            {price !== 'Custom' && price !== 'Contact Us' && (
              <span className="text-gray-600">/month</span>
            )}
          </div>
        </div>

        <button className="w-full py-3 px-6 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105 mb-6">
          Get Started
        </button>
      </div>

      <div className="p-8 pt-0">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

const Pricing = () => {
  const agentPackages: PricingCardProps[] = [
    {
      category: 'Agents',
      title: 'AI Startup Package',
      description: 'Perfect for small businesses getting started with AI',
      price: '$99',
      setupFee: '$300',
      icon: <Bot className="w-8 h-8 text-primary-600" />,
      gradient: 'from-blue-50 to-cyan-50',
      features: [
        '2 AI Agents included',
        'Basic automation capabilities',
        '24/7 automated responses',
        'Email & chat support',
        'Monthly analytics reports',
      ],
    },
    {
      category: 'Agents',
      title: 'AI Business Package',
      description: 'Advanced AI solutions for growing businesses',
      price: '$199',
      setupFee: '$500',
      popular: true,
      icon: <Zap className="w-8 h-8 text-primary-600" />,
      gradient: 'from-primary-50 to-blue-50',
      features: [
        '5 AI Agents (2 Advanced + 3 General)',
        'Advanced automation workflows',
        'Multi-channel integration',
        'Priority support',
        'Custom training capabilities',
        'Advanced analytics dashboard',
      ],
    },
    {
      category: 'Agents',
      title: 'AI Enterprise Package',
      description: 'Fully customized AI solutions for enterprises',
      price: 'Custom',
      setupFee: '$1000+',
      featured: true,
      icon: <Crown className="w-8 h-8 text-primary-600" />,
      gradient: 'from-purple-50 to-pink-50',
      features: [
        '5+ AI Agents (2 Advanced + 3 General)',
        'Full customization available',
        'Dedicated account manager',
        'White-label options',
        'API access',
        'SLA guarantees',
        'On-premise deployment option',
      ],
    },
  ]

  const influencerPackages: PricingCardProps[] = [
    {
      category: 'Influencer',
      title: 'AI Startup Promotor',
      description: 'Launch your influencer journey with AI',
      price: '$299',
      icon: <Users className="w-8 h-8 text-accent-600" />,
      gradient: 'from-pink-50 to-rose-50',
      features: [
        '3 AI-generated videos/month',
        'Image Gallery (Model)',
        'Audio Gallery',
        'Script generation',
        'B-roll footage',
        'Lip-sync technology',
        'Video Editing (2D & 3D Motions)',
      ],
    },
    {
      category: 'Influencer',
      title: 'AI Business Promotor',
      description: 'Scale your influence with more content',
      price: '$499',
      popular: true,
      icon: <TrendingUp className="w-8 h-8 text-accent-600" />,
      gradient: 'from-purple-50 to-violet-50',
      features: [
        '5 AI-generated videos/month',
        'Image Gallery (Model)',
        'Audio Gallery',
        'Script generation',
        'B-roll footage',
        'Lip-sync technology',
        'Video Editing (2D & 3D Motions)',
        'Priority rendering',
      ],
    },
    {
      category: 'Influencer',
      title: 'AI Enterprise Promotor',
      description: 'Maximum content output for professionals',
      price: '$899',
      icon: <Video className="w-8 h-8 text-accent-600" />,
      gradient: 'from-indigo-50 to-blue-50',
      features: [
        '10 AI-generated videos/month',
        'Image Gallery (Model)',
        'Audio Gallery',
        'Script generation',
        'B-roll footage',
        'Lip-sync technology',
        'Video Editing (2D & 3D Motions)',
        'Priority rendering',
        'Dedicated video editor',
      ],
    },
    {
      category: 'Influencer',
      title: 'AI Customize Promotor',
      description: 'Tailored solutions for global reach',
      price: 'Custom',
      featured: true,
      icon: <Settings className="w-8 h-8 text-accent-600" />,
      gradient: 'from-cyan-50 to-teal-50',
      features: [
        'Unlimited AI-generated videos',
        'Full customization',
        'Multiple languages support',
        'Image Gallery (Model)',
        'Audio Gallery',
        'Script generation',
        'B-roll footage',
        'Lip-sync technology',
        'Video Editing (2D & 3D Motions)',
        'White-label solutions',
      ],
    },
  ]

  const talkTimePackages: PricingCardProps[] = [
    {
      category: 'Talk Time',
      title: 'AI Startup Talk Time',
      description: 'Essential communication for startups',
      price: '$99',
      icon: <Phone className="w-8 h-8 text-green-600" />,
      gradient: 'from-green-50 to-emerald-50',
      features: [
        '500 minutes/month',
        'AI-powered voice calls',
        'Basic voice analytics',
        'Standard voice quality',
        'Email support',
      ],
    },
    {
      category: 'Talk Time',
      title: 'AI Business Talk Time',
      description: 'Enhanced communication for businesses',
      price: '$199',
      popular: true,
      icon: <MessageSquare className="w-8 h-8 text-green-600" />,
      gradient: 'from-teal-50 to-cyan-50',
      features: [
        '1500 minutes/month',
        'AI-powered voice calls',
        'Advanced voice analytics',
        'HD voice quality',
        'Multi-language support',
        'Priority support',
      ],
    },
    {
      category: 'Talk Time',
      title: 'AI Enterprise Talk Time',
      description: 'Unlimited communication for enterprises',
      price: '$499',
      icon: <Globe className="w-8 h-8 text-green-600" />,
      gradient: 'from-blue-50 to-indigo-50',
      features: [
        '5000 minutes/month',
        'AI-powered voice calls',
        'Premium voice analytics',
        'Crystal HD voice quality',
        'Multi-language support',
        'Custom voice training',
        'Dedicated support line',
        'SLA guarantees',
      ],
    },
  ]

  const caseStudyPackages: PricingCardProps[] = [
    {
      category: 'Case Studies',
      title: 'Demo Package',
      description: 'Interactive demos for your industry',
      price: '$399',
      icon: <PlayCircle className="w-8 h-8 text-orange-600" />,
      gradient: 'from-orange-50 to-amber-50',
      features: [
        'Interactive demo creation',
        'Industry-specific templates',
        'Basic customization',
        'Up to 3 demos/month',
        'Standard hosting',
      ],
    },
    {
      category: 'Case Studies',
      title: 'PPT Presentation',
      description: 'Professional presentation materials',
      price: '$499',
      icon: <FileText className="w-8 h-8 text-orange-600" />,
      gradient: 'from-yellow-50 to-orange-50',
      features: [
        'Custom PPT design',
        'Industry case studies',
        'Data visualization',
        'Up to 5 presentations/month',
        'Editable templates',
        'Brand integration',
      ],
    },
    {
      category: 'Case Studies',
      title: 'Video Presentation',
      description: 'Engaging video case studies',
      price: '$699',
      popular: true,
      icon: <Film className="w-8 h-8 text-orange-600" />,
      gradient: 'from-red-50 to-pink-50',
      features: [
        'Professional video production',
        'Industry-specific content',
        'Custom scripting',
        'Up to 3 videos/month',
        'HD quality',
        'Voice-over included',
        'Motion graphics',
      ],
    },
    {
      category: 'Case Studies',
      title: 'Complete Suite',
      description: 'All-in-one case study solution',
      price: 'Custom',
      featured: true,
      icon: <BarChart3 className="w-8 h-8 text-orange-600" />,
      gradient: 'from-purple-50 to-pink-50',
      features: [
        'Unlimited demos',
        'Unlimited presentations',
        'Unlimited videos',
        'Full customization',
        'Dedicated production team',
        'Multi-industry support',
        'Priority delivery',
        'White-label options',
      ],
    },
  ]

  const CategorySection = ({
    title,
    description,
    icon,
    packages,
  }: {
    title: string
    description: string
    icon: React.ReactNode
    packages: PricingCardProps[]
  }) => (
    <div className="mb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl mb-6 shadow-lg">
          {icon}
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          {title}
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">{description}</p>
      </motion.div>

      <div
        className={`grid gap-8 ${
          packages.length === 3
            ? 'md:grid-cols-3'
            : packages.length === 4
            ? 'md:grid-cols-2 lg:grid-cols-4'
            : 'md:grid-cols-2'
        }`}
      >
        {packages.map((pkg, index) => (
          <PricingCard key={index} {...pkg} />
        ))}
      </div>
    </div>
  )

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-50 to-accent-50 border border-primary-200 mb-6">
            <Sparkles className="w-5 h-5 text-primary-600" />
            <span className="text-sm font-semibold text-primary-700">
              Flexible Pricing Plans
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Choose Your Perfect{' '}
            <span className="text-gradient">AI Solution</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From AI agents to influencer marketing, talk time to case studies -
            we have the perfect package for your business needs
          </p>
        </motion.div>

        {/* Category Sections */}
        <CategorySection
          title="AI Agents"
          description="Intelligent automation solutions powered by advanced AI"
          icon={<Bot className="w-10 h-10 text-primary-600" />}
          packages={agentPackages}
        />

        <CategorySection
          title="Influencer Marketing"
          description="AI-powered content creation for influencers and brands"
          icon={<Users className="w-10 h-10 text-accent-600" />}
          packages={influencerPackages}
        />

        <CategorySection
          title="Talk Time"
          description="AI-enhanced communication solutions for your business"
          icon={<Phone className="w-10 h-10 text-green-600" />}
          packages={talkTimePackages}
        />

        <CategorySection
          title="Case Studies & Use Cases"
          description="Professional demonstrations and industry-specific presentations"
          icon={<Briefcase className="w-10 h-10 text-orange-600" />}
          packages={caseStudyPackages}
        />

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 bg-gradient-to-r from-primary-600 to-accent-600 rounded-3xl p-12 text-center text-white shadow-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how we can tailor our services to meet your specific
            requirements
          </p>
          <button className="px-8 py-4 bg-white text-primary-700 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            Contact Sales Team
          </button>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
