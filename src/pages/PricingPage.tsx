import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Check, Crown, Star, Zap } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    description: 'Perfect for getting started',
    features: [
      'Track up to 3 companies',
      'Basic notifications (email only)',
      '24-hour delay on notifications',
      'Community support',
      'Basic analytics',
    ],
    cta: 'Get Started',
    popular: false,
    icon: <Star className="h-6 w-6" />,
  },
  {
    name: 'Pro',
    price: { monthly: 19, yearly: 190 },
    description: 'For serious job seekers',
    features: [
      'Track up to 50 companies',
      'Real-time notifications (email + SMS)',
      'Instant alerts',
      'Priority support',
      'Advanced analytics',
      'Custom notification schedules',
      'Export job data',
    ],
    cta: 'Start Free Trial',
    popular: true,
    icon: <Zap className="h-6 w-6" />,
  },
  {
    name: 'Enterprise',
    price: { monthly: 49, yearly: 490 },
    description: 'For teams and recruiters',
    features: [
      'Unlimited company tracking',
      'All Pro features',
      'Team management',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
      'Advanced reporting',
    ],
    cta: 'Contact Sales',
    popular: false,
    icon: <Crown className="h-6 w-6" />,
  },
]

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = React.useState<'monthly' | 'yearly'>('monthly')
  const [isYearly, setIsYearly] = React.useState(false)

  const toggleBilling = () => {
    const newValue = !isYearly
    setIsYearly(newValue)
    setBillingPeriod(newValue ? 'yearly' : 'monthly')
  }

  return (
    <div className="min-h-screen py-12 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Simple, Transparent Pricing
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your job search journey. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex flex-col items-center space-y-4 mb-12">
          <div className="flex items-center space-x-4">
            <span className={!isYearly ? 'font-semibold text-gray-900' : 'text-gray-500'}>
              Monthly
            </span>
            <Switch checked={isYearly} onCheckedChange={toggleBilling} />
            <div className="flex items-center">
              <span className={isYearly ? 'font-semibold text-gray-900' : 'text-gray-500'}>
                Yearly
              </span>
              <Badge className="ml-2 bg-green-100 text-green-800 hover:bg-green-100">
                Save 20%
              </Badge>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative w-full max-w-md ${plan.popular ? 'border-blue-500 shadow-xl' : 'border-gray-200'}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="px-4 py-1 bg-blue-600 text-white hover:bg-blue-600">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    {plan.icon}
                  </div>
                  {plan.popular && (
                    <Badge variant="secondary" className="bg-green-100 text-green-800">
                      Best Value
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-2xl text-gray-900">{plan.name}</CardTitle>
                <CardDescription className="text-gray-600">{plan.description}</CardDescription>
                
                <div className="mt-4">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold text-gray-900">
                      ${billingPeriod === 'yearly' ? plan.price.yearly / 10 : plan.price.monthly}
                    </span>
                    <span className="text-gray-500 ml-2">
                      /{billingPeriod === 'yearly' ? 'year' : 'month'}
                    </span>
                  </div>
                  {billingPeriod === 'yearly' && plan.price.yearly > 0 && (
                    <p className="text-sm text-gray-500 mt-1">
                      Billed annually (${plan.price.yearly})
                    </p>
                  )}
                </div>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Link 
                  to={plan.name === 'Enterprise' ? '/contact' : '/signup'} 
                  className="w-full"
                >
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-blue-600 hover:bg-blue-700' : 'bg-white text-blue-600 border border-blue-600 hover:bg-blue-50'}`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 justify-items-center">
            {[
              {
                question: 'Can I change plans later?',
                answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.'
              },
              {
                question: 'Is there a free trial?',
                answer: 'Yes, all paid plans include a 14-day free trial. No credit card required.'
              },
              {
                question: 'How many companies can I track?',
                answer: 'Free: 3 companies, Pro: 50 companies, Enterprise: Unlimited companies.'
              },
              {
                question: 'What payment methods do you accept?',
                answer: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise plans.'
              },
              {
                question: 'Can I cancel anytime?',
                answer: 'Yes, you can cancel your subscription at any time. No long-term contracts.'
              },
              {
                question: 'Do you offer refunds?',
                answer: 'We offer a 30-day money-back guarantee for all annual plans.'
              },
            ].map((faq) => (
              <Card key={faq.question} className="w-full max-w-md">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-sm text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 flex justify-center">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-none w-full max-w-2xl">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Still have questions?
              </h2>
              <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                Our team is here to help you choose the right plan for your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    Contact Sales
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Start Free Trial
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}