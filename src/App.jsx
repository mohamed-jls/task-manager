import { useEffect, useState } from 'react'
import './App.css'
import Task from './components/Task'

function App() {

    const [tasks, setTasks] = useState(()=>{
        const saved = localStorage.getItem('tasks')
        return saved ? JSON.parse(saved) : []
    })
    const [title, setTitle] = useState('')
    const [desc, setDesc] = useState('')

    useEffect(()=>{
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const handleAddTask = (e)=>{
        e.preventDefault()
        setTasks([
            ...tasks,
            {
                title,
                description: desc,
                date: (new Date()).toLocaleString(),
                id: tasks.length == 0 ? 0 : tasks[tasks.length - 1].id + 1,
                isDone: false
            }
        ])
        setTitle('')
        setDesc('')
    }

    const changeStatus = (id)=>{
        setTasks(tasks.map(t => t.id == id ? {...t , isDone: !t.isDone} : t))
    }
    const deleteTask = (id)=>{
        setTasks(tasks.filter(t => t.id != id))
    }
    

    return (
        <div className='flex flex-col gap-3 min-h-screen justify-center items-center bg-gray-100 text-lg'>
            <form className='flex flex-col gap-3 p-2 rounded-xl bg-white border border-gray-300'>
                <input
                    type="text"
                    placeholder='title'
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className='p-1 border border-gray-200 rounded'
                />
                <input
                    type="text"
                    placeholder='description'
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    className='p-1 border border-gray-200 rounded'
                />
                <input onClick={handleAddTask} type="submit" value='add task' className='p-1 rounded bg-green-700 text-white' />
            </form>

            <div className='flex flex-col gap-3 '>
                {tasks.map(t => <Task task={t} changeStatus={changeStatus} deleteTask={deleteTask} key={t.id}/>)}
            </div>
        </div>
    )
}

export default App
