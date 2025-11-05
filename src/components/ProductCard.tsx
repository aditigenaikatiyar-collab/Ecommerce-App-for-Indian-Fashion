import { Heart, Star } from 'lucide-react';
import { Product } from '../types/product';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  onWishlistToggle: (productId: string) => void;
  isWishlisted: boolean;
  onClick: () => void;
}

export function ProductCard({ product, onWishlistToggle, isWishlisted, onClick }: ProductCardProps) {
  return (
    <div className="group cursor-pointer" onClick={onClick}>
      <div className="relative overflow-hidden rounded-lg bg-gray-100 aspect-[3/4]">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product.discount && (
          <div className="absolute top-2 left-2 bg-pink-600 text-white px-2 py-1 rounded text-sm">
            {product.discount}% OFF
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          className={`absolute top-2 right-2 bg-white hover:bg-white ${
            isWishlisted ? 'text-pink-600' : 'text-gray-600'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            onWishlistToggle(product.id);
          }}
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </Button>
      </div>
      <div className="mt-3">
        <div className="flex items-center gap-1 mb-1">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm">{product.rating}</span>
          </div>
          <span className="text-sm text-gray-500">({product.reviews})</span>
        </div>
        <h3 className="line-clamp-1">{product.name}</h3>
        <p className="text-sm text-gray-600 line-clamp-1">{product.fabric}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-pink-600">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-gray-400 line-through text-sm">₹{product.originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}
