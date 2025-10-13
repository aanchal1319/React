import { useState,useReducer } from "react";
import AddTodo from "./AddTodo";
import TaskList from "./TaskList";

let nextId = 3;
const initialTodos = [
  { id: 0, title: 'Buy milk', done: true },
  { id: 1, title: 'Eat tacos', done: false },
  { id: 2, title: 'Brew tea', done: false },
];

export default function TaskApp() {
  const [todos, dispatch] = useReducer(tasksReducer,
    initialTodos
  );

  function handleAddTodo(title) {
   dispatch({
    type:'added',
    id:nextId++,
    title:title
   })
  }

  function handleChangeTodo(nextTodo) {
   dispatch({
    type:'changed',
    nextTodo:nextTodo
   })
  }

  function handleDeleteTodo(todoId) {
    dispatch({
      type:'deleted',
      id:todoId
    })
  }

  return (
    <>
      <AddTodo
        onAddTodo={handleAddTodo}
      />
      <TaskList
        todos={todos}
        onChangeTodo={handleChangeTodo}
        onDeleteTodo={handleDeleteTodo}
      />
    </>
  );
}
 function tasksReducer(todos,action){
  switch(action.type){
    case 'added' :{
      return[...todos,{
        id:action.id,
        title:action.title,
        done:false
      }]
    }
    case 'changed':{
      return todos.map(t=>{
        if(t.id === action.nextTodo.id){
          return action.nextTodo;
        }else{
          return t;
        }
      })
    }
    case 'deleted' :{
      return todos.filter(t=>t.id !== action.id)
    }
    default:{
      throw Error('Unknown action : ' + action.type)
    }
  }
 }