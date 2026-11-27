import React, { useState } from 'react'

const Login = () => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("form submitted");
    setEmail("");
    setPass("");
  }


  return (
    <div>
      <div className="flex min-h-screen w-full items-center justify-center ">
        <div className="shadow-lg shadow-white border-t rounded-2xl py-10 px-4 border-pink-200 w-full max-w-xs ">
          <form className='flex flex-col justify-center items-center '
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <h1 className='font-medium text-4xl mb-4'>Login</h1>
            <p className='text-sm mb-8 font-light '>Welcome back please login in to your account</p>

            <input className='px-5 py-2 m-2 border-2 shadow-sm shadow-white rounded-4xl font-medium outline-0 w-full max-w-64 '
              type="email" placeholder='Enter your email' autoComplete='username' 
              value={email}
              onChange={(e)=>{
                console.log(e.target.value);
                
                setEmail(e.target.value)
              }}
              />
            <input className='px-5 py-2 m-2 border-2 shadow-sm shadow-white rounded-4xl font-medium outline-0 w-full max-w-64'
              type="password" placeholder='Enter Password' autoComplete='current-password' 
              value={pass}
              onChange={(e)=>{
                 setPass(e.target.value)
              }}
              />
            <button className="px-10 sm:px-15 py-2 mt-4 border-2 shadow-sm shadow-white  rounded-4xl font-medium outline-0 "
              type='submit'
            >Login</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
