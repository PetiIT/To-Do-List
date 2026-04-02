import { useState, useEffect, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

//Fontos tanulás:
/*
map --> módosítás
filter --> törlés
akkor használjunk statet, ha azok önmagukban is változó adatok
pl. a completed/uncompleted-nél nem érdemes mert a tasksból kiszámitható. Egyéb esetben egyesével kéne megcsinálni a számítást az add, delete... részeknél.
- JSX-be nem lehet if-et írni, hanem feltételes renderelést kell használni

*/ 


function App() {
  
  const [input, setInput] = useState(() => {
  const savedInput = localStorage.getItem("input")
  return savedInput ? savedInput : ''
  })
  console.log(input)

  const[editingId, setEditingId]=useState(null)
  const [editingTaskName, setEditingTaskName]=useState('')

  
  /*const [tasks, setTasks]=useState([{
      id:1,
      checked:false,
      name:"wash dishes"
    },
    {
      id:2,
      checked:true,
      name:"edit resume"
    },
    {
      id:3,
      checked:false,
      name:"finish Codedex course"
    },])*/

  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks")
  return savedTasks
    ? JSON.parse(savedTasks)
    : [
        { id: 1, checked: false, name: "wash dishes" },
        { id: 2, checked: true, name: "edit resume" },
        { id: 3, checked: false, name: "finish Codedex course" }
      ]
  })

    
    //
   // const completedList=useState(()=>{tasks.filter((task)=>task.checked).length;},[JSON.stringify(tasks)]);


    //const completed=completedList().length;

    const completed=tasks.filter((task)=>task.checked).length;
    const uncompleted=(tasks.length)-completed;


  function toggleCheck(id){
    const newTasks=tasks.map((task)=>{
        if(task.id===id){
          return {
            id:task.id,
            checked:!task.checked,
            name:task.name
          }
        }else{
          return task
        }
    })
    setTasks(newTasks)
  }

  function addNewTask(){
    const newId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

    const newTask=({
      id: newId,
      checked: false,
      name: input
    })

    // rövidebb megoldás
    //setTasks([...tasks, newTask])


    //hosszabb megoldás
    const newTask2=[];

    tasks.forEach((task)=>{
      newTask2.push(task)
    })

    newTask2.push(newTask);

    setTasks(newTask2)
    setInput('')
  }


  function deleteTask(id){
    //ez nem jó megoldás, mert amikor nem teljesül az if akkor undefined kerül a listába
    /*const newTasks=tasks.map((task)=>{
      if(task.id!==id){
        return {
          id: task.id,
          checked: task.checked,
          name:task.name
        }
      }
    })
    setTasks(newTasks);*/


    //ez már egy müködő megoldás, de a legjobb mgé nem ez
    /*const newTasks2=[];

    tasks.forEach((task)=>{
      if(task.id!==id){
        newTasks2.push(task)
      }
    })
    setTasks(newTasks2)*/
  
    //a filterrel viszont már a legjobb lesz
    //filter: csak az marad ami true, a false törlödik
    const newTasks=tasks.filter((task)=>task.id !==id);
    setTasks(newTasks)
  


  }

  function saveEditingTaskName(id){
    const newTasks=tasks.map((task)=>{
      if(task.id===id){
        return{
          id: task.id,
          checked:task.checked,
          name:editingTaskName
        }
      }else{
        return task
      }
    })
    setEditingId(null)
    setTasks(newTasks)
    
  }

  function editSetter(id, name){
    setEditingId(id)
    setEditingTaskName(name)
  }



  //localStorage
  //betöltés a localStorageból
  /*useEffect(()=>{
      const savedInput=localStorage.getItem("input")
      const savedTasks=localStorage.getItem("tasks")

      if(savedInput){
        setInput(savedInput)
      }
      if(savedTasks){
        setTasks(JSON.parse(savedTasks))
      }
  },[])*/
  

  //mentés localStorageba
  useEffect(()=>{
    localStorage.setItem("input", input)
  },[input])

  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks])







  return( <>
  <div className='app'>
    <div className="card">
      <h1 className="main-title">To Do List</h1>
      
      <div className="input-row">
        <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} />
        
        <button onClick={()=>addNewTask(input)}>Add</button>
      </div>
      
      <h2 className='tasklist-title'>Task List</h2>
      

      <ul className='task-list'>
        {tasks.map((task)=>
        <li className='task-item' key={task.id}>
          <div className='task-left'>
            <input type="checkbox" checked={task.checked} onChange={()=> toggleCheck(task.id)}/>
            {task.id===editingId ? (
              <input type="text" value={editingTaskName} onChange={(e)=>setEditingTaskName(e.target.value)}/>
            ) : (
              <span className={task.checked ? 'completed-task': ''}>
                {task.name}
              </span>
            )}
          </div>
          
          <div className='task-right'>
            <button className="delete-btn" onClick={()=>deleteTask(task.id)}>Delete</button>

            {task.id===editingId ? (<button className="save-btn" onClick={()=>saveEditingTaskName(editingId)}>Save</button>)
            :
            (<button className="edit-btn" onClick={()=>editSetter(task.id, task.name)}>Edit</button>)}
          </div>
        </li>
        
        )}
      </ul>

      <hr className='divider'/>

        <div className='counter'>
          <span>Completed: {completed} </span>
          <span>Uncompleted:{uncompleted}</span>
        </div>
    
      </div>
    </div>
  
  </>) 
}

export default App
