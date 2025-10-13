import { useState,useEffect } from "react";

function Playground(){
  const [text,setText] =useState('a')

  useEffect(()=>{
    function onTimeout(){
      console.log('⏰ ' + text);
    }
    console.log('🔵 Schedule "' + text + '" log');
    const timoutId =setTimeout(onTimeout,3000)

    return ()=>{
      console.log('🟡 Cancel "' + text + '" log');
      clearTimeout(timoutId)
    }
  },[text])
  return(
    <>
    <label>what to log:{' '}
    <input value={text}
    onChange={e=>setText(e.target.value)}/></label>
    <h1>{text}</h1>
    </>
  )
}
export default function Papp(){
  const [show,setShow] =useState(false)
  return(
    <>
    <button onClick={()=>setShow(!show)}>
      {show ? 'Unmout' : 'Mount'} the component
    </button>
    {show && <hr />}
    {show && <Playground />}
    </>
  )
}