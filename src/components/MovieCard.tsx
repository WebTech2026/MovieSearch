import { Link } from "react-router-dom";
import type { MovieSearchResult } from "../types/movie";
import { getImageUrl } from "../api/tmdb";

interface MovieCardProps {
  movie: MovieSearchResult;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const poster = getImageUrl(movie.poster_path, "w300");

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group block rounded-xl overflow-hidden bg-white shadow-md
        hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[2/3] overflow-hidden bg-gray-200">
        {poster ? (
          <img
            src={poster}
            alt={movie.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No Image
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 truncate text-sm">
          {movie.title}
        </h3>
        <div className="flex items-center justify-between mt-1">
          <p className="text-xs text-gray-500">
            {movie.release_date?.slice(0, 4) || "N/A"}
          </p>
          {movie.vote_average > 0 && (
            <p className="text-xs text-yellow-600 font-medium">
              ★ {movie.vote_average.toFixed(1)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
