import React, { useState, useEffect } from 'react'
import { Button } from '@mui/material'
import ProfilePic from '../assets/Icons/User.png'
import Navbar from './Navbar'

const getFollowRequests = () => {

    const token = localStorage.getItem('token');
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8090/follow/getFollowRequests`, {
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
                setData(result.followRequests);
                console.log(result.followRequests);
            } catch (error) {
                console.error('There was a problem with the fetch operation:', error);
            }
        };

        fetchData();
    }, [token]);

    // Delete Request

    const deleteRequest = async (requestId) => {
        console.log('Delete Request!', requestId);

        if (!token) return alert("Authentication token is missing.");

        try {
            const response = await fetch(`http://localhost:8090/follow/deleteFollowRequest/${requestId}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || 'Request deleted successfully!');
                setData( data.filter( (request) => request._id != requestId  )  );
                // window.location.reload();
            } else {
                const { message } = await response.json();
                alert(message || "Failed to delete Request.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    }

    //Accept Request

    const acceptRequest = async (requestId) => {
        console.log('Accept Request!', requestId);

        try {

            const response = await fetch(`http://localhost:8090/follow/acceptFollowRequest/${requestId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Request Accepted!");
                // window.location.reload();
            } else {
                alert(result.message || "Failed to accept request.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    }

    return (
        <>
            <Navbar />
            <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>
                <div>

                    {data.map((User, index) => (
                        <div className='flex w-92 border rounded-md justify-between items-center m-2' key={index}>
                            <div className='flex items-center m-2'>
                                <img src={ProfilePic} alt='Profile Pic' className='w-12 h-auto border rounded-full' />

                                <div className='text-center flex flex-col ml-2 p-1'>
                                    <span className='text-white ml-2'>{User?.sender?.firstName + " " + User?.sender?.lastName}</span>
                                    <span className='text-white text-sm'>{User?.sender?.email}</span>
                                </div>
                            </div>

                            <div>
                                <Button color="primary" onClick={() => acceptRequest(User?._id)}>Accept</Button>
                            </div>

                            <div>
                                <Button color="error" onClick={() => deleteRequest(User?._id)}>Reject</Button>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </>
    )
}

export default getFollowRequests
