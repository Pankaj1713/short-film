import React, { useEffect, useState, useRef, useCallback } from "react";
import { APIS } from "../../api/endPoints";
import { getAPI } from "../../api/services";
import { CATEGORY_OPTIONS } from "../../Utils/utils";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../router/routes";

const LIMIT = 25;

const CategorySkeleton = () => {
  return (
    <div className="animate-pulse bg-gray-700 rounded-lg h-20 w-full"></div>
  );
};

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const observerRef = useRef();
  const navigate = useNavigate();

  const fetchCategories = useCallback(async () => {
    if (!hasMore || loading) return;

    setLoading(true);
    try {
      const res = await getAPI(
        `${APIS.GET_CATEGORIES}?page=${page}&limit=${LIMIT}`
      );

      if (res?.statusCode === 200) {
        const newItems = res?.data?.data || [];
        const arr = newItems?.map((item, index) => ({
          ...item,
          color:
            CATEGORY_OPTIONS[
              (categories?.length + index) % CATEGORY_OPTIONS.length
            ]?.color,
        }));

        setCategories((prev) => [...prev, ...arr]);

        if (newItems?.length < LIMIT) {
          setHasMore(false);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, hasMore, loading, categories]);

  useEffect(() => {
    fetchCategories();
  }, [page]);

  const lastItemRef = useCallback(
    (node) => {
      if (observerRef.current) observerRef.current.disconnect();

      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          setPage((prevPage) => prevPage + 1);
        }
      });

      if (node && !loading) observerRef.current.observe(node);
    },
    [hasMore, loading]
  );

  return (
    <div className="bg-secondary min-h-screen text-white px-4 md:px-10 pt-16 md:pt-24">
      <h1 className="text-3xl md:text-5xl uppercase font-bebas pt-10 pb-3">
        genre
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4">
        {categories?.map((cat, index) => {
          const isLastItem = index === categories?.length - 1;
          return (
            <div
              key={cat._id || index}
              ref={isLastItem ? lastItemRef : null}
              className={`text-center transition duration-300 cursor-pointer`}
              onClick={() =>
                navigate(ROUTES.CATEGORY_SLUG.replace(":slug", cat._id))
              }
            >
              <img
                src={cat?.logo}
                alt={cat.name}
                loading="lazy"
                className="w-full h-auto transition-transform duration-300 hover:scale-105"
              />
            </div>
          );
        })}
      </div>

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4 mt-4">
          {Array.from({ length: 25 }).map((_, idx) => (
            <CategorySkeleton key={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
