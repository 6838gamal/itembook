"use client";

import { Bot, Compass, ShoppingBag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function FeaturesSection({ dictionary }: { dictionary: any }) {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
              {dictionary.tag}
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              {dictionary.title}
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              {dictionary.subtitle}
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="text-primary" />
                {dictionary.buyer.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {dictionary.buyer.features.map((feature: string, index: number) => (
                <p key={index}>{feature}</p>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Compass className="text-primary" />
                {dictionary.seller.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
               {dictionary.seller.features.map((feature: string, index: number) => (
                <p key={index}>{feature}</p>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="text-primary" />
                {dictionary.ai.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
               {dictionary.ai.features.map((feature: string, index: number) => (
                <p key={index}>{feature}</p>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
