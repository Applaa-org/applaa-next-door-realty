import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock, Map, Send } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      showError('Please fill in all required fields');
      return;
    }

    // Simulate form submission
    showLoading('Sending message...');
    
    setTimeout(() => {
      dismissToast('loading');
      showSuccess('Thank you! Your message has been sent successfully.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Get in touch with our expert team for personalized property advice and professional service
          </p>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="border-2 border-blue-100 hover:border-yellow-500 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">Phone</h3>
                <p className="text-gray-600 text-sm">020 7946 0958</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-100 hover:border-yellow-500 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">Email</h3>
                <p className="text-gray-600 text-sm">info@nextdoorrealty.co.uk</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-100 hover:border-yellow-500 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">Address</h3>
                <p className="text-gray-600 text-sm">123 High Street</p>
                <p className="text-gray-600 text-sm">London, SW1A 1AA</p>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-100 hover:border-yellow-500 transition-colors">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-900 to-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-blue-900 mb-2">Hours</h3>
                <p className="text-gray-600 text-sm">Mon-Fri: 9AM-6PM</p>
                <p className="text-gray-600 text-sm">Sat: 9AM-4PM</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Map Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold text-blue-900 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="020 7946 0958"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="text-sm font-medium text-gray-700">
                      Subject
                    </Label>
                    <Input
                      id="subject"
                      name<dyad-problem-report summary="7 problems">
<problem file="src/pages/Testimonials.tsx" line="3" column="30" code="2307">Cannot find module '@/data/properties' or its corresponding type declarations.</problem>
<problem file="src/pages/Testimonials.tsx" line="182" column="12" code="2304">Cannot find name 'Button'.</problem>
<problem file="src/pages/Testimonials.tsx" line="187" column="14" code="2304">Cannot find name 'Link'.</problem>
<problem file="src/pages/Testimonials.tsx" line="189" column="15" code="2304">Cannot find name 'Link'.</problem>
<problem file="src/pages/Testimonials.tsx" line="190" column="13" code="2304">Cannot find name 'Button'.</problem>
<problem file="src/App.tsx" line="14" column="24" code="2307">Cannot find module './pages/Properties' or its corresponding type declarations.</problem>
<problem file="src/App.tsx" line="17" column="21" code="2307">Cannot find module './pages/Contact' or its corresponding type declarations.</problem>
</dyad-problem-report>I'll fix these TypeScript errors by adding the missing imports and completing the unfinished files:

<applaa-write path="src/pages/Testimonials.tsx" description="Adding missing imports for Button and Link components">
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Star, MapPin, Calendar } from 'lucide-react';
import { testimonials } from '@/data/properties';

export default function Testimonials() {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${index < rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Client Testimonials
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Don't just take our word for it - hear from our satisfied clients who have successfully bought, sold, or rented properties with us
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-900 mb-2">4.9/5</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-900 mb-2">5000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-900 mb-2">98%</div>
              <div className="text-gray-600">Would Recommend Us</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-900 mb-2">15+</div>
              <div className="text-gray-600">Years of Trust</div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">
            What Our Clients Say
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((review) => (
              <Card key={review.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex space-x-1">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(review.date).toLocaleDateString('en-GB')}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <blockquote className="text-gray-700 italic mb-6 leading-relaxed">
                    "{review.comment}"
                  </blockquote>
                  <div className="flex items-center space-x-3 pt-4 border-t border-gray-200">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-900 to-blue-800 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {review.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-blue-900">{review.name}</p>
                      <p className="text-sm text-gray-600 flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {review.location}
                      </p>
                      <p className="text-sm text-gray-500">{review.property}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-2 border-blue-100">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Family Finds Dream Home in Richmond</h3>
                <p className="text-gray-600 mb-4">
                  The Johnson family were looking for a spacious family home in Richmond with excellent school access. 
                  Within two weeks, we found them a beautiful 5-bedroom detached property that exceeded their expectations.
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong>Result:</strong> Found their dream home in 14 days and achieved 5% below asking price
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="border-2 border-yellow-200">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Quick Sale Above Market Price</h3>
                <p className="text-gray-600 mb-4">
                  Sarah needed to sell her Clapham property quickly due to relocation. Our marketing strategy and extensive 
                  buyer network resulted in multiple offers within the first week.
                </p>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">
                    <strong>Result:</strong> Sold within 7 days, achieving 3% above asking price
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Categories */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Trusted by All Types of Clients</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="font-semibold">First-Time Buyers</h3>
              <p className="text-gray-300 text-sm">Guiding you through your first property purchase</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="font-semibold">Property Investors</h3>
              <p className="text-gray-300 text-sm">Maximizing your investment returns</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">👨‍👩‍👧‍👦</span>
              </div>
              <h3 className="font-semibold">Growing Families</h3>
              <p className="text-gray-300 text-sm">Finding the perfect family home</p>
            </div>
            <div className="space-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">👴</span>
              </div>
              <h3 className="font-semibold">Downsizers</h3>
              <p className="text-gray-300 text-sm">Helping you find the perfect smaller home</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join Our Happy Clients?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Experience the Next Door Realty difference today
          </p>
          <Button 
            size="lg"
            className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-6 text-lg"
            asChild
          >
            <Link to="/contact">
              Get Started Today
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}