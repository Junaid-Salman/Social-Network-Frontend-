import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { Button } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import CommentLikes from './commentLikes';
import EditComment from './EditComment';

//Icons
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';

const AllComments = () => {

  const [content, setContent] = useState('');
  const [userComments, setUserComments] = useState([]);
  const [userPosts, setUserPosts] = useState([]);
  const [data, setData] = useState([]);
  //Get Post ID
  const location = useLocation();
  const postId = location.state.postId || '';
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [belongsToUser, setBelongsToUser] = useState(false);

  console.log("Post ID --> ", postId);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`http://localhost:8090/comments/getCommentsByPost/${postId}`, {
          method: "GET",
          headers: {
            'Content-Type': "application/json",
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const result = await response.json();
        setData(result.allComments);
      } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
      }
    };

    //Get all Comment IDs by user too see if the comment belogs to User
    const fetchUserComments = async () => {
      try {
        const response = await fetch(`http://localhost:8090/comments/getUserComments`, {
          method: "GET",
          headers: {
            'Content-Type': "application/json",
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const result = await response.json();
        setUserComments(result.allComments.comments);
        console.log('User Comments', result.allComments.comments);
      } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
      }
    };

    //Get all Post IDs by user too see if the Post belogs to User so any comment can be deleted 
    const fetchUserPosts = async () => {
      try {
        const response = await fetch(`http://localhost:8090/posts/getUserPosts`, {
          method: "GET",
          headers: {
            'Content-Type': "application/json",
            'Authorization': `Bearer ${token}`
          }
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const result = await response.json();
        setUserPosts(result.posts);
        console.log('User Posts', result.posts);
      } catch (error) {
        console.error('There was a problem with the fetch operation:', error);
      }
    };

    fetchData();
    fetchUserComments();
    fetchUserPosts();
  }, [token]);

  console.log(data);

  ///Post Comment
  const postComment = async () => {
    try {
      console.log("Comment:", content);

      const response = await fetch(`http://localhost:8090/comments/PostComment/${postId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      });

      const result = await response.json();

      if (response.ok) {
        // alert(result.message || "Comment Posted Successfully!");
        console.log('Posted Comment:', result);
        setData((prevData) => [result, ...prevData]);
        // window.location.reload();
      } else {
        alert(result.message || "Failed to post comment.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  //DeleteComment
  const deleteComment = async (commentId) => {
    if (!token) return alert("Authentication token is missing.");

    try {
      const response = await fetch(`http://localhost:8090/comments/deleteCommentbyId/${commentId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ postId: postId }),
      });

      if (response.ok) {
        // alert("Post deleted successfully!");
        // window.location.reload();
        setData(data.filter((comment) => comment._id != commentId));
      } else {
        const { message } = await response.json();
        alert(message || "Failed to delete the post.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  }

  const refreshComments = (id, newContent) => {
    setData((prevComments) =>
      prevComments.map((comment) =>
        comment._id === id ? { ...comment, content: newContent } : comment
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>

        {/* POST COMMENT */}
        <div className='w-64 h-fit p-3 flex flex-col items-center border rounded-md mb-6 mt-4'>
          <span className='text-white font-semibold mb-2'>Create Comment</span>
          <input type="text" value={content} onChange={(e) => setContent(e.target.value)} />
          <div className='mt-2'>
            <Button variant="contained" onClick={() => postComment()} endIcon={<SendIcon />}>
              Send
            </Button>
          </div>
        </div>

        {data.toReversed().map((comment) => (
          <div className='w-64 h-fit border rounded-md flex flex-col items-center my-4' key={comment._id}>
            {/* OTHER COMMENTS */}
            <div className='text-white p-2'>{comment?.authorID?.firstName + " " + comment?.authorID?.lastName}</div>

            <div className='text-white p-2 text-base text-center'>{comment?.content}</div>

            <div className='h-full flex justify-between gap-5 my-2'>
              <div className='flex gap-3'>
                <CommentLikes id={comment?._id} likes={comment?.likes?.length} />
                {/* <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={() => likeComment(comment?._id)}><ThumbUpIcon fontSize="small" /></div>
                <span className='text-white'>{comment?.likes.length}</span>
                <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={() => unlikeComment(comment?._id)}><ThumbDownIcon fontSize="small" /></div> */}
              </div>

              {userComments.includes(comment?._id) || userPosts.includes(postId) ? (
                <div className='text-red-700 mt-4' onClick={() => deleteComment(comment?._id)}><DeleteOutlineIcon /></div>

              ) : (<div></div>)}

              {userComments.includes(comment?._id) ? (
                <div><EditComment oldContent={comment?.content} id={comment?._id} refreshComments={refreshComments} /></div>
              ) : (<></>)}

            </div>

            <div className='text-white text-xs m-4'>{new Date(comment?.updatedAt).toLocaleString()}</div>
          </div>
        ))}

        <div className='w-full flex justify-center'>
          <span
            className='w-12 h-12 text-[#090909] bg-white rounded-full grid place-items-center m-6'
            onClick={() => navigate(-1)}>
            <KeyboardBackspaceIcon />
          </span>
        </div>
      </div>
    </>
  )
}

export default AllComments
