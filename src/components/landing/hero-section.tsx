"use client";

import Image from "next/image";
import Link from "next/link";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

export function HeroSection({ dictionary, lang }: { dictionary: any, lang: string }) {
  const heroImage = getPlaceholderImage("hero");
  return (
    <section className="relative w-full pt-12 md:pt-24 lg:pt-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="flex items-center gap-4 text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                <Logo />
                ItemBook
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                {dictionary.subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href={`/${lang}/auth`}>{dictionary.cta}</Link>
              </Button>
            </div>
          </div>
          <Image
            src={heroImage.imageUrl}
            width={600}
            height={400}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
