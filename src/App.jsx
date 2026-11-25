import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  return (
    <div className ="container">

      {/* Application Header */}
      <header className ="header">
        <h1>My Task manager</h1>
        <p>Manage your daily task easily !</p>
      </header>

      {/* Task input Section */}
      <div className="task-input">
        <input 
        type ="text"
        placeholder ="enter your Task..."
        />
        <button>Add Task</button>
      </div>

      {/* Task Summary */}
      <div className="summary">

        <div className="summary-card">
          <h3>Total Tasks</h3>
          <h2>5</h2>
        </div>

        <div className="summary-card">
          <h3>Completed</h3>
          <h2>2</h2>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>
          <h2>3</h2>
        </div>

      </div>

      {/* Task Filter */}

      <div className= "filters">
        <button>All</button>
        <button>Pending</button>
        <button>Completed</button>
      </div>

      {/* Task List */}

      <div className= "task-list">

        <div className="task-item">
          <span>Learn React.js</span>
          <div>
            <button>Edit</button>
            <button>Delete</button>
         </div>
       </div>

       <div className="task-item">
          <span>Practice Javascript</span>
          <div>
            <button>Edit</button>
            <button>Delete</button>
          </div>
       </div>

       <div className="task-item">
          <span>Prepare for Interviews</span>
            <div>
               <button>Edit</button>
               <button>Delete</button>
            </div>
       </div>

      </div>
    </div>

    
  
  )
}

export default App
