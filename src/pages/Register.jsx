import React, { useEffect, useRef, useState } from 'react'
import bg_light from '../assets/bg-light.png'
import bg_dark from '../assets/bg-dark.png'
import { useTheme } from '../context/ThemeContext'
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail, MoveRight, Phone, User, View } from 'lucide-react'
import { MdEmail } from 'react-icons/md'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import OTP from '../components/ui/OTP'

const Register = () => {
    const { theme } = useTheme();
    const myForm = useRef()
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false);
    const [hidden, setHidden] = useState(true)
    const [openOTPForm, setOpenOTPFrom] = useState(false)
    const navigate = useNavigate();

    const Register = async (e) => {
        e.preventDefault();
        if (myForm.current.username.value.trim().length !== 0 || myForm.current.email.value.trim().length !== 0 || myForm.current.password.value.trim().length !== 0 || myForm.current.phone.value.trim().length !== 0) {
            try {
                setIsLoading(true)
                const res = await axios.post('https://e-commerce-api-3wara.vercel.app/auth/register/send-otp', {
                    username: myForm.current.username.value.trim(),
                    email: myForm.current.email.value.trim(),
                    password: myForm.current.password.value.trim(),
                    phone: myForm.current.phone.value.trim(),
                })
                if (res.status === 200) {
                    setEmail(myForm.current.email.value)
                    toast.success("OTP sent successfully", {
                        theme: theme,
                    });
                    setOpenOTPFrom(true)
                }
            } catch (error) {
                toast.error(error.response.data.message || "Failed to create account", {
                    theme: theme,
                });
            } finally {
                setIsLoading(false)
            }
        } else {
            toast.error("All fields are required", {
                theme: theme,
            });
        }
    }



    return (
        <section className='p-5 flex items-center justify-center min-h-screen bg-cover bg-center bg-no-repeat' style={{ backgroundImage: `url(${theme === 'light' ? bg_light : bg_dark})` }} >
            <div className='w-96 bg-white dark:bg-gray-900 transition mx-auto p-5 shadow-md rounded-md'>
                {openOTPForm ? (
                    <>
                        <OTP email={email} theme={theme} GOTO={() => navigate('/login')} />
                    </>
                ) : (
                    <form ref={myForm} onSubmit={Register} method='post'>
                        <div className='text-center mt-7'>
                            <div className='bg-[#493fd7] w-20 mx-auto h-20 flex items-center justify-center rounded-full text-white'>
                                <User size={35} />
                            </div>
                            <h1 className='font-semibold text-lg mt-5'>Create Account</h1>
                            <p className='text-sm text-gray-600 dark:text-gray-400'>Join us and start your shopping journey</p>
                            <div className='mt-7 flex flex-col gap-3'>
                                <div className='relative'>
                                    <User size={16} className='absolute top-1/2 left-2 -translate-y-1/2 text-gray-400' />
                                    <input type="text" aria-label='user-name' name='username' className='block p-2.5 text-sm w-full border border-gray-300 dark:border-gray-800  rounded-md outline-0 pl-8 focus:border-[#493fd7] transition' autoComplete='off' placeholder='user name' />
                                </div>
                                <div className='relative'>
                                    <Mail size={16} className='absolute top-1/2 left-2 -translate-y-1/2 text-gray-400' />
                                    <input type="email" aria-label='email' name='email' className='block p-2.5 text-sm w-full border border-gray-300 dark:border-gray-800  rounded-md outline-0 pl-8 focus:border-[#493fd7] transition' autoComplete='off' placeholder='example@gmail.com' />
                                </div>
                                <div className='relative'>
                                    <User size={16} className='absolute top-1/2 left-2 -translate-y-1/2 text-gray-400' />
                                    <input type={hidden ? "password" : "text"} aria-label='password' name='password' className='block p-2.5 text-sm w-full border border-gray-300 dark:border-gray-800  rounded-md outline-0 pl-8 focus:border-[#493fd7] transition' autoComplete='off' placeholder='password'  />
                                    <button type='button' onClick={() => setHidden(!hidden)} className='cursor-pointer absolute top-1/2 right-2 -translate-y-1/2 text-gray-400'>
                                        {!hidden ? (
                                            <>
                                                <Eye size={16} />
                                            </>
                                        ) : (
                                            <>
                                                <EyeOff size={16} />
                                            </>
                                        )}
                                    </button>
                                </div>
                                <div className='relative'>
                                    <Phone size={15} className='absolute top-1/2 left-2 -translate-y-1/2 text-gray-400' />
                                    <input type="number" aria-label='phone' name='phone' className='block p-2.5 text-sm w-full border border-gray-300 dark:border-gray-800  rounded-md outline-0 pl-8 focus:border-[#493fd7] transition' autoComplete='off' placeholder='phone'  />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group cursor-pointer w-full mt-3.5 inline-flex items-center justify-center gap-2 rounded-md bg-[#493FD7] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#3F35C2] hover:shadow-lg hover:shadow-[#493FD7]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#493FD7] focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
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
                                        Creating...
                                    </>
                                ) : (
                                    <>
                                        Create Account
                                        <MoveRight
                                            size={18}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </section>
    )
}

export default Register