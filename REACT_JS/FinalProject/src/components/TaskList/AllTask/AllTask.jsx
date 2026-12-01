import React, { useContext } from 'react'
import { authContext } from '../../../context/AuthProvider'

const AllTask = () => {
    const [userData, setUserData] = useContext(authContext);

    return (

        <div>
            {/* Table Header */}
            <div className='bg-[#252525] mx-5 mt-5 rounded-xl border border-[#3A3A3A] shadow-lg'>
                <div className="flex gap-4 p-4 text-[#A1A1AA] font-semibold text-sm">
                    <h2 className='w-1/5'>Sr.No</h2>
                    <h3 className='w-1/5'>Name</h3>
                    <h2 className='w-1/5'>Active Task</h2>
                    <h2 className='w-1/5'>Completed</h2>
                    <h2 className='w-1/5'>Failed</h2>
                    <h2 className='w-1/5'>New</h2>
                </div>
            </div>

            {/* Employee Data */}
            <div className='bg-[#1C1C1C] m-2 mx-5 p-2  flex flex-col gap-3 rounded-2xl border border-[#333333]'>
                {userData.employees.map((ele, idx) => {
                    return (
                        <div key={idx} className="flex gap-4 items-center p-4 rounded-xl bg-[#292929] border border-[#383838] hover:bg-[#323232] transition-colors duration-200 text-white">
                            <h2 className='w-1/5 text-[#A1A1AA] font-medium'>{ele.id}</h2>
                            <h3 className='w-1/5 font-semibold text-white'>{ele.firstName}</h3>
                            <p className='w-1/5 text-blue-400 font-semibold'>{ele.taskCounts.active}</p>
                            <p className='w-1/5 text-emerald-400 font-semibold'>{ele.taskCounts.completed}</p>
                            <p className='w-1/5 text-rose-400 font-semibold'>{ele.taskCounts.failed}</p>
                            <p className='w-1/5 text-violet-400 font-semibold'>{ele.taskCounts.newTask}</p>
                        </div>
                    )
                })}
            </div>
        </div>

    )
}

export default AllTask
