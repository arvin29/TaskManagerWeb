export default function SearchBar({ searchTitle, setSearchTitle }) {
  return (
    <input
      className="search-input"
      placeholder="Search task"
      value={searchTitle}
      onChange={(e) => setSearchTitle(e.target.value)}
    />
  );
}