import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  fullBleed?: boolean;
}

export default function Section({ children, className, fullBleed = false }: SectionProps) {
  return (
    <section 
      className={cn(
        "py-12 md:py-16",
        !fullBleed && "px-4 md:px-8 max-w-4xl mx-auto",
        className
      )}
    >
      {children}
    </section>
  );
}