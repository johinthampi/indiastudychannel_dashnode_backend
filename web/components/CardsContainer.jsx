import BlogCard from "./BlogCard";
import { heading } from "@/app/font";
import LoadMore from "./LoadMore";

const CardsContainer = ({ blogs = [], title }) => {
  console.log(blogs, "..bl...");

  // Define the priority order for blog types
  const typePriority = {
    featured: 1, // Highest priority
    banner: 2,
    standard: 3,
    none: 4, // Add 'none' or other types here
    // Add more types here if needed
  };

  // Sort blogs based on their type priority
  const sortedBlogs = [...blogs].sort((a, b) => {
    const priorityA = typePriority[a.type] || 5; // Default priority for unknown types
    const priorityB = typePriority[b.type] || 5; // Default priority for unknown types
    return priorityA - priorityB;
  });

  return (
    <>
      <h1 className={`text-3xl text-gray-600 px-5 ${heading.className}`}>
        {title}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-5">
        {sortedBlogs.length > 0 ? (
          sortedBlogs.map((blog) => {
            return (
              <BlogCard
                key={blog.id}
                blogId={blog.id}
                title={blog.title}
                slug={blog.slug}
                shortDescription={blog.short_description}
                publish_date={blog.publish_date}
                bannerImage={
                  blog.banner?.path
                    ? `${process.env.NEXT_PUBLIC_BACKEND_URL}${blog.banner.path}`
                    : "https://liftlearning.com/wp-content/uploads/2020/09/default-image.png"
                }
              />
            );
          })
        ) : (
          <p>No blogs available at the moment.</p>
        )}
      </div>
      <LoadMore initialBlogs={sortedBlogs} />
    </>
  );
};

export default CardsContainer;
