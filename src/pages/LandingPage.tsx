import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { motion } from 'framer-motion'
import {
    ArrowRight,
    Bell,
    CheckCircle,
    Shield,
    Target,
    TrendingUp,
    Users,
    Zap
} from 'lucide-react'
import { Link } from 'react-router-dom'

export default function LandingPage() {
  const features = [
    {
      icon: <Bell className="h-6 w-6" />,
      title: "Real-time Notifications",
      description: "Get instant alerts when your target companies post new jobs"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Smart Tracking",
      description: "Track multiple companies and customize your notification preferences"
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure & Reliable",
      description: "Your data is encrypted and we maintain 99.9% uptime"
    },
    {
      icon: <TrendingUp className="h-6 w-6" />,
      title: "Early Access",
      description: "Be among the first to apply with our instant notifications"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community Insights",
      description: "Learn from community trends and application success rates"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast",
      description: "Notifications delivered within seconds of job posting"
    }
  ]

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 w-full">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center space-y-8 w-full"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Never Miss Your{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Dream Job
              </span>{' '}
              Again
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Get instant notifications for new job postings from 5000+ companies. 
              Subscribe to your favorite companies and apply before anyone else.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/signup">
                <Button size="lg" className="gap-2">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="outline">
                  View Pricing
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-5xl mx-auto">
            {[
              { value: '5000+', label: 'Companies' },
              { value: '100K+', label: 'Jobs Tracked' },
              { value: '50K+', label: 'Happy Users' },
              { value: '99.9%', label: 'Uptime' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6 text-center">
                    <div className="text-2xl md:text-3xl font-bold text-blue-600">{stat.value}</div>
                    <div className="text-sm text-gray-500 mt-2">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 w-full">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center space-y-4 mb-12 w-full">
            <h2 className="text-3xl font-bold">Why Choose JobNoti?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need to stay ahead in your job search
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="w-full"
              >
                <Card className="h-full hover:shadow-lg transition-shadow w-full">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        {feature.icon}
                      </div>
                      <h3 className="text-lg font-semibold">{feature.title}</h3>
                    </div>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 w-full">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-none w-full">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-base md:text-lg text-gray-600 mb-8 mx-auto max-w-2xl">
                Join thousands of professionals who found their dream jobs through JobNoti
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" className="gap-2">
                    Get Started Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/demo">
                  <Button size="lg" variant="outline">
                    Schedule Demo
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
                <CheckCircle className="h-4 w-4" />
                <span>No credit card required • 14-day free trial</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}