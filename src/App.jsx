import { useState } from "react";
import jobs from "./data/jobs";
import JobCard from "./components/JobCard";
import Filters from "./components/Filters";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sortAZ, setSortAZ] = useState(false);

  let displayedJobs = jobs.filter(job =>
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (locationFilter === "All" || job.location === locationFilter) &&
    (typeFilter === "All" || job.type === typeFilter)
  );

  if (sortAZ) {
    displayedJobs = [...displayedJobs].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Job Listings
        </h1>

        <Filters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          locationFilter={locationFilter}
          setLocationFilter={setLocationFilter}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          sortAZ={sortAZ}
          setSortAZ={setSortAZ}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {displayedJobs.map(job => (
            <JobCard key={job.id} job={job} searchTerm={searchTerm} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
