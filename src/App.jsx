import React from 'react'
import TodoInputs from './components/TodoInputs'
import { ToastContainer } from 'react-toastify'

const App = () => {

  return (

    <div className='min-h-screen w-full md:w-[80%] mx-auto'>
      <TodoInputs />

      <ToastContainer />

    </div>
  )
}

export default App