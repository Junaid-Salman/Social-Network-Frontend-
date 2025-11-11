import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login'
import Register from './components/Register';
import MyPosts from './components/MyPosts';
import CreatePost from './components/createPost';
import UpdatePost from './components/updatePost';
import PostComment from './components/postComment';
import ExploreUsers from './components/exploreUsers';
import Homepage from './components/Homepage';
import AllComments from './components/AllComments';
import Following from './components/Following';
import Followers from './components/Followers';
import UploadImage from './components/UploadImage';
import GetFollowRequests from './components/getFollowRequests';

function App() {

  return (
    <>
    <Router>
      <div>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-posts" element={<MyPosts />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/update-post" element={<UpdatePost />} />
          <Route path="/create-comment" element={<PostComment />} />
          <Route path="/explore-users" element={<ExploreUsers />} />
          <Route path="/comments" element={<AllComments />} />
          <Route path="/following" element={<Following />} />
          <Route path="/followers" element={<Followers />} />
          <Route path="/upload-image" element={<UploadImage />} />
          <Route path="/follow-requests" element={<GetFollowRequests />} />
        </Routes>
      </div>
    </Router>
    </>
  )
}

export default App
