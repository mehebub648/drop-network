import { Link } from 'react-router';
import { Home, Search } from 'lucide-react';
import Doodle from '../components/Doodle';

export default function NotFoundPage() {
  return (
    <div className="surface empty-state mx-auto max-w-2xl">
      <Doodle kind="search" className="empty-state-doodle" />
      <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Page not found</h1>
      <p>This page doesn’t exist or has moved. Try searching for donors, or head back home.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link to="/directory" className="button button-primary gap-2"><Search className="h-4 w-4" aria-hidden="true" />Find donors</Link>
        <Link to="/" className="button button-secondary gap-2"><Home className="h-4 w-4" aria-hidden="true" />Go home</Link>
      </div>
    </div>
  );
}
