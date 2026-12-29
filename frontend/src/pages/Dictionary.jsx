import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import catSprite from "../assets/search-cat.png";
import dogSprite from "../assets/search-dog.png";
import dogHouse from "../assets/dog-house.svg";
import "./Dictionary.css";

const API = "http://localhost:8000";
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const VIDEO_EXTENSION = /\.(mp4|webm|ogv)$/i;
const helloCopies = import.meta.glob("../assets/{hello,hello-2}.{mp4,webm}", {
  eager: true,
  query: "?url",
  import: "default",
});
const dictionaryFields = [
  ["description", "Meaning"],
  ["example_english", "English example"],
  ["example_asl", "ASL gloss (sign notation)"],
  ["usage_notes", "When to use it"],
  ["register", "Formality"],
];

function webUrl(value) {
  if (!value) return null;

  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url : null;
  } catch {
    return null;
  }
}

function videoFor(demo) {
  if (!demo) return null;

  const filePage = /^\/wiki\/File(?::|%3a)([^/]+)$/i.exec(demo.pathname);
  if (filePage) {
    const [, filename] = filePage;
    if (demo.hostname !== "commons.wikimedia.org" || !VIDEO_EXTENSION.test(filename)) {
      return null;
    }

    const localName = { "Hello1.ogv": "hello", "Hello2.ogv": "hello-2" }[filename];
    if (localName) {
      const localVideo = helloCopies[`../assets/${localName}.mp4`] ??
        helloCopies[`../assets/${localName}.webm`];
      if (localVideo) return { src: localVideo };
    }

    if (filename === "Hello1.ogv") {
      return {
        src: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Hello1.ogv",
        poster: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Hello1.ogv/250px-Hello1.ogv.jpg",
      };
    }

    return { src: `https://commons.wikimedia.org/wiki/Special:FilePath/${filename}` };
  }

  return VIDEO_EXTENSION.test(demo.pathname) ? { src: demo.href } : null;
}

function SignDemo({ sign, title }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const demo = webUrl(sign.video_source_url);
  const license = webUrl(sign.video_license_url);
  const youtubeHost = demo && ["www.youtube.com", "www.youtube-nocookie.com"].includes(demo.hostname);
  const youtubeEmbed = youtubeHost && /^\/embed\/([\w-]{11})\/?$/.exec(demo.pathname);

  if (youtubeEmbed) {
    const [, videoId] = youtubeEmbed;

    return (
      <div className="sign-demo">
        <iframe
          className="sign-embed"
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={`${title} demonstration`}
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
        <p className="sign-credit">
          {sign.video_creator && `Video by ${sign.video_creator} · `}
          <a href={`https://www.youtube.com/watch?v=${videoId}`}>Watch on YouTube</a>
        </p>
      </div>
    );
  }

  const video = videoFor(demo);

  return (
    <div className="sign-demo">
      {video && (
        <video
          aria-label={`${title} demonstration`}
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      )}
      {videoFailed && <p role="status">This video couldn’t play in your browser.</p>}
      {demo && !video && <a href={demo.href}>Open {title} demonstration</a>}
      {(sign.video_creator || license || video) && (
        <p className="sign-credit">
          {sign.video_creator && `Video by ${sign.video_creator}`}
          {sign.video_creator && license && " · "}
          {license && <a href={license.href}>License</a>}
          {video && (sign.video_creator || license) && " · "}
          {video && <a href={demo.href}>Source</a>}
        </p>
      )}
    </div>
  );
}

function SignVariant({ variant, entryLabel, fallbackName }) {
  const alternateLabel = variant.label.toLowerCase() === entryLabel.toLowerCase()
    ? "" : variant.label;
  const name = variant.variant_name || alternateLabel || fallbackName;
  const title = name ? `${entryLabel} · ${name}` : entryLabel;

  return (
    <div className="sign-variant">
      {name && <h4>{name}</h4>}
      {variant.variant_notes && <p>{variant.variant_notes}</p>}
      {webUrl(variant.video_source_url) && <SignDemo sign={variant} title={title} />}
    </div>
  );
}

