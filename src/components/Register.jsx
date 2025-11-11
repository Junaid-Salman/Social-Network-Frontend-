import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Typography, TextField, Divider, Button } from '@mui/material'


const Register = () => {

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [account, setAccount] = useState('Public');

    const navigate = useNavigate();

    const handleSubmit = async () => {
        const data = { firstName, lastName, email, password, account };

        try {
            const response = await fetch("http://localhost:8090/auth/register", {
                method: "POST",
                headers: {
                    "Accept": "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                // Handle HTTP errors (e.g., 400, 401, 500)
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const result = await response.json();
            console.log("Response:", result.token);
            localStorage.setItem('token', result.token);
            navigate('/');

            if (result.success) {
                alert("Login successful!");
            } else {
                alert(result.message || "Login failed");
            }
        } catch (error) {
            console.error("Error during fetch:", error);
            alert("An error occurred. Please try again.");
        }
    };


    return (
        <>
            <div className='w-full min-h-screen bg-[#090909] grid place-content-center'>
                <div className='w-80 h-full flex flex-col items-center border rounded-lg bg-white'>
                    <div className='text-center p-5'><Typography variant='h6'>REGISTER</Typography></div>

                    <div className='w-full'><Divider variant='middle' /></div>

                    <div className='w-full flex flex-col items-center my-2 mt-8 gap-4'>
                        <TextField value={firstName} onChange={(e) => setFirstName(e.target.value)} label="First Name" variant="outlined" />
                        <TextField value={lastName} onChange={(e) => setLastName(e.target.value)} label="Last Name" variant="outlined" />
                        <TextField value={email} onChange={(e) => setEmail(e.target.value)} label="Email" variant="outlined" />
                        <TextField value={password} onChange={(e) => setPassword(e.target.value)} label="Password" type="password" autoComplete="current-password" />
                        <TextField value={account} onChange={(e) => setAccount(e.target.value)} label="Account Type"/>
                    </div>

                    <div className='my-6'><Button onClick={handleSubmit} variant="contained" className='hover:bg-purple-700'>Submit</Button></div>

                    <div className='p-2 hover:cursor-pointer' onClick={() => navigate('/login')}><Typography variant='caption'>Already Have an Account? Login here</Typography></div>
                </div>
            </div>
        </>
    )
}

export default Register
