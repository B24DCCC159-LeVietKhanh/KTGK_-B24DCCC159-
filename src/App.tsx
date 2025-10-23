import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import PostDetail from './components/PostDetail';
import { Post } from './types/Post';
import './App.css';

const initialPosts: Post[] = [
  {
    id: 1,
    title: 'React Hooks: useState và useEffect',
    author: 'Nguyễn Văn A',
    thumbnail: 'https://via.placeholder.com/300x200?text=React+Hooks',
    content: 'React Hooks là một tính năng mạnh mẽ giúp quản lý state và side effects trong functional components. Trong bài viết này, chúng ta sẽ tìm hiểu cách sử dụng useState để quản lý state và useEffect để xử lý các tác vụ phụ như gọi API, lắng nghe sự kiện...',
    category: 'Công nghệ',
    date: '23/10/2025',
  },
  {
    id: 2,
    title: 'Du lịch Sapa mùa lúa chín',
    author: 'Trần Thị B',
    thumbnail: 'https://via.placeholder.com/300x200?text=Sapa',
    content: 'Sapa vào tháng 9 là thời điểm đẹp nhất với những thửa ruộng bậc thang vàng óng. Hãy cùng khám phá hành trình từ Hà Nội lên Sapa, ghé thăm bản Cát Cát, Fansipan và thưởng thức đặc sản địa phương...',
    category: 'Du lịch',
    date: '22/10/2025',
  },
  {
    id: 3,
    title: 'Công thức bánh mì pate chuẩn vị',
    author: 'Chef Minh',
    thumbnail: 'https://via.placeholder.com/300x200?text=Banh+Mi',
    content: 'Bánh mì pate là món ăn sáng yêu thích của nhiều người. Bí quyết nằm ở lớp pate mềm mịn, dưa chua giòn và bánh mì nóng hổi. Hãy thử công thức này để tự làm tại nhà...',
    category: 'Ẩm thực',
    date: '21/10/2025',
  },
  {
    id: 4,
    title: 'Cách quản lý thời gian hiệu quả',
    author: 'Dr. Life',
    thumbnail: 'https://via.placeholder.com/300x200?text=Time+Management',
    content: 'Thời gian là tài sản quý giá nhất. Áp dụng phương pháp Pomodoro, Eisenhower Matrix và thói quen ghi nhật ký sẽ giúp bạn làm việc hiệu quả hơn...',
    category: 'Đời sống',
    date: '20/10/2025',
  },
  {
    id: 5,
    title: 'TypeScript trong React: Tại sao nên dùng?',
    author: 'Dev Pro',
    thumbnail: 'https://via.placeholder.com/300x200?text=TypeScript',
    content: 'TypeScript giúp phát hiện lỗi sớm, tăng độ tin cậy và dễ bảo trì code. Trong React, nó đặc biệt hữu ích với props, state và context...',
    category: 'Công nghệ',
    date: '19/10/2025',
  },
];

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const addPost = (data: Omit<Post, 'id' | 'date'>) => {
    const newPost: Post = {
      ...data,
      id: Math.max(...posts.map(p => p.id)) + 1,
      date: new Date().toLocaleDateString('vi-VN'),
    };
    setPosts([...posts, newPost]);
  };

  const updatePost = (data: Omit<Post, 'id' | 'date'>, id?: number) => {
  if (!id) return;
  setPosts(posts.map(p => (p.id === id ? { ...p, ...data } : p)));
};

  const deletePost = (id: number) => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      setPosts(posts.filter(p => p.id !== id));
    }
  };

  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<PostList posts={posts} deletePost={deletePost} />} />
          <Route path="/posts" element={<PostList posts={posts} deletePost={deletePost} />} />
          <Route path="/create" element={<PostForm onSubmit={addPost} />} />
          <Route path="/posts/create" element={<PostForm onSubmit={addPost} />} />
          <Route path="/posts/edit/:id" element={<PostForm posts={posts} onSubmit={updatePost} />} />
          <Route path="/posts/:id" element={<PostDetail posts={posts} deletePost={deletePost} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;