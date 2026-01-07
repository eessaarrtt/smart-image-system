/**
 * Script to generate all images from image-mapping.ts
 * Run with: npm run generate-all-images
 */

import 'dotenv/config'; // Load environment variables FIRST
import { generateImage } from '../lib/wavespeed';
import { imageMapping } from '../lib/image-mapping';
import * as fs from 'fs';
import * as path from 'path';

interface GenerationResult {
  id: string;
  success: boolean;
  imageUrl?: string;
  error?: string;
  path: string;
}

async function ensureDirectoryExists(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }
}

async function downloadImage(url: string, outputPath: string): Promise<void> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to download image: ${response.statusText}`);
  }

  const buffer = await response.arrayBuffer();
  await ensureDirectoryExists(outputPath);
  fs.writeFileSync(outputPath, Buffer.from(buffer));
}

async function generateAllImages() {
  console.log('🚀 Starting automatic image generation with WaveSpeed AI...\n');
  console.log(`📊 Total images to generate: ${imageMapping.length}\n`);

  const results: GenerationResult[] = [];
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < imageMapping.length; i++) {
    const config = imageMapping[i];
    const progress = `[${i + 1}/${imageMapping.length}]`;

    try {
      console.log(`${progress} Generating: ${config.id}...`);
      console.log(`   Prompt: ${config.prompt.substring(0, 80)}...`);

      const result = await generateImage(config.prompt, {
        aspect_ratio: config.aspect_ratio || '16:9',
        output_format: 'png',
        enable_sync_mode: false,
      });

      if (result.status === 'completed' && result.result?.image_url) {
        await downloadImage(result.result.image_url, config.path);
        console.log(`   ✅ Saved: ${config.path}\n`);

        results.push({
          id: config.id,
          success: true,
          imageUrl: result.result.image_url,
          path: config.path,
        });
        successCount++;
      } else {
        const error = result.error || 'Unknown error';
        console.error(`   ❌ Failed: ${error}\n`);

        results.push({
          id: config.id,
          success: false,
          error,
          path: config.path,
        });
        failCount++;
      }

      // Wait between requests to avoid rate limiting
      if (i < imageMapping.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, 3000)); // 3 seconds
      }
    } catch (error: any) {
      console.error(`   ❌ Error: ${error.message}\n`);

      results.push({
        id: config.id,
        success: false,
        error: error.message,
        path: config.path,
      });
      failCount++;
    }
  }

  // Save results to JSON file
  // Use process.cwd() for better compatibility with different setups
  const resultsPath = path.join(process.cwd(), '.image-generation-results.json');
  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));

  // Summary
  console.log('\n' + '='.repeat(60));
  console.log('✨ Image generation complete!');
  console.log('='.repeat(60));
  console.log(`✅ Success: ${successCount}`);
  console.log(`❌ Failed: ${failCount}`);
  console.log(`📊 Total: ${imageMapping.length}`);
  console.log(`\n📄 Results saved to: .image-generation-results.json`);

  if (failCount > 0) {
    console.log('\n⚠️  Failed images:');
    results
      .filter(r => !r.success)
      .forEach(r => {
        console.log(`   - ${r.id}: ${r.error}`);
      });
  }

  console.log('\n💡 Generated images are ready to use! Use <SmartImage> component in your code.');
}

// Run if executed directly
if (require.main === module) {
  generateAllImages().catch(console.error);
}

export { generateAllImages };
