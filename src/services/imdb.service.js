import axios from "axios";

const IMDB_TOP250_URL = "https://www.imdb.com/chart/top?ref_=nv_mv_250";

export const fetchImdbTop250 = async () => {
  const { data: html } = await axios.get(IMDB_TOP250_URL, {
    headers: {
      // important: without user-agent imdb blocks sometimes
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });

  // ✅ Extract JSON-LD
  const match = html.match(
    /<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/
  );

  if (!match) {
    throw new Error("IMDb JSON-LD not found (page structure changed)");
  }

  const json = JSON.parse(match[1]);

  // json.itemListElement => list of movies
  const list = json?.itemListElement || [];

  const movies = list.map((item) => {
    const m = item.item;

    return {
      title: m?.name || "",
      poster: m?.image || "",
      description: "", // imdb chart doesn't always provide description
      rating: 0, // rating not in JSON-LD usually
      duration: 0,
      releaseDate: m?.datePublished ? new Date(m.datePublished) : null,
      imdbId: m?.url ? m.url.split("/title/")[1]?.split("/")[0] : "",
    };
  });

  return movies.filter((m) => m.title && m.imdbId);
};
