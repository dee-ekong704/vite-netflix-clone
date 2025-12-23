import "./App.css";

const rows = [
  {
    title: "Trending Now",
    items: ["The Night Shift", "Deep Blue", "Midnight Run", "Lost Signal", "Echoes"],
  },
  {
    title: "Top Picks For You",
    items: ["The Wireframe", "404 Love", "Cache Me If You Can", "Null Island", "Late Commit"],
  },
  {
    title: "New Releases",
    items: ["Turbopack Tales", "Supabase Stories", "Deploy Day", "Merge Conflict", "Hotfix"],
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <div className="brand">NETFLIX</div>
        <div className="navLinks">
          <a href="#home">Home</a>
          <a href="#tv">TV Shows</a>
          <a href="#movies">Movies</a>
          <a href="#mylist">My List</a>
        </div>
        <button className="signIn">Sign In</button>
      </header>

      <section className="hero" id="home">
        <div className="heroOverlay" />
        <div className="heroContent">
          <h1>Stranger Code</h1>
          <p>
            A quick Vite + React clone layout for extra credit. Clean UI, rows, cards, and hover.
          </p>
          <div className="heroButtons">
            <button className="primary">Play</button>
            <button className="secondary">More Info</button>
          </div>
        </div>
      </section>

      <main className="content">
        {rows.map((row) => (
          <section key={row.title} className="row">
            <h2>{row.title}</h2>
            <div className="cards">
              {row.items.map((name) => (
                <div key={name} className="card" title={name}>
                  <div className="thumb" />
                  <div className="cardTitle">{name}</div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        <p>Vite + React • Netflix-style UI clone • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}