import React, { useState, useEffect } from 'react'
import { Typography } from '@mui/material'
import PostCard from './postCard'
import Navbar from './Navbar'

//http://localhost:8090/posts/getUserPosts

const MyPosts = () => {

  const [data, setData] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8090/posts/displayUserPosts", {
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
        setData(result.posts);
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
      <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>

        {data.length == 0 ? (
          <div className='text-white text-2xl'>No Posts Yet!</div>
        ) : (
          <div className='sm:grid sm:grid-cols-3 gap-6'>
            {data.toReversed().map((post, index) => (
              <div key={index}>
                <PostCard
                  id={post?._id}
                  content={post?.content}
                  fullName={post?.creator?.firstName + " " + post?.creator?.lastName}
                  likes={post?.likes.length}
                  timestamp={new Date(post?.updatedAt).toLocaleString()}
                  setPosts={setData}
                  posts={data}
                />
              </div>
            ))}
          </div>
        )}


      </div>
    </>
  )
}

export default MyPosts
