import React, { useState } from 'react';
import { useContext } from 'react'
import { useDeleteTasksMutation, useGetTasksQuery, useUpdateTasksMutation } from '../features/apiSlice'
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { Spinner } from 'reactstrap';
import { toast } from 'react-toastify';
import { TaskContext } from '../context/tasksContext';


const ListTodo = () => {

    const [completedTasks, setCompletedTasks] = useState("all")
    const { data: tasks = [], isLoading, isError } = useGetTasksQuery()
    const [deleteTasks] = useDeleteTasksMutation()
    const { setEditTasks } = useContext(TaskContext)
    const [completed, setCompleted] = useState(false)
    const [updateTasks] = useUpdateTasksMutation()

    console.log("completed", completed)
    console.log("compeltedTasks", completedTasks)

    if (isLoading) {
        return <div className='w-max mx-auto mt-20'>
            <Spinner color="dark">
                Loading...
            </Spinner>
        </div>
    }

    if (isError) {
        return toast.error("Error getting data")
    }

    // const handleEdit = async (item) => {
    //     try {
    //         await updateTasks(item).unwrap()
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

    const handleSelectOption = (e) => {
        setCompletedTasks(e.target.value)
    }
    let filteredTasks = tasks;
    if (completedTasks === "completed") {
        filteredTasks = tasks.filter((item) => item.completed === true)
    } else if (completedTasks === "pending") {
        filteredTasks = tasks.filter((item) => item.completed === false)
    } else {
        filteredTasks = tasks
    }


    const handleUpdateComplete = async (item, e) => {
        try {
            await updateTasks({ id: item.id, completed: e.target.checked }).unwrap()
            toast.success("Task status updated")
        } catch (error) {
            console.log(error)
        }
    }

    const handleDelete = async (id) => {

        try {
            await deleteTasks(id).unwrap()
            console.log("deleted task", id)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className='flex flex-col gap-3 w-full'>
            <div className='text-end'>
                <select onChange={handleSelectOption} className='w-max px-1.5 py-1.5 hover:bg-gray-500 transition-all duration-300 ease-in-out hover:text-white border outline-none rounded font-semibold'>
                    <option value="all">All</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                </select>
            </div>
            {filteredTasks.map((item) => (
                <div key={item.id} className='flex border rounded-2xl'>

                    <div className='flex flex-col w-full px-4 py-3 rounded-2xl gap-0'>
                        <h5> Title : {item.title}</h5>
                        <p >Description : {item.description}</p>
                        <p >Priority : {item.priority}</p>
                        <p >Deadline : {item.deadline}</p>
                    </div>


                    <div className='flex m-3 gap-3.5 h-max items-center'>
                        <span>
                            {completedTasks === "completed" ?
                                (<p className='px-4 py-1 bg-green-500 text-white rounded-full'>{completedTasks}</p>)
                                : null
                            }
                        </span>
                        <span>
                            {completedTasks === "pending" ?
                                (<p className='px-4 py-1 bg-red-300 text-white rounded-full'>{completedTasks}</p>)
                                : null
                            }
                        </span>

                        <div className='flex items-center gap-3'>
                            <span>
                                <input type='checkbox' className='w-4 h-4 cursor-pointer translate-y-0.5' onChange={(e) => handleUpdateComplete(item, e)} checked={item.completed} />
                            </span>

                            <span className='cursor-pointer text-2xl'>
                                <CiEdit onClick={
                                    () => {
                                        setEditTasks(item)
                                        window.scrollTo({ top: 0, behavior: "smooth" })
                                    }} />
                            </span>
                            <span className='cursor-pointer text-red-700 text-2xl'>
                                <MdDelete onClick={
                                    () => {
                                        const confirmDelete = window.confirm("Are you sure you want to delete?")
                                        if (confirmDelete) {
                                            handleDelete(item.id);
                                        } else {
                                            return;
                                        }
                                    }} />
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ListTodo;