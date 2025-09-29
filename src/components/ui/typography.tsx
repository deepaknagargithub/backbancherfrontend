import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";
import { forwardRef, ElementType } from "react";

// Variant config
const typographyVariants = cva("", {
  variants: {
    variant: {
      h1: "scroll-m-20 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl",
      h2: "scroll-m-20 text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl",
      h3: "scroll-m-20 text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl",
      h4: "scroll-m-20 text-lg font-semibold tracking-tight sm:text-xl md:text-2xl",
      h5: "scroll-m-20 text-base font-semibold tracking-tight sm:text-lg md:text-xl",
      h6: "scroll-m-20 text-sm font-semibold tracking-tight sm:text-base md:text-lg",
      subtitle1: "text-base text-muted-foreground sm:text-lg md:text-xl",
      subtitle2: "text-sm text-muted-foreground sm:text-base md:text-lg",
      body1: "text-sm leading-7 sm:text-base md:text-lg",
      body2: "text-xs leading-6 sm:text-sm md:text-base",
      caption: "text-[10px] text-muted-foreground sm:text-xs",
      overline: "text-[10px] uppercase tracking-wide sm:text-xs",
    },
    textColor: {
      default: "text-foreground",
      muted: "text-muted-foreground",
      primary: "text-primary",
      secondary: "text-secondary-foreground",
      destructive: "text-destructive",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
    weight: {
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    variant: "body1",
    textColor: "default",
    align: "left",
    weight: "normal",
  },
});

interface TypographyProps extends VariantProps<typeof typographyVariants> {
  as?: ElementType;
  className?: string;
  [key: string]: any; // 👈 allow any other props
}

const Typography = forwardRef<any, TypographyProps>(
  (
    {
      className,
      variant,
      textColor,
      align,
      weight,
      as: Component = "p",
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(
          typographyVariants({ variant, textColor, align, weight }),
          className
        )}
        {...props}
      />
    );
  }
);

Typography.displayName = "Typography";

export { Typography, typographyVariants };
