/**
 * What shows for an instant while a product page streams in after a client-side
 * navigation: the page's own frame — breadcrumb line, gallery and buy column — in
 * quiet sand blocks, at the same sizes, so nothing jumps when the piece arrives.
 */
export function PdpSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading the piece" className="shell pt-3 pb-16">
      <div className="h-9 w-64 max-w-full py-3">
        <div className="h-3 w-full bg-sand" />
      </div>
      <div className="mt-2 grid gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12 xl:gap-x-16">
        <div className="-mx-[var(--shell-pad)] aspect-[4/5] bg-sand lg:mx-0" />
        <div className="space-y-4">
          <div className="h-3 w-28 bg-sand" />
          <div className="h-8 w-3/4 bg-sand" />
          <div className="h-5 w-20 bg-sand" />
          <div className="h-16 w-full bg-sand/70" />
          <div className="grid grid-cols-3 gap-2 pt-4">
            <div className="h-13 bg-sand" />
            <div className="h-13 bg-sand" />
            <div className="h-13 bg-sand" />
          </div>
          <div className="h-13 w-full bg-sand" />
        </div>
      </div>
    </div>
  );
}
