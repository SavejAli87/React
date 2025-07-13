import React, { useState, useEffect } from 'react';
// import { useHistory, useParams } from 'react-router-dom';
// import api from '../Api';

const PostForm = () => {
  // const { id } = useParams();
  // const history = useHistory();
  const [post, setPost] = useState({
    title: '',
    summary: '',
    content: '',
    publicationDate: '',
  });

  useEffect(() => {
    if (id) {
      api.get(`/posts/${id}`)
        .then(response => setPost(response.data))
        .catch(error => console.error(error));
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPost({ ...post, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      api.put(`/posts/${id}`, post)
        .then(() => history.push(`/posts/${id}`))
        .catch(error => console.error(error));
    } else {
      api.post('/posts', post)
        .then(() => history.push('/'))
        .catch(error => console.error(error));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Title</label>
        <input type="text" name="title" value={post.title} onChange={handleChange} required />
      </div>
      <div>
        <label>Summary</label>
        <input type="text" name="summary" value={post.summary} onChange={handleChange} required />
      </div>
      <div>
        <label>Content</label>
        <textarea name="content" value={post.content} onChange={handleChange} required />
      </div>
      <div>
        <label>Publication Date</label>
        <input type="date" name="publicationDate" value={post.publicationDate} onChange={handleChange} required />
      </div>
      <button type="submit">{id ? 'Update' : 'Create'} Post</button>
    </form>
  );
};

export default PostForm;
