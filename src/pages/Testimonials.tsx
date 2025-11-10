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