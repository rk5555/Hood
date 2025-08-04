 import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/posts', {
          headers: {
            'x-auth-token': token,
          },
        });
        setPosts(res.data);
      } catch (err) {
        console.error('Error fetching posts:', err.response?.data?.msg || err.message);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>📝 Anonymous Feed</h2>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <div key={post._id} style={{ 
            border: '1px solid #ccc', 
            padding: '15px', 
            marginBottom: '15px', 
            borderRadius: '10px', 
            background: '#fafafa' 
          }}>
            <p>{post.text}</p>
            <small>Posted on: {new Date(post.date).toLocaleString()}</small>
          </div>
        ))
      )}
    </div>
  );
}

export default Feed;

