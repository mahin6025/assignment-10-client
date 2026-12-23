export default function StatusBadge({ status }) {
  const value = String(status || "").toLowerCase();

  const styles = {
    delivered: "bg-emerald-100 text-emerald-700",
    shipped: "bg-blue-100 text-blue-700",
    placed: "bg-amber-100 text-amber-700",
    cancelled: "bg-red-100 text-red-700",
    paid: "bg-emerald-100 text-emerald-700",
    unpaid: "bg-amber-100 text-amber-700",
    refunded: "bg-purple-100 text-purple-700",
    pending: "bg-amber-100 text-amber-700",
    deleted: "bg-red-100 text-red-700",
    approved: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-700",
    active: "bg-emerald-100 text-emerald-700",
    sold: "bg-slate-200 text-slate-700",
  };

  const cls = styles[value] || "bg-slate-100 text-slate-700";

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${cls}`}>
      {status || "—"}
    </span>
  );
}