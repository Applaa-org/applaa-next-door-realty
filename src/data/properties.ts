export interface Property {
  id: string;
  title: string;
  price: number;
  priceType: 'sale' | 'rent';
  location: string;
  postcode: string;
  bedrooms: number;
  bathrooms: number;
  propertyType: 'house' | 'flat' | 'apartment' | 'bungalow' | 'terrace';
  description: string;
  images: string[];
  features: string[];
  sqft: number;
  status: 'available' | 'sold' | 'under_offer';
  createdAt: string;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Luxury 3-Bedroom Apartment in Central London',
    price: 850000,
    priceType: 'sale',
    location: 'Westminster, London',
    postcode: 'SW1A 1AA',
    bedrooms: 3,
    bathrooms: 2,
    propertyType: 'apartment',
    description: 'Stunning modern apartment with panoramic views of London skyline. Features high-end finishes, open-plan living, and premium amenities including concierge service and gym access.',
    images: ['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2'],
    features: ['Concierge Service', 'Gym Access', 'Panoramic Views', 'High-end Finishes', 'Secure Parking'],
    sqft: 1200,
    status: 'available',
    createdAt: '2024-01-15'
  },
  {
    id: '2',
    title: 'Charming Victorian Terrace House',
    price: 675000,
    priceType: 'sale',
    location: 'Clapham, London',
    postcode: 'SW4 7SS',
    bedrooms: 4,
    bathrooms: 2,
    propertyType: 'terrace',
    description: 'Beautifully restored Victorian terrace with original period features, modern kitchen extension, and private garden. Perfect for families seeking character and convenience.',
    images: ['https://picsum.photos/800/600?random=3', 'https://picsum.photos/800/600?random=4'],
    features: ['Period Features', 'Modern Kitchen', 'Private Garden', 'Original Fireplaces', 'High Ceilings'],
    sqft: 1450,
    status: 'available',
    createdAt: '2024-01-10'
  },
  {
    id: '3',
    title: 'Modern 2-Bedroom Flat with River Views',
    price: 2200,
    priceType: 'rent',
    location: 'Canary Wharf, London',
    postcode: 'E14 5AB',
    bedrooms: 2,
    bathrooms: 1,
    propertyType: 'flat',
    description: 'Contemporary riverside apartment with floor-to-ceiling windows and stunning Thames views. Includes access to resident facilities and 24-hour concierge.',
    images: ['https://picsum.photos/800/600?random=5', 'https://picsum.photos/800/600?random=6'],
    features: ['River Views', 'Concierge', 'Resident Gym', 'Balcony', 'Modern Appliances'],
    sqft: 850,
    status: 'available',
    createdAt: '2024-01-12'
  },
  {
    id: '4',
    title: 'Detached Family Home with Large Garden',
    price: 1250000,
    priceType: 'sale',
    location: 'Richmond, London',
    postcode: 'TW10 6AA',
    bedrooms: 5,
    bathrooms: 3,
    propertyType: 'house',
    description: 'Exceptional detached family home set in prestigious Richmond location. Features expansive living spaces, mature garden, and excellent school catchment area.',
    images: ['https://picsum.photos/800/600?random=7', 'https://picsum.photos/800/600?random=8'],
    features: ['Large Garden', 'Garage', 'Excellent Schools', 'Quiet Location', 'Period Features'],
    sqft: 2800,
    status: 'available',
    createdAt: '2024-01-08'
  },
  {
    id: '5',
    title: 'Studio Apartment in Prime Location',
    price: 1200,
    priceType: 'rent',
    location: 'Kensington, London',
    postcode: 'W8 5TT',
    bedrooms: 1,
    bathrooms: 1,
    propertyType: 'flat',
    description: 'Stylish studio apartment in prestigious Kensington area. Recently refurbished with modern amenities and excellent transport links.',
    images: ['https://picsum.photos/800/600?random=9', 'https://picsum.photos/800/600?random=10'],
    features: ['Recently Refurbished', 'Excellent Transport', 'Modern Kitchen', 'Furnished', 'Utility Bills Included'],
    sqft: 350,
    status: 'available',
    createdAt: '2024-01-14'
  },
  {
    id: '6',
    title: 'Bungalow with Development Potential',
    price: 485000,
    priceType: 'sale',
    location: 'Sutton, London',
    postcode: 'SM1 2AA',
    bedrooms: 3,
    bathrooms: 1,
    propertyType: 'bungalow',
    description: 'Rare opportunity to acquire a detached bungalow on generous plot with potential for extension or development, subject to planning permission.',
    images: ['https://picsum.photos/800/600?random=11', 'https://picsum.photos/800/600?random=12'],
    features: ['Development Potential', 'Large Plot', 'Detached', 'Quiet Location', 'Off-street Parking'],
    sqft: 1100,
    status: 'available',
    createdAt: '2024-01-11'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    location: 'Clapham',
    rating: 5,
    comment: 'Next Door Realty made selling our home a breeze. Their professional approach and market knowledge resulted in a quick sale at an excellent price.',
    date: '2024-01-15',
    property: 'Victorian Terrace'
  },
  {
    id: '2',
    name: 'Michael Chen',
    location: 'Canary Wharf',
    rating: 5,
    comment: 'Outstanding service from start to finish. The team was responsive, professional, and helped us find the perfect rental property within days.',
    date: '2024-01-10',
    property: 'Riverside Apartment'
  },
  {
    id: '3',
    name: 'Emma Thompson',
    location: 'Richmond',
    rating: 5,
    comment: 'I cannot recommend Next Door Realty highly enough. Their attention to detail and customer service is exceptional.',
    date: '2024-01-08',
    property: 'Family Home'
  },
  {
    id: '4',
    name: 'David Wilson',
    location: 'Westminster',
    rating: 5,
    comment: 'Professional, efficient, and friendly. They handled everything from viewings to completion with great expertise.',
    date: '2024-01-12',
    property: 'Luxury Apartment'
  }
];