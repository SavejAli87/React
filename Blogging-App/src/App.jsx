import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import PostList from './components/PostList';
import PostPage from './components/PostPage';
// import PostForm from './components/PostForm';
import PostManagement from './components/PostManagement';

function App() {
  

  return (
    <>
      <PostList />
      <PostPage />
      {/* <PostForm />  */}
      <PostManagement />
    </>
  )
}

export default App
