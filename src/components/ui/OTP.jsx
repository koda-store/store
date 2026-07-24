import axios from 'axios';
import { LockKeyhole } from 'lucide-react';
import React, { useRef, useState } from 'react'
import { toast } from 'react-toastify';

const OTP = ({ email, theme ,GOTO}) => {
    const [isLoading, setIsLoading] = useState(false)
    const myOTP = useRef()

    const handleChange = (e, index) => {
        if (e.target.value.length === 1) {
            const nextInput = e.target.nextElementSibling;
            if (nextInput) nextInput.focus();
        }
    };
    
    const hiddenEmail = (email) => {
        const [name,domain] = email.split('@');
        const visable = name.slice(0,3);
        const hidden = '*'.repeat(Math.max(name.length-3 , 0))
        return `${visable}${hidden}@gmail.com`
    }

    const Verify = async (e) => {
        e.preventDefault();

        const otp = [...myOTP.current.querySelectorAll("input")]
            .map((input) => input.value)
            .join("");

        console.log({
            email: email,
            otp: otp
        })

        try {
            setIsLoading(true)
            const res = await axios.post('https://e-commerce-api-3wara.vercel.app/auth/register/verify-otp', {
                email: email,
                otp: otp
            })
            if (res.status === 201) {
                toast.success(res.data.message , {
                    theme: theme,
                });
                GOTO()
            }

        } catch (error) {
            toast.error(error.response.data.message || "Failed to verify account", {
                theme: theme,
            });
        } finally {
            setIsLoading(false)
        }
    };
    return (
        <form ref={myOTP} onSubmit={Verify} method='post'>
            <div className='text-center mt-7'>
                <div className='bg-[#493fd7] w-20 mx-auto h-20 flex items-center justify-center rounded-full text-white'>
                    <LockKeyhole size={35} />
                </div>
                <h1 className='font-semibold text-lg mt-5'>Verify Your OTP</h1>
                <p className='text-sm text-gray-600 dark:text-gray-400'>Enter the 6-digit code sent your email</p>
                <p className='text-xs text-gray-600 dark:text-gray-400'>{hiddenEmail(email)}</p>
                <div className="mt-7 flex justify-center gap-3">
                    {[1, 2, 3, 4, 5, 6].map((_, index) => (
                        <input
                            key={index}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            name={`digit-${index}`}
                            className="w-12 h-12 text-center text-xl font-semibold border border-gray-300 dark:border-gray-700 rounded-lg outline-none transition-all focus:border-gray-400 dark:focus:border-gray-500 dark:bg-gray-900 dark:text-white"
                            autoComplete="off"
                            onChange={(e) => handleChange(e, index)}
                            placeholder='*'
                        />
                    ))}
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="group cursor-pointer mt-3.5 inline-flex items-center justify-center gap-2 rounded-md bg-[#493FD7] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#3F35C2] hover:shadow-lg hover:shadow-[#493FD7]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#493FD7] focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                >
                    {isLoading ? (
                        <>
                            <svg
                                className="h-5 w-5 animate-spin"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                />
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                />
                            </svg>
                            Verifying...
                        </>
                    ) : (
                        <>
                            Verify OTP
                        </>
                    )}
                </button>
            </div>
        </form>
    )
}

export default OTP