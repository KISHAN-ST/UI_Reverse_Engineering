/** Purple four-pointed "ninja star" separator — four sharp arms in a plus formation. */
export function NinjaStar({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M20 0 L24.2 15.8 L40 20 L24.2 24.2 L20 40 L15.8 24.2 L0 20 L15.8 15.8 Z"
        fill="currentColor"
      />
    </svg>
  )
}
