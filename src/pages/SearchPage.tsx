import { useSearchParams } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce";
import { useMovieSearch } from "../hooks/useMovieSearch";
import SearchBar from "../components/SearchBar";
import MovieList from "../components/MovieList";
import Pagination from "../components/Pagination";
import Loading from "../components/Loading";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);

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
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            MovieSearch
          </h1>
          <SearchBar value={query} onChange={handleQueryChange} />
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {loading && <Loading />}

        {error && !loading && (
          <p className="text-center text-gray-500 py-10">{error}</p>
        )}

        {!loading && !error && movies.length === 0 && !query && (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🎬</p>
            <p className="text-gray-500 text-lg">
              영화를 검색해보세요
            </p>
          </div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <p className="text-sm text-gray-500 mb-4">
              "{debouncedQuery}" 검색 결과 {totalResults.toLocaleString()}건
            </p>
            <MovieList movies={movies} />
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </main>
    </div>
  );
}
