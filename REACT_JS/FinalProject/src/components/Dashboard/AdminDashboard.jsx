import React from 'react'
import Header from '../Header/Header'
import CreateTask from '../TaskList/CreateTask';
import AllTask from '../TaskList/AllTask/AllTask';

const AdminDashboard = (props) => {

 
  return (
    <div className='p-10  bg-[#1c1c1c] h-32 w-full'>
      <Header changeUser={props.changeUser} data = {props.data}/>
      <CreateTask/>
      <AllTask/>
    </div>

  )
}

export default AdminDashboard
