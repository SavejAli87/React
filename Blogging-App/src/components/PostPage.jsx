import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
// import api from '../Api';

const PostPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    api.get(`/posts/${id}`)
      .then(response => setPost(response.data))
      .catch(error => console.error(error));
  }, [id]);

  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <small>{post.publicationDate}</small>
    </div>
  );
};

export default PostPage;
