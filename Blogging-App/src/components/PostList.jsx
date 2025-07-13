import React, { useEffect, useState } from 'react';
// import api from '../Api';

const PostList = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get('/posts')
      .then(response => setPosts(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div>
      <h1>Blog Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.summary}</p>
            <small>{post.publicationDate}</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostList;
