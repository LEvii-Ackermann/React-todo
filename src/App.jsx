import React, { useState, useEffect } from 'react'
import premiumPhoto from './premium_photo.avif'
import Top from './components/Top'
import Bottom from './components/Bottom'
import Middle from './components/Middle'

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const addTask = (newTask) => {
    setTasks([...tasks, newTask])
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
 
  return (
    <div className='relative w-screen h-screen bg-cover bg-center' style={{backgroundImage: `url(${premiumPhoto})`}}>
      <div className=' w-1/2 h-full flex absolute right-0 top-0'>
        <Top />
        <Middle tasks={tasks}/>
        <Bottom addTask = {addTask}/>
      </div>
    </div>
  )
}

export default App