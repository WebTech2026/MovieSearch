interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search movies..."
        className="w-full px-4 py-3 text-lg rounded-xl border border-gray-300 bg-white
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          shadow-sm transition-shadow hover:shadow-md"
      />
    </div>
  );
}
