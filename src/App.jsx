import React, { useState } from 'react';
import './index.css';


export default function App() {
const [tasks, setTasks] = useState([]);
const [inputValue, setInputValue] = useState('');


const addTask = () => {
if (inputValue.trim() === '') return;
setTasks([...tasks, inputValue]);
setInputValue('');
};


const removeTask = (index) => {
const newTasks = tasks.filter((_, i) => i !== index);
setTasks(newTasks);
};


return (
<div className="todo-container">
<h1>To-Do List</h1>
<div className="input-section">
<input
type="text"
placeholder="Enter a task..."
value={inputValue}
onChange={(e) => setInputValue(e.target.value)}
/>
<button onClick={addTask}>Add</button>
</div>


<ul>
{tasks.map((task, index) => (
<li key={index}>
{task}
<button className="delete-btn" onClick={() => removeTask(index)}>
Delete
</button>
</li>
))}
</ul>
</div>
);
}