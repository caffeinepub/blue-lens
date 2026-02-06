export default function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      src="/assets/generated/blue-lens-logo-mark.dim_512x512.png"
      alt="Blue Lens Logo"
      className={`object-contain ${className}`}
    />
  );
}
