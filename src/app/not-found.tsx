import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="pane pane--accent max-w-xl mx-auto mt-12">
      <div className="pane-titlebar">
        <span className="text-signal">exit 404</span>
        <span className="text-dim">ENOENT</span>
      </div>
      <div className="p-8 space-y-4">
        <h1 className="font-display text-3xl font-bold text-ink">
          Path not found
        </h1>
        <p className="text-sm text-ink-secondary font-mono ltr-token">
          The requested route does not exist in ~/portfolio.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-4 py-2 bg-brand text-brand-ink text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
        >
          cd ~/
        </Link>
      </div>
    </section>
  );
}
