import React, { useState, useEffect } from 'react'
import { Button } from '@mui/material'
import ProfilePic from '../assets/Icons/User.png'
import Navbar from './Navbar'

const exploreUsers = () => {

    const [data, setData] = useState([]);
    const token = localStorage.getItem('token');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:8090/follow/getAllAccounts", {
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
                setData(result.allAccounts);
            } catch (error) {
                console.error('There was a problem with the fetch operation:', error);
            }
        };

        fetchData();
    }, [token]);

    console.log(data);

    //http://localhost:8090/follow/followById/:id
    const postFollow = async (accountId) => {
        try {
            const id = accountId;
            console.log("Account to Follow:", accountId);

            const response = await fetch(`http://localhost:8090/follow/followById/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Followed!");
            } else {
                alert(result.message || "Failed to initiate Follow Request.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    };

    //Send Follow Request for Private Accounts
    const sendFollowRequest = async(followId) => {
        try {
            console.log("Account to Follow:", followId);

            const response = await fetch(`http://localhost:8090/follow/postFollowRequest/${followId}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (response.ok) {
                alert(result.message || "Sent Follow Request!");
            } else {
                alert(result.message || "Failed to initiate Follow Request.");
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

                {data.map((User, index) => (
                    <div className='flex w-72 border rounded-md justify-between items-center m-2' key={index}>
                        <div className='flex items-center m-2'>
                            <img src={ProfilePic} alt='Profile Pic' className='w-12 h-auto border rounded-full' />

                            <div className='text-center flex flex-col ml-2'>
                                <span className='text-white ml-2'>{User?.firstName + " " + User?.lastName}</span>
                                <span className='text-white text-sm'>{User?.email}</span>
                            </div>
                        </div>

                        {User?.account == 'Private' ? (
                            <div>
                                <Button color="secondary" onClick={() => sendFollowRequest(User?._id) }><span className='text-xs text-right'>Send Request</span></Button>
                            </div>

                        ) : (
                            <div>
                                <Button color="secondary" onClick={() => postFollow(User?._id)}>Follow</Button>
                            </div>
                        )}


                    </div>
                ))}
            </div>
        </>
    )
}

export default exploreUsers
