"use client"

import * as React from "react"
import Image from "next/image"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Upload, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from "@/components/ui/sheet"
import { Textarea } from "@/components/ui/textarea"
import { getPlaceholderImage } from "@/lib/placeholder-images"
import type { Product, Category } from "@/lib/types"

const productSchema = z.object({
  name: z.string().min(3, { message: "Product name must be at least 3 characters." }),
  description: z.string().min(10, { message: "Description must be at least 10 characters." }),
  price: z.coerce.number().min(0.01, { message: "Price must be a positive number." }),
  inventory: z.coerce.number().int().min(0, { message: "Inventory must be a non-negative integer." }),
  category: z.enum(["Groceries", "Electronics", "Books", "Bakery", "Clothing"]),
})

type ProductFormValues = z.infer<typeof productSchema>

interface ProductFormProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
  product?: Product
  onSave: (product: Product) => void
}

export function ProductForm({ isOpen, setIsOpen, product, onSave }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price || 0,
      inventory: product?.inventory || 0,
      category: product?.shopId === 'shop-2' ? 'Electronics' : 'Groceries',
    },
  })
  
  React.useEffect(() => {
    if (isOpen) {
        reset({
            name: product?.name || "",
            description: product?.description || "",
            price: product?.price || 0,
            inventory: product?.inventory || 0,
            category: product?.shopId === 'shop-2' ? 'Electronics' : 'Groceries',
        });
    }
  }, [isOpen, product, reset]);


  const onSubmit = (data: ProductFormValues) => {
    const newProductData: Product = {
      ...(product || { id: "", shopId: "shop-2", image: 'product-2' }), // provide defaults
      ...data,
    };
    onSave(newProductData)
    setIsOpen(false)
  }

  const productImage = getPlaceholderImage(product?.image || 'product-2');

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="sm:max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <SheetHeader>
            <SheetTitle>{product ? "Edit Product" : "Add Product"}</SheetTitle>
            <SheetDescription>
              {product ? "Update the details of your product." : "Fill out the form to add a new product to your store."}
            </SheetDescription>
          </SheetHeader>
          <div className="grid gap-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle>Product Image</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center gap-4">
                    <Image
                      alt="Product image"
                      className="aspect-square w-full rounded-md object-cover"
                      height="200"
                      src={productImage.imageUrl}
                      width="200"
                      data-ai-hint={productImage.imageHint}
                    />
                    <Button size="sm" type="button" variant="outline" className="w-full">
                      <Upload className="h-4 w-4 mr-2" />
                      Change Image
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <div className="md:col-span-2 grid gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" {...register("name")} className="mt-1"/>
                  {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" {...register("description")} className="mt-1" />
                  {errors.description && <p className="text-sm text-destructive mt-1">{errors.description.message}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="price">Price</Label>
                        <Input id="price" type="number" step="0.01" {...register("price")} className="mt-1" />
                        {errors.price && <p className="text-sm text-destructive mt-1">{errors.price.message}</p>}
                    </div>
                    <div>
                        <Label htmlFor="inventory">Inventory</Label>
                        <Input id="inventory" type="number" {...register("inventory")} className="mt-1" />
                        {errors.inventory && <p className="text-sm text-destructive mt-1">{errors.inventory.message}</p>}
                    </div>
                </div>
                <div>
                    <Label htmlFor="category">Category</Label>
                    <Controller
                        name="category"
                        control={control}
                        render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <SelectTrigger id="category" className="mt-1">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Electronics">Electronics</SelectItem>
                                    <SelectItem value="Groceries">Groceries</SelectItem>
                                    <SelectItem value="Books">Books</SelectItem>
                                    <SelectItem value="Bakery">Bakery</SelectItem>
                                    <SelectItem value="Clothing">Clothing</SelectItem>
                                </SelectContent>
                            </Select>
                        )}
                    />
                     {errors.category && <p className="text-sm text-destructive mt-1">{errors.category.message}</p>}
                </div>
              </div>
            </div>
          </div>
          <SheetFooter>
            <SheetClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </SheetClose>
            <Button type="submit">Save Product</Button>
          </SheetFooter>
        </form>
      </SheetContent>
    </Sheet>
  )
}
