import { useState, useRef } from 'react';
import { X, Upload, Image as ImageIcon, Trash2, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface CustomDesignUploadProps {
  onClose: () => void;
}

interface UploadedImage {
  id: string;
  url: string;
  file: File;
}

export function CustomDesignUpload({ onClose }: CustomDesignUploadProps) {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [category, setCategory] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [description, setDescription] = useState('');
  const [preferredFabric, setPreferredFabric] = useState('');
  const [occasion, setOccasion] = useState('');
  const [budget, setBudget] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newImages: UploadedImage[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const url = URL.createObjectURL(file);
        newImages.push({
          id: Date.now().toString() + i,
          url,
          file,
        });
      }
    }

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const image = prev.find((img) => img.id === id);
      if (image) {
        URL.revokeObjectURL(image.url);
      }
      return prev.filter((img) => img.id !== id);
    });
  };

  const handleSubmit = () => {
    if (images.length === 0) {
      toast.error('Please upload at least one design image');
      return;
    }
    if (!category || !name || !phone || !description) {
      toast.error('Please fill in all required fields');
      return;
    }

    // In a real app, this would upload to a server
    toast.success('Your custom design request has been submitted! Our team will contact you within 24 hours.');
    
    // Reset form
    setImages([]);
    setCategory('');
    setName('');
    setPhone('');
    setEmail('');
    setDescription('');
    setPreferredFabric('');
    setOccasion('');
    setBudget('');
    
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between z-10">
          <div>
            <h2>Custom Design Request</h2>
            <p className="text-sm text-gray-600">Upload your design inspiration and we'll create it for you</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Image Upload Section */}
          <div>
            <Label>Upload Design Images *</Label>
            <p className="text-sm text-gray-500 mb-3">
              Upload images of designs you like or reference images for your custom piece
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              {images.map((image) => (
                <div key={image.id} className="relative group aspect-square">
                  <img
                    src={image.url}
                    alt="Design"
                    className="w-full h-full object-cover rounded-lg border-2 border-gray-200"
                  />
                  <button
                    onClick={() => handleRemoveImage(image.id)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              
              {images.length < 8 && (
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-pink-600 hover:bg-pink-50 transition-colors"
                >
                  <Upload className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Add Image</span>
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileSelect}
              className="hidden"
            />

            <p className="text-xs text-gray-500">
              You can upload up to 8 images. Supported formats: JPG, PNG, WEBP
            </p>
          </div>

          {/* Form Fields */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category">Category *</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="blouse">Blouse</SelectItem>
                  <SelectItem value="suit">Suit (Salwar/Anarkali/Palazzo)</SelectItem>
                  <SelectItem value="lehenga">Lehenga</SelectItem>
                  <SelectItem value="saree">Saree Blouse</SelectItem>
                  <SelectItem value="kurti">Kurti</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="occasion">Occasion</Label>
              <Select value={occasion} onValueChange={setOccasion}>
                <SelectTrigger id="occasion">
                  <SelectValue placeholder="Select occasion" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="wedding">Wedding</SelectItem>
                  <SelectItem value="party">Party</SelectItem>
                  <SelectItem value="festival">Festival</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="office">Office</SelectItem>
                  <SelectItem value="engagement">Engagement</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="name">Your Name *</Label>
              <Input
                id="name"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="budget">Budget Range</Label>
              <Select value={budget} onValueChange={setBudget}>
                <SelectTrigger id="budget">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-2000">Under ₹2,000</SelectItem>
                  <SelectItem value="2000-5000">₹2,000 - ₹5,000</SelectItem>
                  <SelectItem value="5000-10000">₹5,000 - ₹10,000</SelectItem>
                  <SelectItem value="10000-20000">₹10,000 - ₹20,000</SelectItem>
                  <SelectItem value="above-20000">Above ₹20,000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="fabric">Preferred Fabric</Label>
              <Input
                id="fabric"
                placeholder="e.g., Silk, Cotton, Georgette, Velvet"
                value={preferredFabric}
                onChange={(e) => setPreferredFabric(e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <Label htmlFor="description">Design Description *</Label>
              <Textarea
                id="description"
                placeholder="Describe the design you want, including colors, embroidery style, neckline, sleeves, etc."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
              />
              <p className="text-xs text-gray-500 mt-1">
                Please provide as much detail as possible about your design requirements
              </p>
            </div>
          </div>

          {/* Info Box */}
          <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
            <h4 className="text-pink-900 mb-2">How it works:</h4>
            <ul className="text-sm text-pink-800 space-y-1">
              <li>• Upload reference images or design inspirations</li>
              <li>• Our design team will review your request within 24 hours</li>
              <li>• We'll contact you with design suggestions and pricing</li>
              <li>• Once approved, we'll create your custom piece in 7-15 days</li>
              <li>• Free alterations available for perfect fit</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4 border-t">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-pink-600 hover:bg-pink-700"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Request
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
