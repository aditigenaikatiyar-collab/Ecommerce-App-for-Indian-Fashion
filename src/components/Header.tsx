import { Search, Heart, ShoppingBag, User, Menu, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface HeaderProps {
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
  onCartClick: () => void;
  onWishlistClick: () => void;
  onCustomDesignClick: () => void;
}

export function Header({ onSearchChange, cartCount, wishlistCount, onCartClick, onWishlistClick, onCustomDesignClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <h1 className="text-pink-600">
                Prachi Boutique
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">Ethnic Fashion & Designer Wear</p>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#" className="hover:text-pink-600">Women</a>
              <a href="#" className="hover:text-pink-600">Blouses</a>
              <a href="#" className="hover:text-pink-600">Suits</a>
              <a href="#" className="hover:text-pink-600">Sarees</a>
              <a href="#" className="hover:text-pink-600">Lehengas</a>
            </nav>
          </div>
          
          <div className="flex items-center gap-4 flex-1 max-w-md mx-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search for products, brands and more"
                className="pl-10"
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button 
              onClick={onCustomDesignClick}
              className="bg-pink-600 hover:bg-pink-700 hidden lg:flex"
              size="sm"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Custom Design
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={onWishlistClick}>
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Button>
            <Button variant="ghost" size="icon" className="relative" onClick={onCartClick}>
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>
            <Button 
              onClick={onCustomDesignClick}
              variant="ghost" 
              size="icon" 
              className="lg:hidden"
            >
              <Sparkles className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
