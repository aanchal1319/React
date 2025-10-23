import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './components/button.jsx'
import { createContext,useContext } from 'react'
import Gal from './components/useState.jsx'
import { Acordian ,Scoreboard } from './components/useState.jsx'
import Page from './components/page.jsx'
import CatFriends from './components/ref.jsx'
import Papp from './components/effect.jsx'
import SaveB from './components/customHook.jsx'
import Canvas from './components/Point.jsx'
import TodoInput from './components/todoin.jsx'
import TodoLists from './components/todolist.jsx'

import Users from './api.jsx'
/*What is react ?
react is component based javascript librabry 
JSX
lets u write HTML like code in javscript
Virtual dom it creats  a copy of dom  ti update fast

HOW IT WORKS-----------------
u write components with jsx
reacxt convert jsx to virtual dom
When data (state/props) changes:
React re-renders the virtual DOM.
Compares it with the previous version (Diffing algorithm).
*/


const name ="Aanchal"
const myELement=<h1>5 square is {5*5} {name}</h1>
//JSX is used to embeed js expression
//inside {} we can write js expressions
//only expression that works on it is calculation,function calls,variables
//u cant use if else in it
//to handle conditonal renering we use tenrary operator
// components are intependent and reusable bits of code 

function sum(a,b){
  return a+b;
}
//this below car is a functional component
function Car() {
  const x="car";
  const obj={
    name:"aan",
    model:"500"
  };//we cfan embeed function ,object ,calculation 
   //RULES----------------------------
  //in jsx one paraent per component return therefore we use <></>
  //use camelCase for sttributes
  //loops $if cannot be used directly either user ternery or function 
  return (
    <>
    <h2 className='myclass'>my car{/*jsx allows to add attribute but since its in javascrip the attribute name changes */}</h2>
    <p className={x}>it is good it {obj.name}{sum(5,6)}{/* we can use expression as attributes 
    the attributes are written in cmelCase*/}
      
    </p>
    </>
  );
  
}
//we pass props in it as an object props cant be change use state can change 
//therf ore wed use props to fro jd
function Age({x}){
  return(
    <h1>{x < 10 ? "to young":"perfect"}</h1>
    
  )
}
//useffect lets u change the the thing soutside the react component reavct renders it just calculate what UI should look like based on state and props it does not fetch data or update timers
//ewndwe is pure
//props are used to pass function parmeters or html attributes
//props drilling is a way topass props to children whoch are too nested
function Greet(props){
  return <h1>HEllo {props.name}</h1>
}
function Card({children}){
  return<div className='card'>{children}</div>
}
function Counter(){
  const[count,setCount]=useState(0);
  return<button onClick={()=> setCount(count + 1)}>{count}</button>
}
function Toggle(){
  const [isOn,setON]=useState(false);
  return<button onClick={()=>setON(!isOn)}>{isOn ? "ON":"OFF"}</button>
}

function Keyy(){
  const fruits =["apple","bnana","kiwi","berry"];
  return<ul>fruit list: {fruits.map((fruits)=>(
  <li>{fruits}</li>))}</ul>
}
function Input ({text,setText}){
  return <input  value ={text} onChange={e=> setText(e.target.value)}/>
}
function Display({text}){
  return <p>{text}</p>
}
function Container (){
  return <div style={{border:"2px solid blue", padding:"10px"}}>{children}</div>
}
function FavColor(){
  const [color,setColor]= useState("red");
  return(
    <><button type='button' onClick={()=>setColor("blue")}>blue</button>
    </>
  )
}
function App() {
  // const [data,setData]= useState(null)
  // useEffect(()=>{
  //   fetch("https://api.example.com/data")
  //   .then(res=>res.json())
  //   .then(json=>setData(json));
  // },[])
  // const [text,setText]=useState("");
  return (
    <div>
      {/* <h1>Props cannot be change by child,can be of any type</h1>
      <Card>
      <Age x={9}/>
      <Car />
      <Button text="submit"/>
      <Greet name="jen"/></Card>
      <Counter/>
      <Toggle/>
      <Keyy />
      <FavColor/> */}
      {/* <Container> */}
      {/* <Input text={text} setText={setText}/>
      <Display text={text}/> */}
      {/* </Container> */}
      <Acordian/>
      {/* <div className='w-[500px] overflow-x-auto border border-black'><CatFriends/></div>
      */}
      <Papp/>
      <br/>
      <SaveB/>
      <Canvas/>
      <br/>
     
      <br/>
      <Users/>
{/*   
       todo using zustand
       <TodoInput/>
       <TodoLists/> */}
    </div>
  );
}

export default App
//JSX stands for javscript XML
//it allows us tow rite HTML inReact
//hooks are special function that let u hook into react features like state and lifestyle
//USESTATE keeps track of changing states in react
//USEEFFECT let u perform side effects in component fetching data,manipulating DOM,setting timers
//
