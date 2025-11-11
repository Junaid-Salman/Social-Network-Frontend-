import React, { useState, useEffect } from 'react'
import ThumbUpIcon from '@mui/icons-material/ThumbUp';

const commentLikes = ({ id, likes }) => {

    const token = localStorage.getItem('token');
    const [currentLikes, setCurrentLikes] = useState(likes);
    const [liked, setLiked] = useState([]);
    const [userLiked, setUserLiked] = useState(false);


    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8090/review/getLikedComments`, {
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
                setLiked(result.likedComments.commentLikes);
                console.log(result.likedComments.commentLikes);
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

    //Like Comment
    const likeComment = async () => {
        try {
            const response = await fetch(`http://localhost:8090/review/likeComment/${id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            });

            const result = await response.json();
            if (response.ok) {
                // alert("Comment Liked!");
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

    //Unlike Comment
    const unlikeComment = async () => {
        try {
            const response = await fetch(`http://localhost:8090/review/unlikeComment/${id}`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
            });

            const result = await response.json();
            if (response.ok) {
                // alert("Comment Uniked!");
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

    return (
        <>
            <div className='h-full flex justify-between gap-5 my-2'>
                <div className='flex flex-row items-center gap-1'>
                    {userLiked == true ? (
                        <div className='border rounded-full p-1 flex items-center text-blue-600' onClick={() => unlikeComment(id)}><ThumbUpIcon fontSize="small" /></div>
                    ) : (
                        <div className='text-white border rounded-full p-1 flex items-center hover:text-blue-600' onClick={() => likeComment(id)}><ThumbUpIcon fontSize="small" /></div>
                    )}

                    <span className='text-white'>{currentLikes}</span>
                </div>
            </div>
        </>
    )
}

export default commentLikes
