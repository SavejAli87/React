import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
// import api from '../Api';

const PostManagement = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get('/posts')
      .then(response => setPosts(response.data))
      .catch(error => console.error(error));
  }, []);

  const handleDelete = (id) => {
    api.delete(`/posts/${id}`)
      .then(() => setPosts(posts.filter(post => post.id !== id)))
      .catch(error => console.error(error));
  };

  return (
    <div>
      <h1>Manage Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.summary}</p>
            <small>{post.publicationDate}</small>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
            <Link to={`/edit-post/${post.id}`}>Edit</Link>
          </li>
        ))}
      </ul>
      <Link to="/create-post">Create New Post</Link>
    </div>
  );
};

export default PostManagement;
