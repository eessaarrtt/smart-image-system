/**
 * WaveSpeed AI API Client
 * Documentation: https://wavespeed.ai
 */

// Load environment variables if running in Node.js (for scripts)
if (typeof window === 'undefined' && typeof process !== 'undefined') {
  try {
    require('dotenv/config');
  } catch (e) {
    // dotenv not available, continue
  }
}

const WAVESPEED_API_KEY = process.env.WAVESPEED_API_KEY || '';
const WAVESPEED_API_URL = 'https://api.wavespeed.ai/api/v3';
const MODEL_ID = 'google/nano-banana/text-to-image';
// Direct model endpoint (not /predictions)
const MODEL_ENDPOINT = `${WAVESPEED_API_URL}/${MODEL_ID}`;

export interface WaveSpeedImageRequest {
  prompt: string;
  aspect_ratio?: '16:9' | '1:1' | '9:16' | '4:3' | '3:4';
  output_format?: 'png' | 'jpeg' | 'webp';
  enable_base64_output?: boolean;
  enable_sync_mode?: boolean;
}

export interface WaveSpeedImageResponse {
  request_id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  result?: {
    image_url?: string;
    base64?: string;
  };
  error?: string;
}

/**
 * Generate image using WaveSpeed AI
 */
export async function generateImage(
  prompt: string,
  options: Partial<WaveSpeedImageRequest> = {}
): Promise<WaveSpeedImageResponse> {
  if (!WAVESPEED_API_KEY) {
    throw new Error('WAVESPEED_API_KEY is not configured');
  }

  const requestData: WaveSpeedImageRequest = {
    prompt,
    aspect_ratio: options.aspect_ratio || '16:9',
    output_format: options.output_format || 'png',
    enable_base64_output: options.enable_base64_output ?? false,
    enable_sync_mode: options.enable_sync_mode ?? false,
    ...options,
  };

  try {
    // Submit task - Use direct model endpoint (from WaveSpeed API docs)
    // POST to https://api.wavespeed.ai/api/v3/google/nano-banana/text-to-image
    const submitResponse = await fetch(
      MODEL_ENDPOINT,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${WAVESPEED_API_KEY}`,
        },
        body: JSON.stringify({
          prompt: requestData.prompt,
          aspect_ratio: requestData.aspect_ratio || '16:9',
          output_format: requestData.output_format || 'png',
          enable_base64_output: requestData.enable_base64_output || false,
          enable_sync_mode: requestData.enable_sync_mode || false,
        }),
      }
    );

    if (!submitResponse.ok) {
      const errorText = await submitResponse.text();
      throw new Error(`WaveSpeed API error: ${submitResponse.status} - ${errorText}`);
    }

    const submitData = await submitResponse.json();
    
    // WaveSpeed API returns: { code: 200, data: { id: "...", status: "...", ... } }
    const requestId = submitData.data?.id || submitData.prediction_id || submitData.request_id || submitData.id;
    const status = submitData.data?.status || submitData.status;

    if (!requestId) {
      throw new Error('No prediction_id returned from WaveSpeed API. Response: ' + JSON.stringify(submitData));
    }

    // If sync mode is enabled, result might be already available
    if (requestData.enable_sync_mode && submitData.data?.outputs && submitData.data.outputs.length > 0) {
      const output = submitData.data.outputs[0];
      return {
        request_id: requestId,
        status: 'completed',
        result: {
          image_url: output.url || output.image_url,
          base64: output.base64,
        },
      };
    }

    // Check if status is already completed
    if (status === 'completed' && submitData.data?.outputs && submitData.data.outputs.length > 0) {
      const output = submitData.data.outputs[0];
      return {
        request_id: requestId,
        status: 'completed',
        result: {
          image_url: output.url || output.image_url,
          base64: output.base64,
        },
      };
    }

    // Poll for result (async mode)
    let attempts = 0;
    const maxAttempts = 60; // 5 minutes max (5s intervals)
    
    while (attempts < maxAttempts) {
      await new Promise((resolve) => setTimeout(resolve, 5000)); // Wait 5 seconds

      const resultResponse = await fetch(
        `${WAVESPEED_API_URL}/predictions/${requestId}/result`,
        {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${WAVESPEED_API_KEY}`,
          },
        }
      );

      if (!resultResponse.ok) {
        attempts++;
        continue;
      }

      const resultData = await resultResponse.json();

      // WaveSpeed API returns: { code: 200, data: { status: "...", outputs: [...] } }
      const resultStatus = resultData.data?.status || resultData.status;
      const outputs = resultData.data?.outputs || resultData.outputs || [];

      if (resultStatus === 'completed' && outputs.length > 0) {
        const output = outputs[0];
        // Output can be a string (URL) or object with url property
        const imageUrl = typeof output === 'string' ? output : (output.url || output.image_url || output);
        return {
          request_id: requestId,
          status: 'completed',
          result: {
            image_url: imageUrl,
            base64: typeof output === 'object' ? output.base64 : undefined,
          },
        };
      }

      // Also check if status is 'succeeded' (alternative status name)
      if (resultStatus === 'succeeded' && outputs.length > 0) {
        const output = outputs[0];
        const imageUrl = typeof output === 'string' ? output : (output.url || output.image_url || output);
        return {
          request_id: requestId,
          status: 'completed',
          result: {
            image_url: imageUrl,
            base64: typeof output === 'object' ? output.base64 : undefined,
          },
        };
      }

      if (resultStatus === 'failed') {
        return {
          request_id: requestId,
          status: 'failed',
          error: resultData.data?.error || resultData.error || 'Image generation failed',
        };
      }

      attempts++;
    }

    return {
      request_id: requestId,
      status: 'pending',
      error: 'Timeout waiting for image generation',
    };
  } catch (error) {
    console.error('WaveSpeed API error:', error);
    throw error;
  }
}

/**
 * Generate image with sync mode (faster, but may timeout on complex prompts)
 */
export async function generateImageSync(
  prompt: string,
  options: Partial<WaveSpeedImageRequest> = {}
): Promise<WaveSpeedImageResponse> {
  return generateImage(prompt, {
    ...options,
    enable_sync_mode: true,
  });
}
