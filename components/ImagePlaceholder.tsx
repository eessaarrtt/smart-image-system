'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ImagePlaceholderProps {
  prompt: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
}

export default function ImagePlaceholder({
  prompt,
  alt,
  width = 800,
  height = 600,
  className = '',
  priority = false,
  fill = false,
  objectFit = 'cover'
}: ImagePlaceholderProps) {
  const [showPrompt, setShowPrompt] = useState(false);

  // Generate a placeholder URL with the prompt encoded
  const placeholderUrl = `https://via.placeholder.com/${width}x${height}/F5F5F2/808080?text=${encodeURIComponent(prompt.substring(0, 50))}`;

  return (
    <div 
      className={`relative ${fill ? '' : 'w-full'} ${className}`}
      onMouseEnter={() => setShowPrompt(true)}
      onMouseLeave={() => setShowPrompt(false)}
    >
      {fill ? (
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5F2] to-[#F5F5F5] flex items-center justify-center border-2 border-dashed border-[#808080]/30">
            <div className="text-center p-4 max-w-md">
              <div className="text-[#808080] text-[14px] mb-2">📸 Image Placeholder</div>
              <div className="text-[#18150E] text-[16px] font-semibold">{prompt}</div>
            </div>
          </div>
          {showPrompt && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-10 animate-fadeIn">
              <div className="bg-[#F5F5F5] p-6 rounded-[20px] max-w-md mx-4">
                <div className="text-[#18150E] text-[18px] font-bold mb-2">Image Prompt:</div>
                <div className="text-[#808080] text-[16px]">{prompt}</div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-full" style={{ paddingBottom: `${(height / width) * 100}%` }}>
          <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5F2] to-[#F5F5F5] flex items-center justify-center border-2 border-dashed border-[#808080]/30 rounded-[20px]">
            <div className="text-center p-4 max-w-md">
              <div className="text-[#808080] text-[14px] mb-2">📸 Image Placeholder</div>
              <div className="text-[#18150E] text-[16px] font-semibold">{prompt}</div>
            </div>
          </div>
          {showPrompt && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-10 rounded-[20px] animate-fadeIn">
              <div className="bg-[#F5F5F5] p-6 rounded-[20px] max-w-md mx-4">
                <div className="text-[#18150E] text-[18px] font-bold mb-2">Image Prompt:</div>
                <div className="text-[#808080] text-[16px]">{prompt}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
