import { Card, CardContent } from '@/components/ui/card'
import { Check } from 'lucide-react'

const features = [
  {
    title: "Real-time Job Alerts",
    description: "Get notifications within seconds of a job being posted",
    items: ["Email alerts", "SMS notifications", "Push notifications", "Browser notifications"]
  },
  {
    title: "Smart Tracking",
    description: "Track companies and get alerts for relevant positions",
    items: ["Company tracking", "Role filtering", "Location preferences", "Salary range alerts"]
  },
  {
    title: "Advanced Analytics",
    description: "Insights to improve your job search strategy",
    items: ["Application success rates", "Market trends", "Competitor analysis", "Salary insights"]
  },
  {
    title: "Application Tools",
    description: "Everything you need to apply faster and smarter",
    items: ["One-click apply", "Resume builder", "Cover letter templates", "Interview scheduler"]
  },
  {
    title: "Team Features",
    description: "Collaborate with your job search team",
    items: ["Shared tracking lists", "Team notifications", "Progress tracking", "Resource sharing"]
  },
  {
    title: "Security & Privacy",
    description: "Your data is protected with enterprise-grade security",
    items: ["End-to-end encryption", "GDPR compliant", "Data portability", "Privacy controls"]
  }
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen py-12 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Powerful Features for Job Seekers
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to stay ahead in your job search, from tracking to applying
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {features.map((feature) => (
            <Card 
              key={feature.title} 
              className="hover:shadow-lg transition-shadow w-full max-w-sm"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}