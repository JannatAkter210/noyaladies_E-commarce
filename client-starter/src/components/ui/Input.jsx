export default function Input({ label, ...props }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input {...props} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-normal" />
    </label>
  );
}
