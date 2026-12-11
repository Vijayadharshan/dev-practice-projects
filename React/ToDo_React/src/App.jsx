import "./index.css";
import {  useState, useEffect } from "react";
import { TaskMessages } from "./componenets/TaskMessages";
import { TaskInput } from "./componenets/TaskInput";
import { Filter } from "./componenets/filter";

function App() {
  const [TaskList, setTaskList] = useState(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(TaskList))
  },[TaskList])

  const visibleTasks = TaskList.filter((Task) => {
    if (filter === "upcoming") return Task.checkbox === false;
    if (filter === "completed") return Task.checkbox === true;
    return true;
  })

  function toggleTask(id){
    setTaskList(
      TaskList.map((task) => 
        task.id === id ? {...task, checkbox: !task.checkbox} : task
      )
    )
  }

  function deleteTask(id){
    setTaskList(
      TaskList.filter((task) => task.id !== id)
    )
  }

  return (
    <>
      <h1 className="title"> TO-DO LIST</h1>
      <hr className="border" />
      <TaskInput TaskList={TaskList} setTaskList={setTaskList} />
      <br />
      <Filter  setFilter={setFilter} />
      <TaskMessages TaskList={visibleTasks} toggleTask={toggleTask} deleteTask={deleteTask}/>
    </>
  );
}

export default App;
