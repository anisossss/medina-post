export default function ZelligeDivider({
  className = "",
}: {
  className?: string;
}) {
  return <div className={`zellige-divider ${className}`} aria-hidden="true" />;
}
