import Image from "next/image";

export function BrandLogo({ name, logo, className }) {
  return (
    <Image
      src={logo}
      alt={`${name} logo`}
      width={50}
      height={45}
      className={` w-auto aspect-[1/2] object-contain grayscale ${className}`}
      onError={() => setImageError(true)}
    />
  );
}
