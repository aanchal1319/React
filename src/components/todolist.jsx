import { useState,useEffect } from "react";
import useTaskStore from "./zust";

export default function TodoLists(){
  const todo = useTaskStore((state)=>state.todos)
  return(
    <ul>
      {todo.map((t)=><li key={t.id}>{t}</li>)}
    </ul>
  )
}