export default function HeartIcon({ filled }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 20.5C6 16.500 2.500 13 2.500 9A4.800 4.800 0 0 1 7.300 4.200c1.900 0 3.500 1 4.700 2.700 1.200-1.700 2.800-2.700 4.700-2.700A4.800 4.800 0 0 1 21.500 9c0 4-3.500 7.500-9.500 11.500z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
