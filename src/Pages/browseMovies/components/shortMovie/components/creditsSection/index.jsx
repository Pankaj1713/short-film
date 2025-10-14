const CreditsGrid = ({ credits }) => {
    return (
        <div className="overflow-hidden rounded-2xl bg-bgGray">
            <table className="w-full text-sm md:text-base text-left border-collapse">
                <tbody>
                    <>
                        <tr className="border-b border-borderColor last:border-none">
                            <td className="py-8 px-8 w-1/2">
                                <div className="text-sm font-normal">
                                    Director
                                </div>
                                <div className="text-sm font-semibold text-white">
                                    {credits?.project?.directors && "--"}
                                </div>
                            </td>

                            <td className="py-8 px-8 w-1/2">
                                <>
                                    <div className="text-sm font-normal">
                                        Writer
                                    </div>
                                    <div className="text-sm font-semibold text-white">
                                        {credits?.project?.writers
                                            ?.map((writer) =>
                                                writer.replace(
                                                    /([a-z])([A-Z])/g,
                                                    "$1 $2"
                                                )
                                            )
                                            .join(", ")}
                                    </div>
                                </>
                            </td>
                        </tr>
                        <tr className="border-b border-borderColor last:border-none">
                            <td className="py-8 px-8 w-1/2">
                                <div className="text-sm font-normal">
                                    Producer
                                </div>
                                <div className="text-sm font-semibold text-white">
                                    {credits?.project?.producers
                                        ?.map((writer) =>
                                            writer.replace(
                                                /([a-z])([A-Z])/g,
                                                "$1 $2"
                                            )
                                        )
                                        .join(", ")}
                                </div>
                            </td>

                            <td className="py-8 px-8 w-1/2">
                                <>
                                    <div className="text-sm font-normal">
                                        Casting
                                    </div>
                                    <div className="text-sm font-semibold text-white">
                                        {credits?.project?.cast
                                            ?.map((writer) =>
                                                writer.replace(
                                                    /([a-z])([A-Z])/g,
                                                    "$1 $2"
                                                )
                                            )
                                            .join(", ")}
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

export default CreditsGrid;
