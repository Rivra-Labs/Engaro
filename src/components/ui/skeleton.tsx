import { cn } from "@/lib/utils"

// Skeleton de shadcn/ui con el token de Engaro; sin pulso con movimiento reducido.
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn("animate-pulse rounded-md bg-(--color-highlight) motion-reduce:animate-none", className)}
      {...props}
    />
  )
}

export { Skeleton }
