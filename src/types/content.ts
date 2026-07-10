export interface HeroBanner {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  images?: string[];
  ctaText: string;
  ctaHref: string;
  alt?: string;
}

export interface SiteImage {
  image: string;
  alt: string;
}

export interface CollectionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  href: string;
}

export interface CategoryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  fabric: string;
  collection: string;
  category: string;
  heroImage: string;
  gallery: string[];
  description: string;
  craft: string;
  styling: string;
  href: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
}
