import { useState , useEffect } from 'react'
import './App.css'

function App() {

  // Store input value

  const [task , setTask] = useState("")

  //store selected filter
  const[filter, setFilter] = useState("All")

  // store search input
    const [searchText , setSearchtext] =useState("")

  // Store all tasks

  // const[tasks, setTasks] = useState([
  //   {id: 1, title :"Learn React.js",completed :false},
  //   {id :2, title :"Practice javaScript" , completed: false},
  //   {id: 3, title: "Prepare  for Inrerviews" ,completed :false}
  // ])

  const [tasks,setTasks] = useState(() =>{

    const savedTasks = localStorage.getItem("tasks")

    if(savedTasks) {
      return JSON.parse(savedTasks)
    }

    return[
      {id:1,title:"Learn React.js",completed:false},
      {id:2,title:"Practice javaScript", completed:false},
      {id:3,title:"Prepare for interviews",completed:false}
    ]

  })

  // Save Tasks in local storage

  useEffect(()=>{

    localStorage.setItem("tasks",JSON.stringify(tasks))
    
  },[tasks])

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

  // filter Tasks
  const filteredTasks = tasks.filter((item) => {

    const matchesFilter =
    filter ==="Pending"
    ? !item.completed
    : filter === "Completed"
    ? item.completed
    : true

    const matchesSearch = item.title
    .toLowerCase()
    .includes(searchText.toLowerCase())

    return matchesFilter && matchesSearch

   
  })
 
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
        <button className ={filter ==="All" ? "active" : ""}
                onClick ={() =>setFilter("All")}>All</button>

        <button className ={filter === "Pending" ? "active" : ""}
                onClick={() =>setFilter("Pending")}>Pending</button>

        <button className ={filter === "Completed" ? "active" : ""}
                onClick={() =>setFilter("Completed")} >Completed</button>
      </div>

      {/* Search Task Section */}

      <div className ="search-task">

        <input 
           type ="text"
           placeholder ="search tasks..."
           value ={searchText}
           onChange ={(e) => setSearchtext(e.target.value)}

        />

      </div>

      {/* Display Tasks */}

      <div className ="task-list">

        {filteredTasks.length === 0? (

          <p>
            {tasks.length === 0
               ? "No Tasks available. Add a new Tasks!"
               : "No matching found !" }
          </p>

          ):(
            filteredTasks.map((item) =>(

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
