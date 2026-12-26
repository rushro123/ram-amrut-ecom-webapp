export default function Navbar({ count }) {
  return (
    <header className="nav">
      <a className="logo" href="#top">❧ [Brand Name]</a>
      <nav><a href="#shop">Shop</a><a href="#story">Our Story</a><a href="#recipes">Recipes</a></nav>
      <a className="bag" href="#cart">Cart ({count})</a>
    </header>
  );
}
