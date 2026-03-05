import { useEffect, useState } from "react";
import { getMovieById, getImageUrl } from "../api/tmdb";
import type { MovieDetail } from "../types/movie";
import Loading from "./Loading";

interface MovieModalProps {
  movieId: number;
  onClose: () => void;
}

export default function MovieModal({ movieId, onClose }: MovieModalProps) {
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    getMovieById(movieId)
      .then((data) => {
        if (!cancelled) setMovie(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const director = movie?.credits?.crew.find((c) => c.job === "Director");
  const cast = movie?.credits?.cast.slice(0, 10) || [];
  const poster = movie ? getImageUrl(movie.poster_path, "w500") : "";
  const backdrop = movie ? getImageUrl(movie.backdrop_path, "original") : "";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full
            bg-black/40 text-white hover:bg-black/60 transition-colors"
        >
          ✕
        </button>

        {loading && <div className="py-20"><Loading /></div>}

        {error && (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            {error}
          </div>
        )}

        {!loading && !error && movie && (
          <>
            {backdrop && (
              <div className="relative aspect-video overflow-hidden rounded-t-2xl">
                <img src={backdrop} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 dark:from-gray-800 dark:via-gray-800/40 to-transparent" />
              </div>
            )}

            <div className="p-6 md:flex gap-6">
              <div className="flex-shrink-0 w-48 mx-auto md:mx-0">
                {poster ? (
                  <img
                    src={poster}
                    alt={movie.title}
                    className="w-full rounded-xl shadow-lg"
                  />
                ) : (
                  <div className="w-full aspect-[2/3] bg-gray-200 dark:bg-gray-700 rounded-xl flex items-center justify-center text-gray-400">
                    No Image
                  </div>
                )}
              </div>

              <div className="mt-4 md:mt-0 flex-1 min-w-0">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {movie.title}
                </h2>
                {movie.original_title !== movie.title && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {movie.original_title}
                  </p>
                )}
                {movie.tagline && (
                  <p className="text-sm text-gray-400 italic mt-1">
                    "{movie.tagline}"
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-3">
                  {movie.release_date && (
                    <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-300">
                      {movie.release_date}
                    </span>
                  )}
                  {movie.runtime > 0 && (
                    <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-600 dark:text-gray-300">
                      {movie.runtime}분
                    </span>
                  )}
                  {movie.genres.map((g) => (
                    <span
                      key={g.id}
                      className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded text-xs"
                    >
                      {g.name}
                    </span>
                  ))}
                </div>

                {movie.vote_average > 0 && (
                  <div className="flex items-center gap-1.5 mt-3">
                    <span className="text-yellow-500">★</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {movie.vote_average.toFixed(1)}
                    </span>
                    <span className="text-xs text-gray-400">/ 10</span>
                    <span className="text-xs text-gray-400">
                      ({movie.vote_count.toLocaleString()}표)
                    </span>
                  </div>
                )}

                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
                  {movie.overview || "줄거리 정보가 없습니다."}
                </p>

                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 text-sm mt-4">
                  {director && (
                    <div className="contents">
                      <dt className="font-semibold text-gray-500 dark:text-gray-400">감독</dt>
                      <dd className="text-gray-800 dark:text-gray-200">{director.name}</dd>
                    </div>
                  )}
                  {cast.length > 0 && (
                    <div className="contents">
                      <dt className="font-semibold text-gray-500 dark:text-gray-400">출연</dt>
                      <dd className="text-gray-800 dark:text-gray-200">
                        {cast.map((c) => c.name).join(", ")}
                      </dd>
                    </div>
                  )}
                  {movie.budget > 0 && (
                    <div className="contents">
                      <dt className="font-semibold text-gray-500 dark:text-gray-400">제작비</dt>
                      <dd className="text-gray-800 dark:text-gray-200">
                        ${movie.budget.toLocaleString()}
                      </dd>
                    </div>
                  )}
                  {movie.revenue > 0 && (
                    <div className="contents">
                      <dt className="font-semibold text-gray-500 dark:text-gray-400">수익</dt>
                      <dd className="text-gray-800 dark:text-gray-200">
                        ${movie.revenue.toLocaleString()}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
