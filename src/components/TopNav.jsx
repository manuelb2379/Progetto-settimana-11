const VOCI = ['Trending', 'Podcast', 'Moods and genres', 'New releases', 'Discover'];

/* voci solo grafiche in cima alla pagina */
const TopNav = () => {
  return (
    <nav className="top-nav d-none d-md-flex justify-content-center gap-4 mb-4">
      {VOCI.map((voce) => (
        <a key={voce} href="#" onClick={(e) => e.preventDefault()}>
          {voce}
        </a>
      ))}
    </nav>
  );
};

export default TopNav;