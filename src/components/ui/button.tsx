import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-[#0a0a0a]/20",
  {
    variants: {
      variant: {
        default: "bg-[#0a0a0a] text-white border border-[#0a0a0a] hover:bg-white hover:text-[#0a0a0a]",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
        outline:
          "border border-[#e0e0e0] bg-white text-[#404040] hover:border-[#0a0a0a] hover:text-[#0a0a0a]",
        secondary:
          "bg-[#f5f5f5] text-[#0a0a0a] border border-[#e0e0e0] hover:bg-[#e8e8e8]",
        ghost:
          "hover:bg-[#f5f5f5] hover:text-[#0a0a0a]",
        link: "text-[#0a0a0a] underline-offset-4 hover:underline",
        pill: "rounded-full bg-[#0a0a0a] text-white border border-[#0a0a0a] hover:bg-white hover:text-[#0a0a0a] px-6",
        "pill-outline": "rounded-full border border-[#e0e0e0] bg-white text-[#404040] hover:border-[#0a0a0a] hover:text-[#0a0a0a] px-6",
      },
      size: {
        default: "h-9 px-4 py-2 rounded-md has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 text-xs has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9 rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
