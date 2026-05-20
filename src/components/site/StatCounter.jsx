export default function StatCounter({ to = 100, suffix = "", className = "" }) {
  return (
    <span className={className}>
      {to.toLocaleString("en-IN")}{suffix}
    </span>
  );
}
