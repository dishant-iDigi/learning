import React from 'react'

const Header = (props) => {
  
  const logout = ()=>{
    localStorage.setItem("loggedInUserData","");
    props.changeUser("");
  }

  return (
    <div>
      <div className="nav flex justify-between  items-center">
        <h1 className='text-2xl font-medium'>Hello, <br /><span className='text-3xl font-semibold'>{props.data.firstName} 👋</span></h1>
        <button 
        onClick={()=>{
          logout();
        }}
        className='text-lg font-medium bg-red-700 text-white  rounded-sm px-5 py-2 cursor-pointer'>Log Out</button>
      </div>
    </div>
  )
}

export default Header
