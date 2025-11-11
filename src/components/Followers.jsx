import React, { useState, useEffect } from 'react'
import { Button } from '@mui/material'
import ProfilePic from '../assets/Icons/User.png'
import Navbar from './Navbar'

const Followers = () => {

    const [data, setData] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8090/follow/getFollowers`, {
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
                setData(result.followers);
            } catch (error) {
                console.error('There was a problem with the fetch operation:', error);
            }
        };

        fetchData();
    }, [token]);

    console.log(data);

    const removeFollower = async (accountId) => {
        try {
            const id = accountId;
            console.log("Account to Unfollow:", accountId);

            const response = await fetch(`http://localhost:8090/follow/removeFollower/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                // alert(result.message || "Follower Removed!");
                // window.location.reload();
                setData( data.filter( (follower) => follower._id != id ) );
            } else {
                alert(result.message || "Failed to remove follower..");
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

                {data.length != 0 ? (
                    <div>

                        {data.map((User, index) => (
                            <div className='flex w-72 border rounded-md justify-between items-center m-2' key={index}>
                                <div className='flex items-center m-2'>
                                    <img src={ProfilePic} alt='Profile Pic' className='w-12 h-auto border rounded-full' />

                                    <div className='text-center flex flex-col ml-2'>
                                        <span className='text-white ml-2'>{User?.firstName + " " + User?.lastName}</span>
                                        <span className='text-white text-sm'>{User?.email}</span>
                                    </div>
                                </div>

                                <div>
                                    <Button color="error" onClick={() => removeFollower(User?._id)}>Remove</Button>
                                </div>
                            </div>
                        ))}
                    </div>

                ) : (
                    <div className='text-white'>You don't have any followers yet!</div>
                )}

            </div>
        </>
    )
}

export default Followers
