import React, { useState } from 'react';
import axios from 'axios';

function CreatePost({ user }) {
  const [title, setTitle] = useState('');
  const [postText, setPostText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !postText) {
      alert('Please fill in all fields.');
      return;
    }

    try {
      await axios.post('http://localhost:5000/api/posts/create', {
        title,
        content: postText,
        userId: user._id, // assuming you're passing `user` as a prop
      });
      alert('Post created successfully!');
      setTitle('');
      setPostText('');
    } catch (err) {
      alert('Something went wrong');
      console.error("Error while creating post:", err.response?.data || err.message || err);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Create a Post</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          style={styles.input}
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          style={styles.textarea}
          placeholder="What's on your mind?"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
        />
        <button style={styles.button} type="submit">Post</button>
      </form>
    </div>
  );
}

const styles = {
  container: { padding: 20, textAlign: 'center' },
  form: { display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 400, margin: 'auto' },
  input: { padding: 10, fontSize: 16 },
  textarea: { padding: 10, fontSize: 16, minHeight: 100 },
  button: { padding: 10, fontSize: 16, background: '#2196F3', color: '#fff', border: 'none' },
};

export default CreatePost;
