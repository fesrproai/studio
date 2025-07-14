"use client";

import { useEffect, useState } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { generateImage } from '@/ai/flows/image-generator-flow';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AIImageProps {
  dataAiHint: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

export function AIImage({ dataAiHint, alt, width, height, className }: AIImageProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const generate = async () => {
      if (!dataAiHint) {
        setIsLoading(false);
        return;
      }
      try {
        const result = await generateImage({ prompt: dataAiHint });
        if (isMounted && result.imageUri) {
          setImageUrl(result.imageUri);
        }
      } catch (error) {
        console.error("AI image generation error:", error);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };
    generate();
    return () => { isMounted = false };
  }, [dataAiHint]);

  if (isLoading) {
    return <Skeleton className={cn("w-full h-full", className)} style={{width, height}} />;
  }
  
  if (!imageUrl) {
    // Fallback to a standard placeholder if generation fails or there's no prompt
    return <Image src={`https://placehold.co/${width}x${height}.png`} alt={alt} width={width} height={height} className={className} />;
  }

  return <Image src={imageUrl} alt={alt} width={width} height={height} className={className} />;
}
