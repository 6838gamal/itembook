"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPlaceholderImage } from "@/lib/placeholder-images";

export function RouteOverview() {
    const mapImage = getPlaceholderImage('map-placeholder');
    return (
        <Card className="sticky top-6">
            <CardHeader>
                <CardTitle>Route Overview</CardTitle>
                <CardDescription>Map view of the selected delivery route.</CardDescription>
            </CardHeader>
            <CardContent>
                <Image 
                    src={mapImage.imageUrl}
                    width={1200}
                    height={600}
                    alt={mapImage.description}
                    data-ai-hint={mapImage.imageHint}
                    className="aspect-video w-full rounded-md object-cover"
                />
            </CardContent>
        </Card>
    )
}
