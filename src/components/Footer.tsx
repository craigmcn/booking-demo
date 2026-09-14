import { restaurant } from "../data/restaurant";

export function Footer() {
  return (
    <footer className="bg-ink text-cream-dim">
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-xl text-cream">{restaurant.name}</p>
            <p className="mt-1 text-sm">{restaurant.address}</p>
          </div>
          <div>
            <p className="font-medium text-cream">Hours</p>
            <ul className="mt-1 space-y-0.5 text-sm">
              {restaurant.hours.map((h) => (
                <li key={h.days}>
                  {h.days}: {h.time}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium text-cream">Reach us</p>
            <ul className="mt-1 space-y-0.5 text-sm">
              <li>{restaurant.phone}</li>
              <li>{restaurant.email}</li>
            </ul>
          </div>
        </div>
        <p className="mt-10 text-xs text-cream-dim/60">
          Portfolio demo — {restaurant.name} is a fictional restaurant. Built
          with React, Tailwind CSS, Motion, and Firebase.
        </p>
      </div>
    </footer>
  );
}
