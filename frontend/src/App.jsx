import { useState } from "react";

const API = "http://localhost:8000";

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setError("");
    try {
      const res = await fetch(`${API}/signs/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error();
      setResults(await res.json());
      setSearched(true);
    } catch {
      setError("Couldn't reach the server.");
    }
  }

  return (
    <main>
      <h1>ASL Sign Library</h1>
      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a sign, like hello"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p>{error}</p>}
      {searched && results.length === 0 && <p>No signs found.</p>}

      {results.map((sign) => (
        <article key={sign.id}>
          <h2>{sign.label}</h2>
          <video src={sign.video_source_url} controls width="400" />
          <p>
            Video by {sign.video_creator} ·{" "}
            <a href={sign.video_license_url}>License</a>
          </p>
        </article>
      ))}
    </main>
  );
}