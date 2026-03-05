import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getMovieById, getImageUrl } from "../api/tmdb";
import type { MovieDetail } from "../types/movie";
import Loading from "../components/Loading";

export default function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    setLoading(true);

    getMovieById(Number(id))
      .then((data) => {
        if (cancelled) return;
        setMovie(data);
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
  }, [id]);

  if (loading) return <Loading />;

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg mb-4">{error || "영화를 찾을 수 없습니다"}</p>
          <Link to="/" className="text-blue-500 hover:underline">
            &larr; 검색으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const poster = getImageUrl(movie.poster_path, "w500");
  const backdrop = getImageUrl(movie.backdrop_path, "original");
  const director = movie.credits?.crew.find((c) => c.job === "Director");
  const cast = movie.credits?.cast.slice(0, 10) || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {backdrop && (
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={backdrop}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent" />
        </div>
      )}

      <div className="max-w-5xl mx-auto px-4 py-8 -mt-20 relative z-10">
        <Link
          to="/"
          onClick={(e) => {
            e.preventDefault();
            window.history.back();
          }}
          className="inline-flex items-center text-blue-500 hover:underline mb-6"
        >
          &larr; 뒤로
        </Link>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 flex-shrink-0">
              {poster ? (
                <img
                  src={poster}
                  alt={movie.title}
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gray-200 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            <div className="p-6 md:p-8 flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-1">
                {movie.title}
              </h1>
              {movie.original_title !== movie.title && (
                <p className="text-gray-500 mb-2">{movie.original_title}</p>
              )}
              {movie.tagline && (
                <p className="text-gray-400 italic mb-4">"{movie.tagline}"</p>
              )}

              <div className="flex flex-wrap gap-2 mb-4">
                {movie.release_date && (
                  <span className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-600">
                    {movie.release_date}
                  </span>
                )}
                {movie.runtime > 0 && (
                  <span className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-600">
                    {movie.runtime}분
                  </span>
                )}
                {movie.genres.map((g) => (
                  <span
                    key={g.id}
                    className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-sm"
                  >
                    {g.name}
                  </span>
                ))}
              </div>

              {movie.vote_average > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-yellow-500 text-xl">★</span>
                  <span className="text-xl font-semibold">
                    {movie.vote_average.toFixed(1)}
                  </span>
                  <span className="text-gray-400 text-sm">/ 10</span>
                  <span className="text-gray-400 text-sm">
                    ({movie.vote_count.toLocaleString()}표)
                  </span>
                </div>
              )}

              <p className="text-gray-800 leading-relaxed mb-6">
                {movie.overview || "줄거리 정보가 없습니다."}
              </p>

              <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                {director && (
                  <div className="contents">
                    <dt className="font-semibold text-gray-500">감독</dt>
                    <dd className="text-gray-800">{director.name}</dd>
                  </div>
                )}
                {cast.length > 0 && (
                  <div className="contents">
                    <dt className="font-semibold text-gray-500">출연</dt>
                    <dd className="text-gray-800">
                      {cast.map((c) => c.name).join(", ")}
                    </dd>
                  </div>
                )}
                {movie.production_countries.length > 0 && (
                  <div className="contents">
                    <dt className="font-semibold text-gray-500">제작국</dt>
                    <dd className="text-gray-800">
                      {movie.production_countries.map((c) => c.name).join(", ")}
                    </dd>
                  </div>
                )}
                {movie.budget > 0 && (
                  <div className="contents">
                    <dt className="font-semibold text-gray-500">제작비</dt>
                    <dd className="text-gray-800">
                      ${movie.budget.toLocaleString()}
                    </dd>
                  </div>
                )}
                {movie.revenue > 0 && (
                  <div className="contents">
                    <dt className="font-semibold text-gray-500">수익</dt>
                    <dd className="text-gray-800">
                      ${movie.revenue.toLocaleString()}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
