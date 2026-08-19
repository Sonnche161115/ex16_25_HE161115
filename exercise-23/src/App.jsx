import React, { useState, useEffect, Suspense, lazy } from 'react';
import { fetchAllUsers, fetchAllPosts } from './api';
import './App.css';

const User = lazy(() => import('./Component/User'));
const Post = lazy(() => import('./Component/Post'));

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetchAllUsers().then((data) => setUsers(data));
    fetchAllPosts().then((data) => setPosts(data));
  }, []);

  return (
    <div className="container">
      <h1>Exercise 23: Lazy Loading Components</h1>

      <section>
        <h2>Users</h2>
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <div className="user-list">
            {users.map((user) => (
              <User key={user.id} user={user} />
            ))}
          </div>
        </Suspense>
      </section>

      <section>
        <h2>Posts</h2>
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <div className="post-list">
            {posts.slice(0, 10).map((post) => (
              <Post key={post.id} post={post} />
            ))}
          </div>
        </Suspense>
      </section>
    </div>
  );
}

export default App;
