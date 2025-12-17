import { useState,useEffect } from "react"
import TaskInput from "./Components/TaskInput"
import TaskList from "./Components/TaskList";
import Filtering from "./Components/Filtering";


 
function App() {
const [tasks, setTasks] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
  const[input,setInput]=useState("")
  const[status,setStatus]=useState("All")


useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

return(
  <div className="bg-gradient-to-br from-purple-500 to-pink-500  min-h-screen p-6">

  
  <div className="bg-white/20 backdrop-blur-lg  w-full max-w-full sm:max-w-md lg:max-w-3xl rounded-3xl shadow-2xl mx-auto  sm:mt-10 p-4 sm:p-6 lg:p-8">
    <h1 className="text-white sm:text-4xl  text-3xl text-center font-bold mb-8 ">Task Manager</h1>
    <div className="flex sm:flex-row flex-col gap-4 sm:gap-6 items-center mb-10 sm:mb-10 w-full" >
      <TaskInput input={input} setInput={setInput} setTasks={setTasks} tasks={tasks}/>
        <Filtering status={status} setStatus={setStatus}/>

    </div>
    <div  className="w-full">
      <TaskList tasks={tasks} status={status} setTasks={setTasks}/>
    </div>
      
  

  </div>
</div>
  )
}

export default App
