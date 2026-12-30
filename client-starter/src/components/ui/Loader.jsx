import { Loader2 } from "lucide-react";

export default function Loader() {
  return (
    <div role="status" aria-label="Loading" className="flex justify-center py-16">
      <Loader2 className="h-8 w-8 animate-spin text-brand" />
    </div>
  );
}
