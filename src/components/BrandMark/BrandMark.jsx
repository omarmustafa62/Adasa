export default function BrandMark({ className = "h-12 w-12" }) {
  return (
    <img
      alt=""
      aria-hidden="true"
      src="/logo.png"
      className={className}
      draggable="false"
    />
  );
}
