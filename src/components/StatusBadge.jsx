import { getStatus } from "../data/constants";

// Label status baca berbentuk pil (gaya GitHub Primer).
export default function StatusBadge({ status }) {
  const info = getStatus(status);
  if (!info) return null;

  return (
    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-medium ${info.badge}`}>
      {info.label}
    </span>
  );
}
