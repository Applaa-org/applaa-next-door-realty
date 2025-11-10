import { useState, useEffect } from 'react';
import { X, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isVisible || !isMobile) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 z-40 md:hidden">
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 rounded-lg shadow-xl p-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Calendar className="w-5 h-5 text-yellow-500" />
          <div>
            <p className="text-white font-semibold text-sm">Ready to view?</p>
            <p className="text-gray-300 text-xs">Book your viewing today</p>
          </div>
        </div>
        <Button
          size="sm"
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white text-sm"
          asChild
        >
          <Link to="/contact">Book Now</Link>
        </Button>
        <button
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 bg-white rounded-full p-1 shadow-lg"
        >
          <X className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </div>
  );
}