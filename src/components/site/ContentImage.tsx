import { ImgHTMLAttributes } from "react";
import { useImageUrl } from "@/hooks/useContent";

interface ContentImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
}

export function ContentImage({ src, alt = "Image", className, ...props }: ContentImageProps) {
  const imageUrl = useImageUrl(src);

  return <img src={imageUrl} alt={alt} className={className} loading="lazy" {...props} />;
}
