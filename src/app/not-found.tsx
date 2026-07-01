import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-6 md:px-16">
      <div className="text-center">
        <h1 className="text-headline-lg text-primary mb-[var(--spacing-stack-md)]">
          Page Not Found
        </h1>
        <p className="text-body-lg text-on-surface-variant mb-[var(--spacing-stack-lg)]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded font-semibold hover:opacity-90 transition-opacity"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
