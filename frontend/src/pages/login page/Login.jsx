import React from 'react'
import { useState } from 'react'
import { GoPeople } from "react-icons/go";
import google_icon from '../../assets/google_icon.png'
import logo from '../../assets/logo.jpg'

const Login = () => {
    const [state, setState] = useState('signin')

  return (
    <div className='flex sm:items-center justify-center h-screen'>
      <div class="flex h-[600px] w-full sm:pt-2">
        <div class="w-full hidden border-r-1 border-r-gray-300 sm:flex justify-center items-center">
            <img class="w-[35vw]" src={logo} alt="leftSideImage" className='' />
        </div>

        <div class="w-full flex flex-col items-center justify-center">
            {state==='signin' ? 
            <div className='bg-primary flex flex-col justify-center mt-0 rounded-t-2xl py-15 relative'>
                <p class="text-[25px] font-bold text-white mt-3 text-center">Hi, Welcome back!</p>
                <p className='text-slate-200 px-5 pb-6 text-center text-[14px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                <div className='absolute w-full bg-white h-10 bottom-0 rounded-t-2xl' />
            </div>
            : null
            }

            <form class="md:w-96 w-80 flex flex-col items-center justify-center">
                {state==='signin' ? null : 
                <h2 class="text-4xl text-gray-900 font-medium mb-8">Sign Up</h2>
                }
                {/* <p class="text-sm text-gray-500/90 mt-3">Welcome back! Please sign in to continue</p> */}
            
                
                {state==="signup" &&
                <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2 mb-6">
                    <GoPeople />
                    <input type="text" placeholder="Full Name" class="bg-transparent text-gray-800/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                </div>
                }
                <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path fill-rule="evenodd" clip-rule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                    </svg>
                    <input type="email" placeholder="Email id" class="bg-transparent text-gray-800/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />                 
                </div>

                <div class="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                    <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                    </svg>
                    <input type="password" placeholder="Password" class="bg-transparent text-gray-800/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required />
                </div>

                <div class="flex items-center gap-4 w-full my-5">
                    <div class="w-full h-px bg-gray-300/90"></div>
                    <p class="w-full text-nowrap text-sm text-gray-500/90">
                    {
                        state==='signin' ? "or sign in with email" : "or sign up with email"
                    }
                    </p>
                    <div class="w-full h-px bg-gray-300/90"></div>
                </div>

                <a href='#' class="w-full bg-gray-500/10 flex items-center justify-center h-12 rounded-full gap-4">
                    <img src={google_icon} className='w-6' alt="googleLogo" />
                    <span className='text-slate-600'>
                        {state==='signin'
                            ? "sign in with google"
                            : "sign up with google"
                        }
                    </span>
                </a>

                <div class="w-full flex items-center justify-between mt-8 text-gray-500/80">
                    <div class="flex items-center gap-2">
                        <input class="h-5" type="checkbox" id="checkbox" />
                        <label class="text-sm" for="checkbox">Remember me</label>
                    </div>
                    <a class="text-sm underline" href="#">Forgot password?</a>
                </div>

                <button type="submit" class="mt-8 w-full h-11 rounded-full text-white bg-primary hover:opacity-90 transition-opacity">
                    Login
                </button>
                <p class="text-gray-500/90 text-sm mt-4">Don’t have an account? 
                {
                    state==="signin" ?
                    <a onClick={()=>setState('signup')} class="text-indigo-400 hover:underline cursor-pointer">Sign up</a>
                    : <a onClick={()=>setState('signin')} class="text-indigo-400 hover:underline cursor-pointer">Sign in</a>
                }
                
                </p>
            </form>
        </div>
        </div>
    </div>
  )
}

export default Login
