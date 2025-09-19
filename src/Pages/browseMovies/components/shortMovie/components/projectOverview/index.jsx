import moment from "moment";
import { formatDuration } from "../../../../../../Utils/utils";

const ProjectOverview = ({ credits }) => {
  const p = credits?.project || {};

  // Helper to check if a value is considered "empty"
  const hasData = (value) =>
    value !== undefined && value !== null && value !== "";

  return (
    <div className="overflow-hidden rounded-2xl bg-bgGray">
      <table className="w-full text-sm md:text-base text-left border-collapse">
        <tbody>
          <>
            {(hasData(p.genres) || hasData(p.duration)) && (
              <tr className="border-b border-borderColor last:border-none">
                {hasData(p.genres) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Type</div>
                    <div className="text-sm font-semibold text-white capitalize">
                      {Array.isArray(p.genres)
                        ? p.genres.map((genre) => genre.name).join(", ")
                        : "N/A"}
                    </div>
                  </td>
                )}
                {hasData(p.duration) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Runtime</div>
                    <div className="text-sm font-semibold text-white">
                      {formatDuration(p.duration)}
                    </div>
                  </td>
                )}
              </tr>
            )}

            {(hasData(p.completionDate) || hasData(p.countryOfFilming)) && (
              <tr className="border-b border-borderColor last:border-none">
                {hasData(p.completionDate) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Released</div>
                    <div className="text-sm font-semibold text-white">
                      {moment(p.completionDate).format("DD MMM YYYY")}
                    </div>
                  </td>
                )}
                {hasData(p.countryOfFilming) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">
                      Country of Filming
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {p.countryOfFilming}
                    </div>
                  </td>
                )}
              </tr>
            )}

            {(hasData(p.counrtyOrigin) || hasData(p.camera)) && (
              <tr className="border-b border-borderColor last:border-none">
                {hasData(p.counrtyOrigin) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Country</div>
                    <div className="text-sm font-semibold text-white">
                      {p.counrtyOrigin}
                    </div>
                  </td>
                )}
                {hasData(p.camera) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Filmed On</div>
                    <div className="text-sm font-semibold text-white">
                      {p.camera}
                    </div>
                  </td>
                )}
              </tr>
            )}

            {(hasData(p.language) || hasData(p.filmColor)) && (
              <tr className="border-b border-borderColor last:border-none">
                {hasData(p.language) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Language</div>
                    <div className="text-sm font-semibold text-white capitalize">
                      {p.language}
                    </div>
                  </td>
                )}
                {hasData(p.filmColor) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Film Color</div>
                    <div className="text-sm font-semibold text-white">
                      {p.filmColor}
                    </div>
                  </td>
                )}
              </tr>
            )}

            {(hasData(p.aspectRation) || p.studentProject !== undefined) && (
              <tr className="border-b border-borderColor last:border-none">
                {hasData(p.aspectRation) && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Aspect Ratio</div>
                    <div className="text-sm font-semibold text-white">
                      {p.aspectRation}
                    </div>
                  </td>
                )}
                {p.studentProject !== undefined && (
                  <td className="py-8 px-8 w-1/2">
                    <div className="text-sm font-normal">Student Project</div>
                    <div className="text-sm font-semibold text-white">
                      {p.studentProject === true ? "Yes" : "No"}
                    </div>
                  </td>
                )}
              </tr>
            )}

            {p.firstTimeFilmmaker !== undefined && (
              <tr className="border-b border-borderColor last:border-none">
                <td className="py-8 px-8 w-1/2">
                  <div className="text-sm font-normal">
                    First-time Filmmaker
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {p.firstTimeFilmmaker === true ? "Yes" : "No"}
                  </div>
                </td>
              </tr>
            )}
          </>
        </tbody>
      </table>
    </div>
  );
};

export default ProjectOverview;
