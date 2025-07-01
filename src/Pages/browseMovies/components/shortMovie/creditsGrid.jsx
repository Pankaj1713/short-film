const CreditsGrid = ({ credits }) => {
  return (
    <div className="overflow-hidden rounded-2xl bg-bgGray">
      <table className="w-full text-sm md:text-base text-left border-collapse">
        <tbody>
          {Array.from({ length: Math.ceil(credits.length / 2) }).map((_, i) => {
            const first = credits[i * 2];
            const second = credits[i * 2 + 1];

            return (
              <tr
                key={i}
                className="border-b border-borderColor last:border-none"
              >
                <td className="py-8 px-8 w-1/2">
                  <div className="text-sm font-normal">{first?.title}</div>
                  <div className="text-sm font-semibold text-white">
                    {first?.name}
                  </div>
                </td>

                <td className="py-8 px-8 w-1/2">
                  {second && (
                    <>
                      <div className="text-sm font-normal">{second.title}</div>
                      <div className="text-sm font-semibold text-white">
                        {second.name}
                      </div>
                    </>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default CreditsGrid;
