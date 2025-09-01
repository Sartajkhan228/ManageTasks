import React, { useContext, useState } from 'react'
import ListTodo from './ListTodo'
import { Button, FormGroup, Label, Spinner } from 'reactstrap'
import { usePostTasksMutation, useUpdateTasksMutation } from '../features/apiSlice'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { userSchema } from '../utils/inputSchema'
import { toast } from 'react-toastify'
import { TaskContext } from '../context/tasksContext'

const TodoInputs = () => {

    const [isSubmit, setSubmit] = useState(false)
    const [postTasks] = usePostTasksMutation()
    const [updateTasks] = useUpdateTasksMutation()
    const { editTasks, setEditTasks } = useContext(TaskContext)

    const formValues = {
        title: "",
        description: "",
        deadline: "",
        priority: "",
        completed: false,
        pending: false
    }

    return (
        <div className='p-5'>
            <h5 className='font-semibold text-center py-3.5 text-3xl text-gray-700'>Create Your tasks</h5>

            <Formik

                enableReinitialize

                initialValues={editTasks || formValues}

                validationSchema={userSchema}

                onSubmit={async (values, { setSubmitting, resetForm }) => {
                    console.log("values", values)
                    setSubmit(true)
                    try {

                        if (editTasks?.id) {
                            await updateTasks({ id: editTasks.id, body: values }).unwrap()
                            toast.success("task updated successfully")
                            setEditTasks(null)
                        } else {
                            await postTasks(values).unwrap()
                            toast.success("Task added successfully")
                            console.log("values", values)
                        }

                        resetForm()
                    } catch (error) {
                        console.log(error)
                        toast.error("Somethig went wrong")
                    } finally {
                        setSubmit(false)
                    }
                }}
            >

                {({ handleSubmit }) => (

                    <Form onSubmit={handleSubmit} className='flex flex-col gap-3 w-full'>

                        <div>
                            <Field
                                name="title"
                                placeholder="Title"
                                className='px-1.5 border-2 border-gray-300 outline-gray-500 py-2 rounded w-full'
                            />
                            <ErrorMessage
                                name='title'
                                component="p"
                                className='text-red-500 text-xs mt-[-15px]'
                            />
                        </div>
                        <div>
                            <Field
                                as="textarea"
                                name="description"
                                placeholder="Description"
                                className="px-1.5  border-2 border-gray-300 outline-gray-500 py-3 rounded w-full"
                            />
                            <ErrorMessage
                                name='description'
                                component='p'
                                className='text-red-500 text-xs mt-[-15px]'
                            />
                        </div>
                        <div>
                            <Field
                                type="date"
                                name="deadline"
                                className="px-1.5 border-2 border-gray-300 outline-gray-500 py-2 rounded w-full"
                            />
                            <ErrorMessage
                                name='deadline'
                                component='p'
                                className='text-red-500 text-xs mt-[-15px]'
                            />
                        </div>

                        <div className='mt-0'>
                            <h5 className='mt-3'>Priority</h5>

                            <FormGroup check>
                                <Label check>
                                    <Field type="radio" name="priority" value="high" />  High
                                </Label>
                            </FormGroup>
                            <FormGroup check>
                                <Label check>
                                    <Field type="radio" name="priority" value="medium" />   Medium
                                </Label>
                            </FormGroup>
                            <FormGroup check>
                                <Label check>
                                    <Field type="radio" name="priority" value="low" />   Low
                                </Label>
                            </FormGroup>
                            <ErrorMessage
                                name='priority'
                                component='p'
                                className='text-red-500 text-xs mt-[-15px]'
                            />
                        </div>
                        {isSubmit ? (<Button
                            color="primary"
                            disabled
                            className='w-max'
                        >
                            <Spinner size="sm">
                                Loading...
                            </Spinner>
                            <span>
                                {' '}Loading
                            </span>
                        </Button>) : (
                            <button type='submit' className='bg-blue-500 w-max px-4 py-2 rounded text-white mt-1 hover:bg-blue-700 transition-all duration-300 ease-in-out cursor-pointer font-semibold'>
                                {editTasks ? 'Update task' : ' Add task'}
                            </button>
                        )}
                    </Form>

                )}
            </Formik>
            <div className='flex justify-end mt-[-40px] mb-5'>

                {editTasks && <button onClick={() => setEditTasks(null)} className='px-4 py-2 rounded bg-gray-500 text-white font-semibold cursor-pointer w-max'>Cancel</button>}
            </div>
            <ListTodo />
        </div>
    )
}

export default TodoInputs;