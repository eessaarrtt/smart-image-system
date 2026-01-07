# 📦 Installation Guide

## Method 1: Manual Copy (Recommended)

1. **Download or clone this repository**

```bash
git clone https://github.com/yourusername/smart-image-system.git
```

2. **Copy files to your Next.js project**

```bash
# Copy all directories
cp -r smart-image-system/lib your-project/
cp -r smart-image-system/components your-project/
cp -r smart-image-system/scripts your-project/
```

3. **Install dependencies**

```bash
cd your-project
npm install dotenv
npm install --save-dev tsx @types/node
```

4. **Add script to package.json**

```json
{
  "scripts": {
    "generate-images": "tsx scripts/generate-all-images.ts"
  }
}
```

5. **Set up environment variables**

Create `.env.local`:

```env
WAVESPEED_API_KEY=your_api_key_here
```

6. **Configure your images**

Edit `lib/image-mapping.ts` and add your images.

7. **Start using!**

```tsx
import SmartImage from '@/components/SmartImage';

<SmartImage imageId="hero-image" alt="Hero" fill />
```

## Method 2: Git Submodule

```bash
git submodule add https://github.com/yourusername/smart-image-system.git smart-image-system
```

Then copy the files as needed.

## Method 3: npm/yarn (Future)

Once published to npm:

```bash
npm install smart-image-system
```

## File Structure After Installation

```
your-project/
├── lib/
│   ├── image-mapping.ts      ✅ Copied
│   └── wavespeed.ts          ✅ Copied
├── components/
│   ├── SmartImage.tsx        ✅ Copied
│   └── ImagePlaceholder.tsx  ✅ Copied
├── scripts/
│   └── generate-all-images.ts ✅ Copied
└── package.json              ✅ Updated
```

## Next Steps

1. Configure images in `lib/image-mapping.ts`
2. Run `npm run generate-images` to generate images
3. Use `<SmartImage>` in your components

See [README.md](./README.md) for usage examples.
