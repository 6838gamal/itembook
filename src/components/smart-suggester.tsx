"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Bot, Loader2, Sparkles } from "lucide-react";

import {
  suggestRelevantShops,
  type SuggestRelevantShopsOutput,
} from "@/ai/flows/suggest-relevant-shops";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  buyerLocation: z.string().min(2, "Location is required."),
  pastInteractions: z
    .string()
    .min(10, "Please describe your past interactions."),
});

export function SmartSuggester() {
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] =
    useState<SuggestRelevantShopsOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      buyerLocation: "New York, NY",
      pastInteractions:
        "Frequently buys groceries, especially organic vegetables. Occasionally shops for new electronic gadgets and loves reading fiction.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setSuggestions(null);
    try {
      const result = await suggestRelevantShops(values);
      setSuggestions(result);
    } catch (error) {
      console.error("AI suggestion failed:", error);
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description:
          "There was a problem getting suggestions. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bot />
          AI Shop Suggestions
        </CardTitle>
        <CardDescription>
          Tell us about yourself and we'll suggest shops you might like.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="buyerLocation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., San Francisco, CA" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="pastInteractions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Shopping Habits</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., I often buy fresh bread and books..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Get Suggestions
            </Button>
            {suggestions && suggestions.suggestedShops.length > 0 && (
              <div className="w-full">
                <h3 className="font-semibold mb-2">Recommended Shops:</h3>
                <ul className="list-disc list-inside bg-secondary p-4 rounded-md">
                  {suggestions.suggestedShops.map((shop, index) => (
                    <li key={index}>{shop}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
