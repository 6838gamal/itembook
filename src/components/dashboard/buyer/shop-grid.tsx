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

export function ShopGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {shops.map((shop) => {
        const heroImage = getPlaceholderImage(shop.heroImage);
        return (
          <Link href="#" key={shop.id}>
            <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow">
              <Image
                src={heroImage.imageUrl}
                width={400}
                height={200}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                className="aspect-video w-full object-cover"
              />
              <CardHeader>
                <CardTitle>{shop.name}</CardTitle>
                <CardDescription className="line-clamp-2">{shop.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex justify-between items-center">
                <Badge variant="outline">{shop.category}</Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span>{shop.rating}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
