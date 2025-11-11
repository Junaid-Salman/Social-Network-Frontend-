import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button } from '@mui/material'
import Navbar from './Navbar';

const createPost = () => {

    const [content, setContent] = useState('');
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    const postContent = async () => {
        try {
            console.log("Content to post:", content);

            const response = await fetch("http://localhost:8090/posts/createPost", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ content }),
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Post uploaded successfully!");
                navigate('/my-posts')
            } else {
                alert(result.message || "Failed to upload post.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    };



    return (
        <>
            <Navbar />
            <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>
                <Box className='w-60 h-60 flex flex-col items-center border rounded-lg'>
                    <div className='bg-purple-600 p-1 rounded-xl my-4 mt-8'><span className='text-white'>CREATE POST</span></div>

                    <div className='flex flex-col items-center'>
                        <span className='text-white text-base mb-2'>Write Something...</span>
                        <input type="text" value={content} onChange={(e) => setContent(e.target.value)} />
                    </div>

                    <div className='mt-6'>
                        <Button color="secondary" variant="outlined" onClick={() => postContent()}>POST</Button>
                    </div>
                </Box>
            </div>
        </>
    )
}

export default createPost
