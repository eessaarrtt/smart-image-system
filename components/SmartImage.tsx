'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { getImagePath, getImageConfig } from '@/lib/image-mapping';
import ImagePlaceholder from './ImagePlaceholder';

interface SmartImageProps {
  imageId: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  fallback?: boolean;
}

/**
 * SmartImage component that automatically uses generated images if available,
 * otherwise falls back to ImagePlaceholder with the prompt
 */
export default function SmartImage({
  imageId,
  alt,
  width = 800,
  height = 600,
  className = '',
  priority = false,
  fill = false,
  objectFit = 'cover',
  fallback = true,
}: SmartImageProps) {
  const [imageError, setImageError] = useState(false);
  const [imagePath, setImagePath] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string | null>(null);

  useEffect(() => {
    const config = getImageConfig(imageId);
    if (config) {
      setPrompt(config.prompt);
      const path = getImagePath(imageId);
      if (path) {
        // In Next.js, static files from public/ are served at root
        // Ensure path starts with / and doesn't have public/ prefix
        let imagePath = path.startsWith('/') ? path : `/${path}`;
        // Remove any remaining public/ references
        imagePath = imagePath.replace(/^\/?public\//, '/');
        setImagePath(imagePath);
        setImageError(false);
      } else {
        setImagePath(null);
      }
    }
  }, [imageId]);

  // If we have a path, try to show the image immediately
  // If it fails to load (onError), show placeholder
  if (imagePath && !imageError) {
    const imageClassName = objectFit === 'cover' ? 'object-cover' : 
                          objectFit === 'contain' ? 'object-contain' :
                          objectFit === 'fill' ? 'object-fill' :
                          objectFit === 'none' ? 'object-none' :
                          'object-scale-down';

    if (fill) {
      return (
        <div className={`relative w-full h-full ${className}`}>
          <Image
            src={imagePath}
            alt={alt}
            fill
            className={imageClassName}
            priority={priority}
            sizes="100vw"
            onError={() => {
              setImageError(true);
            }}
            unoptimized={false}
          />
        </div>
      );
    }

    return (
      <div className={`relative w-full ${className}`} style={{ paddingBottom: `${(height / width) * 100}%` }}>
        <Image
          src={imagePath}
          alt={alt}
          fill
          className={imageClassName}
          priority={priority}
          sizes="100vw"
          onError={() => {
            setImageError(true);
          }}
          unoptimized={false}
        />
      </div>
    );
  }

  // Fallback to placeholder with prompt
  if (fallback && prompt) {
    return (
      <ImagePlaceholder
        prompt={prompt}
        alt={alt}
        width={width}
        height={height}
        className={className}
        fill={fill}
        objectFit={objectFit}
      />
    );
  }

  // No fallback, show nothing
  return null;
}
