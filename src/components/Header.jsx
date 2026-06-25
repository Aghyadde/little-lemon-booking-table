export default function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="#top" aria-label="Little Lemon home">
        <span className="logo-mark">🍋</span>
        <span>Little Lemon</span>
      </a>

      <nav aria-label="Main navigation">
        <a href="#booking">Booking</a>
        <a href="#menu-preview">Menu</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
