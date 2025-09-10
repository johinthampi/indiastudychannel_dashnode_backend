"use client";

import { fetchAllBlogs } from "@/utils/actions";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import BlogCard from "./BlogCard";

const LoadMore = ({ initialBlogs = [] }) => {
  const { ref, inView } = useInView();
  const [data, setData] = useState(initialBlogs);
  const [page, setPage] = useState(1); // Start from page 1
  const limit = 10; // Number of items per page

  useEffect(() => {
    if (inView) {
      fetchAllBlogs(page, limit).then((res) => {
        if (res.data && res.data.length > 0) {
          setData((prevData) => [...prevData, ...res.data]); // Append new data
          setPage((prevPage) => prevPage + 1); // Increment page for next fetch
        }
      });
    }
  }, [inView, page, limit]);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-5">
        {data?.map((blog) => (
          <BlogCard
            key={blog.id}
            blogId={blog.id}
            title={blog.title}
            shortDescription={
              blog.top_description == null
                ? blog.short_description
                : blog.top_description
            }
            publish_date={blog.publish_date}
            bannerImage={
              blog.banner?.path
                ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${blog.banner.path}`
                : "https://liftlearning.com/wp-content/uploads/2020/09/default-image.png"
            }
          />
        ))}
      </div>
      <div className="flex justify-center items-center h-full mb-5 mt-3">
        <div ref={ref} className="h-12 w-12"></div>
      </div>
    </>
  );
};

export default LoadMore;
