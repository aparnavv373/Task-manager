function TaskInput({input,setInput,setTasks,tasks,}){
    function handleAddItem(){
         if (!input.trim()) return;
        const newTask = {
        id:Date.now(),
        text: input,
        completed: false

}

         setTasks([...tasks, newTask]);
         setInput("");

}
  
    return(<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
        <input type="text" placeholder=" Enter Task" value={input} onChange={(event)=>setInput(event.target.value)}
            className=" flex-1 w-full rounded focus:outline-none rounded-2xl px-6 py-2 bg-white/40 text-white placeholder-white shadow-inner focus:ring-2 focus:ring-purple-400 transition"
        
        ></input>
        <button onClick={handleAddItem}
        className="bg-purple-500 px-6 w-full sm:w-auto rounded-2xl py-2 text-white hover:bg-purple-700 shadow-md
          transition duration-300"
        >Add</button>
        
    </div>
    
    )
}
export default TaskInput