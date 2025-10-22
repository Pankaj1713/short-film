import moment from "moment";

const Screenings = ({ screenings }) => {
  const credits = screenings?.project?.awards;
  if (credits?.length === 0) {
    return (
      <div className="rounded-2xl bg-bgGray text-white p-6 w-full max-w-md">
        <div className="text-sm text-gray-400">No screenings available.</div>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {credits?.map((screening, index) => (
        <div
          key={screening._id || index}
          className="rounded-2xl bg-bgGray text-white p-6 w-full max-w-md"
        >
          <div className="text-lg font-semibold mb-2">
            {screening.name || "Unknown Screening"}
          </div>
          <div className="text-sm text-gray-400">{screening.city}</div>
          <div className="text-sm text-gray-400">{screening.country}</div>
          <div className="text-sm text-gray-400">
            {screening.date
              ? moment(screening.date).format("DD MMMM YYYY")
              : "Date not available"}
          </div>
          {/* Optional fields */}
          {screening.premiere && (
            <div className="text-sm text-primary">
              Premiere: {screening.premiere}
            </div>
          )}
          {screening.selection && (
            <div className="text-sm text-green-500">Official Selection</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Screenings;
