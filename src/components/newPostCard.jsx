import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Box, Typography, Button } from '@mui/material'
import ProfilePic from '../assets/Icons/User.png'

//Icons
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ThumbDownIcon from '@mui/icons-material/ThumbDown';
import ForumIcon from '@mui/icons-material/Forum';

const newPostCard = ({ id, content, fullName, likes, timestamp }) => {

    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const [currentLikes, setCurrentLikes] = useState(likes);
    const [liked, setLiked] = useState([]);
    const [userLiked, setUserLiked] = useState(false);

    const goToComments = (postId) => {
        navigate('/comments', { state: { postId } });
    }

    useEffect(() => {
            const fetchData = async () => {
                try {
                    const response = await fetch(`http://localhost:8090/review/getLikedPosts`, {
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
                    setLiked(result.likedPosts.postLikes);
                } catch (error) {
                    console.error('There was a problem with the fetch operation:', error);
                }
            };
    
            fetchData();
        }, []);

        //Check if user liked
        useEffect(() => {
            if (liked.length > 0) {
                setUserLiked(liked.includes(id));
                console.log(userLiked);
            }
        }, [liked, id]);
        

    //Like Post
    const likePost = async () => {
        try {
            const response = await fetch(`http://localhost:8090/review/likePost/${id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            });

            const result = await response.json();
            if (response.ok) {
                // alert("Post Liked!");
                setCurrentLikes((prevLikes) => (prevLikes < likes + 1 ? prevLikes + 1 : prevLikes));
                setUserLiked(true);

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
            if (response.ok) {
                // alert("Post Uniked!");
                // window.location.reload();
                setCurrentLikes((prevLikes) => (prevLikes > likes - 1 ? prevLikes - 1 : prevLikes));
                setUserLiked(false);
            } else {
                alert(result.message || "Post Failed to Unlike");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    }

    // const likeUpdate = (prevLikes) => {
    //     if(likes - prevLikes == 0){
    //         setCurrentLikes(prevLikes + 1 )
    //     }
    //     if(prevLikes - likes > 1){
    //         setCurrentLikes(Math.max(prevLikes - 1, 0));
    //     }
    // }

    return (
        <>
            <Box className='w-60 h-fit bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-md m-2'>
                <div className='w-full flex flex-col items-center p-2'>
                    <div className='flex items-center p-1'>
                        <div><img src={ProfilePic} alt='User Profile' className='w-8 h-auto border rounded-full' /></div>
                        <div><span className='text-white ml-2'>{fullName}</span></div>
                    </div>

                    <div className='text-xl text-white'>_____________</div>

                    <div className='text-center p-2 text-white border border-black rounded-md my-8'>{content}</div>

                    <div className='h-full flex justify-between gap-5'>
                        <div className='flex gap-2'>
                            { userLiked == true ? (
                                <div className='border rounded-full p-1 flex items-center text-blue-600' onClick={unlikePost}><ThumbUpIcon /></div>
                            ) : (
                                <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={likePost}><ThumbUpIcon /></div>
                            ) }
                            
                    
                            <span className='text-white'>{currentLikes || 0}</span>
                        </div>
                    </div>

                    <div 
                    className='w-full flex justify-between gap-4 p-2 mt-6 text-white border rounded-md hover:bg-[#090909] hover:font-bold hover:text-purple-600' 
                    onClick={() => goToComments(id)}>
                        <span>Comments</span>
                        <div><ForumIcon /></div>
                    </div>

                    <div className='text-white text-xs mt-4'>{timestamp}</div>
                </div>
            </Box>
        </>
    )
}

export default newPostCard
