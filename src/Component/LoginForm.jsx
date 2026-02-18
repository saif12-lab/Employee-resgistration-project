import React from 'react'
import loginImage from '../assets/loginImage.jpg'
import { useNavigate } from 'react-router'
import { useForm } from "react-hook-form"

export default function LoginForm() {
    const { register, formState: { errors }, handleSubmit } = useForm()

    const navigate = useNavigate();

    // const handleChange = (e) => {
    //     e.preventDefault();
    //     navigate("/Dashboard")
    // }
    const onSubmit = (data) => {
        console.log(data)
        navigate("/Dashboard")
    }
    return (
        <div className="flex items-end">
            <div className=''>
                <img src={loginImage} alt="loginImage" className='h-130 w-200' />
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-8 rounded-xl shadow-lg w-full max-w-md h-110">
                <h2 className="text-2xl font-semibold text-center mb-6">
                    Login
                </h2>

                <div className="mb-4">
                    <label className="block font-medium mb-1 text-start">
                        Username<span className='text-red-600'>*</span>
                    </label>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register("Username", { required: true })}
                    />
                    {errors.Username?.type === "required" && (
                        <p role="alert" className='text-red-600 text-start'>Username is required</p>
                    )}
                </div>

                <div className="mb-6">
                    <label className="block font-medium mb-1 text-start">
                        Passwords<span className='text-red-600'>*</span>
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register("password", { required: true })}
                    />
                    {errors.password?.type === "required" && (
                        <p role="alert" className='text-red-600 text-start'>Password is required</p>
                    )}
                </div>

                <button
                    type="submit"
                    className="bg-blue-400 w-full text-black py-2 rounded-lg font-medium"
                // onClick={handleChange}
                >
                    Login
                </button>
            </form>
        </div>
    )
}
