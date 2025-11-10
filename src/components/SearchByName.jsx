export default function SearchByName({ setName, isLoading }) {
  return (
    <div>
      <label htmlFor="name-search">Search product: </label>
      <input
        disabled={isLoading}
        id="name-search"
        placeholder="Search by name"
        onChange={(e) => setName(e.target.value.toLowerCase())}
      />
    </div>
  );
}
