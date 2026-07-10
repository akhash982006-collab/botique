import { useMemo } from "react";
import {
  getCategories,
  getCollections,
  getGallery,
  getHeroBanner,
  getImageUrl,
  getOccasionBanner,
  getProductById,
  getProducts,
  getTestimonials,
} from "@/lib/content";

export function useHeroBanner() {
  return useMemo(() => getHeroBanner(), []);
}

export function useOccasionBanner() {
  return useMemo(() => getOccasionBanner(), []);
}

export function useCollections() {
  return useMemo(() => getCollections(), []);
}

export function useCategories() {
  return useMemo(() => getCategories(), []);
}

export function useProducts() {
  return useMemo(() => getProducts(), []);
}

export function useProductById(id: string) {
  return useMemo(() => getProductById(id), [id]);
}

export function useTestimonials() {
  return useMemo(() => getTestimonials(), []);
}

export function useGallery() {
  return useMemo(() => getGallery(), []);
}

export function useImageUrl(url?: string) {
  return useMemo(() => getImageUrl(url), [url]);
}
