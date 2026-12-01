import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    return (
        <div  className="mt-10 h-92 py-5 overflow-x-auto [&::-webkit-scrollbar]:hidden flex  gap-5 ">
            {data.tasks.map((elem,idx)=>{
                if(elem.active){
                    return <AcceptTask key={idx} info = {elem}/>
                }
                if(elem.newTask){
                    return <NewTask  key={idx} info = {elem} />
                }
                if(elem.completed){
                    return <CompleteTask  key={idx} info = {elem} />
                }
                if(elem.failed){
                    return <FailedTask  key={idx} info = {elem} />
                }

            })}
           
        </div>
    )
}

export default TaskList
