export default function Message({ type = "info", children, action }) {
  return (
    <div className={`message message--${type}`} role={type === "error" ? "alert" : "status"}>
      <span>{children}</span>
      {action}
    </div>
  );
}
