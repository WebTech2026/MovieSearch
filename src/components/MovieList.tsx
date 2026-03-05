import type { MovieSearchResult } from "../types/movie";
import MovieCard from "./MovieCard";

interface MovieListProps {
  movies: MovieSearchResult[];
  onMovieClick: (id: number) => void;
}

export default function MovieList({ movies, onMovieClick }: MovieListProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
      ))}
    </div>
  );
}
