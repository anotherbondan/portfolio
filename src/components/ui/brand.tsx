import Image from "next/image";
import Link from "next/link";
import { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function Brand({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      href="/#home"
      aria-label={children == null ? "Ananda Gautama, home" : undefined}
      className={cn("inline-flex min-h-11 min-w-11 items-center", className)}
      {...props}
    >
      {children ?? (
        <Image
          src="/logo.svg"
          alt=""
          width={73}
          height={74}
          loading="eager"
          className="h-auto w-8 min-[768px]:w-9"
        />
      )}
    </Link>
  );
}
