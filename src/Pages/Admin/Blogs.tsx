import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Blog, BlogViewModel } from '../../Types/blog';
import { API_GET_BLOGS, API_CREATE_BLOG, API_UPDATE_BLOG, API_DELETE_BLOG } from '../../Service/BlogAPI';
import dayjs from 'dayjs';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';

const AdminBlogs: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const [formData, setFormData] = useState<BlogViewModel>({
    Title: '',
    Content: '',
    IsPublished: true,
    Tags: '',
  });
  console.log(isModalOpen);
  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  const fetchBlogs = async () => {
    try {
      const data = await API_GET_BLOGS();
      setBlogs(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching blogs:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (selectedBlog) {
        console.log('Updating blog with data:', formData); // Debug log
        const updatedBlog = await API_UPDATE_BLOG<BlogViewModel>(selectedBlog.BlogId, formData);
        console.log('Update response:', updatedBlog); // Debug log
        
        // Check if any data was returned or if the update was successful (even with no content)
        if (updatedBlog !== null || updatedBlog === undefined) {
          await fetchBlogs();
          resetForm();
          setIsModalOpen(false);
        } else {
          alert('Failed to update blog. Please try again.');
        }
      } else {
        const newBlog = await API_CREATE_BLOG(formData);
        if (newBlog) {
          await fetchBlogs();
          resetForm();
          setIsModalOpen(false);
        }
      }
    } catch (error) {
      console.error('Error saving blog:', error);
      alert('Failed to save blog. Please try again.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        const isDeleted = await API_DELETE_BLOG(id);
        if (isDeleted) {
          await fetchBlogs(); // Refresh the list after successful deletion
        }
      } catch (error) {
        console.error('Error deleting blog:', error);
        alert('Failed to delete blog. Please try again.');
      }
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const resetForm = () => {
    setSelectedBlog(null);
    setFormData({
      Title: '',
      Content: '',
      IsPublished: true,
      Tags: '',
    });
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Đang tải...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Bài viết</h1>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <FiPlus className="mr-2" />
          Bài viết mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div key={blog.BlogId} className="bg-white rounded-lg shadow-md overflow-hidden">
            {blog.Image && (
              <img src={blog.Image} alt={blog.Title} className="w-full h-48 object-cover" />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{blog.Title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-3"> <div dangerouslySetInnerHTML={{ __html: blog.Content }} /></p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <div>
                  <span>{blog.User?.FullName}</span>
                  <span className="mx-2">•</span>
                  <span>{dayjs(blog.CreatedDate).format('DD/MM/YYYY')}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      setSelectedBlog(blog);
                      setFormData({
                        Title: blog.Title,
                        Content: blog.Content,
                        IsPublished: blog.IsPublished,
                        Tags: blog.Tags || '',
                        Image: blog.Image,
                      });
                      setIsModalOpen(true);
                    }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    onClick={() => handleDelete(blog.BlogId)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-2xl">
            <h2 className="text-xl font-semibold mb-4">
              {selectedBlog ? 'Chỉnh sửa bài viết' : 'Tạo mới bài viết'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-2">Tiêu đề</label>
                <input
                  type="text"
                  value={formData.Title}
                  onChange={(e) => setFormData({ ...formData, Title: e.target.value })}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Nội dung</label>
                <ReactQuill
                  theme="snow"
                  value={formData.Content}
                  onChange={(Content) => setFormData({ ...formData, Content })}
                  modules={modules}
                  className="h-64 mb-12"
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Đường dẫn hình ảnh</label>
                <input
                  type="text"
                  value={formData.Image}
                  onChange={(e) => setFormData({ ...formData, Image: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Thẻ (tách nhau bằng dấu ',')</label>
                <input
                  type="text"
                  value={formData.Tags}
                  onChange={(e) => setFormData({ ...formData, Tags: e.target.value })}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.IsPublished}
                    onChange={(e) => setFormData({ ...formData, IsPublished: e.target.checked })}
                    className="mr-2"
                  />
                  Công khai
                </label>
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="px-4 py-2 text-gray-600 border rounded hover:bg-gray-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Lưu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBlogs;