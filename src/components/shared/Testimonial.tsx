interface TestimonialProps {
  quote: string;
  name: string;
  title?: string;
}

export function Testimonial({ quote, name, title }: TestimonialProps) {
  return (
    <blockquote className="rounded-lg border bg-white p-6 shadow-sm">
      <p className="text-gray-700 italic leading-relaxed">
        &ldquo;{quote}&rdquo;
      </p>
      <footer className="mt-4">
        <cite className="not-italic">
          <span className="font-semibold text-gray-900">{name}</span>
          {title && (
            <span className="block text-sm text-gray-500">{title}</span>
          )}
        </cite>
      </footer>
    </blockquote>
  );
}
