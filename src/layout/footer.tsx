import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Briefcase, Github, Linkedin, Twitter } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t bg-gray-50 w-full">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 justify-center md:justify-start">
              <Briefcase className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">JobNoti</span>
            </Link>
            <p className="text-sm text-gray-600 text-center md:text-left">
              Get instant notifications for new job postings from your favorite companies.
            </p>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold mb-4 text-gray-900">Product</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/features" className="hover:text-blue-600">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-blue-600">Pricing</Link></li>
              <li><Link to="/companies" className="hover:text-blue-600">Companies</Link></li>
              <li><Link to="/api" className="hover:text-blue-600">API</Link></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold mb-4 text-gray-900">Company</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li><Link to="/about" className="hover:text-blue-600">About</Link></li>
              <li><Link to="/blog" className="hover:text-blue-600">Blog</Link></li>
              <li><Link to="/careers" className="hover:text-blue-600">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h3 className="font-semibold mb-4 text-gray-900">Stay Updated</h3>
            <p className="text-sm text-gray-600 mb-4">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 max-w-xs mx-auto md:mx-0">
              <Input 
                placeholder="Enter your email" 
                className="flex-1"
              />
              <Button className="bg-blue-600 hover:bg-blue-700">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} JobNoti. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}