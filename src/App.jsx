import { useState } from 'react'
import './App.css'

function App() {

  // Store input value

  const [task , setTask] = useState("")

  // Store all tasks

  const[tasks, setTasks] = useState([
    {id: 1, title :"Learn React.js",completed :false},
    {id :2, title :"Practice javaScript" , completed: false},
    {id: 3, title: "Prepare  for Inrerviews" ,completed :false}
  ])

  // Store Edit ID and Edit Text
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState("")

   // Add new task
   
   const addTask = () => {

    if(task.trim() === ""){
      alert("Please enter a task")
      return
    }

    const newTask = {
      id: Date.now(),
      title: task .trim(),
      completed:false
    }

    setTasks([...tasks ,newTask])

    setTask("")
   }

  //  Delete task

  const deleteTask = (id) => {

    const updatedTasks = tasks.filter(
      (item) => item.id !==id
    )

    setTasks(updatedTasks)
  }

  // Toggle task completion

  const toggleTask =(id) => {

    const updatedTasks = tasks.map((item) =>{

      if(item.id === id){

        return {
          ...item,
          completed : !item.completed
        }
      }
      return item
    })
    setTasks(updatedTasks)
  }

  // calculate completed Tasks
  const completedCount = tasks.filter(
    (item) => item.completed
  ).length

  // calculated pending Tasks

  const pendingCount = tasks.filter(
    (item) => ! item.completed
  ).length

  //  Edit  Task

  const editTask = (item) => {
    setEditId(item.id)
    setEditText(item.title)
  }

  // save Edited task

  const saveTask =() => {

    if(editText .trim() === "") {
      alert("Task cannot be happy")
      return
    }

    const updatedTasks = tasks.map((item) =>{

      if(item.id === editId) {
        return {
          ...item,
          title :editText.trim()
        }
      }
      return item
    })

    setTasks(updatedTasks)
    setEditId(null)
    setEditText("")
  }
 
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
          placeholder ="Enter your Task..."
          value ={task}
          onChange={(e)  =>setTask(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task Summary */}
      <div className="summary">

        <div className="summary-card">
          <h3>Total Tasks</h3>
          <h2>{tasks.length}</h2>
        </div>

        <div className="summary-card">
          <h3>Completed</h3>
          <h2>{completedCount}</h2>
        </div>

        <div className="summary-card">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

      </div>

      {/* Task Filter */}

      <div className= "filters">
        <button>All</button>
        <button>Pending</button>
        <button>Completed</button>
      </div>

      {/* Display Tasks */}

      <div className ="task-list">

        {tasks.length === 0? (

          <p>No Tasks available. Add a new Tasks!</p>

          ):(
            tasks.map((item) =>(

              <div className="task-item" key={item.id}>

            
              
              <div className='task-details'>

                  <input 
                    type ="checkbox"
                    checked ={item.completed}
                    onChange ={() => toggleTask(item.id)}
                    />

                  {editId === item.id ? (
                  
                    <input 
                        type ="text"
                        value ={editText}
                        onChange = {(e) => setEditText(e.target.value)}
                      />

                  ):(

                  <span className= {item.completed ?  "completed-task" : ""}>
                     {item.title}

                  </span>
                
                  
                  )}

                
              </div>

         
                <div>

                    {editId === item.id ? (
                    <button onClick ={saveTask}>Save</button>

                  ):(

                    <button onClick = {() =>editTask(item)}>Edit</button>

                  )}
                  <button onClick={() => deleteTask(item.id)}>Delete</button>
            
              </div>

            </div>


          ))

        )}
        
     </div>

    </div>

  
  )
}

export default App
