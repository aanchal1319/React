import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Todo from '../../todo/src/components/todo.jsx'
import { Counter,Timer ,Component1,Focus,Users} from './components/hooks.jsx'
import Form, { MultiForm,MovingDot } from './components/form.jsx'
import { Data } from './components/listKeys.jsx'
import { Signup } from './components/login.jsx'
import  Gallery from './components/import.jsx'
import List from './components/listKeys.jsx'
import Packing from './components/conditional.jsx'
import { Clock,Count } from './components/useState.jsx'
import Gal from './components/useState.jsx'
import Namelist , {Counterrr} from './components/array.jsx'
import TaskApp from '../../todo/src/components/todo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* <Timer/>
      <Component1/>
      <Focus/>
      <Counter/> */}
      {/* <Data/>
      <MultiForm/> */}
      <App/>

      {/* <Chota name={"swati"} age={21}/> */}
      {/* <Clock/>
     <Gal/> 
    <Count />
    <Namelist/> */}
 
    {/* <Counterrr/>
    <TaskApp/> */}
    {/* <Form/> */}
    {/* <MovingDot/> */}
    </StrictMode>
  )  
