import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Blog } from '../../Types/blog';
import { API_GET_BLOG_BY_ID } from '../../Service/BlogAPI';
import dayjs from 'dayjs';

const BlogDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const data = await API_GET_BLOG_BY_ID(Number(id));
        setBlog(data);
      } catch (error) {
        console.error('Error fetching blog:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBlog();
    }
  }, [id]);

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Đang tải...</div>;
  }

  if (!blog) {
    return <div className="text-center py-8">Không tìm thấy bài viết</div>;
  }

  return (
    <div className=" container mx-auto px-4 py-8 max-w-4xl mt-6 ">
      {blog.Image && (
        <img 
          src={blog.Image} 
          alt={blog.Title} 
          className="w-full h-36 sm:h-48 md:h-64 object-cover rounded-lg mb-8"
        />
      )}
      <h1 className="text-4xl font-bold mb-4">{blog.Title}</h1>
      <div className="flex items-center text-gray-600 mb-8">
        <span>Tác giả: {blog.User?.FullName}</span>
        <span className="mx-2">•</span>
        <span>{dayjs(blog.CreatedDate).format('DD/MM/YYYY')}</span>
        <span className="mx-2">•</span>
        <span>{blog.ViewCount} lượt xem</span>
      </div>
      <div className="prose max-w-none">
        <div dangerouslySetInnerHTML={{ __html: blog.Content }} />
      </div>
      {blog.Tags && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold mb-2">Thẻ</h3>
          <div className="flex gap-2">
            {blog.Tags.split(',').map((tag) => (
              <span 
                key={tag} 
                className="bg-gray-100 px-3 py-1 rounded-full text-sm"
              >
                {tag.trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogDetail;