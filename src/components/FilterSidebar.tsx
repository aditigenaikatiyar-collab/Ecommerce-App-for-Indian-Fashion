import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Separator } from './ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { ChevronDown } from 'lucide-react';

interface FilterSidebarProps {
  selectedCategories: string[];
  onCategoryChange: (category: string) => void;
  selectedSizes: string[];
  onSizeChange: (size: string) => void;
  priceRange: [number, number];
  onPriceChange: (value: [number, number]) => void;
  selectedOccasions: string[];
  onOccasionChange: (occasion: string) => void;
}

export function FilterSidebar({
  selectedCategories,
  onCategoryChange,
  selectedSizes,
  onSizeChange,
  priceRange,
  onPriceChange,
  selectedOccasions,
  onOccasionChange,
}: FilterSidebarProps) {
  const categories = ['Blouses', 'Suits', 'Sarees', 'Lehengas', 'Kurtis'];
  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const occasions = ['Wedding', 'Party', 'Casual', 'Festival', 'Office'];

  return (
    <div className="w-64 bg-white p-4 border-r h-fit sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h3>Filters</h3>
        <button className="text-pink-600 text-sm">Clear All</button>
      </div>

      <Separator className="mb-4" />

      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full mb-3">
          <span>Categories</span>
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3 mb-6">
            {categories.map((category) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={category}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => onCategoryChange(category)}
                />
                <Label htmlFor={category} className="cursor-pointer">
                  {category}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator className="mb-4" />

      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full mb-3">
          <span>Price Range</span>
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm">₹{priceRange[0]}</span>
              <span className="text-sm">₹{priceRange[1]}</span>
            </div>
            <Slider
              min={0}
              max={15000}
              step={100}
              value={priceRange}
              onValueChange={(value) => onPriceChange(value as [number, number])}
              className="mb-2"
            />
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator className="mb-4" />

      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full mb-3">
          <span>Size</span>
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => onSizeChange(size)}
                className={`border rounded px-3 py-2 text-sm ${
                  selectedSizes.includes(size)
                    ? 'border-pink-600 bg-pink-50 text-pink-600'
                    : 'border-gray-300 hover:border-pink-600'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Separator className="mb-4" />

      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full mb-3">
          <span>Occasion</span>
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="space-y-3">
            {occasions.map((occasion) => (
              <div key={occasion} className="flex items-center space-x-2">
                <Checkbox
                  id={occasion}
                  checked={selectedOccasions.includes(occasion)}
                  onCheckedChange={() => onOccasionChange(occasion)}
                />
                <Label htmlFor={occasion} className="cursor-pointer">
                  {occasion}
                </Label>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
