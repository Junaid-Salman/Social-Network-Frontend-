import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Button } from '@mui/material'
import ProfilePic from '../assets/Icons/User.png'

//Icons
//Icons
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ForumIcon from '@mui/icons-material/Forum';

const postCard = ({ id, content, fullName, likes, timestamp, setPosts, posts }) => {

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const goToComments = (postId) => {
    navigate('/comments', { state: { postId } });
  }

  //Delete Post by ID
  const postDelete = async (postId) => {
    if (!token) return alert("Authentication token is missing.");

    try {
      const response = await fetch(`http://localhost:8090/posts/deletePostbyId/${postId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        console.log("Post deleted successfully!");
        setPosts((prevPosts) => prevPosts.filter((post) => post._id !== postId));
      } else {
        const { message } = await response.json();
        alert(message || "Failed to delete the post.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  const modifyPost = async (id) => {
    navigate('/update-post', { state: { id, content } });
  }

  //Like Post
  const likePost = async () => {
    try {
      const response = await fetch(`http://localhost:8090/review/likePost/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      });

      const result = await response.json();
      if (response.ok && result.success) {
        alert("Post Liked!");
      } else {
        alert(result.message || "Post Failed to Like");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  }

  //Unlike Post
  const unlikePost = async () => {
    try {
      const response = await fetch(`http://localhost:8090/review/unlikePost/${id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      });

      const result = await response.json();
      if (response.ok && result.success) {
        alert("Post Uniked!");
      } else {
        alert(result.message || "Post Failed to Unlike");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  }

  return (
    <>
      <Box className='w-60 h-fit p-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-md m-2'>
        <div className='w-full flex flex-col items-center p-2'>
          <div className='flex items-center p-1'>
            <div><img src={ProfilePic} alt='User Profile' className='w-8 h-auto border rounded-full' /></div>
            <div><span className='text-white ml-2'>{fullName}</span></div>
          </div>

          <div className='text-xl text-white'>_____________</div>

          <div className='text-center p-2 text-white border border-black rounded-md my-8'>{content}</div>

          <div className='h-full flex justify-between gap-5'>
            <Button variant="outlined" color="error" onClick={() => modifyPost(id)}>Edit</Button>
            <Button variant="outlined" onClick={() => postDelete(id)}>Delete</Button>
          </div>

          <div className='h-full flex justify-between gap-5 mt-5'>
            <div className='flex gap-2'>
              <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={likePost}><ThumbUpIcon /></div>
              <span className='text-white'>{likes || 0}</span>
              <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={unlikePost}><ThumbDownIcon /></div>
            </div>
          </div>

          <div className='w-full flex justify-between gap-4 p-2 mt-6 text-white border rounded-md' onClick={() => goToComments(id)}>
            <span>Comments</span>
            <div><ForumIcon /></div>
          </div>

          <div className='text-white text-xs mt-4'>{timestamp}</div>
        </div>
      </Box>
    </>
  )
}

export default postCard
