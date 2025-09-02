import React, { useState, useEffect } from "react";

const Middle = ({ tasks }) => {
  const [timers, setTimers] = useState([]);

  const formatSeconds = (seconds) => {
    if (seconds <= 0) return "00:00:00";
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    const updateTimers = () => {
      const now = new Date();
      const newTimers = tasks.map((task) => {
        const remainingSeconds = Math.floor((new Date(task.deadline) - now) / 1000);
        return formatSeconds(remainingSeconds);
      });
      setTimers(newTimers);
    };

    updateTimers();

    const intervalId = setInterval(updateTimers, 1000);

    return () => clearInterval(intervalId);
  }, [tasks]);

  return (
    <div>
      <div className="absolute top-32 w-[580px] left-24 h-[480px] flex flex-col gap-y-1 overflow-hidden">
        {tasks.map((task, index) => (
          <div key={index} className="taskDiv flex items-center h-10 bg-white rounded-md">
            <label className="h-10 w-10 flex items-center justify-center rounded-l-md">
              <input type="checkbox" className="w-4 h-4 cursor-pointer" />
            </label>
            <p className="w-96 text-gray-700 text-[14px]">{task.statement}</p>
            <p className="pr-3 text-[15px] text-blue-500">{timers[index]}</p>
            <p className="text-[14px]">{task.dueDate}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Middle;
