/**
 * Image mapping configuration
 * Maps image IDs to their locations in components and file paths
 * 
 * Add your images here by defining their ID, prompt, and save path
 */

export interface ImageConfig {
  id: string;
  prompt: string;
  path: string;
  component?: string;
  aspect_ratio?: '16:9' | '1:1' | '9:16' | '4:3' | '3:4';
  width?: number;
  height?: number;
}

// Example image configuration
// Add your images here
export const imageMapping: ImageConfig[] = [
  // Example: Hero image
  {
    id: 'hero-image',
    prompt: 'Beautiful landscape, professional photography',
    path: 'public/images/hero.png',
    aspect_ratio: '16:9',
  },
  // Add more images here...
  // {
  //   id: 'product-image',
  //   prompt: 'Modern product on white background, professional photography',
  //   path: 'public/images/products/product.png',
  //   aspect_ratio: '1:1',
  // },
];

/**
 * Get image path by ID
 * Returns the public path (without 'public/' prefix) for use in Next.js
 */
export function getImagePath(id: string): string | undefined {
  const config = imageMapping.find(img => img.id === id);
  return config?.path.replace('public/', '/');
}

/**
 * Get image config by ID
 */
export function getImageConfig(id: string): ImageConfig | undefined {
  return imageMapping.find(img => img.id === id);
}
