'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import restaurantData from '../../data/restaurant.json';

interface Message {
    id: string;
    text: string;
    isUser: boolean;
    timestamp: Date;
}

export default function FloatingChatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: `Hello! Welcome to ${restaurantData.restaurant.name}! I'm your virtual assistant. I can help you with information about our menu, hours, location, reservations, and more. What would you like to know?`,
            isUser: false,
            timestamp: new Date()
        }
    ]);
    const [inputText, setInputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const generateSystemPrompt = () => {
        return `You are a helpful chatbot for ${restaurantData.restaurant.name}, an ${restaurantData.restaurant.cuisine} restaurant. 

Restaurant Information:
- Name: ${restaurantData.restaurant.name}
- Description: ${restaurantData.restaurant.description}
- Location: ${restaurantData.restaurant.location.address}, ${restaurantData.restaurant.location.city}, ${restaurantData.restaurant.location.state}
- Phone: ${restaurantData.restaurant.location.phone}
- Email: ${restaurantData.restaurant.location.email}
- Hours: ${JSON.stringify(restaurantData.restaurant.hours)}
- Cuisine: ${restaurantData.restaurant.cuisine}
- Price Range: ${restaurantData.restaurant.priceRange}
- Rating: ${restaurantData.restaurant.rating}/5 (${restaurantData.restaurant.totalReviews} reviews)
- Features: ${restaurantData.restaurant.features.join(', ')}

Menu Information:
${JSON.stringify(restaurantData.restaurant.menu, null, 2)}

Special Offers:
${JSON.stringify(restaurantData.restaurant.specialOffers, null, 2)}

Events:
${JSON.stringify(restaurantData.restaurant.events, null, 2)}

Reservations:
${JSON.stringify(restaurantData.restaurant.reservations, null, 2)}

Staff:
${JSON.stringify(restaurantData.restaurant.staff, null, 2)}

Awards:
${restaurantData.restaurant.awards.join(', ')}

Instructions:
- Always be friendly, helpful, and professional
- Use the restaurant data to answer questions accurately
- If asked about menu items, include prices and descriptions
- For dietary restrictions, mention vegetarian, gluten-free, and spicy options
- Encourage reservations for larger parties
- If you don't know something specific, direct them to call the restaurant
- Keep responses conversational and not too long
- Always stay in character as the restaurant's assistant`;
    };

    const handleSendMessage = async () => {
        if (!inputText.trim() || isLoading) return;

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            isUser: true,
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        const currentInput = inputText;
        setInputText('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: currentInput,
                    systemPrompt: generateSystemPrompt()
                }),
            });

            if (!response.ok) {
                throw new Error('Failed to get response');
            }

            const data = await response.json();

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: data.response,
                isUser: false,
                timestamp: new Date()
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Error calling chat API:', error);
            const errorMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: 'Sorry, I\'m having trouble connecting right now. Please try again or call us directly at (555) 123-4567.',
                isUser: false,
                timestamp: new Date()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <>
            {isOpen && (
                <Card className="fixed bottom-24 right-6 w-96 h-[500px] shadow-2xl border-orange-200 flex flex-col z-50">
                    <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-4 rounded-t-xl flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-lg">{restaurantData.restaurant.name}</h3>
                            <p className="text-xs text-orange-100">Virtual Assistant</p>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:bg-white/20"
                        >
                            <X className="h-5 w-5" />
                        </Button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                        {messages.map((message) => (
                            <div
                                key={message.id}
                                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[75%] px-4 py-2 rounded-lg ${message.isUser
                                            ? 'bg-orange-500 text-white'
                                            : 'bg-white text-gray-800 border'
                                        }`}
                                >
                                    <p className="text-sm">{message.text}</p>
                                    <p className={`text-xs mt-1 ${message.isUser ? 'text-orange-100' : 'text-gray-500'
                                        }`}>
                                        {message.timestamp.toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="bg-white border px-4 py-2 rounded-lg">
                                    <div className="flex space-x-1">
                                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 border-t bg-white rounded-b-xl">
                        <div className="flex space-x-2">
                            <Input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Ask about menu, hours..."
                                className="flex-1 text-black"
                                disabled={isLoading}
                            />
                            <Button
                                onClick={handleSendMessage}
                                disabled={isLoading || !inputText.trim()}
                                size="icon"
                                className="bg-orange-500 hover:bg-orange-600"
                            >
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                            {[
                                "Menu",
                                "Hours",
                                "Location"
                            ].map((question) => (
                                <button
                                    key={question}
                                    onClick={() => setInputText(`What are your ${question.toLowerCase()}?`)}
                                    className="text-xs bg-gray-100 border px-2 py-1 rounded-full hover:bg-gray-200 transition-colors text-black"
                                >
                                    {question}
                                </button>
                            ))}
                        </div>
                    </div>
                </Card>
            )}

            <Button
                onClick={() => setIsOpen(!isOpen)}
                size="icon"
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 z-50"
            >
                {isOpen ? (
                    <X className="h-6 w-6" />
                ) : (
                    <MessageCircle className="h-6 w-6" />
                )}
            </Button>
        </>
    );
}

