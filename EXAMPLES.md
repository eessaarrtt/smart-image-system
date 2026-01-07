# 📚 Usage Examples

## Basic Examples

### Example 1: Hero Section

```tsx
import SmartImage from '@/components/SmartImage';

export default function Hero() {
  return (
    <div className="relative h-screen">
      <SmartImage
        imageId="hero-background"
        alt="Hero background"
        fill
        objectFit="cover"
        priority
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-4xl font-bold text-white">Welcome</h1>
      </div>
    </div>
  );
}
```

### Example 2: Product Grid

```tsx
import SmartImage from '@/components/SmartImage';

const products = [
  { id: '1', name: 'Product 1' },
  { id: '2', name: 'Product 2' },
  { id: '3', name: 'Product 3' },
];

export default function Products() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {products.map(product => (
        <div key={product.id} className="relative h-64">
          <SmartImage
            imageId={`product-${product.id}`}
            alt={product.name}
            fill
            objectFit="cover"
            className="rounded-lg"
          />
        </div>
      ))}
    </div>
  );
}
```

### Example 3: Blog Post Card

```tsx
import SmartImage from '@/components/SmartImage';

export default function BlogCard({ post }) {
  return (
    <article className="bg-white rounded-lg overflow-hidden shadow-lg">
      <div className="relative h-48">
        <SmartImage
          imageId={`blog-${post.slug}`}
          alt={post.title}
          fill
          objectFit="cover"
        />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-bold">{post.title}</h2>
        <p className="text-gray-600">{post.excerpt}</p>
      </div>
    </article>
  );
}
```

### Example 4: Fixed Dimensions

```tsx
import SmartImage from '@/components/SmartImage';

export default function Avatar() {
  return (
    <div className="w-32 h-32">
      <SmartImage
        imageId="user-avatar"
        alt="User avatar"
        width={128}
        height={128}
        className="rounded-full"
      />
    </div>
  );
}
```

## Advanced Examples

### Example 5: Conditional Rendering

```tsx
import SmartImage from '@/components/SmartImage';

export default function ConditionalImage({ showImage, imageId }) {
  if (!showImage) return null;
  
  return (
    <div className="relative h-96">
      <SmartImage
        imageId={imageId}
        alt="Conditional image"
        fill
        fallback={true} // Show placeholder if image not found
      />
    </div>
  );
}
```

### Example 6: With Loading State

```tsx
'use client';

import { useState } from 'react';
import SmartImage from '@/components/SmartImage';

export default function ImageWithLoader({ imageId }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <SmartImage
        imageId={imageId}
        alt="Image"
        fill
        onLoad={() => setLoading(false)}
      />
    </div>
  );
}
```

## Image Configuration Examples

### Example 7: Adding New Images

Edit `lib/image-mapping.ts`:

```typescript
export const imageMapping: ImageConfig[] = [
  {
    id: 'hero-image',
    prompt: 'Beautiful sunset over mountains, professional photography',
    path: 'public/images/hero.png',
    aspect_ratio: '16:9',
  },
  {
    id: 'product-1',
    prompt: 'Modern product on white background, studio lighting',
    path: 'public/images/products/product-1.png',
    aspect_ratio: '1:1',
  },
  {
    id: 'blog-featured',
    prompt: 'Abstract background with tech elements, modern design',
    path: 'public/images/blog/featured.png',
    aspect_ratio: '16:9',
    width: 1200,
    height: 675,
  },
];
```

### Example 8: Different Aspect Ratios

```typescript
// Landscape (16:9)
{
  id: 'banner',
  prompt: 'Wide banner image',
  path: 'public/images/banner.png',
  aspect_ratio: '16:9',
}

// Square (1:1)
{
  id: 'thumbnail',
  prompt: 'Square thumbnail',
  path: 'public/images/thumb.png',
  aspect_ratio: '1:1',
}

// Portrait (9:16)
{
  id: 'mobile-hero',
  prompt: 'Portrait mobile image',
  path: 'public/images/mobile-hero.png',
  aspect_ratio: '9:16',
}
```

## Integration Examples

### Example 9: With Next.js App Router

```tsx
// app/page.tsx
import SmartImage from '@/components/SmartImage';

export default function HomePage() {
  return (
    <main>
      <div className="relative h-screen">
        <SmartImage
          imageId="home-hero"
          alt="Home hero"
          fill
          priority
        />
      </div>
    </main>
  );
}
```

### Example 10: With Tailwind CSS

```tsx
import SmartImage from '@/components/SmartImage';

export default function StyledImage() {
  return (
    <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
      <SmartImage
        imageId="styled-image"
        alt="Styled image"
        fill
        objectFit="cover"
        className="transition-transform duration-300 hover:scale-105"
      />
    </div>
  );
}
```

## Tips & Best Practices

1. **Always provide alt text** for accessibility
2. **Use `priority`** for above-the-fold images
3. **Use `fill`** when you want the image to fill its container
4. **Set `aspect_ratio`** in image-mapping.ts for better generation
5. **Run `npm run generate-images`** after adding new images
6. **Check `.image-generation-results.json`** for generation status
