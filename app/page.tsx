'use client';

import { Star, Clock, Flame, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Navbar from './components/Navbar';
import FloatingChatbot from './components/FloatingChatbot';
import restaurantData from '../data/restaurant.json';

const categories = [
  { name: 'All', icon: '🍽️' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Pasta', icon: '🍝' },
  { name: 'Appetizers', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' },
];

const foodImages = {
  pizza: [
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=400&h=300&fit=crop',
  ],
  pasta: [
    'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1611270629569-8b357165d0e4?w=400&h=300&fit=crop',
  ],
  appetizers: [
    'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1541529086526-db283c563270?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1633964913295-ceb43826e36b?w=400&h=300&fit=crop',
  ],
  mains: [
    'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1580959375944-0e8b67c32588?w=400&h=300&fit=crop',
  ],
  desserts: [
    'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
  ],
};

export default function Home() {
  const allItems = [
    ...restaurantData.restaurant.menu.pizza.map((item, i) => ({
      ...item,
      image: foodImages.pizza[i % foodImages.pizza.length],
      category: 'pizza',
    })),
    ...restaurantData.restaurant.menu.pasta.map((item, i) => ({
      ...item,
      image: foodImages.pasta[i % foodImages.pasta.length],
      category: 'pasta',
    })),
    ...restaurantData.restaurant.menu.appetizers.map((item, i) => ({
      ...item,
      image: foodImages.appetizers[i % foodImages.appetizers.length],
      category: 'appetizers',
    })),
    ...restaurantData.restaurant.menu.mains.map((item, i) => ({
      ...item,
      image: foodImages.mains[i % foodImages.mains.length],
      category: 'mains',
    })),
    ...restaurantData.restaurant.menu.desserts.map((item, i) => ({
      ...item,
      image: foodImages.desserts[i % foodImages.desserts.length],
      category: 'desserts',
    })),
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <Navbar />

      <div className="relative h-[400px] bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            {restaurantData.restaurant.name}
          </h1>
          <p className="text-xl md:text-2xl mb-6 text-orange-100">
            {restaurantData.restaurant.description}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm md:text-base">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              <span className="font-semibold">{restaurantData.restaurant.rating}/5</span>
              <span className="text-orange-100">({restaurantData.restaurant.totalReviews} reviews)</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              <span>30-45 min</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>{restaurantData.restaurant.location.city}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-8 relative z-10">
        <Card className="p-6 shadow-xl mb-8 bg-white">
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant="outline"
                className="whitespace-nowrap hover:bg-orange-50 hover:border-orange-500 hover:text-orange-600"
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </Card>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-800">Popular Dishes</h2>
            <Badge variant="secondary" className="text-sm">
              <Flame className="h-4 w-4 mr-1 text-orange-500" />
              Trending
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allItems.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-gray-200 hover:border-orange-300 group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {item.vegetarian && (
                    <Badge className="absolute top-2 left-2 bg-green-500">
                      🌱 Veg
                    </Badge>
                  )}
                  {item.spicy && (
                    <Badge className="absolute top-2 right-2 bg-red-500">
                      🌶️ Spicy
                    </Badge>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-orange-600 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-600">
                      ${item.price}
                    </span>
                    <Button size="sm" className="bg-orange-500 hover:bg-orange-600">
                      Add to Cart
                    </Button>
                  </div>
                  <div className="flex gap-1 mt-3">
                    {item.glutenFree && (
                      <Badge variant="outline" className="text-xs">
                        GF
                      </Badge>
                    )}
                    <div className="flex items-center text-xs text-gray-500">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 mr-1" />
                      4.{Math.floor(Math.random() * 3) + 6}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-8 mb-8 bg-gradient-to-r from-orange-100 to-red-100 border-orange-200">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🎉</div>
              <h3 className="font-bold text-lg mb-1 text-gray-800">Special Offers</h3>
              <p className="text-sm text-gray-600">
                {restaurantData.restaurant.specialOffers[0].name}
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="font-bold text-lg mb-1 text-gray-800">Fast Delivery</h3>
              <p className="text-sm text-gray-600">Get your food in 30-45 minutes</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💬</div>
              <h3 className="font-bold text-lg mb-1 text-gray-800">Need Help?</h3>
              <p className="text-sm text-gray-600">Chat with our virtual assistant</p>
            </div>
          </div>
        </Card>
      </div>

      <FloatingChatbot />
    </div>
  );
}
