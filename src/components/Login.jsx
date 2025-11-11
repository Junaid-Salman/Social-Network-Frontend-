import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Typography, TextField, Divider, Button } from '@mui/material'


const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async () => {
        try {
            const response = await fetch("http://localhost:8090/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const result = await response.json();
            if (response.ok) {
                alert("Login successful!");
                console.log("Token:", result.token);
                localStorage.setItem('token', result.token);
                navigate('/');
            } else {
                alert(result.message || "Login failed");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("An error occurred. Please try again.");
        }
    };



    return (
        <>
            <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>
                <div className='w-80 h-96 flex flex-col items-center border rounded-lg bg-white'>
                    <div className='text-center p-5'><Typography variant='h6'>LOGIN</Typography></div>

                    <div className='w-full'><Divider variant='middle' /></div>

                    <div className='w-full flex flex-col items-center my-2 mt-8 gap-4'>
                        <TextField id="outlined-basic" value={email} onChange={(e) => setEmail(e.target.value)} label="Email" variant="outlined" />
                        <TextField id="outlined-password-input" value={password} onChange={(e) => setPassword(e.target.value)} label="Password" type="password" autoComplete="current-password" />
                    </div>

                    <div className='mt-6'><Button onClick={handleSubmit} variant="contained" className='hover:bg-purple-700'>Submit</Button></div>

                    <div className='p-2 hover:cursor-pointer' onClick={() => navigate('/register')}><Typography variant='caption'>Don't have an account yet? Register here</Typography></div>
                </div>
            </div>
        </>
    )
}

export default Login
