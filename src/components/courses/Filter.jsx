export default function Filter({
  search,
  setSearch,
  typeFilter,
  setTypeFilter,
  specialOnly,
  setSpecialOnly,
}) {
  return (
    <div className="courses-search">
      <label className="courses-search-label" htmlFor="search">
        Search Courses
      </label>

      <div className="courses-search-controls">
        <input
          className="courses-search-input"
          type="text"
          id="search"
          placeholder="Enter Course Title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="courses-search-select"
          aria-label="Filter Courses By Price"
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>

        <label className="courses-special-filter">
          <input
            type="checkbox"
            checked={specialOnly}
            onChange={(event) => setSpecialOnly(event.target.checked)}
          />
          Special Courses Only
        </label>

        <button
          className="courses-reset"
          type="button"
          onClick={() => {
            setSearch("");
            setTypeFilter("all");
            setSpecialOnly(false);
          }}
          disabled={
            search === "" && typeFilter === "all" && specialOnly === false
          }
        >
          Reset
        </button>
      </div>
    </div>
  );
}
