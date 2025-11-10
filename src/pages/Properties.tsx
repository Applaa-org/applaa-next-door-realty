import { useState, useMemo } from 'react';
import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { MapPin, Bed, Bath, Square, Filter, Search, Grid, List } from 'lucide-react';
import { properties, Property } from '@/data/properties';
import { cn } from '@/lib/utils';

export default function Properties() {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState('all');
  const [propertyType, setPropertyType] = useState('all');
  const [priceType, setPriceType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesPriceRange = priceRange === 'all' || 
        (priceRange === 'under-500k' && property.price < 500000) ||
        (priceRange === '500k-1m' && property.price >= 500000 && property.price <= 1000000) ||
        (priceRange === 'over-1m' && property.price > 1000000) ||
        (priceRange === 'under-2k' && property.price < 2000) ||
        (priceRange === '2k-5k' && property.price >= 2000 && property.price <= 5000) ||
        (priceRange === 'over-5k' && property.price > 5000);

      const matchesPropertyType = propertyType === 'all' || property.propertyType === propertyType;
      const matchesPriceType = priceType === 'all' || property.priceType === priceType;

      return matchesSearch && matchesPriceRange && matchesPropertyType && matchesPriceType;
    });
  }, [searchTerm, priceRange, propertyType, priceType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Property Listings
          </h1>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto">
            Discover our extensive portfolio of premium properties across London and the UK
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search by location, property type, or keywords..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={priceType} onValueChange={setPriceType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sale/Rent" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="sale">For Sale</SelectItem>
                  <SelectItem value="rent">To Let</SelectItem>
                </SelectContent>
              </Select>

              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Property Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="house">House</SelectItem>
                  <SelectItem value="flat">Flat</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="terrace">Terrace</SelectItem>
                  <SelectItem value="bungalow">Bungalow</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  {priceType === 'rent' ? (
                    <>
                      <SelectItem value="under-2k">Under £2,000</SelectItem>
                      <SelectItem value="2k-5k">£2,000 - £5,000</SelectItem>
                      <SelectItem value="over-5k">Over £5,000</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="under-500k">Under £500,000</SelectItem>
                      <SelectItem value="500k-1m">£500,000 - £1,000,000</SelectItem>
                      <SelectItem value="over-1m">Over £1,000,000</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">View:</span>
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="p-2"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="p-2"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredProperties.length} of {properties.length} properties
          </div>
        </div>
      </section>

      {/* Properties Grid/List */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No properties found matching your criteria.</p>
              <p className="text-gray-500 mt-2">Try adjusting your search filters.</p>
            </div>
          ) : (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid' 
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
                : "grid-cols-1"
            )}>
              {filteredProperties.map((property) => (
                <Card key={property.id} className={cn(
                  "overflow-hidden hover:shadow-xl transition-shadow duration-300",
                  viewMode === 'list' && "flex"
                )}>
                  <div className={cn(
                    "relative",
                    viewMode === 'list' && "w-48 flex-shrink-0"
                  )}>
                    <img 
                      src={property.images[0]} 
                      alt={property.title}
                      className={cn(
                        "w-full object-cover",
                        viewMode === 'grid' ? "h-48" : "h-full"
                      )}
                    />
                    <div className="absolute top-4 left-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold text-white",
                        property.priceType === 'sale' ? 'bg-green-600' : 'bg-blue-600'
                      )}>
                        {property.priceType === 'sale' ? 'For Sale' : 'To Let'}
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-500 text-white">
                        {property.status === 'available' ? 'Available' : 'Under Offer'}
                      </span>
                    </div>
                  </div>
                  <CardHeader className={cn(viewMode === 'list' && 'flex-1')}>
                    <CardTitle className="text-lg text-blue-900">{property.title}</CardTitle>
                    <CardDescription className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      {property.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className={cn(viewMode === 'list' && 'flex-1')}>
                    <div className="text-2xl font-bold text-blue-900 mb-4">
                      £{property.price.toLocaleString()}
                      {property.priceType === 'rent' && (
                        <span className="text-sm text-gray-600 font-normal">/month</span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Bed className="w-4 h-4 mr-1" />
                        {property.bedrooms} beds
                      </div>
                      <div className="flex items-center">
                        <Bath className="w-4 h-4 mr-1" />
                        {property.bathrooms} baths
                      </div>
                      <div className="flex items-center">
                        <Square className="w-4 h-4 mr-1" />
                        {property.sqft} sqft
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {property.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {property.features.slice(0, 3).map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-900 to-blue-800 hover:from-blue-800 hover:to-blue-700 text-white" asChild>
                      <Link to={"/properties/" + property.id}>
                        View Details
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Let us know your requirements and we'll help you find the perfect property
          </p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-8 py-6 text-lg"
            asChild
          >
            <Link to="/contact">
              Contact Our Team
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}