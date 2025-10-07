"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { shops } from "@/lib/data";
import { getPlaceholderImage } from "@/lib/placeholder-images";

export function FavoriteShops() {
  const favoriteShops = shops.slice(0, 3);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Favorite Shops</CardTitle>
          <CardDescription>
            Your most-visited and saved shops.
          </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="#">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="grid sm:grid-cols-3 gap-4">
        {favoriteShops.map((shop) => (
          <Link href="#" key={shop.id}>
            <div className="flex flex-col items-center gap-2 p-4 rounded-lg border hover:bg-accent transition-colors">
              <Avatar className="hidden h-16 w-16 sm:flex">
                <AvatarImage
                  src={getPlaceholderImage(shop.logo).imageUrl}
                  alt={shop.name}
                  data-ai-hint={getPlaceholderImage(shop.logo).imageHint}
                />
                <AvatarFallback>{shop.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <p className="text-sm font-medium leading-none">
                  {shop.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {shop.category}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
