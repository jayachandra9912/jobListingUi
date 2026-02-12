import jobs from "../data/jobs";

const Filters = ({
  searchTerm,
  setSearchTerm,
  locationFilter,
  setLocationFilter,
  typeFilter,
  setTypeFilter,
  sortAZ,
  setSortAZ
}) => {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <input
        type="text"
        placeholder="Search job title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border rounded-lg px-3 py-2 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <select
        value={locationFilter}
        onChange={(e) => setLocationFilter(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="All">All Locations</option>
        {[...new Set(jobs.map(job => job.location))].map(loc => (
    <option key={loc} value={loc}>{loc}</option>))}
        {/* <option value="Remote">Remote</option>
        <option value="On-site">On-site</option> */}
      </select>

      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="All">All Types</option>
        <option value="Internship">Internship</option>
        <option value="Full-time">Full-time</option>
      </select>

      <button
        onClick={() => setSortAZ(!sortAZ)}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
      >
        Sort A–Z
      </button>
    </div>
  );
};

export default Filters;
