import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom';
import { Box, TextField, Button } from '@mui/material'

const updatePost = () => {

    const location = useLocation();
    const { id, content } = location.state || {};
    const [idToUpdate, setIdToUpdate] = useState('');
    const [newContent, setNewContent] = useState(content);
    const token = localStorage.getItem('token');

    console.log(content);
    const postContent = async () => {

        try {
            console.log("Content to post:", newContent);

            const response = await fetch(`http://localhost:8090/posts/modifyPost/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ content: newContent }),
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Post uploaded successfully!");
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
            <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>
                <Box className='w-60 h-60 flex flex-col items-center border rounded-lg'>
                    <div className='bg-purple-600 p-1 rounded-xl my-4 mt-8'><span className='text-white'>UPDATE POST</span></div>

                    <div className='flex flex-col items-center'>
                        <span className='text-white text-base mb-2'>Modify Your Content</span>
                        <input type="text" value={newContent} onChange={(e) => setNewContent(e.target.value)} />
                    </div>

                    <div className='mt-6'>
                        <Button color="secondary" variant="outlined" onClick={() => postContent()}>UPDATE</Button>
                    </div>
                </Box>
            </div>
        </>
    )
}

export default updatePost
