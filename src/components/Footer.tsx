import { Link } from '@tanstack/react-router';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import { MadeWithApplaa } from '@/components/made-with-applaa';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">NDR</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Next Door Realty</h3>
                <p className="text-sm text-gray-300">Estate & Letting Agents</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm">
              Your trusted partner for buying, selling, and renting properties across London and the UK.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="text-gray-300 hover:text-yellow-500 transition-colors">Home</Link></li>
              <li><Link to="/properties" className="text-gray-300 hover:text-yellow-500 transition-colors">Properties</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-yellow-500 transition-colors">About Us</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-yellow-500 transition-colors">Testimonials</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-yellow-500 transition-colors">Contact</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-300 hover:text-yellow-500 transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">Property Sales</li>
              <li className="text-gray-300">Property Lettings</li>
              <li className="text-gray-300">Property Management</li>
              <li className="text-gray-300">Free Valuations</li>
              <li className="text-gray-300">Mortgage Advice</li>
              <li className="text-gray-300">Legal Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p>123 High Street</p>
                  <p>London, SW1A 1AA</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                <p>020 7946 0958</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-yellow-500 flex-shrink-0" />
                <p>info@nextdoorrealty.co.uk</p>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Mon-Fri: 9:00 AM - 6:00 PM</p>
                  <p>Sat: 9:00 AM - 4:00 PM</p>
                  <p>Sun: 10:00 AM - 2:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-300">
              © 2024 Next Door Realty. All rights reserved. | Company Registration: 12345678
            </p>
            <MadeWithApplaa />
          </div>
        </div>
      </div>
    </footer>
  );
}