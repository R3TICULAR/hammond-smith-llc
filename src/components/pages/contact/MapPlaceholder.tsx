/**
 * Map placeholder for the Contact page.
 * Displays a styled container indicating a map will be added later.
 *
 * Requirements: 7.8
 */
export function MapPlaceholder() {
  return (
    <div
      className="aspect-video bg-surface-container-high rounded-lg flex items-center justify-center"
      role="img"
      aria-label="Map placeholder showing office location"
    >
      <p className="text-on-surface-variant text-body-md">Map Coming Soon</p>
    </div>
  );
}
