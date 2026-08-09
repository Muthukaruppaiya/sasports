export function Testimonials() {
  const items = [
    {
      quote: "English willow that actually feels match-ready.",
      name: "Club Batter",
      detail: "Chennai",
    },
    {
      quote: "WhatsApp ordering was fast — bat shipped same week.",
      name: "Weekend League",
      detail: "Worldwide buyer",
    },
    {
      quote: "Custom engraving made the gift unforgettable.",
      name: "Gift Order",
      detail: "Kids kit",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice to-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-sky-dark">
            Voice of the Game
          </p>
          <h2 className="mt-2 font-display text-4xl tracking-wide text-navy md:text-5xl">
            Trusted by Cricketers
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <blockquote
              key={item.quote}
              className="rounded-2xl border border-sky/15 bg-white p-6 shadow-soft"
            >
              <div className="mb-3 text-bat-orange">★★★★★</div>
              <p className="text-sm text-muted">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4">
                <p className="font-semibold text-navy">{item.name}</p>
                <p className="text-xs text-sky-dark">{item.detail}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
