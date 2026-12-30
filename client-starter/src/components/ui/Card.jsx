export default function Card({ className = "", children }) {
  return <div className={`w-full rounded-xl border border-slate-200 bg-white p-6 ${className}`}>{children}</div>;
}
