import { Image, ImageKitProvider } from '@imagekit/react';

type ImageProps = {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
};

const ImageComponent = ({ src, width, height, alt }: ImageProps) => {
  return (
    <ImageKitProvider urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT}>
      <Image src={src} width={width} height={height} alt={alt} loading="lazy" />
    </ImageKitProvider>
  );
};

export default ImageComponent;
