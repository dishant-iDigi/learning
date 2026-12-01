import React, { useContext } from 'react'
import { authContext } from '../../context/AuthProvider';
import { getLocalStorage } from '../../utils/LocalStorage';

const AcceptTask = ({ info }) => {

  const [userData, setUserData] = useContext(authContext);

  const updateStatus = (isCompleted) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUserData"));
    
    const updatedEmployees = userData.employees.map((emp) => {

      if (loggedInUser.data.email !== emp.email) {
        // console.log(emp);
        return emp;
      }

      const updatedTasks = emp.tasks.map((task) => {
        if (task.taskTitle !== info.taskTitle) {
          // console.log(task);
          return task
        }

        return {
          ...task,
          active: false,
          newTask: false,
          completed: isCompleted,  // isCompleted = false 
          failed: !isCompleted,
        }
      })

      return {
        ...emp,
        tasks: updatedTasks,
        taskCounts: {
          ...emp.taskCounts,
          active: emp.taskCounts.active - 1,
          newTask: info.newTask ? emp.taskCounts.newTask - 1 : emp.taskCounts.newTask,
          completed: isCompleted ? emp.taskCounts.completed + 1 : emp.taskCounts.completed,
          failed: !isCompleted ? emp.taskCounts.failed + 1 : emp.taskCounts.failed,
        }
      }

    })

    setUserData({ ...userData, employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  }


  return (
    <div className="h-full w-[320px] bg-[#F6D6DE] text-[#542B3A]  shrink-0 rounded-2xl p-5">
      <div className="flex justify-between items-center font-medium">
        <h2 className="bg-[#E9AFC0] px-5 py-2 rounded-xl">{info.category}</h2>
        <h4>{info.taskDate}</h4>
      </div>
      <h2 className="text-2xl mt-10 font-semibold">{info.taskTitle}</h2>
      <p className="text-m mt-4">{info.taskDescription}</p>
      <div className='flex justify-between items-center font-medium mt-5 gap-2'>

        <button
          onClick={() => {
            updateStatus(true);
          }}
          className='py-2 px-1 w-full text-sm  rounded bg-green-400'
        >Mark As Completed</button>

        <button
          onClick={() => {
            updateStatus(false);
          }}
          className='py-2 px-1 w-full text-sm text-white rounded bg-red-400'
        >Mark As Failed</button>

      </div>
    </div>
  )
}

export default AcceptTask
