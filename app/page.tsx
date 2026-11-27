import Link from "next/link";

type Movie = {
  title: string;
  year: number;
  genre: string;
  poster: string;
  description: string;
  top10?: boolean;
  recent?: boolean;
};

const movies: Movie[] = [
  {
    title: "Midnight Run",
    year: 2024,
    genre: "Action",
    poster: "/posters/midnight-run.svg",
    description:
      "A getaway driver has one night to cross a sleepless city with a secret someone will kill for.",
    top10: true,
  },
  {
    title: "Crimson Sky",
    year: 2025,
    genre: "Drama",
    poster: "/posters/crimson-sky.svg",
    description:
      "A lone traveler returns to his mountain hometown to face the family he left behind.",
    top10: true,
    recent: true,
  },
  {
    title: "The Last Reel",
    year: 2023,
    genre: "Thriller",
    poster: "/posters/the-last-reel.svg",
    description:
      "When an old cinema's final film reel goes missing, a projectionist discovers it holds a dangerous truth.",
  },
  {
    title: "Velvet Night",
    year: 2026,
    genre: "Romance",
    poster: "/posters/velvet-night.svg",
    description:
      "Two strangers meet on a city rooftop and share one unforgettable night under the moon.",
    recent: true,
  },
  {
    title: "Silent Witness",
    year: 2025,
    genre: "Crime",
    poster: "/posters/silent-witness.svg",
    description:
      "A night-shift detective realizes the only witness to a murder is the one person who can't speak.",
    top10: true,
  },
  {
    title: "Iron Heart",
    year: 2026,
    genre: "Action",
    poster: "/posters/iron-heart.svg",
    description:
      "A retired bodyguard is pulled back into the fight to protect the one person he failed to save.",
    recent: true,
  },
  {
    title: "Echoes of Anna",
    year: 2024,
    genre: "Mystery",
    poster: "/posters/echoes-of-anna.svg",
    description:
      "Every rainy night, a stranger hears a voice that sounds exactly like her missing sister.",
  },
  {
    title: "The Wanderer",
    year: 2024,
    genre: "Adventure",
    poster: "/posters/the-wanderer.svg",
    description:
      "An old traveler crosses the desert one last time to deliver a letter that is forty years late.",
    top10: true,
  },
];

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function ThumbIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-none stroke-current"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 11v9H3v-9h4zM7 11l4-8c1.5 0 2.5 1 2.5 2.5V9h5.5a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-black-cherry-950 text-rich-mahogany-50">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-black-cherry-800">
        <h1 className="text-2xl font-bold text-rich-mahogany-500">🎬 LNUDash</h1>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-rich-mahogany-400">Home</Link>
          <Link href="#movies" className="hover:text-rich-mahogany-400">Movies</Link>
          <Link href="#about" className="hover:text-rich-mahogany-400">About</Link>
          <Link
            href="/login"
            className="rounded-lg bg-rich-mahogany-600 px-5 py-2 font-semibold hover:bg-rich-mahogany-500 transition"
          >
            Log in
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center text-center px-6 py-24">
        <h2 className="text-4xl md:text-6xl font-extrabold">
          Your next favorite movie <span className="text-rich-mahogany-500">starts here</span>
        </h2>
        <p className="mt-4 max-w-xl text-rich-mahogany-200">
          Discover, rate, and save the movies you love.
        </p>
        <Link
          href="/login"
          className="mt-8 rounded-lg bg-rich-mahogany-600 px-8 py-3 text-lg font-semibold hover:bg-rich-mahogany-500 transition"
        >
          Get Started
        </Link>
      </section>

      {/* Movie row (Netflix-style) */}
      <section id="movies" className="relative z-10">
        <h3 className="px-6 text-2xl font-bold">Trending Now</h3>

        <div className="-mb-32 flex gap-4 overflow-x-auto px-8 pt-8 pb-40 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {movies.map((movie) => (
            <article
              key={movie.title}
              className="group relative aspect-[2/3] w-44 shrink-0 sm:w-52 md:w-56"
            >
              {/* Pop-out layer: grows on hover */}
              <div className="absolute left-0 top-0 w-full origin-top overflow-hidden rounded-xl bg-black-cherry-900 shadow-lg transition-all duration-300 ease-out group-hover:z-30 group-hover:-translate-y-2 group-hover:scale-125 group-hover:shadow-2xl group-hover:shadow-black">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={movie.poster}
                    alt={`${movie.title} poster`}
                    className="block aspect-[2/3] w-full object-cover"
                  />

                  {movie.top10 && (
                    <span className="absolute left-2 top-2 rounded bg-rich-mahogany-600 px-1.5 py-0.5 text-[10px] font-extrabold leading-tight shadow">
                      TOP
                      <br />
                      10
                    </span>
                  )}

                  {movie.recent && (
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-rich-mahogany-600 px-2.5 py-0.5 text-xs font-bold shadow">
                      Recently Added
                    </span>
                  )}
                </div>

                {/* Details: hidden until hover */}
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-52 group-hover:opacity-100">
                  <div className="p-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Play ${movie.title}`}
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition hover:bg-rich-mahogany-100"
                      >
                        <PlayIcon />
                      </button>
                      <button
                        type="button"
                        aria-label="Add to my list"
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/60 text-lg leading-none transition hover:border-white"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        aria-label="Like"
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white/60 transition hover:border-white"
                      >
                        <ThumbIcon />
                      </button>
                    </div>

                    <h4 className="mt-3 text-sm font-semibold">{movie.title}</h4>
                    <p className="text-xs text-rich-mahogany-300">
                      {movie.year} · {movie.genre}
                    </p>
                    <p className="mt-1.5 line-clamp-3 text-xs text-rich-mahogany-200">
                      {movie.description}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-black-cherry-800 px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-3xl font-bold">
            About <span className="text-rich-mahogany-500">LNUDash</span>
          </h3>
          <p className="mt-4 text-rich-mahogany-200">
            LNUDash is a movie discovery platform where you can browse trending
            films, read short descriptions, and keep track of what you want to
            watch next. We built it for movie lovers who want a simple, beautiful
            place to find their next favorite story.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-xl bg-black-cherry-900 p-6">
              <div className="text-3xl">🔍</div>
              <h4 className="mt-3 font-semibold">Discover</h4>
              <p className="mt-1 text-sm text-rich-mahogany-300">
                Explore trending movies across every genre.
              </p>
            </div>
            <div className="rounded-xl bg-black-cherry-900 p-6">
              <div className="text-3xl">⭐</div>
              <h4 className="mt-3 font-semibold">Rate</h4>
              <p className="mt-1 text-sm text-rich-mahogany-300">
                Share your opinion on the films you&apos;ve watched.
              </p>
            </div>
            <div className="rounded-xl bg-black-cherry-900 p-6">
              <div className="text-3xl">📌</div>
              <h4 className="mt-3 font-semibold">Save</h4>
              <p className="mt-1 text-sm text-rich-mahogany-300">
                Build a watchlist so you never forget a title.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black-cherry-800 py-6 text-center text-sm text-rich-mahogany-400">
        © 2026 LNUDash. All rights reserved.
      </footer>
    </main>
  );
}