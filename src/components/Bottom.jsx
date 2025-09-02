import React, {useRef, useState} from 'react'

const Bottom = ({addTask}) => {

    const dateRef = useRef();
    const timeRef = useRef();

    const openDatePicker = () => {
        dateRef.current.showPicker();
    };

    const openTimePicker = () => {
        timeRef.current.showPicker();
    }

    const formatDate = (dateString) => {
        if (!dateString) return "";
        return new Date(dateString).toLocaleDateString("en-US", { month: "long", day: "numeric" })
    }

    const [taskText, setTaskText] = useState("")
    const [taskTime, setTaskTime] = useState("")
    const [taskDate, setTaskDate] = useState("")

    const handleAddTask = () => {
        if (!taskText.trim()) return;

        if (!taskDate || !taskTime) {
            alert("Please select both date and time");
            return;
        }

        const [year, month, day] = taskDate.split("-").map(Number);
        const [hours, minutes] = taskTime.split(":").map(Number);

        const deadline = new Date(year, month - 1, day, hours, minutes);

        console.log("Deadline:", deadline);

        const remainingSeconds = Math.floor((deadline - new Date()) / 1000);
        console.log("Remaining seconds:", remainingSeconds);

        addTask({
            statement: taskText,
            deadline: deadline,
            dueDate: formatDate(taskDate)
        })

        setTaskText("")
        setTaskDate("")
        setTaskTime("")
    }


  return (
    <div className='absolute bottom-0 w-full mb-24 ml-24 flex align-middle'>
        <button onClick={handleAddTask} className="ml-2 px-3 bg-white rounded-r-none text-white rounded-md" > 
            ➕ 
        </button>

        <input
         value={taskText}  
         onChange={(e) => {
            setTaskText(e.target.value)
         }} 
         placeholder='Add a Task' 
         className=' w-7/12 h-10 outline-none rounded-md rounded-l-none rounded-r-none pr-2 text-gray-700' 
        />

        <label>
            <input 
             value={taskDate}
             onChange={(e) => {
                setTaskDate(e.target.value)
             }}
             type='date' 
             ref={dateRef} 
             className='opacity-0 cursor-pointer w-0' 
            />

            <button
                onClick={openDatePicker}
                className="p-2  rounded rounded-l-none rounded-r-none bg-white hover:bg-gray-100"
            >
                📅
            </button>
        </label>

        <label>
            <input 
             value={taskTime}
             onChange={(e) => {
                setTaskTime(e.target.value)
             }}
             type='time' 
             ref={timeRef} 
             className='opacity-0 cursor-pointer w-0' 
            />
            <button
                onClick={openTimePicker}
                className='p-2  rounded rounded-l-none bg-white hover:bg-gray-100'
            >
                🕒
            </button>
        </label>
    </div>
  )
}

export default Bottom