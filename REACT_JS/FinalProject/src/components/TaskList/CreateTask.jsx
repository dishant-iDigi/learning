import React, { useContext, useState } from 'react'
import { authContext } from '../../context/AuthProvider';

const CreateTask = () => {

  const [userData, setUserData] = useContext(authContext);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");



  const submitHandler = (e) => {
    e.preventDefault();
    const createdTask = { taskTitle, taskDescription, taskDate, category, active: true, newTask: true, completed: false, failed: false, };

    const updatedEmployees = userData.employees.map((emp) => {
      if (assignTo.trim().toLowerCase() !== emp.firstName.toLowerCase()) {
        return emp;
      }
      return {
        ...emp,
        taskCounts: {
          ...emp.taskCounts,
          newTask: emp.taskCounts.newTask + 1,
          active: emp.taskCounts.active + 1,
        },
        tasks: [...emp.tasks, createdTask],
      };
    });

    setUserData({ ...userData, employees: updatedEmployees });
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setTaskTitle('');
    setTaskDescription("");
    setTaskDate("");
    setAssignTo("");
    setCategory("");
  };



  return (
    <div>
      <form className='flex flex-col lg:flex-row justify-between gap-8 mt-10 shadow shadow-[#F4F0E2] rounded-2xl'
        onSubmit={(e) => {
          submitHandler(e);
        }}
      >
        {/* part-1  */}
        <div className='flex flex-col p-5 gap-2 min-w-40 md:w-175'>
          <label className='' htmlFor="title">Task Title</label>
          <input
            value={taskTitle}
            onChange={(e) => {
              setTaskTitle(e.target.value);
            }}
            className='inset-1 border rounded p-2 w-full outline-0' type="text" name='title' placeholder='Make a ui design' />

          <label className='' htmlFor="date">Date</label>
          <input
            value={taskDate}
            onChange={(e) => {
              setTaskDate(e.target.value);
            }}
            className='inset-1 border rounded p-2 w-full outline-0' type="date" />

          <label className='' htmlFor="employee">Assign to</label>
          <input
            value={assignTo}
            onChange={(e) => {
              setAssignTo(e.target.value);
            }}
            className='inset-1 border rounded p-2 w-full outline-0' type="text" name='employee' placeholder='Employee Name' />

          <label className='' htmlFor="category">Category</label>
          <input
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
            }}
            className='inset-1 border rounded p-2 w-full outline-0' type="text" name='category' placeholder='design, dev, etc' />
        </div>
        {/* part 2 */}
        <div className='flex flex-col p-5 gap-2  min-w-40 md:w-175' >
          <label htmlFor="desc">Description</label>
          <textarea
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className='inset-1 border rounded p-2 w-full outline-0' name="desc" id="" rows="8" cols="30" placeholder='Detailed description of task (Max 500 word)'></textarea>

          <button className="px-10 sm:px-15 py-2 mt-4  bg-emerald-400 active:scale-95 rounded-4xl font-medium outline-0 "
            type='submit'>Create Task</button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
