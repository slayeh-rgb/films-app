export default function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#17203A" />
      <rect x="12" y="14" width="40" height="36" rx="3" fill="none" stroke="#F2A900" strokeWidth="4" />
      <path d="M27 24l14 8-14 8z" fill="#F2A900" />
    </svg>
  );
}
