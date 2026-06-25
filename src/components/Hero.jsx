export default function Hero() {
  return (
    <section className="hero" id="top">
      <div>
        <p className="eyebrow">Chicago family restaurant</p>
        <h1>Reserve a table at Little Lemon</h1>
        <p>
          Fresh Mediterranean food, friendly service, and a small lemon garden
          corner for quiet dinners.
        </p>
        <a className="hero-button" href="#booking">Book now</a>
      </div>

      <aside className="hero-card" aria-label="Restaurant highlight">
        <strong>Tonight’s note</strong>
        <p>Ask for the lemon-mint iced tea if you want something light.</p>
      </aside>
    </section>
  );
}
