'use client';

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function ShopMap() {
  const mapImage = getPlaceholderImage('map-placeholder');
  return (
    <Card>
      <CardHeader>
        <CardTitle>Shop Map</CardTitle>
        <CardDescription>
          Find shops near you on the map.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-[16/9] w-full rounded-md overflow-hidden border">
          <Image
            src={mapImage.imageUrl}
            fill
            alt={mapImage.description}
            data-ai-hint={mapImage.imageHint}
            className="object-cover"
          />
        </div>
      </CardContent>
    </Card>
  );
}
