import Image from "next/image";

interface BrandLogoProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function BrandLogo({
  size = 38,
  className = "",
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src="/images/logo-personal-branding.png"
      alt="Logo Siswanto"
      width={size}
      height={size}
      priority={priority}
      className={`rounded-full object-contain ${className}`}
    />
  );
}
