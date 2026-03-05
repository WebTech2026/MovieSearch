import { useState, useEffect } from "react";
import { searchMovies } from "../api/tmdb";
import type { MovieSearchResult } from "../types/movie";

interface UseMovieSearchResult {
  movies: MovieSearchResult[];
  totalResults: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

export function useMovieSearch(
  query: string,
  page: number
): UseMovieSearchResult {
  const [movies, setMovies] = useState<MovieSearchResult[]>([]);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setMovies([]);
      setTotalResults(0);
      setTotalPages(0);
      setError(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    searchMovies(query, page)
      .then((data) => {
        if (cancelled) return;
        if (data.results.length > 0) {
          setMovies(data.results);
          setTotalResults(data.total_results);
          setTotalPages(data.total_pages);
        } else {
          setMovies([]);
          setTotalResults(0);
          setTotalPages(0);
          setError("검색 결과가 없습니다");
        }
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query, page]);

  return { movies, totalResults, totalPages, loading, error };
}
