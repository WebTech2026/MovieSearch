interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex-1">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="영화를 검색하세요..."
        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 bg-white
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          shadow-sm transition-shadow hover:shadow-md
          dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
      />
    </div>
  );
}
