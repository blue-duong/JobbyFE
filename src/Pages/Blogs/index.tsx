import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Blog } from '../../Types/blog';
import { API_GET_BLOGS } from '../../Service/BlogAPI';
import dayjs from 'dayjs';

const Blogs: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await API_GET_BLOGS();
        if (data) {
          setBlogs(data.filter((blog: Blog) => blog.IsPublished));
        }
      } catch (error) {
        console.error('Error fetching blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Đang tải...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 mt-10 text-darkgreen text-center">Bài viết</h1>
      <p className="text-center mb-8 text-xl text-gray-700">Nơi chia sẻ những bài viết về nghề nghiệp, việc làm, kỹ năng và xu hướng trong thị trường lao động</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ">
        {blogs.map((blog) => (
          <Link 
            to={`/blogs/${blog.BlogId}`} 
            key={blog.BlogId}
            className="bg-white bg-opacity-20 border-gray-300 border rounded-lg shadow-md overflow-hidden hover:shadow-lg hover:scale-105 hover:border-greenlogo transition duration-300 "
          >
            {blog.Image && (
              <img 
                src={blog.Image} 
                alt={blog.Title} 
                className="w-full h-full object-cover max-h-48 rounded-t-lg transition-transform transform hover:scale-105 duration-300 ease-in-out"
              />
            )}
            <div className="p-4 ">
              <h2 className="text-xl font-semibold mb-2 z-10 line-clamp-2">{blog.Title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3"><div dangerouslySetInnerHTML={{ __html: blog.Content }} /></p>
              <div className="flex justify-between text-sm text-gray-500">
                <span>{blog.User?.FullName}</span>
                <span>{dayjs(blog.CreatedDate).format('DD/MM/YYYY')}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blogs;