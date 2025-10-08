import { useState, } from "react";
// in react form the input is contolled that means react handle it ehole so 
export function MultiForm() {
  const [form, setForm] = useState({ username: "", email: "" });// we have used useState to set the name and email

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value }); // dynamic property update
  };//it updtates form when things changes
  
  const handleSubmit = (e) => {
    e.preventDefault();//prevents from auto submit
    console.log("Form submitted:", form);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="username" 
        placeholder="Username" 
        value={form.username} 
        onChange={handleChange} 
      />
      <input 
        type="email" 
        name="email" 
        placeholder="Email" 
        value={form.email} 
        onChange={handleChange} 
      />
      <button type="submit">Submit</button>
    </form>
  );
}

export default function Form(){
  const[answer,setAns] =useState('')
  const[error,setError] = useState(null)
  const[status,setStatus] =useState('typing')
  
  if(status === 'success'){
    return(
      <h4>Thats right</h4>
    )
  }
  async function handleSubmit(e){
    e.preventDefault();
    setStatus('submitting');
    try{
      await submitForm(answer);
      setStatus('success')
      
    }
    catch(e){
      setStatus('typing');
      setError(e)
    }
  }
  function handleText(e){
    setAns(e.target.value)
  }
  return(
    <>
    <h2>Quiz</h2>
    <p>   In which city is there a billboard that turns air into drinkable water?</p>
    <form onSubmit={handleSubmit}>
    <textarea 
    value={answer}
    onChange={handleText}
    disabled={status === 'submitting'}/>
    <br/>
    <button
    disabled={answer.length === 0 || status === 'submitting'}>Submit</button>
    {error !== null && <p className="Error">{error.message}</p>}
    </form>
    </>
  )
}

function submitForm(answer){
  return new Promise((resolve, reject) => {
    setTimeout(()=>{
      let shouldError = answer.toLowerCase() !== 'lima'
      if(shouldError){
        reject(new Error('Good try but wrong anwer'))
      }else{
        resolve();
      }
    },1500)
  })
}



export  function MovingDot() {
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  return (
    <div
      onPointerMove={e => {
        setPosition({
          x: e.clientX,
          y: e.clientY
        });
      }}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
      }}>
      <div style={{
        position: 'absolute',
        backgroundColor: 'red',
        borderRadius: '50%',
        left: position.x - 10, // subtract half the dot’s width
          top: position.y - 10,
        width: 20,
        height: 20,
      }} />
    </div>
  )
}
