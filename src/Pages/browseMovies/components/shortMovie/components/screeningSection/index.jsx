import moment from "moment";

const Screenings = () => {
  const credits = {
    title: "Austin film festival",
    city: "London",
    country: "America",
    date: "2025-02-15T00:00:00.000Z",
    continent: "North America",
  };

  return (
    <div className="rounded-2xl bg-bgGray text-white p-6 w-full max-w-md">
      <div className="text-lg font-semibold mb-2">
        {credits?.title || "Unknown Festival"}
      </div>
      <div className="text-sm text-gray-400">{credits?.city}</div>
      <div className="text-sm text-gray-400">{credits?.country}</div>
      <div className="text-sm text-gray-400">
        {credits?.date
          ? moment(credits.date).format("MMMM D, YYYY")
          : "Date not available"}
      </div>
      <div className="text-sm text-gray-400">{credits?.continent}</div>
    </div>
  );
};

export default Screenings;
