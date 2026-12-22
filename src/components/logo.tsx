import Image from "next/image";

type LogoProps = {
  /** "full" = الشعار الكامل مع الاسم، "icon" = العلم والهدف فقط */
  variant?: "full" | "icon";
  /** العرض بالبكسل */
  size?: number;
  className?: string;
  priority?: boolean;
};

export default function Logo({
  variant = "full",
  size,
  className = "",
  priority = false,
}: LogoProps) {
  const isFull = variant === "full";
  const width = size ?? (isFull ? 320 : 40);
  // الشعار الكامل تقريباً مربع (900×889)، والأيقونة مربعة تماماً
  const height = isFull ? Math.round(width * (889 / 900)) : width;

  return (
    <Image
      src={isFull ? "/logo.png" : "/logo-icon.png"}
      alt="Flag Hunter logo"
      width={width}
      height={height}
      priority={priority}
      className={className}
    />
  );
}