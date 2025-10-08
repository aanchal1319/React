import { useEffect, useState } from "react";

export function Data(){
    const [Users,setUSer]=useState([]);
    const [loading,setLoading]=useState(true);
    const [error,setError]=useState(null);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((res)=>{
            if(!res.ok)throw new Error("Network issues :(")
            return res.json()
        })
        .then((data)=>{
            setUSer(data);
            setLoading(false);
        })
        .catch((err)=>{
            setError(err.message);
            setLoading(false)

        })
        
    },[])
    if (loading)return <p>loading......</p>
    if(error)return <p>{error}</p>
    return(
        <>
        <ul className="grid grid-cols-1 md:grid-cols-4 gap-4">{Users.map((u)=>(<li className="max-w-sm bg-slate-700 shadow-lg rounded-lg overflow-hidden hover:scale-105 transform transition-transform duration-300" key={u.id}>{u.name}<br/>{u.email}<br />{u.phone}</li>))}</ul>
        </>
    )
}
 const people =[{
        id: 0,
        name: 'Creola Katherine Johnson',
        profession: 'mathematician',
    }, {
  id: 1,
  name: 'Mario José Molina-Pasquel Henríquez',
  profession: 'chemist',
}, {
  id: 2,
  name: 'Mohammad Abdus Salam',
  profession: 'physicist',
}, {
  id: 3,
  name: 'Percy Lavon Julian',
  profession: 'chemist',  
}, {
  id: 4,
  name: 'Subrahmanyan Chandrasekhar',
  profession: 'astrophysicist',
}
 ]

 function handleClick(){
    alert('you clicked me!')
 }
export default function List(){
    const chemist= people.filter(people=>people.profession==='chemist')
    const listItems = chemist.map(people=>
        <li key={people.id}><b>  {people.name}</b><br/>
        <p>{people.profession}</p>
        </li>
    )
    return(
        <ul>
            {listItems}
            <div className="Toolbar" onClick={()=>{alert('you clicked on the toolbar')}}>
            <Button onClick={handleClick}>click me</Button> </div>

        </ul>






    )
}
 function Button({onClick,children}){
    return(
        <button onClick={e=>{
            e.stopPropagation();
            onClick();
        }}>
            {children}
        </button>
    )
 }

