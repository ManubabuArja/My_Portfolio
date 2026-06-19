import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <p className="font-mono text-sm text-accent-cyan">{"// 404"}</p>
      <h1 className="font-display text-3xl font-bold text-ink">
        This route doesn&apos;t exist.
      </h1>
      <p className="max-w-md text-ink-muted">
        The page you&apos;re looking for moved, or never did.
      </p>
      <Link
        href="/"
        className="rounded-full bg-grad-primary px-6 py-2.5 text-sm font-semibold text-base"
      >
        Back to home
      </Link>
    </div>
  );
}
