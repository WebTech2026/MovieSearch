import type { SearchResponse, MovieDetail } from "../types/movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const headers = {
  Authorization: `Bearer ${API_KEY}`,
  "Content-Type": "application/json",
};

export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export function getImageUrl(
  path: string | null,
  size: "w200" | "w300" | "w500" | "original" = "w500"
): string {
  if (!path) return "";
  return `${IMAGE_BASE_URL}/${size}${path}`;
}

export async function searchMovies(
  query: string,
  page: number = 1
): Promise<SearchResponse> {
  const params = new URLSearchParams({
    query,
    page: String(page),
    language: "ko-KR",
  });
  const res = await fetch(`${BASE_URL}/search/movie?${params}`, { headers });
  if (!res.ok) throw new Error("Network error");
  return res.json();
}

export async function getMovieById(id: number): Promise<MovieDetail> {
  const params = new URLSearchParams({
    language: "ko-KR",
    append_to_response: "credits",
  });
  const res = await fetch(`${BASE_URL}/movie/${id}?${params}`, { headers });
  if (!res.ok) throw new Error("Network error");
  return res.json();
}
