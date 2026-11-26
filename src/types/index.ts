export type ProductCategory =
  | "cleaning"
  | "welding-cutting"
  | "liquid-processing"
  | "sieving-spray"
  | "rental";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  videoTitle: string;
  specs: ProductSpec[];
  applications: string[];
  advantages: string[];
  featured: boolean;
}

export interface ProcessItem {
  id: string;
  slug: string;
  title: string;
  sector: string;
  summary: string;
  problemSolved: string;
  solutionDetails: string;
  relatedProductSlugs: string[];
  image: string;
}

export interface TechnologyItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  workingPrinciple: string[];
  benefits: string[];
  image: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  thumbnail: string;
  relatedProductSlug: string;
}
