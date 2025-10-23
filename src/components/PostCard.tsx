import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Post } from '../types/Post';

interface PostCardProps {
  post: Post;
  deletePost: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, deletePost }) => {
  const navigate = useNavigate();
  const shortDesc = post.content.length > 100 ? post.content.slice(0, 100) + '...' : post.content;

  return (
    <div className="card">
      <img src={post.thumbnail} alt={post.title} />
      <div className="card-body">
        <h3>{post.title}</h3>
        <p><strong>Tác giả:</strong> {post.author}</p>
        <p><strong>Ngày đăng:</strong> {post.date}</p>
        <p className="desc">{shortDesc}</p>
        <div className="actions">
          <button onClick={() => navigate(`/posts/${post.id}`)} className="btn small">
            Đọc thêm
          </button>
          <button onClick={() => deletePost(post.id)} className="btn danger">
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;