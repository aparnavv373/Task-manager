function Filtering({status,setStatus} ){
return(<div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
<label className="text-purple-700 text-lg md:text-xl font-medium">Filter:</label>
<select value={status} onChange={(event)=>setStatus(event.target.value)} className=" bg-white/40 px-4 py-1 rounded-xl w-full  sm:w-auto
shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-400  transition duration-300
text-purple-500">

    <option  >All</option>
    <option>Pending</option>
    <option>Completed</option>

</select>
   
</div>)
}
export default Filtering;