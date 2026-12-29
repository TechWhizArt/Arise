export default function SearchBar({ onSearch }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch?.(new FormData(event.currentTarget).get('query')?.toString().trim() ?? '')
  }

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label className="visually-hidden" htmlFor="site-search">Search products</label>
      <input id="site-search" name="query" type="search" placeholder="Search products" />
      <button type="submit">Search</button>
    </form>
  )
}
