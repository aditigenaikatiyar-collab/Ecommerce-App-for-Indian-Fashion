import { useState } from 'react';
import { X, Star, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../types/product';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductDetailProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onWishlistToggle: (productId: string) => void;
  isWishlisted: boolean;
}

export function ProductDetail({ product, onClose, onAddToCart, onWishlistToggle, isWishlisted }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    onAddToCart(product, selectedSize, selectedColor);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-lg max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
          <h2>{product.name}</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div>
            <div className="relative rounded-lg overflow-hidden bg-gray-100 aspect-[3/4]">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.discount && (
                <div className="absolute top-4 left-4 bg-pink-600 text-white px-3 py-1 rounded">
                  {product.discount}% OFF
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="mb-4">
              <h1 className="mb-2">{product.name}</h1>
              <p className="text-gray-600 mb-4">{product.description}</p>
              
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1 bg-green-600 text-white px-2 py-1 rounded">
                  <span>{product.rating}</span>
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <span className="text-gray-600">{product.reviews} ratings</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <span className="text-pink-600">₹{product.price}</span>
                {product.originalPrice && (
                  <>
                    <span className="text-gray-400 line-through">₹{product.originalPrice}</span>
                    <span className="text-green-600">({product.discount}% OFF)</span>
                  </>
                )}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-3">Select Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`border rounded-full px-6 py-2 ${
                      selectedSize === size
                        ? 'border-pink-600 bg-pink-50 text-pink-600'
                        : 'border-gray-300 hover:border-pink-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h3 className="mb-3">Select Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`border rounded-full px-6 py-2 ${
                      selectedColor === color
                        ? 'border-pink-600 bg-pink-50 text-pink-600'
                        : 'border-gray-300 hover:border-pink-600'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <Button
                variant="outline"
                className="border-pink-600 text-pink-600 hover:bg-pink-50"
                onClick={() => onWishlistToggle(product.id)}
              >
                <Heart className={`w-5 h-5 mr-2 ${isWishlisted ? 'fill-current' : ''}`} />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </Button>
              <Button className="bg-pink-600 hover:bg-pink-700" onClick={handleAddToCart}>
                <ShoppingBag className="w-5 h-5 mr-2" />
                Add to Bag
              </Button>
            </div>

            <div className="border-t pt-6 space-y-4">
              <div>
                <h4 className="mb-2">Product Details</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p><span className="text-gray-900">Fabric:</span> {product.fabric}</p>
                  <p><span className="text-gray-900">Category:</span> {product.category}</p>
                  <p>
                    <span className="text-gray-900">Occasion:</span>{' '}
                    {product.occasion.map((occ, idx) => (
                      <Badge key={idx} variant="secondary" className="ml-1">
                        {occ}
                      </Badge>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
