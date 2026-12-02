type LogoMarkProps = {
  size?: "sm" | "md"
}

// Shared "B" logo mark in the brand blue gradient.
export function LogoMark({ size = "md" }: LogoMarkProps) {
  const box = size === "sm" ? "h-7 w-7 text-xs" : "h-9 w-9 text-lg"
  return (
    <span
      className={`${box} flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 font-bold text-white shadow-md shadow-blue-900/15`}
    >
      B
    </span>
  )
}
