import { useState,useEffect } from "react";
import useTaskStore from "./zust";

export default function TodoInput(){
  const [title,setTitle]=useState("")
  const addTodo =useTaskStore((state)=>state.addTodo)
  function handleSubmit  (e){
    e.preventDefault();
    if (title.trim() === "") return;
    addTodo(title);
    setTitle("");
  }
  return(
   <form onSubmit={handleSubmit}>
    <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)}
    placeholder="enter task"/>
    <button type="submit">Add Todo</button>
   </form>
  )
}