import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Bell,
  Building,
  Download,
  Eye,
  Filter,
  Plus,
  Search,
  TrendingUp,
  Users
} from 'lucide-react'

const mockCompanies = [
  { id: 1, name: 'Google', jobsTracked: 24, lastJob: '2 hours ago', status: 'active' },
  { id: 2, name: 'Microsoft', jobsTracked: 18, lastJob: '1 day ago', status: 'active' },
  { id: 3, name: 'Amazon', jobsTracked: 32, lastJob: '3 hours ago', status: 'active' },
  { id: 4, name: 'Apple', jobsTracked: 12, lastJob: '2 days ago', status: 'paused' },
  { id: 5, name: 'Meta', jobsTracked: 21, lastJob: '5 hours ago', status: 'active' },
]

const mockNotifications = [
  { id: 1, company: 'Google', title: 'Senior Software Engineer', time: '10 minutes ago', read: false },
  { id: 2, company: 'Microsoft', title: 'Product Manager', time: '2 hours ago', read: true },
  { id: 3, company: 'Amazon', title: 'Frontend Developer', time: '5 hours ago', read: false },
  { id: 4, company: 'Apple', title: 'DevOps Engineer', time: '1 day ago', read: true },
  { id: 5, company: 'Meta', title: 'UX Designer', time: '2 days ago', read: true },
]

export default function DashboardPage() {
  const stats = {
    totalCompanies: 12,
    totalJobs: 156,
    notificationsToday: 8,
    responseRate: '68%',
  }

  return (
    <div className="min-h-screen bg-gray-50 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's your job tracking overview.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4 mr-2" />
              Add Company
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Companies Tracking</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.totalCompanies}</h3>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Building className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <Progress value={75} className="mt-4" />
              <p className="text-xs text-gray-500 mt-2">5 of 50 slots used</p>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Total Jobs Tracked</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.totalJobs}</h3>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">+12% from last week</p>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Notifications Today</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.notificationsToday}</h3>
                </div>
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Bell className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">2 unread notifications</p>
            </CardContent>
          </Card>

          <Card className="w-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">Avg. Response Rate</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2">{stats.responseRate}</h3>
                </div>
                <div className="p-3 bg-orange-100 rounded-lg">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">Based on community data</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="companies" className="space-y-8">
          <div className="flex justify-center">
            <TabsList className="grid grid-cols-4 w-full max-w-md">
              <TabsTrigger value="companies">Companies</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
          </div>

          {/* Companies Tab */}
          <TabsContent value="companies" className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search companies..." 
                  className="pl-10 w-full"
                />
              </div>
              <div className="flex items-center gap-2">
                <Select>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="paused">Paused</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon" className="border-gray-300">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <Card className="w-full overflow-x-auto">
              <CardHeader>
                <CardTitle className="text-gray-900">Tracked Companies</CardTitle>
                <CardDescription className="text-gray-600">Manage your company tracking list</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-gray-700">Company</TableHead>
                      <TableHead className="text-gray-700">Jobs Tracked</TableHead>
                      <TableHead className="text-gray-700">Last Job Posted</TableHead>
                      <TableHead className="text-gray-700">Status</TableHead>
                      <TableHead className="text-right text-gray-700">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockCompanies.map((company) => (
                      <TableRow key={company.id}>
                        <TableCell className="font-medium text-gray-900">{company.name}</TableCell>
                        <TableCell className="text-gray-700">{company.jobsTracked}</TableCell>
                        <TableCell className="text-gray-700">{company.lastJob}</TableCell>
                        <TableCell>
                          <Badge className={
                            company.status === 'active' 
                              ? "bg-green-100 text-green-800 hover:bg-green-100" 
                              : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                          }>
                            {company.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                            <Button variant="ghost" size="sm" className="text-gray-700 hover:bg-gray-100">
                              Pause
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-4">
            <Card className="w-full">
              <CardHeader>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <CardTitle className="text-gray-900">Recent Notifications</CardTitle>
                    <CardDescription className="text-gray-600">Your latest job alerts</CardDescription>
                  </div>
                  <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50">
                    Mark all as read
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-lg border ${
                        notification.read ? 'bg-white' : 'bg-blue-50'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-2 bg-blue-100 rounded-lg">
                          <Building className="h-4 w-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold text-gray-900">{notification.company}</h4>
                            {!notification.read && (
                              <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
                                New
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mt-1">
                            {notification.title}
                          </p>
                          <p className="text-xs text-gray-500 mt-2">
                            {notification.time}
                          </p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" className="mt-2 sm:mt-0 text-blue-600 hover:bg-blue-50">
                        View Job
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card className="w-full">
              <CardHeader>
                <CardTitle className="text-gray-900">Tracking Analytics</CardTitle>
                <CardDescription className="text-gray-600">Insights from your job tracking</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80 flex items-center justify-center border border-gray-200 rounded-lg bg-gray-50">
                  <p className="text-gray-500">Analytics charts will be displayed here</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}