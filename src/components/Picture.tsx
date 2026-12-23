import { images } from "@/content";

interface Props {
  name: keyof typeof images;
  alt: string;
  sizes: string;
  eager?: boolean;
  className?: string;
}

const Picture = ({ name, alt, sizes, eager, className }: Props) => {
  const image = images[name];
  return (
    <img
      src={image.src}
      srcSet={`${image.small} 800w, ${image.src} ${image.width}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      // React 18 only passes this through in lowercase.
      {...(eager ? { fetchpriority: "high" } : {})}
    />
  );
};

export default Picture;
