import React, { useState, useEffect } from 'react';
import { Cross } from 'lucide-react';
import icon from '../assets/icon.png';
import checked from '../assets/checked.png';
import unchecked from '../assets/unchecked.png';

const Index = () => {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);

  // 1️⃣ Load tasks from localStorage when component mounts
  useEffect(() => {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  // 2️⃣ Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // 3️⃣ Add new task
  const addTask = () => {
    if (input.trim() !== '') {
      const newTask = { text: input, completed: false };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks); // update state
      setInput(''); // clear input
    } else {
      alert("Please enter a task.");
    }
  };

  // 4️⃣ Toggle completed
  const toggleTask = (index) => {
    const updatedTasks = tasks.map((task, i) => 
      i === index ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  // 5️⃣ Delete task
  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className='bg-gradient-to-r from-violet-600 to-indigo-600 min-h-[90vh] flex justify-center items-center p-4'>
      <div className="car text-blue-500 bg-white p-6 rounded-lg shadow-lg min-w-96 min-h-96 max-w-md w-full">
        <div className="flex gap-4 items-center mb-4">
          <p className="font-black text-2xl">To-Do-List</p>
          <img src={icon} alt="icon" className='w-10 h-10' />
        </div>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder='Add your new todo'
            className='border-none outline-none bg-gray-300 rounded-l-full p-2 flex-1'
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className='border-none outline-none bg-red-400 rounded-r-full text-black p-2'
            onClick={addTask}
          >
            Add
          </button>
        </div>

        <div className="flex-1 max-h-64 overflow-y-auto">
          <ul>
            {tasks.map((task, index) => (
              <li key={index} className='flex items-center gap-2 text-black text-lg mb-2'>
                <img
                  src={task.completed ? checked : unchecked}
                  alt={task.completed ? "checked" : "unchecked"}
                  className='w-5 h-5 cursor-pointer'
                  onClick={() => toggleTask(index)}
                />
                <span className={`flex-1 ${task.completed ? 'line-through' : ''}`}>
                  {task.text}
                </span>
                <button
                  className='ml-2 text-red-500'
                  onClick={() => deleteTask(index)}
                >
                  <Cross size={16} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Index;
