import { useState ,useReducer,useEffect} from 'react';
import { sculptureList } from './data';

export function Clock() {
 const [time, setTime] = useState(new Date());

  useEffect(() => {
    // update every second
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // cleanup when component unmounts
    return () => clearInterval(timer);
  }, []);

  return <h2>Current Time: {time.toLocaleTimeString()}</h2>;
}


export default function Gal() {
  const [index, setIndex] = useState(0);
  //here index i state variable and setIndexd is setter function
  //useState function returns array with two items so we use array deconstructing to get them
  const [more,showMore] = useState(false)


  function handleClick() {
    setIndex(index + 1);
    if(index===sculptureList.length-1){
      setIndex(0);
    }
  }
  
  function handleMore(){
    showMore(!more)
  }

  let sculpture = sculptureList[index];
  return (
    <>
      <button onClick={handleClick}>
        Next
      </button>
      <h2>
        <i>{sculpture.name} </i> 
        by {sculpture.artist}
      </h2>
      <h3>  
        ({index + 1} of {sculptureList.length})
      </h3>
      <img 
        src={sculpture.url} 
        alt={sculpture.alt}
      /><br /><br/>
      <button onClick={handleMore}>{more?"hide":"more"}</button>
      {more && <p> {sculpture.description}</p>}
    </>
  );
}

export function Count(){
  const [n,setN]= useState(0)
  return(
    <>
    <button onClick={()=>{
      setN(n+3)
     }
    }
    >+3</button>
    {n}
    </>
  )
}

export function Panel({title,children,isActive,onShow}){
  
  return(
    <>
    <section className='border border-black text-left p-2 w-[25rem] transition-all duration-300 ease-in-out '>
    <h3 className='font-bold text-[1.5rem]'>{title}</h3>
    {isActive ? (<p>{children}</p>):(<button className='bg-black text-white h-9 p-2' onClick={onShow}>Show</button>)}</section>
    </>
  )
}

export function Acordian(){
  const [activeIndex,setActive] = useState(0)
  return(
    <div className='flex'>
    <Panel title="About" isActive={activeIndex===0} onShow={()=>setActive(0)}>Lorem ipsum dolor sit amet consectetur adipisicing elit. At!</Panel>
     <Panel title="About" isActive={activeIndex===1} onShow={()=>setActive(1)} >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Itaque dolorum, molestiae minima excepturi at nulla.</Panel>
 </div>
    
  )
}


export function Scoreboard() {
  const [isPlayerA, setIsPlayerA] = useState(true);
  return (
    <div>
      {isPlayerA ? (
        <Counter person="Taylor" />
      ) : (
        <Counter person="Sarah" />
      )}
      <button onClick={() => {
        setIsPlayerA(!isPlayerA);
      }}>
        Next player!
      </button>
    </div>
  );
}

function Counter({ person }) {
  const [score, setScore] = useState(0);
  const [hover, setHover] = useState(false);

  let className = 'counter';
  if (hover) {
    className += ' hover';
  }

  return (
    <div
      className={className}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <h1>{person}'s score: {score}</h1>
      <button onClick={() => setScore(score + 1)}>
        Add one
      </button>
    </div>
  );
}
