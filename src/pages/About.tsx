import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Award, Users, Home, Shield, TrendingUp, Clock } from 'lucide-react';

export default function About() {
  const teamMembers = [
    {
      id: '1',
      name: 'James Mitchell',
      role: 'Managing Director',
      image: 'https://picsum.photos/300/300?random=1',
      experience: '15+ years',
      specialty: 'Residential Sales & Lettings'
    },
    {
      id: '2',
      name: 'Sarah Thompson',
      role: 'Sales Manager',
      image: 'https://picsum.photos/300/300?random=2',
      experience: '12+ years',
      specialty: 'Premium Properties'
    },
    {
      id: '3',
      name: 'David Wilson',
      role: 'Lettings Manager',
      image: 'https://picsum.photos/300/300?random=3',
      experience: '10+ years',
      specialty: 'Rental Market'
    }
  ];

  const achievements = [
    { icon: Award, title: 'Award Winning', description: 'Multiple industry awards for excellence' },
    { icon: Users, title: 'Trusted by Thousands', description: 'Over 5,000 satisfied clients' },
    { icon: Home, title: 'Local Expertise', description: 'Deep knowledge of London property market' },
    { icon: Shield, title: 'Fully Regulated', description: 'Trading Standards approved agents' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About Next Door Realty
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Your trusted estate and letting agents with over 15 years of experience in the UK property market
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Founded in 2009, Next Door Realty has grown from a small local estate agency to one of London's most respected property specialists. Our commitment to exceptional service and deep market knowledge has helped thousands of clients achieve their property dreams.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We believe that buying, selling, or renting a property should be an exciting and stress-free experience. Our team of experienced professionals combines local expertise with innovative technology to deliver results that exceed expectations.
              </p>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">5000+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">98%</div>
                  <div className="text-sm text-gray-600">Success Rate</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-yellow-100 rounded-lg p-8 text-center">
              <div className="text-6xl mb-4">🏡</div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed">
                To provide honest, professional, and personalized property services that help our clients make informed decisions and achieve their property goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="text-center p-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">Meet Our Expert Team</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our experienced team of property professionals is dedicated to providing exceptional service and expert guidance throughout your property journey.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.id} className="text-center overflow-hidden hover:shadow-xl transition-shadow">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-blue-900 mb-1">{member.name}</h3>
                  <p className="text-yellow-600 font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-2">{member.experience} experience</p>
                  <p className="text-gray-600 text-sm">{member.specialty}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Next Door Realty?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Market Leading Results</h3>
              <p className="text-gray-300">
                We consistently achieve above-market prices for sellers and find great deals for buyers and tenants.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">24/7 Service</h3>
              <p className="text-gray-300">
                We understand that property decisions are important, which is why we're available around the clock.
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Personalised Service</h3>
              <p className="text-gray-300">
                Every client receives dedicated attention and a tailored approach to meet their specific property needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Get in touch with our friendly team today to discuss your property needs
          </p>
          <Button 
            size="lg"
            className="bg-white text-yellow-600 hover:bg-gray-100 px-8 py-6 text-lg"
            asChild
          >
            <Link to="/contact">
              Contact Us Today
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}