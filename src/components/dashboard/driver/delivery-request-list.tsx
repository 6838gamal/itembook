"use client";

import { Check, X, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { orders, shops } from "@/lib/data";

export function DeliveryRequestList() {
    const availableRequests = orders.filter(o => o.status === 'Confirmed' || o.status === 'Preparing');

    return (
        <div className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold font-headline">Available Requests ({availableRequests.length})</h2>
        {availableRequests.map(order => {
          const shop = shops.find(s => s.id === order.shopId);
          if (!shop) return null;

          return (
            <Card key={order.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>From: {shop.name}</span>
                  <Badge variant="outline">${order.total.toFixed(2)}</Badge>
                </CardTitle>
                <CardDescription>
                  Order #{order.id.slice(0, 7)}
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2">
                <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
                    <div>
                        <p className="font-medium">Pickup</p>
                        <p className="text-sm text-muted-foreground">{shop.contact.address}</p>
                    </div>
                </div>
                 <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-1 text-muted-foreground" />
                     <div>
                        <p className="font-medium">Dropoff</p>
                        <p className="text-sm text-muted-foreground">{order.deliveryAddress}</p>
                    </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button size="sm" className="w-full bg-green-600 hover:bg-green-700">
                  <Check className="mr-2 h-4 w-4" /> Accept
                </Button>
                <Button size="sm" variant="outline" className="w-full">
                  <X className="mr-2 h-4 w-4" /> Decline
                </Button>
              </CardFooter>
            </Card>
          )
        })}
      </div>
    )
}
