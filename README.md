# AI Movie Hunter 🎬

A dark, animated movie discovery tool that lets you search by **title, actor, genre, or mood** ("I feel happy" → a matching set of recommendations). It combines a Gemini model for understanding your query with the OMDb API for real movie data and posters, and includes a "Weekend Watchlist Optimizer" that trims your list to fit however many hours you have free.

## Features

- **Flexible search** — type a movie title, an actor's name, a genre, or describe a mood, and the app figures out the intent and returns 10 matching titles.
- **Mood-based recommendations** — longer, descriptive queries are automatically routed to a mood-matching prompt instead of a literal title search.
- **Movie details modal** — poster, rating, runtime, genre, plot, cast, and similar-movie suggestions in the same genre.
- **Weekend Watchlist** — add movies to a running list, see total runtime, and get an "optimizer" that drops your lowest-rated picks if the list doesn't fit your available hours.
- **Animated galaxy background** — an interactive canvas starfield that reacts to mouse movement.
- **In-memory caching** — repeated movie lookups during a session are cached client-side to cut down on API calls.

## Tech stack

- **Frontend:** vanilla JavaScript, HTML, [Bootstrap 5](https://getbootstrap.com/) for layout/components, [GSAP](https://gsap.com/) (loaded for animation), and a hand-rolled `<canvas>` starfield.
- **Backend:** two serverless API routes (`/api/gemini`, `/api/omdb`) that proxy requests to external APIs so API keys stay server-side.
- **AI:** [Google Gemini API](https://ai.google.dev/) (currently configured for a Gemma model) for parsing search intent and generating mood-based recommendations.
- **Movie data:** [OMDb API](https://www.omdbapi.com/) for titles, posters, ratings, and details.

No frontend framework or build step is used — `index.html` loads `script.js` and `style.css` directly.

## Project structure

```
.
├── index.html       # Page markup: search bar, movie grid, details modal, watchlist modal
├── script.js        # All client-side logic: search flow, API calls, rendering, watchlist/optimizer
├── style.css        # Custom styling on top of Bootstrap
└── api/
    ├── gemini.js    # Serverless proxy to the Gemini API (keeps GEMINI_KEY server-side)
    └── omdb.js      # Serverless proxy to the OMDb API (keeps OMDB_KEY server-side)
```

## Setup

This project is built to run as a static site with serverless functions (e.g. on [Vercel](https://vercel.com/)).

1. **Clone the repo**
   ```bash
   git clone https://github.com/builtbysamarth/AI-MovieHunter.git
   cd AI-MovieHunter
   ```

2. **Get API keys**
   - A Gemini API key from [Google AI Studio](https://aistudio.google.com/).
   - A free OMDb API key from [omdbapi.com](https://www.omdbapi.com/apikey.aspx).

3. **Set environment variables**

   | Variable     | Used by         | Purpose                               |
   |--------------|------------------|----------------------------------------|
   | `GEMINI_KEY` | `api/gemini.js`  | Authenticates calls to the Gemini API |
   | `OMDB_KEY`   | `api/omdb.js`    | Authenticates calls to the OMDb API   |

   For local development with the Vercel CLI, create a `.env.local` file:
   ```
   GEMINI_KEY=your_gemini_api_key
   OMDB_KEY=your_omdb_api_key
   ```
   If deploying on Vercel, add the same two variables under Project Settings → Environment Variables instead.

4. **Run it locally**
   ```bash
   npm install -g vercel
   vercel dev
   ```
   This serves `index.html` and runs the `/api/*` functions locally. Then open the printed local URL in your browser.

## How search works

- Short, specific queries (a title, actor, or genre) go through `searchWithAIHelp`, which asks Gemini to correct spelling, detect intent, and return 10 matching IMDb titles.
- Longer queries or ones containing "feel" are treated as a mood description and go through `searchByMood`, which asks Gemini for 10 titles matching that mood.
- Returned titles are looked up in parallel against OMDb, filtered to valid results with posters, sorted by IMDb rating, and the top 10 are displayed.

## Notes

- The Gemini model used by `api/gemini.js` is currently hardcoded; if you change it, make sure it's a model your API key has access to and that it supports `generateContent`.
- OMDb's free tier has a daily request limit — heavy use may require a paid OMDb key.

## License

No license file is currently included in this repository. Add one (e.g. MIT) if you intend for others to reuse this code.
