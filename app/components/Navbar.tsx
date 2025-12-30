'use client';

import { ShoppingCart, Search, MapPin, User } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2">
                            <div className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                                FoodHub
                            </div>
                        </div>

                        <div className="hidden md:flex items-center gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-orange-500" />
                            <span className="font-medium">New York, NY</span>
                        </div>
                    </div>

                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                placeholder="Search for food, restaurants..."
                                className="pl-10 text-black"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center">
                                3
                            </span>
                        </Button>

                        <Avatar className="h-9 w-9 cursor-pointer ring-2 ring-orange-500/20 hover:ring-orange-500/40 transition-all">
                            <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=John" />
                            <AvatarFallback className="bg-orange-500 text-white">
                                <User className="h-4 w-4" />
                            </AvatarFallback>
                        </Avatar>
                    </div>
                </div>
            </div>
        </nav>
    );
}

