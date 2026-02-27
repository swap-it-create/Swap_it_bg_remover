import * as React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "default" | "outline" | "ghost" | "link" | "destructive" | "brutal";
    size?: "default" | "sm" | "lg" | "icon";
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {

        // Minimal generic component, heavy usage of Tailwind
        const variants = {
            default: "bg-gradient-to-b from-[#fed86f] to-[#e89e24] border-[2px] border-[#d4881f] text-black hover:from-[#ffe285] hover:to-[#eca731] hover:shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),_0_6px_15px_rgba(228,157,40,0.4)] shadow-[inset_0_2px_4px_rgba(255,255,255,0.6),_0_4px_10px_rgba(0,0,0,0.15)] drop-shadow-[0_1px_1px_rgba(0,0,0,0.1)] transition-all active:scale-[0.98]",
            outline: "border border-input bg-transparent hover:bg-accent hover:text-accent-foreground shadow-sm",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm",
            brutal: "bg-background border-2 border-foreground text-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.8)] dark:hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)]",
        };

        const sizes = {
            default: "h-11 px-8 py-2",
            sm: "h-9 px-4 text-xs",
            lg: "h-14 px-10 text-lg font-medium tracking-wide",
            icon: "h-11 w-11",
        };

        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center rounded-full text-base font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
