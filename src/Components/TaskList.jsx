function TaskList({tasks ,status ,setTasks}){

const filteredTask=
    tasks.filter(task=>{
        if(status==="All")
            return true;
        if(status==="Pending")
            return !task.completed;
        if(status==="Completed")
            return task.completed;
});


function handleCheckBox(clickedId){
    const updatedTask= tasks.map(task=>
         task.id===clickedId?{...task,completed:!task.completed}:task
    )
       setTasks(updatedTask)
      
}
function handleDelete(id){
    const deletedTask=tasks.filter(task=>
        task.id!==id
    )
    setTasks(deletedTask)
     
}
  function handleEdit(id) {
    const newText = prompt("Enter new task:");

    if (!newText) return;

    const updatedTasks = tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    );

    setTasks(updatedTasks);
    
  }

return(<div className=" mt-4">
    <ul className=" space-y-3">
        {filteredTask.map(task=>
        (
            <li key={task.id} className=" flex flex-col sm:flex-row  sm:items-center gap-3 p-3 sm:justify-between mb-2 p-2  rounded-xl bg-white shadow-lg shadow-purple-900/40 ">
                <div className="flex items-center gap-3 w-full">
                <input type="checkbox" checked={task.completed} onChange={()=>handleCheckBox(task.id)} className="accent-purple-600 "></input>
                <span className={`flex-1 truncate ${task.completed ? "line-through text-gray-400" : ""}`}>

                  {task.text}
               </span>
                </div>
             <div className="flex gap-2 self-end sm:self-auto">
                  <button onClick={()=>handleEdit(task.id)} className="bg-purple-500 text-white px-2 rounded hover:bg-purple-700">✏️Edit</button>
                  <button onClick={()=>handleDelete(task.id)} className="bg-purple-500 text-white px-2 rounded hover:bg-purple-700 ">❌Delete</button>
                </div>   
          
            </li>
        ))}
    </ul>
</div>)


}
export default TaskList;