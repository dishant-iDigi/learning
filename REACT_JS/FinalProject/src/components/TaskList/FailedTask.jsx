import React from 'react'

const FailedTask = ({ info }) => {
  return (
    <div className="h-full w-[320px] bg-[#D8E9D5] shrink-0 text-[#24472B] rounded-2xl p-5">
      <div className="flex justify-between items-center font-medium">
        <h2 className="bg-[#E9AFC0] px-5 py-2 rounded-xl">{info.category}</h2>
        <h4>{info.taskDate}</h4>
      </div>
      <h2 className="text-2xl mt-10 font-semibold">{info.taskTitle}</h2>
      <p className="text-m mt-4">{info.taskDescription}</p>
      <div className=' font-medium mt-5 '>
        <button className='py-2 px-6  text-sm text-white  rounded bg-red-400'>Failed Task</button>
      </div>
    </div>
  )
}

export default FailedTask
