import React from 'react'

const TaskListNumbers = ({data}) => {
    return (
        <div className="mt-10 flex flex-wrap justify-center lg:justify-between  gap-5 ">
            <div className="p-5 bg-red-400 rounded-2xl min-w-68 w-85 cursor-pointer ">
                <h1 className='font-medium text-5xl mb-3'>{data.taskCounts.newTask}</h1>
                <p className='font-medium text-2xl'>New Task</p>
            </div>
            <div className="p-5 bg-blue-400 rounded-2xl min-w-68 w-85 cursor-pointer">
                <h1 className='font-medium text-5xl mb-3'>{data.taskCounts.active}</h1>
                <p className='font-medium text-2xl'>Accepted Task</p>
            </div>
            <div className="p-5 bg-green-400 rounded-2xl min-w-68 w-85 cursor-pointer">
                <h1 className='font-medium text-5xl mb-3'>{data.taskCounts.completed}</h1>
                <p className='font-medium text-2xl'>Completed Task</p>
            </div>
            <div className="p-5 bg-yellow-400 rounded-2xl min-w-68 w-85 cursor-pointer">
                <h1 className='font-medium text-5xl mb-3'>{data.taskCounts.failed}</h1>
                <p className='font-medium text-2xl'>Failed Task</p>
            </div>
        </div>
    )
}

export default TaskListNumbers
