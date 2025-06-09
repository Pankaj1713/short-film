import React, { useEffect, useState } from "react";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";

const Categories = () => {
  const category = [
    { name: "Action", color: "bg-[#1A2930]" },
    { name: "Adventure", color: "bg-[#2C2039]" },
    { name: "Animation", color: "bg-[#22243F]" },
    { name: "Arthouse", color: "bg-[#201C39]" },
    { name: "Black Comedy", color: "bg-[#2C2039]" },
    { name: "Comedy", color: "bg-[#1a1d26]" },
    { name: "Crime", color: "bg-[#292534]" },
    { name: "Dance", color: "bg-[#1d1f26]" },
    { name: "Dark Comedy", color: "bg-[#2b2233]" },
    { name: "Documentary", color: "bg-[#1c1f26]" },
    { name: "Drama", color: "bg-[#26272c]" },
    { name: "Dystopian", color: "bg-[#1f1f1f]" },
    { name: "Educational", color: "bg-[#302738]" },
    { name: "Environmental", color: "bg-[#292534]" },
    { name: "Experimental", color: "bg-[#1a1d26]" },
    { name: "Fantasy", color: "bg-[#2b2233]" },
    { name: "Fashion", color: "bg-[#1d1f26]" },
    { name: "Feminist", color: "bg-[#1f1f1f]" },
    { name: "Film Noir", color: "bg-[#2b2233]" },
    { name: "Historical", color: "bg-[#302738]" },
    { name: "Horror", color: "bg-[#1c1f26]" },
    { name: "LGBTQ+", color: "bg-[#1a1d26]" },
    { name: "Mockumentary", color: "bg-[#26272c]" },
    { name: "Music", color: "bg-[#292534]" },
    { name: "Music Video", color: "bg-[#1d1f26]" },
    { name: "Musical", color: "bg-[#2b2233]" },
    { name: "Mystery", color: "bg-[#1f1f1f]" },
    { name: "Neo-Noir", color: "bg-[#302738]" },
    { name: "Parody", color: "bg-[#1a1d26]" },
    { name: "Political", color: "bg-[#292534]" },
    { name: "Psychological", color: "bg-[#1c1f26]" },
    { name: "Romance", color: "bg-[#2b2233]" },
    { name: "Satire", color: "bg-[#1d1f26]" },
    { name: "Science Fiction (Sci-Fi)", color: "bg-[#26272c]" },
    { name: "Silent Film", color: "bg-[#302738]" },
    { name: "Social Issues", color: "bg-[#1f1f1f]" },
    { name: "Sport", color: "bg-[#292534]" },
    { name: "Spy", color: "bg-[#1a1d26]" },
    { name: "Supernatural", color: "bg-[#2b2233]" },
    { name: "Suspense", color: "bg-[#1d1f26]" },
    { name: "Surreal", color: "bg-[#302738]" },
    { name: "Thriller", color: "bg-[#1c1f26]" },
    { name: "War", color: "bg-[#1a1d26]" },
    { name: "Western", color: "bg-[#26272c]" },
  ];

  const [categories, setCategories] = useState([]);
  useEffect(() => {
    getGenre();
  }, []);
  const getGenre = async () => {
    const res = await getAPI(APIS.GET_CATEGORIES);
    if (res.statusCode === 200) {
      let arr = res?.data?.map((item, index) => ({
        ...item,
        color: category[index]?.color,
      }));

      setCategories(arr);
    }
  };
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
