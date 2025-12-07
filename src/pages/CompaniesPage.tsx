import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Building, Filter, MapPin, Search, Users } from 'lucide-react'

const companies = [
  { id: 1, name: 'Google', industry: 'Technology', jobs: 245, location: 'Global', popular: true },
  { id: 2, name: 'Microsoft', industry: 'Technology', jobs: 189, location: 'Global', popular: true },
  { id: 3, name: 'Amazon', industry: 'E-commerce', jobs: 321, location: 'Global', popular: true },
  { id: 4, name: 'Apple', industry: 'Technology', jobs: 156, location: 'Global', popular: true },
  { id: 5, name: 'Meta', industry: 'Technology', jobs: 198, location: 'Global', popular: true },
  { id: 6, name: 'Netflix', industry: 'Entertainment', jobs: 87, location: 'Global', popular: false },
  { id: 7, name: 'Tesla', industry: 'Automotive', jobs: 134, location: 'Global', popular: true },
  { id: 8, name: 'Spotify', industry: 'Entertainment', jobs: 76, location: 'Global', popular: false },
]

export default function CompaniesPage() {
  return (
    <div className="min-h-screen py-12 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-12 w-full">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Track Jobs from Top Companies
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Subscribe to your favorite companies and get instant notifications for new job postings
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-between items-center">
            <div className="relative w-full max-w-2xl">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Search companies by name, industry, or location..." 
                className="pl-12 h-12 text-base w-full"
              />
            </div>
            <div className="flex items-center gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Industries</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex justify-center">
            <Tabs defaultValue="all" className="w-full max-w-md">
              <TabsList className="grid grid-cols-4 w-full">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="popular">Popular</TabsTrigger>
                <TabsTrigger value="tech">Tech</TabsTrigger>
                <TabsTrigger value="finance">Finance</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
          {companies.map((company) => (
            <Card 
              key={company.id} 
              className="hover:shadow-lg transition-shadow w-full max-w-sm"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Building className="h-6 w-6 text-blue-600" />
                  </div>
                  {company.popular && (
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                      Popular
                    </Badge>
                  )}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {company.name}
                </h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span>{company.industry}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{company.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gray-900">
                      {company.jobs}
                    </div>
                    <div className="text-xs text-gray-500">
                      Active Jobs
                    </div>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Track Company
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-none w-full max-w-2xl">
            <CardContent className="p-8 sm:p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Can't find a company?
              </h2>
              <p className="text-gray-600 mb-6 max-w-lg mx-auto">
                We track thousands of companies. Request a company and we'll add it within 24 hours.
              </p>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Request Company
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}