import imagesData from "@/data/images.json";
import collectionsData from "@/data/collections.json";
import categoriesData from "@/data/categories.json";
import productsData from "@/data/products.json";
import testimonialsData from "@/data/testimonials.json";
import galleryData from "@/data/gallery.json";
import heroBridal from "@/assets/hero-bridal.jpg";

import type {
  CollectionItem,
  CategoryItem,
  GalleryItem,
  HeroBanner,
  ProductItem,
  TestimonialItem,
} from "@/types/content";

export const heroBanner = {
  ...imagesData.heroBanner,
  image: heroBridal,
  images: [heroBridal, heroBridal],
} as HeroBanner;
export const occasionBanner = imagesData.occasionBanner as HeroBanner;
export const fallbackImage = imagesData.fallback.image;

export const collections = collectionsData as CollectionItem[];
export const categories = categoriesData as CategoryItem[];
export const products = productsData as ProductItem[];
export const testimonials = testimonialsData as TestimonialItem[];
export const gallery = galleryData as GalleryItem[];

export function getHeroBanner(): HeroBanner {
  return heroBanner;
}

export function getOccasionBanner(): HeroBanner {
  return occasionBanner;
}

export function getCollections(): CollectionItem[] {
  return collections;
}

export function getCategories(): CategoryItem[] {
  return categories;
}

export function getProducts(): ProductItem[] {
  return products;
}

export function getProductById(id: string): ProductItem | undefined {
  return products.find((product) => product.id === id);
}

export function getTestimonials(): TestimonialItem[] {
  return testimonials;
}

export function getGallery(): GalleryItem[] {
  return gallery;
}

export function getImageUrl(url?: string): string {
  return url || fallbackImage;
}
