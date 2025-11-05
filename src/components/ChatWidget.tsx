import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Welcome to Prachi Boutique 👋 How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    if (userInput.includes('price') || userInput.includes('cost')) {
      return 'Our products range from ₹799 to ₹14,999. You can use the price filter on our catalog page to find items within your budget. What specific item are you looking for?';
    }
    if (userInput.includes('size') || userInput.includes('measurement')) {
      return 'We offer sizes from XS to XXL for most products. Each product page has detailed size charts. Would you like help with measurements for a specific item?';
    }
    if (userInput.includes('delivery') || userInput.includes('shipping')) {
      return 'We offer free delivery on orders above ₹999! Standard delivery takes 5-7 business days. Express delivery is available for an additional charge. Where would you like to ship?';
    }
    if (userInput.includes('return') || userInput.includes('exchange')) {
      return 'We have a 7-day easy return and exchange policy. Items must be unused with tags intact. Would you like to know more about our return process?';
    }
    if (userInput.includes('custom') || userInput.includes('design') || userInput.includes('upload')) {
      return 'Yes! We offer custom design services for blouses, suits, and all ethnic wear. Click the "Custom Design" button in the header to upload your design images and share your requirements. Our design team will contact you within 24 hours with pricing and timeline!';
    }
    if (userInput.includes('blouse')) {
      return 'We have a beautiful collection of blouses - Silk, Velvet, Designer, and Cotton varieties starting from ₹999. Would you like me to show you our bestsellers?';
    }
    if (userInput.includes('suit')) {
      return 'Our suit collection includes Salwar Suits, Anarkali Suits, Palazzo Suits, and Sharara Suits. Prices range from ₹1,999 to ₹6,999. What style are you interested in?';
    }
    if (userInput.includes('saree') || userInput.includes('sari')) {
      return 'We offer Banarasi Silk, Georgette, and Bandhani sarees perfect for weddings and festivals. Prices start from ₹1,599. Would you like to see our collection?';
    }
    if (userInput.includes('lehenga')) {
      return 'Our lehenga collection includes bridal and party wear options with beautiful embroidery. Prices range from ₹5,999 to ₹14,999. Are you looking for a bridal lehenga or party wear?';
    }
    if (userInput.includes('hello') || userInput.includes('hi')) {
      return 'Hello! How can I assist you with your shopping today? Feel free to ask about our products, pricing, sizes, or delivery options!';
    }
    if (userInput.includes('thank')) {
      return 'You\'re welcome! Is there anything else I can help you with? Happy shopping! 😊';
    }
    
    return 'Thank you for your message! Our team is here to help. You can ask about:\n• Product details and pricing\n• Size and measurements\n• Delivery and shipping\n• Returns and exchanges\n• Custom designs\n\nWhat would you like to know?';
  };

  const quickQuestions = [
    'What are your price ranges?',
    'How do I upload my design?',
    'Delivery options?',
    'Size guide',
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 bg-pink-600 text-white rounded-xl px-6 py-4 shadow-2xl hover:bg-pink-700 transition-all hover:scale-105 border-2 border-pink-700 flex items-center gap-3"
      >
        <MessageCircle className="w-8 h-8" />
        <div className="text-left">
          <div className="text-lg">Chat with Us</div>
          <div className="text-xs text-pink-100">We're online!</div>
        </div>
        <span className="absolute -top-2 -right-2 bg-green-500 w-5 h-5 rounded-full border-3 border-white animate-pulse"></span>
      </button>
    );
  }

  return (
    <>
      {/* Background Overlay */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Chat Box */}
      <div
        className={`fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-white shadow-2xl border-4 border-pink-600 transition-all flex flex-col ${
          isMinimized ? 'w-96 h-20 rounded-lg' : 'w-full max-w-3xl h-[85vh] max-h-[750px] rounded-2xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-600 to-pink-700 text-white p-6 rounded-t-xl flex items-center justify-between border-b-4 border-pink-800 flex-shrink-0">
          <div className="flex items-center gap-4">
            <Avatar className="w-14 h-14 border-3 border-white">
              <AvatarFallback className="bg-pink-800 text-white text-xl">PB</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-white text-2xl">Prachi Boutique Support</h3>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></span>
                <p className="text-sm text-pink-100">Online • Typically replies instantly</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-pink-800 h-10 w-10"
              onClick={() => setIsMinimized(!isMinimized)}
            >
              <Minimize2 className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-pink-800 h-10 w-10"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
              <ScrollArea className="h-full p-6">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl p-4 shadow-md ${
                          message.sender === 'user'
                            ? 'bg-pink-600 text-white'
                            : 'bg-white text-gray-900 border-2 border-gray-200'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender === 'user' ? 'text-pink-100' : 'text-gray-500'
                          }`}
                        >
                          {message.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Questions */}
                {messages.length <= 2 && (
                  <div className="mt-6 space-y-3">
                    <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
                    <div className="grid grid-cols-2 gap-3">
                      {quickQuestions.map((question, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setInputValue(question);
                            setTimeout(() => handleSendMessage(), 100);
                          }}
                          className="text-left text-sm p-4 rounded-xl bg-white border-2 border-pink-200 hover:border-pink-600 hover:bg-pink-50 transition-all shadow-sm hover:shadow-md"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </ScrollArea>
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t-2 border-gray-200 rounded-b-xl flex-shrink-0">
              <div className="flex gap-3">
                <Input
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="flex-1 h-12 text-base rounded-xl border-2 border-gray-300 focus:border-pink-600"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-pink-600 hover:bg-pink-700 h-12 px-6 rounded-xl"
                  size="icon"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
