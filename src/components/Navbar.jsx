import React from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const sessionControl = () => {
        localStorage.clear();
        window.location.reload();
    }

    return (
        <>
            <div className='w-full h-12 flex items-center justify-between bg-purple-500'>
                <div onClick={() => navigate('/')} className='hover:cursor-pointer'><span className='text-white font-bold p-4'>Social Network</span></div>

                <div className='text-white hover:cursor-pointer' onClick={() => navigate('/create')}>Create Post</div>

                <div className='flex justify-between mx-4 gap-3'>

                    <div className='hover:cursor-pointer text-white' onClick={() => navigate('/following')}>Following</div>

                    <div className='hover:cursor-pointer text-white' onClick={() => navigate('/followers')}>Followers</div>

                    <div className='hover:cursor-pointer text-white' onClick={() => navigate('/explore-users')}>Find Friends</div>

                    <div className='hover:cursor-pointer text-white' onClick={() => navigate('/my-posts')}>My Posts</div>

                    {!token ? (
                        <div className='hover:cursor-pointer text-white' onClick={() => navigate('/login')}>
                            Login
                        </div>
                    ) : (
                        <div className='hover:cursor-pointer text-white' onClick={() => sessionControl()}>
                            Logout
                        </div>
                    )}



                </div>
            </div>
        </>
    )
}

export default Navbar
