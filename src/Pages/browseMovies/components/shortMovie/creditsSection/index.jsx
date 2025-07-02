const CreditsGrid = ({ credits }) => {
  console.log({ credits });
  return (
    <div className="overflow-hidden rounded-2xl bg-bgGray">
      <table className="w-full text-sm md:text-base text-left border-collapse">
        <tbody>
          <>
            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Director</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.directors?.join(", ")}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Writer</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.writers?.join(", ")}
                  </div>
                </>
              </td>
            </tr>
            <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">Producer</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.producers?.join(", ")}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Casting</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.cast?.join(", ")}
                  </div>
                </>
              </td>
            </tr>
            {/* <tr className="border-b border-borderColor last:border-none">
              <td className="py-8 px-8 w-1/2">
                <div className="text-sm font-normal">DOP</div>
                <div className="text-sm font-semibold text-white">
                  {credits?.project?.producers?.join(", ")}
                </div>
              </td>

              <td className="py-8 px-8 w-1/2">
                <>
                  <div className="text-sm font-normal">Actor</div>
                  <div className="text-sm font-semibold text-white">
                    {credits?.project?.cast?.join(", ")}
                  </div>
                </>
              </td>
            </tr> */}
          </>
        </tbody>
      </table>
    </div>
  );
};

export default CreditsGrid;
