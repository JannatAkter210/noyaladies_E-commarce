import { Loader2 } from "lucide-react";

const styles = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-slate-300 bg-white hover:bg-slate-100",
};

export default function Button({ variant = "primary", loading, className = "", children, ...props }) {
  return (
    <button type="button" {...props} disabled={loading || props.disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium disabled:opacity-60 ${styles[variant]} ${className}`}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
}
