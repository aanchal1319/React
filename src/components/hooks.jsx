import { useState,useEffect,createContext, useContext,useRef ,useReducer} from "react";
//useEffect when react update Ui there are few things that work in background so for that we use useEffect runs side effect after react renders
export function Timer(){
    const [count,seCount]=useState(0);
    useEffect(()=>{
        let timer=setTimeout(()=>{
            seCount((count)=>count+1);
        },1000)
        return()=>clearTimeout(timer)
    },[])
    return <h1>i've rendered {count} times</h1>
}
const UserContext=createContext();
//use Context when there are multiple parent child component and we have to pass prop to and grantchild component so the prop have to pass down till there there for we use useContext to wrap the prop around it and send it to the grandchild component
export function Component1(){
    const [user,setUser]=useState("linus")
    return(
        <UserContext.Provider value ={user}>
            <h1>{`hello ${user}!`}</h1>
            <Component2/>
        </UserContext.Provider>
    )
}
function Component2(){
    return(
        <>
        <h1>Component 2</h1>
        <Component3/>
        </>
    )
}
function Component3(){
    const user = useContext(UserContext)
    return(
        <>
        <h1>Component 3</h1>
        <h2>{`Hello ${user}again`}</h2>
        </>
    )
}
//React useREf hold value but does not trigger rerender like usestate it directly acces DOM
export function Focus(){
    const inputRef=useRef(null);
    const focusInput=()=>{
        inputRef.current.focus();
    }
    return(
        <div>
            <input ref={inputRef} type="text" placeholder="type here......"/>
            <button onClick={focusInput}>Focus input</button>
        </div>
    )
}
//useReducer
//it is like use state but make is used for more complex things
function reducer(state,action){
    switch(action.type){
        case "increment":
            return state+1;
        case "decrement":
            return state-1;
        case "reset":
            return 0;
        default:
            return state;
    }
}
export function Counter(){
    const [count,dispatch]= useReducer(reducer,0);

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={()=>dispatch({type:"increment"})}>+</button>
            <button onClick={()=>dispatch({type:"decrement"})}>-</button>
            <button onClick={()=>dispatch({type:"reset"})}>reset</button>            
        </div>
    )
}
//Api calling 
export function Users(){

    const [users,setUsers]=useState([]);
    const [loading,setloading]=useState(true);
    const [error,setError]=useState(null)

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res)=>{
                if(!res.ok){
                    throw new Error("network Problem :(")
                }
                return res.json()
            })
            .then ((data)=>{
                setUsers(data);
                setloading(false);
            })
            .catch((err)=>{
                setError(err.message)
                setloading(false)
            })
    },[])
    if(loading)return<p>loading.....</p>
    if(error)return<p>{error}</p>
    return(
        <>
         <h1 className="text-3xl font-bold">
      Hello world!
    </h1>
        <ul>{users.map((u)=>(<li key={u.id}>{u.name}</li>))}</ul>
        </>
    )
}