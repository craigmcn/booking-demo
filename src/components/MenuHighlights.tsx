import { menu } from "../data/restaurant";

export function MenuHighlights() {
  return (
    <section
      id="menu"
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <h2 className="font-display text-3xl text-ink sm:text-4xl">
        A few things worth ordering
      </h2>
      <p className="mt-2 max-w-lg text-ink-soft">
        The full menu changes with what's coming out of the walk-in. These have
        stuck around.
      </p>
      <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {menu.map((item) => (
          <li
            key={item.name}
            className="flex items-baseline justify-between gap-4 border-b border-ink-soft/15 pb-3"
          >
            <div>
              <p className="font-display text-lg text-ink">{item.name}</p>
              <p className="mt-0.5 text-sm text-ink-soft">{item.description}</p>
            </div>
            <span className="shrink-0 font-medium text-ink-soft">
              {item.price}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
