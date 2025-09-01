import { createContext, useState } from "react";

export const TaskContext = createContext()


const TaskContextProvider = ({ children }) => {

    const [editTasks, setEditTasks] = useState(null)
    console.log("editTasks", editTasks)

    return (
        <TaskContext.Provider value={{
            editTasks, setEditTasks
        }}>
            {children}
        </TaskContext.Provider>
    )
}

export default TaskContextProvider;


