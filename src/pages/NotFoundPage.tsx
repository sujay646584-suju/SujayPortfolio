import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="mx-auto max-w-3xl bg-[#FAFAFA] px-4 py-28 text-center sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold text-zinc-950">Page Not Found</h1>
      <p className="mt-3 text-sm text-zinc-600">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </main>
  );
}
