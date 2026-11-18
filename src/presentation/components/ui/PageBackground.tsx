/**
 * Site-wide ambient backdrop: a fixed layer behind every section with soft
 * violet/indigo light and a faint film grain. Sections stay transparent so the
 * page reads as one continuous surface instead of stacked flat bands.
 */
export function PageBackground() {
  return (
    <div
      aria-hidden="true"
      className="page-background pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden"
    >
      <div className="page-background__glow" />
      <div className="page-background__grain" />
    </div>
  );
}
