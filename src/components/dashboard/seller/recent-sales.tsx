"use client"

import {
    Avatar,
    AvatarFallback,
    AvatarImage,
  } from "@/components/ui/avatar"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { users, orders } from "@/lib/data"
import { getPlaceholderImage } from "@/lib/placeholder-images"
  
  export function RecentSales() {
    const recentOrders = orders.slice(0, 5);

    return (
        <Card>
            <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>You made 265 sales this month.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
            {recentOrders.map((order) => {
                const user = users.find(u => u.id === order.buyerId);
                const userImage = getPlaceholderImage(user?.avatar || 'user-1');

                if (!user) return null;

                return (
                    <div className="flex items-center gap-4" key={order.id}>
                        <Avatar className="hidden h-9 w-9 sm:flex">
                        <AvatarImage src={userImage.imageUrl} alt="Avatar" data-ai-hint={userImage.imageHint} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-sm text-muted-foreground">
                            {user.email}
                        </p>
                        </div>
                        <div className="ml-auto font-medium">+${order.total.toFixed(2)}</div>
                    </div>
                );
            })}
            </CardContent>
      </Card>
    )
  }
  