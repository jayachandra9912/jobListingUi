const JobCard = ({ job, searchTerm }) => {
  const highlightText = (text) => {
    if (!searchTerm) return text;

    const parts = text.split(new RegExp(`(${searchTerm})`, "gi"));

    return parts.map((part, i) =>
      part.toLowerCase() === searchTerm.toLowerCase()
        ? <mark key={i} className="bg-yellow-200">{part}</mark>
        : part
    );
  };

  return (
    <div className="bg-white shadow-md rounded-2xl p-5 border hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-gray-800">
        {highlightText(job.title)}
      </h3>

      <p className="text-gray-500 mt-1">
        {job.company} • {job.location}
      </p>

      <span className="inline-block mt-3 px-3 py-1 text-sm bg-blue-500 text-white rounded-full">
        {job.type}
      </span>
    </div>
  );
};

export default JobCard;
