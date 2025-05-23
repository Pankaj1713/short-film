import React, { useEffect, useState } from "react";
import { getAPI } from "../../../../api/services";
import { APIS } from "../../../../api/endPoints";
import Spinner from "../../../../Components/common/spinner";

const Earnings = () => {
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dashboardData = async () => {
      setLoading(true);
      try {
        const res = await getAPI(APIS.DASHBOARD);
        setData(res?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    dashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary px-4 py-10 md:py-20 text-white">
      <div className="bg-bgGray mt-10 p-10 rounded-2xl">
        <div className="flex flex-col items-center">
          <div className="text-2xl">Total Earning</div>
          <div className="text-3xl md:">{data?.totalEarning}</div>
        </div>
      </div>
    </div>
  );
};

export default Earnings;
