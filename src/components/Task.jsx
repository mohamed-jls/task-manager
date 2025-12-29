
const Task = ({ task, changeStatus, deleteTask }) => {
    return (
        <div className={`flex items-center justify-between rounded-2xl  w-sm h-fit p-2 border text-lg ${task.isDone ? 'border-green-800 bg-green-200' : 'border-red-800 bg-red-200'}`}>
            <div className="flex flex-col gap-3">
                <p className="text-2xl font-bold">{task.title}</p>
                <p className="text-md text-gray-500">{task.date}</p>
                <p className="text-lg text-gray-800">{task.description}</p>
            </div>
            <div className="flex flex-col justify-between gap-3">
                {task.isDone
                    ? <i onClick={() => changeStatus(task.id)} className="fa-solid fa-circle-check text-green-800 text-4xl"></i>
                    : <i onClick={() => changeStatus(task.id)} className="fa-solid fa-hourglass text-red-800 text-4xl"></i>
                }
                <i onClick={()=>deleteTask(task.id)} className="fa-solid fa-trash-can text-4xl text-blue-800"></i>
            </div>
        </div>
    )
}

export default Task