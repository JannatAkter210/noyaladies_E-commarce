// 404 ar Unauthorized dutoi ei page
import { Link } from "react-router-dom";

export default function Message({ title }) {
  return (
    <div className="py-16 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <Link to="/" className="mt-4 inline-block text-brand underline">Go to home</Link>
    </div>
  );
}
