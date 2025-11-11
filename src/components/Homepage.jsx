import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import NewPostCard from './newPostCard';

const Homepage = () => {

    const [data, setData] = useState([]);
    const token = localStorage.getItem('token');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("http://localhost:8090/posts/getAllFollowingPosts", {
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
                setData(result);
            } catch (error) {
                console.error('There was a problem with the fetch operation:', error);
            }
        };

        fetchData();
    }, [token]);

    console.log(data);

    return (
        <>

            <Navbar />
            <div className='w-full min-h-screen flex flex-col items-center bg-[#090909]'>
                <div className='text-white font-bold text-2xl p-4'>My Feed</div>

                {data.length == 0 ? (
                    <div className='text-white grid place-content-center mt-12 hover:cursor-pointer' onClick={() => navigate('/login')}>
                        <span className='bg-purple-600 p-2 rounded-md hover:border hover:bg-[#090909] hover:text-purple-600 hover:font-bold'>LOGIN TO EXPLORE</span>
                    </div>
                ) : (
                    <div>
                        {data.toReversed().map((User, index) => (
                            <div key={index}>
                                {User.posts.map((Post, index2) => (
                                    <div key={index2}>
                                        <span>{Post.content}</span>
                                        <NewPostCard id={Post._id} content={Post?.content} fullName={User?.firstName + " " + User?.lastName} likes={Post?.likes?.length} timestamp={new Date(Post?.updatedAt).toLocaleString()} />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                )}



            </div>
        </>
    )
}

export default Homepage
