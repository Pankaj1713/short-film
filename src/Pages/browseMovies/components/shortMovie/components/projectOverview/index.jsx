import moment from "moment";
import { formatDuration } from "../../../../../../Utils/utils";

const ProjectOverview = ({ credits }) => {
  return (
    <div className="overflow-hidden rounded-2xl bg-bgGray">
      <table className="w-full text-sm md:text-base text-left border-collapse">
        <tbody>
          <>
            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Type</div>
                <div className="text-sm font-semibold text-white capitalize">
                  {credits?.project?.genres
                    ?.map((genre) => genre.name)
                    .join(", ") || "N/A"}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Runtime</div>
                  <div className="text-sm font-semibold text-white">
                    {formatDuration(credits?.project?.duration)}
                  </div>
                </>
              </td>
            </tr>

            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Released</div>
                <div className="text-sm font-semibold text-white">
                  {moment(credits?.project?.completionDate).format(
                    "DD MMM YYYY",
                    "MMM"
                  )}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Country of Filming</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.countryOfFilming || "N/A"}
                  </div>
                </>
              </td>
            </tr>

            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Country</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.counrtyOrigin || "N/A"}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Filmed On</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.camera || "N/A"}
                  </div>
                </>
              </td>
            </tr>

            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Language</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.language || "N/A"}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Film Color</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.filmColor || "N/A"}
                  </div>
                </>
              </td>
            </tr>

            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Aspect Ratio</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.aspectRation || "N/A"}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Student Project</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.studentProject === true ? "Yes" : "No"}
                  </div>
                </>
              </td>
            </tr>

            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">
                    First-time Filmmaker
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.firstTimeFilmmaker === true
                      ? "Yes"
                      : "No"}
                  </div>
                </>
              </td>
            </tr>
          </>
        </tbody>
      </table>
    </div>
  );
};

export default ProjectOverview;
