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
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <Link 
            to={`/blogs/${blog.BlogId}`} 
            key={blog.BlogId}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
          >
            {blog.Image && (
              <img 
                src={blog.Image} 
                alt={blog.Title} 
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{blog.Title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{blog.Content}</p>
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