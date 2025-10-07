'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { shops } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function ShopList() {
  return (
    <div className="flex flex-col gap-4">
      {shops.map((shop) => {
        const logoImage = getPlaceholderImage(shop.logo);
        return (
          <Link href="#" key={shop.id} className="block">
            <Card className="hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4 p-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage
                    src={logoImage.imageUrl}
                    alt={shop.name}
                    data-ai-hint={logoImage.imageHint}
                  />
                  <AvatarFallback>{shop.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-lg">{shop.name}</CardTitle>
                  <CardDescription className="mt-1 line-clamp-2">
                    {shop.description}
                  </CardDescription>
                  <div className="flex justify-between items-center mt-2">
                    <Badge variant="secondary">{shop.category}</Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span>{shop.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
