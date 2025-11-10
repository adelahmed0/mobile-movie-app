const API_KEY = process.env.EXPO_PUBLIC_MOVIE_API_KEY;

if (!API_KEY) {
  console.warn(
    "EXPO_PUBLIC_MOVIE_API_KEY is missing. Movie API calls will fail."
  );
}

export const TMB_CONFIG = {
  BASE_URL: "https://api.themoviedb.org/3",
  API_KEY: API_KEY || "",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY || ""}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
  if (!API_KEY) {
    throw new Error(
      "Movie API key is not configured. Please set EXPO_PUBLIC_MOVIE_API_KEY environment variable."
    );
  }

  const endpoint = query
    ? `${TMB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMB_CONFIG.BASE_URL}/discover/movie?sort_by=popularity.desc`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: TMB_CONFIG.headers,
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch movies: ${response.statusText}`);
  }
  const data = await response.json();
  return data.results || [];
};

export const fetchMovieDetails = async (
  movieId: string
): Promise<MovieDetails> => {
  try {
    if (!API_KEY) {
      throw new Error(
        "Movie API key is not configured. Please set EXPO_PUBLIC_MOVIE_API_KEY environment variable."
      );
    }

    const response = await fetch(
      `${TMB_CONFIG.BASE_URL}/movie/${movieId}?api_key=${API_KEY}`,
      {
        method: "GET",
        headers: TMB_CONFIG.headers,
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch movie details: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error);
    throw error;
  }
};

// /discover/movie
