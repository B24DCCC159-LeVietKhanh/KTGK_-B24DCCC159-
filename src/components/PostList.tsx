import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostCard from './PostCard';
import { Post } from '../types/Post';

interface PostListProps {
  posts: Post[];
  deletePost: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, deletePost }) => {
  const [filter, setFilter] = useState('');
  const navigate = useNavigate();

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="post-list">
      <h1>Danh sách bài viết</h1>
      <p><strong>Tổng số bài viết:</strong> {posts.length}</p>

      <input
        type="text"
        placeholder="Tìm kiếm theo tiêu đề..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="filter-input"
      />

      <button onClick={() => navigate('/create')} className="btn primary">
        Viết bài mới
      </button>

      <div className="grid">
        {filtered.map(post => (
          <PostCard key={post.id} post={post} deletePost={deletePost} />
        ))}
      </div>
    </div>
  );
};

export default PostList;