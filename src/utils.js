export function formatReminder(value) {
  const d = new Date(value);
  return d.toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
}
