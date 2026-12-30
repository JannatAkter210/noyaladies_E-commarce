// Login ar Register eki form use kore
import { useState } from "react";
import { Link } from "react-router-dom";
import { errorMessage } from "@/api/axios";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

export default function AuthForm({ title, fields, onSubmit, altText, altLink, altLabel }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSubmit(Object.fromEntries(new FormData(e.target)));
      // Success hole GuestRoute nije dashboard e pathabe
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <Card className="mx-auto max-w-sm">
      <h1 className="mb-4 text-2xl font-bold">{title}</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field) => <Input key={field.name} required {...field} />)}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <Button type="submit" loading={busy} className="w-full">{title}</Button>
      </form>
      <p className="mt-4 text-sm text-slate-600">
        {altText} <Link to={altLink} className="font-medium text-brand underline">{altLabel}</Link>
      </p>
    </Card>
  );
}
