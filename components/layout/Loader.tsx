import Image from "next/image";

/**
 * First-visit brand intro. Pure CSS so it plays before hydration;
 * skipped for the rest of the session via html[data-seen].
 */
export function Loader() {
  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-logo flex flex-col items-center gap-6">
        <Image
          src="/brand/marami-logo@2x.png"
          alt=""
          width={452}
          height={134}
          className="h-auto w-[220px] sm:w-[260px]"
          loading="eager"
          fetchPriority="high"
        />
        <div className="h-[3px] w-[180px] overflow-hidden rounded-full bg-brand-50">
          <div className="loader-bar h-full w-full rounded-full bg-brand" />
        </div>
        <p className="type-caption text-muted">Real estate, in real time.</p>
      </div>
    </div>
  );
}
