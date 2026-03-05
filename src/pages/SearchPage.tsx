import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useDarkMode } from "../hooks/useDarkMode";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";
import MovieModal from "../components/MovieModal";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const { isDark, toggle: toggleDark } = useDarkMode();

  const debouncedQuery = useDebounce(query, 300);
  const { movies, totalResults, totalPages, loading, error } = useMovieSearch(
    debouncedQuery,
    page
  );

  const handleQueryChange = (value: string) => {
    setSearchParams(value ? { q: value, page: "1" } : {});
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams({ q: query, page: String(newPage) });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="bg-white shadow-sm sticky top-0 z-10 dark:bg-gray-800 dark:shadow-gray-900/30">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <h1
            onClick={() => setSearchParams({})}
            className="text-xl font-bold text-gray-900 whitespace-nowrap dark:text-white cursor-pointer"
          >
            MovieSearch
          </h1>
          <SearchBar value={query} onChange={handleQueryChange} />
          <button
            onClick={toggleDark}
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg
              hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors
              text-gray-500 dark:text-gray-400"
            title={isDark ? "라이트 모드" : "다크 모드"}
          >
            {isDark ? (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM7.5 12a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM18.894 6.166a.75.75 0 00-1.06-1.06l-1.591 1.59a.75.75 0 101.06 1.061l1.591-1.59zM21.75 12a.75.75 0 01-.75.75h-2.25a.75.75 0 010-1.5H21a.75.75 0 01.75.75zM17.834 18.894a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 10-1.061 1.06l1.59 1.591zM12 18a.75.75 0 01.75.75V21a.75.75 0 01-1.5 0v-2.25A.75.75 0 0112 18zM7.758 17.303a.75.75 0 00-1.061-1.06l-1.591 1.59a.75.75 0 001.06 1.061l1.591-1.59zM6 12a.75.75 0 01-.75.75H3a.75.75 0 010-1.5h2.25A.75.75 0 016 12zM6.697 7.757a.75.75 0 001.06-1.06l-1.59-1.591a.75.75 0 00-1.061 1.06l1.59 1.591z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.98 10.503 10.503 0 01-9.694 6.46c-5.799 0-10.5-4.701-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 01.818.162z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading && <Loading />}

        {error && !loading && (
          <p className="text-center text-gray-500 dark:text-gray-400 py-10">{error}</p>
        )}

        {!loading && !error && movies.length === 0 && !query && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🎬</p>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              영화를 검색해보세요
            </p>
          </div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
              "{debouncedQuery}" 검색 결과 {totalResults.toLocaleString()}건
            </p>
            <MovieList movies={movies} onMovieClick={setSelectedMovieId} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>

      {selectedMovieId !== null && (
        <MovieModal
          movieId={selectedMovieId}
          onClose={() => setSelectedMovieId(null)}
        />
      )}
    </div>
  );
}
