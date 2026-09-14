import { restaurant } from "../data/restaurant";

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-ink text-cream">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(168,73,44,0.35), transparent 45%), radial-gradient(circle at 85% 75%, rgba(107,114,86,0.3), transparent 50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #e8ddce 0, #e8ddce 1px, transparent 1px, transparent 12px)",
        }}
      />
      <div className="relative mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-sm font-medium tracking-[0.2em] text-cream-dim uppercase">
          {restaurant.locationLabel}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] sm:text-7xl">
          {restaurant.name}
        </h1>
        <p className="mt-5 max-w-md text-lg text-cream-dim">
          {restaurant.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#reserve"
            className="rounded-md bg-rust px-6 py-3 text-sm font-semibold text-cream transition hover:bg-rust-dark"
          >
            Reserve a table
          </a>
          <a
            href="#menu"
            className="rounded-md border border-cream/30 px-6 py-3 text-sm font-semibold text-cream transition hover:border-cream/60"
          >
            See the menu
          </a>
        </div>
        <dl className="mt-14 grid max-w-lg grid-cols-1 gap-x-8 gap-y-3 text-sm text-cream-dim sm:grid-cols-2">
          <div>
            <dt className="font-medium text-cream">Address</dt>
            <dd>{restaurant.address}</dd>
          </div>
          <div>
            <dt className="font-medium text-cream">Phone</dt>
            <dd>{restaurant.phone}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