function SignCard({ entry, headingRef }) {
  const [alternativesOpen, setAlternativesOpen] = useState(false);
  const fields = dictionaryFields.filter(([key]) => entry[key]);
  const [mainVideo, ...alternatives] = entry.variants.filter((variant) =>
    webUrl(variant.video_source_url)
  );
  const mainVariant = mainVideo ?? entry.variants.find((variant) =>
    variant.variant_notes || variant.variant_name
  );

  return (
    <article className="sign-card" aria-labelledby="sign-heading">
      {entry.topic && <p className="sign-category">{entry.topic}</p>}
      <h3 id="sign-heading" ref={headingRef} tabIndex={-1}>{entry.label}</h3>
      {mainVariant && (
        <SignVariant variant={mainVariant} entryLabel={entry.label} />
      )}
      {!mainVariant && <p className="sign-credit">Demonstration pending.</p>}
      {alternatives.length > 0 && (
        <details
          className="sign-alternatives"
          onToggle={(event) => setAlternativesOpen(event.currentTarget.open)}
        >
          <summary>Alternative signs</summary>
          <div className="sign-alternative-list">
            {alternativesOpen && alternatives.map((variant, index) => (
              <SignVariant
                key={variant.id}
                variant={variant}
                entryLabel={entry.label}
                fallbackName={alternatives.length > 1 ? `Alternative ${index + 1}` : ""}
              />
            ))}
          </div>
        </details>
      )}
      {fields.length > 0 && (
        <dl className="sign-details">
          {fields.map(([key, title]) => (
            <div key={key}>
              <dt>{title}</dt>
              <dd>{entry[key]}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

function VocabularySuggestion() {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const fields = new FormData(form);
    const suggestion = fields.get("suggestion").trim();
    const notes = fields.get("notes").trim();
    if (!suggestion) {
      setStatus("empty");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(`${API}/dictionary/suggestions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ suggestion, notes }),
      });
      if (!response.ok) throw new Error("Suggestion request failed.");

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <details className="sign-suggestion">
      <summary>Suggest vocabulary</summary>
      <form onSubmit={submit}>
        <label htmlFor="vocabulary-suggestion">Word, phrase, or topic</label>
        <input id="vocabulary-suggestion" name="suggestion" required maxLength={120} />
        <label htmlFor="vocabulary-notes">Why would it help? (optional)</label>
        <textarea id="vocabulary-notes" name="notes" rows={3} maxLength={500} />
        <button type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send suggestion"}
        </button>
        {status === "success" && <p role="status">Thanks. Your suggestion was saved for the team.</p>}
        {status === "empty" && <p role="alert">Enter a word, phrase, or topic.</p>}
        {status === "error" && <p role="alert">Couldn't save your suggestion. Try again.</p>}
      </form>
    </details>
  );
}

function SearchPet({ name, sprite }) {
  function greet(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const image = event.currentTarget.querySelector("img");
    image.getAnimations().forEach((animation) => animation.cancel());
    image.animate(
      [{ translate: "0 0" }, { translate: "0 -12px" }, { translate: "0 0" }],
      { duration: 380, easing: "ease-in-out" },
    );
  }

  return (
    <button
      type="button"
      className={`search-pet search-pet--${name}`}
      aria-label={`Say hi to the ${name}`}
      onClick={greet}
    >
      <span className="search-pet-step">
        <img src={sprite} alt="" draggable="false" />
      </span>
    </button>
  );
}

export default function Dictionary() {
  const [query, setQuery] = useState("");
  const [topics, setTopics] = useState([]);
  const [request, setRequest] = useState(null);
  const [view, setView] = useState({ status: "idle", signs: [] });
  const [selectedId, setSelectedId] = useState(null);
  const [petsPaused, setPetsPaused] = useState(false);
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef();
  const searchRef = useRef(null);
  const headingRef = useRef(null);
  const selectedSign = view.signs.find((sign) => sign.id === selectedId);

  useEffect(() => {
    if (selectedId !== null) headingRef.current?.focus();
  }, [selectedId]);

  useEffect(() => () => window.clearTimeout(typingTimer.current), []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API}/dictionary/topics`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() : [])
      .then((topics) => {
        if (!controller.signal.aborted && Array.isArray(topics)) setTopics(topics);
      })
      .catch(() => undefined);
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!request) return;

    const controller = new AbortController();
    const params = new URLSearchParams();
    if (request.query) params.set("q", request.query);
    if (request.topic) params.set("topic", request.topic);
    const path = params.size ? `/dictionary?${params}` : "/dictionary";

    async function loadSigns() {
      try {
        const response = await fetch(`${API}${path}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Sign request failed.");

        const signs = await response.json();
        if (!Array.isArray(signs)) throw new Error("Invalid sign response.");
        if (controller.signal.aborted) return;

        const matches = request.letter ? signs.filter((sign) => (
          sign.label.trim().normalize("NFD").toUpperCase().startsWith(request.letter)
        )) : signs;
        setView({ status: "success", signs: matches });
      } catch {
        if (!controller.signal.aborted) {
          setView({ status: "error", signs: [] });
        }
      }
    }

    loadSigns();
    return () => controller.abort();
  }, [request]);

  function load(filters) {
    setSelectedId(null);
    setView({ status: "loading", signs: [] });
    setRequest({ ...filters });
  }

  function updateQuery(event) {
    setQuery(event.target.value);
    setTyping(true);
    window.clearTimeout(typingTimer.current);
    typingTimer.current = window.setTimeout(() => setTyping(false), 800);
  }

  function handleSearch(event) {
    event.preventDefault();
    setTyping(false);
    load({ query: query.trim(), letter: "", topic: request?.topic ?? "" });
  }

  function browseLetter(letter) {
    setQuery("");
    load({ query: "", letter, topic: "" });
  }

  function resetSearch() {
    setQuery("");
    setSelectedId(null);
    setRequest(null);
    setView({ status: "idle", signs: [] });
    searchRef.current?.focus();
  }

  let resultsTitle = "All signs";
  if (request?.letter) resultsTitle = `Signs starting with ${request.letter}`;
  if (request?.query) resultsTitle = `Search results for “${request.query}”`;

  return (
    <main className={`sign-library${request ? " sign-library--browsing" : ""}`}>
      <Link className="home-link" to="/">
        <img src={dogHouse} alt="" draggable="false" />
        <span>Home</span>
      </Link>
      <header className="library-hero">
        <h1>ASL Sign Library</h1>
        <div className="search-stage" data-pets-paused={petsPaused || typing}>
          <form className="sign-search" role="search" onSubmit={handleSearch}>
            <label className="visually-hidden" htmlFor="sign-query">Search by sign name</label>
            <span className="search-icon" aria-hidden="true" />
            <input
              ref={searchRef}
              id="sign-query"
              type="search"
              value={query}
              onChange={updateQuery}
            />
            <button className="search-submit" type="submit">Search</button>
          </form>
          <SearchPet name="cat" sprite={catSprite} />
          <SearchPet name="dog" sprite={dogSprite} />
          <button
            className="pet-motion"
            type="button"
            aria-label="Pause pet animations"
            aria-pressed={petsPaused}
            title={petsPaused ? "Resume pets" : "Pause pets"}
            onClick={() => setPetsPaused((paused) => !paused)}
          />
        </div>
        <nav className="sign-alphabet" aria-label="Browse signs by first letter">
          {Array.from(ALPHABET, (letter) => (
            <button
              key={letter}
              type="button"
              aria-label={`Signs starting with ${letter}`}
              aria-pressed={request?.letter === letter}
              onClick={() => browseLetter(letter)}
            >
              {letter}
            </button>
          ))}
        </nav>
      </header>

      {request && (
        <section className="sign-results" aria-labelledby="results-heading">
          <header className="results-header">
            <h2 id="results-heading">{resultsTitle}</h2>
            <button type="button" onClick={resetSearch}>Back to search</button>
          </header>

          <div className={`results-layout${selectedSign ? " results-layout--selected" : ""}`}>
            <div className="results-list">
              <div className="results-filters">
                {topics.length > 0 && (
                  <div className="sign-topic-filter">
                    <label htmlFor="sign-topic">Filter by topic</label>
                    <select
                      id="sign-topic"
                      value={request.topic}
                      onChange={(event) => load({ ...request, topic: event.target.value })}
                    >
                      <option value="">All topics</option>
                      {topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
                    </select>
                  </div>
                )}
                <VocabularySuggestion />
              </div>

              <p className="sign-status" role="status">
                {view.status === "loading" && "Loading signs…"}
                {view.status === "success" && (
                  view.signs.length === 0
                    ? "No signs found."
                    : `${view.signs.length} ${view.signs.length === 1 ? "sign" : "signs"}`
                )}
              </p>
              {view.status === "error" && (
                <div className="sign-error">
                  <p role="alert">Couldn't load signs. Try again.</p>
                  <button type="button" onClick={() => load(request)}>Retry</button>
                </div>
              )}
              {view.signs.length > 0 && (
                <ul className="sign-list">
                  {view.signs.map((entry) => (
                    <li key={entry.id}>
                      <button
                        type="button"
                        aria-pressed={entry.id === selectedId}
                        onClick={() => setSelectedId(entry.id)}
                      >
                        {entry.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {selectedSign && (
              <SignCard key={selectedSign.id} entry={selectedSign} headingRef={headingRef} />
            )}
          </div>
        </section>
      )}
    </main>
  );
}
