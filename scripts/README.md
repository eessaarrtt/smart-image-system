# 📜 Scripts

## generate-all-images.ts

Mass image generation script that processes all images defined in `lib/image-mapping.ts`.

### Usage

```bash
npm run generate-images
```

### What it does

1. Reads all image configurations from `lib/image-mapping.ts`
2. Generates each image using WaveSpeed AI API
3. Downloads and saves images to specified paths
4. Creates `.image-generation-results.json` with results
5. Shows progress and summary

### Requirements

- `WAVESPEED_API_KEY` in `.env.local`
- Images configured in `lib/image-mapping.ts`
- Dependencies: `dotenv`, `tsx`

### Output

- Generated images saved to `public/images/...` (as configured)
- Results report: `.image-generation-results.json`

### Example Output

```
🚀 Starting automatic image generation with WaveSpeed AI...

📊 Total images to generate: 5

[1/5] Generating: hero-image...
   Prompt: Beautiful landscape, professional photography...
   ✅ Saved: public/images/hero.png

[2/5] Generating: product-image...
   Prompt: Modern product on white background...
   ✅ Saved: public/images/products/product.png

...

============================================================
✨ Image generation complete!
============================================================
✅ Success: 5
❌ Failed: 0
📊 Total: 5

📄 Results saved to: .image-generation-results.json
```

### Customization

You can modify the script to:
- Change delay between requests (currently 3 seconds)
- Use different AI service (modify `generateImage` import)
- Add retry logic for failed generations
- Customize output format
