import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Post } from '../types/Post';

interface PostFormProps {
  posts?: Post[];
  onSubmit: (data: Omit<Post, 'id' | 'date'>, id?: number) => void;
}

const PostForm: React.FC<PostFormProps> = ({ posts, onSubmit }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = !!id;
  const post = isEdit && posts ? posts.find(p => p.id === parseInt(id)) : null;

  const [form, setForm] = useState({
    title: post?.title || '',
    author: post?.author || '',
    thumbnail: post?.thumbnail || '',
    content: post?.content || '',
    category: post?.category || 'Công nghệ' as Post['category'],
  });

  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (post) {
      setForm({
        title: post.title,
        author: post.author,
        thumbnail: post.thumbnail,
        content: post.content,
        category: post.category,
      });
    }
  }, [post]);

  const validate = () => {
    const errs: string[] = [];
    if (form.title.length < 10) errs.push('Tiêu đề phải có ít nhất 10 ký tự');
    if (form.author.length < 3) errs.push('Tác giả phải có ít nhất 3 ký tự');
    if (form.content.length < 50) errs.push('Nội dung phải có ít nhất 50 ký tự');
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      if (isEdit && id) {
        onSubmit(form, parseInt(id));
        alert('Cập nhật thành công!');
        navigate(`/posts/${id}`);
      } else {
        onSubmit(form);
        alert('Đăng bài thành công!');
        navigate('/');
      }
    }
  };

  return (
    <div className="form-container">
      <h1>{isEdit ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h1>

      {errors.length > 0 && (
        <div className="errors">
          {errors.map((e, i) => <p key={i}>• {e}</p>)}
        </div>
      )}

      <div className="form">
        <label>Tiêu đề *</label>
        <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />

        <label>Tác giả *</label>
        <input value={form.author} onChange={e => setForm({ ...form, author: e.target.value })} />

        <label>URL ảnh thumbnail</label>
        <input value={form.thumbnail} onChange={e => setForm({ ...form, thumbnail: e.target.value })} />

        <label>Nội dung * (ít nhất 50 ký tự)</label>
        <textarea
          rows={10}
          value={form.content}
          onChange={e => setForm({ ...form, content: e.target.value })}
        />

        <label>Thể loại</label>
        <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value as Post['category'] })}>
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>

        <div className="form-actions">
          <button type="button" onClick={handleSubmit} className="btn primary">
            {isEdit ? 'Cập nhật' : 'Đăng bài'}
          </button>
          <button type="button" onClick={() => navigate(isEdit ? `/posts/${id}` : '/')} className="btn">
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostForm;