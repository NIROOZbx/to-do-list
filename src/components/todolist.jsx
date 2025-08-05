import { useState } from "react"
import './todolist.css'

function ToDoList(){

    const [add,addItem]=useState('')
    const [name,nameChange]=useState([])
    const [date,currenDate]=useState(new Date().toString())

   const updateItem=(e)=>{
    addItem(e.target.value)
    
   } 
   const addProps=()=>{
    if(add.trim()==="" || add==" "){ 

    }else{ 
        let tasks={
            id:Date.now(),
            text:add,
            completed:false
        }
       nameChange(n=>[...n,tasks])
       addItem('')
       currenDate(new Date().toString())  
      
        }
    }

   function deleteEle(i){

    let newArr=name.filter((ele)=>{
        return ele.id!==i
    })
    nameChange(newArr)
   }

   function strikeEle(i){
    const newTasks=name.map((ele)=>{
        if(ele.id==i){
            return {...ele,completed:!ele.completed}
        }
        return ele
    })
    nameChange(newTasks)
    
}

function clear(){
    nameChange([])
}

    return(
        <>
        <div className="imgg mt-5 flex justify-center w-full"><img src="/calendar.png"  className="h-[130px] w-[130px]"></img></div>
        <h2 className="z-0  mt-5 px-2 text-4xl tracking-tighter text-balance max-lg:font-medium max-sm:px-4 sm:text-5xl lg:text-6xl xl:text-8xl text-center"><b>WHAT DO YOU WANT TO-DO ?</b></h2>
        <p className="text-center mt-8 color text-[#2c2e2d]">Last updated &nbsp;: &nbsp;{date}</p>
        <div className="flex justify-center mt-13" > 
        <input placeholder="Enter your tasks" className=" w-[500px] px-3 py-3 rounded-lg border-none input" onChange={updateItem} value={add}/>
        <button onClick={addProps} className="bg-[#262626] ml-3 px-3 py-3 rounded-lg text-white font-medium btn">ADD TO LIST</button>
        <button className="bg-[#262626] ml-3 px-3 py-3 rounded-lg text-white font-medium btn" onClick={clear}>CLEAR</button>
        </div>
        <div className=" flex justify-center">

        <ol className="elements w-[715px] mt-5 list-decimal">
        {name.map((ele,index)=>{
        return <li  key={ele.id} className={`flex justify-between mt-5 rounded-xl list p-3 ${ele.completed?'line-through':'no-underline'}`}>
          <b> {index+1} . {ele.text} &nbsp;</b>
            <div className="flex gap-3 img-container">
           <img src="check.png" onClick={()=>strikeEle(ele.id)}/> &nbsp;
           <img src="bin.png" onClick={()=>deleteEle(ele.id)}/>
           </div>
           </li>
        })}</ol></div>
        
        </>
    )

}
export default ToDoList