import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-semibold text-blue-400">404</p>
      <h1 className="mt-2 text-3xl font-bold text-white">Page Not Found</h1>
      <p className="mt-3 text-sm text-slate-400">
        The page you requested does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </main>
  );
}
