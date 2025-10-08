//forms are ways to collect data
//forms are handled in two ways in react
//1. controlled component-react handle everythigs even the inpur
//2. uncontrolled component inputs are stored and react read it by ref

import { useState } from "react";

//controlled component- the input  value comes from react state,every change in input updates the state

export function Signup(){
  const [form,setForm]=useState({
    name:"",
    email:"",
    degree:"",
    carrer:"",
    pass:"",
    confirmPass:""})
  const [error,setError]=useState({});
  function handleChange (e){
    const {name,value}=e.target
    setForm({...form,[name]:value})
  }
  function validate(){
    const newError={};
    if(!form.name.trim()){
      newError.name="Name is not valid";
    }
    if(!form.email.includes("@")){
      newError.email="Email is inavlid";
    }
    if(form.pass.length<6){
      newError.pass="Password should of 6 character"
    }
    if(form.pass!==form.confirmPass){
      newError.confirmPass="Password Does not match"
    }
    return newError;
  }
  function handleSubmit (e){
    e.preventDefault();
    const validateError=validate();
    if(Object.keys(validateError).length>0){
      setError(validateError)
    }else{
      setError({})
      alert("YAYYY Form Submitted")
      console.log(form)
    }

  }
  return(
    <form onSubmit={handleSubmit} className="bg-slate-700"> 
    <div>
      <label> Name:
        <input name="name"type="text"
        onChange={handleChange}
        value={form.name}/>

      </label>
      {error.name && <p className="text-red-500">{error.name}</p>}
    </div>
    <div>
      <label> Email:
        <input name="email" type="text"
        onChange={handleChange}
        value={form.email}/>

      </label>
      {error.email && <p className="text-red-500">{error.email}</p>}
    </div>
    <div>
      <label>Select Degree:</label>
      <select name="degree" value={form.degree} onChange={handleChange}>
          <option value="" selected disabled hidden>-- Select an option --</option>
        <option value="HS">Highschool</option>
        <option value="Bachelors">Bachelors</option>
        <option value="Masters">Masters</option>
        <option value="Diploma">Diploma</option>
      </select>
    </div>
    <div>
      <p>Where are u in Career:</p>
      <label><input type="radio" name="carrer" value="student" onChange={handleChange} checked={form.carrer==="student"}/>Student</label>
      <label><input type="radio" name="carrer" value="working" onChange={handleChange} checked={form.carrer==="working"}/>Working Person</label>
    </div>
    <div>
      <label> Password:
        <input name="pass"type="text"
        onChange={handleChange}
        value={form.pass}/>

      </label>
      {error.pass && <p className="text-red-500">{error.pass}</p>}
    </div>
    <div>
      <label> Confirm Password:
        <input name="confirmPass" type="text"
        onChange={handleChange}
        value={form.confirmPass}/>

      </label>
      {error.confirmPass && <p className="text-red-500">{error.confirmPass}</p>}
    </div>
    <button type="submit">Submit</button>
    </form>
  )

}

  
