import React, { useEffect, useState } from "react";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import { CATEGORY_OPTIONS } from "../../Utils/utils";
import Spinner from "../../Components/common/spinner";

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getGenre = async () => {
      try {
        setLoading(true);
        const res = await getAPI(APIS.GET_CATEGORIES);
        if (res.statusCode === 200) {
          let arr = res?.data?.data?.map((item, index) => ({
            ...item,
            color: CATEGORY_OPTIONS[index]?.color,
          }));

          setCategories(arr);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getGenre();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black text-white">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-12 pt-16 md:pt-24">
      <h1 className="text-3xl md:text-5xl font-bebas font-bold mb-6">
        category
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4">
        {categories.map((cat, index) => (
          <div
            key={index}
            className={`${cat.color} hover:bg-[#333] text-center py-8 px-2 rounded-lg text-sm font-semibold transition duration-300 cursor-pointer`}
          >
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
