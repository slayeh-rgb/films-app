export default function Loader({ label = "Chargement…" }) {
  return (
    <div className="loader" role="status">
      <span className="loader__reel" aria-hidden="true" />
      {label}
    </div>
  );
}
