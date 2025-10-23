import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';

interface PostDetailProps {
  posts: Post[];
  deletePost: (id: number) => void;
}

const PostDetail: React.FC<PostDetailProps> = ({ posts, deletePost }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === parseInt(id!));

  if (!post) return <div>Không tìm thấy bài viết</div>;

  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <img src={post.thumbnail} alt={post.title} />
      <p><strong>Tác giả:</strong> {post.author}</p>
      <p><strong>Ngày đăng:</strong> {post.date}</p>
      <p><strong>Thể loại:</strong> {post.category}</p>
      <p className="content">{post.content}</p>

      <div className="actions">
        <button onClick={() => navigate('/')} className="btn">Quay lại</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)} className="btn primary">
          Chỉnh sửa
        </button>
        <button onClick={() => { deletePost(post.id); navigate('/'); }} className="btn danger">
          Xóa bài viết
        </button>
      </div>
    </div>
  );
};

export default PostDetail;