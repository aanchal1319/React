Stage 1: Environment Setup

Node.js & VS Code

Create React App / Vite setup

Stage 2: React Basics

JSX

Functional Components

Props

State (useState)

Event Handling

Lists & Keys

Conditional Rendering

Mini Project 1: Counter App
Mini Project 2: Basic Todo App

Stage 3: Component Interaction

Props Drilling

Lifting State Up

Children Props

Mini Project 3: Multi-component Todo App

Stage 4: Side Effects & Lifecycle

useEffect

Fetching API data

Cleanup functions

Mini Project 4: Users List from API

Stage 5: Forms & Controlled Components

Controlled Inputs

Form Handling

Basic Validation

Mini Project 5: Login Form

Stage 6: Routing

React Router basics

Routes & Nested Routes

Navigation (Link)

Mini Project 6: Multi-page Portfolio Website

Stage 7: Styling (Tailwind CSS)

Tailwind setup in React

Utility-first CSS

Responsive Design

Replacing plain CSS with Tailwind

Mini Project 7: Redesign Todo App or Portfolio with Tailwind

Stage 8: Advanced State Management

Context API (global state)

Redux / Zustand / Jotai (optional)

Custom Hooks

Mini Project 8: Shopping Cart with global state

Stage 9: API & Async

Fetch API / Axios

async/await inside useEffect

Error handling & loading states

Mini Project 9: Weather App

Stage 10: Testing & Deployment (Optional)

React Testing Library / Jest basics

Deployment to Vercel / Netlify / GitHub Pages

# What is React & its features
React setup (CRA, Vite)
Components & JSX (Functional, Syntax, Props)
State & Events (useState, Event handling)
Rendering (Conditional, List, Keys)
Styling (Inline, CSS Modules, Tailwind basics)
Hooks: useEffect, useRef, useContext
Forms (Controlled, Uncontrolled, Validation)
Component Communication (Parent-Child, Child-Parent, Sibling)
React Router Basics (Routes, Route, Link, NavLink)
Router Hooks (useParams, useNavigate)
Advanced Hooks: useReducer, useMemo, useCallback, Custom Hooks
Context API (Global State)
Performance Optimization (React.memo, Lazy loading, Suspense)
Higher Order Components (HOC)
Portals
Error Boundaries, Fragments, StrictMode
Local vs Global State
Redux & Redux Toolkit (Store, Actions, Reducers, useSelector, useDispatch)
Modern Alternatives (Zustand, Recoil, Jotai)
Fetch API & Axios
API calls with useEffect
Custom hooks for API calls
REST API integration

# hooks in react
hooks are function 


# notes for react
JSx and react are not same. jsx is an extension while react is an javascript library thaty uses vitual dom to update the wevsite quickly
//-------Rules of jsx
1. return single root element
2. close all tags
3. almost everything is in camelCase
4. The function name should always start with uppercase

JSX lets u wrote html like markup in js .keeping the logic and content in the same place.
We can use js expression in the html by using {} for example

export default Profile{
  const name ="georgina"
  return(
    <h1>hi {name} </h1>
  )
}

so in the above example we can acces variable name in jsx using {}
# any js expression would work between {} including function calls
 we can use double curlies {{object}}  to define objects in the jsx

# Props ---------------
props are like what arguments are to function
they cant be changed in children  they are read only
they are input to react component
# conditonal rendering 
example 
function Age({x}){
  return(
    <h1>{x < 10 ? "to young":"perfect"}</h1>
    
  )
} or function Item({name,isPacked,isClean}){
  if(isPacked){
      return(
    <li className="item">{name} ✅ </li>
  )
  }
  else{
        return(
    <li className="item">{name} </li>
  )
  }
# list and keys
we list array in react using map and then we can filter them too
its important to give unique keys to the list so that react knows whenit get delets or updated 
example
const list=[a,b,c]
return (
  <ul>
  {list.map(l=><li key={l.id}>{l}</li>)}
  </ul>
)
we can filter list too using .filter like list.filter(l=>l===number)

# pure function
a function is pure if:
1.it doesn't change var or obj that were before it called
2. same inputs same output 

react asumes all functiuons are pure function means that React components you write must always return the same JSX given the same inputs

react uses strict mode to check any impured function
impure functions are those that give different results for same ouptut
using strict mode same functions get called twice to check whether the function breaks calling twice doen't slow the rendering


# event handling
handle event using things like button
handlers must be passed not called like{handlevent} not {handlevent()}
defined inside function so can access props
e.stopPropogation() is used to stop buubling of event 
e.preventDefault() is used to stop unwanted default browser behavior.
You can declare an event handler in a parent and pass it as a prop to a child.

# hooks
it allows function get acces to state and othe react features without using classes before we used classes to access them

# state
the data the changes over time is called
why state is needeed-
1.local variables don't presist betwwen render
2.change in local var doen't trigger render
so to remeber and update we use usestate hook
use stae have 2 things:
1.state var to retain data between render
2.state function that triggers render on update

hooks should be called ont op level of the component then only itg works
u can have more than one state in componbent react matchs them using order
State is private to the component. If you render it in two places, each copy gets its own state.

# rendering
we triiger initial rendering by createroot
and then whenever their is an update react only render that component
so it goes forst triiger then render and then commit twhich is updating the DOM

# state and rendering
whenever a state is changed react renders 
so lets suppose the state chabnges to 1 so react will remmber it outside the component that the state is 1 and while rendering it renders accord to state=1 and changes obnly that part like

    <>
      <h1>{number}</h1>
      <button onClick={() => {
        setNumber(number + 5);
        alert(number);// the alerted number here woukd be 0  state varianbles value never change during render
      }}>+5</button>
    </>
  }

  # each render's state value is fixed
react wait for all code to run before it process state changes

react process state updates after event handlers have finished running this is called batching
to update state multiple times use an updater function

# updating objects in state

treat all state inreact as immutable
when u store objects in state mutating them will not triggere render
instead of mutating create new object and copy the no changing state using spread operator {...obj, something: 'newValue'}
To update a nested object, you need to create copies all the way up from the place you’re updating.

# updating array

You can put arrays into state, but you can’t change them.
Instead of mutating an array, create a new version of it, and update the state to it.
You can use the [...arr, newItem] array spread syntax to create arrays with new items.
You can use filter() and map() to create new arrays with filtered or transformed items.

# MAnaging States
declarative programming means describing the UIU for each state
when developing component:
1.idetify all visual state
2.determine human or computer trigger
3.model the state with useStatee
4.remove non essential state
connect tje event handler

# State Structure
1.if two state update together merge them
2.avoid immposible state
3.avoid copies
4.If updating deeply nested state is complicated, try flattening it.

# lifting state up
when u want to coordinate two components u lift there state up
that means putting the state in closest parent component so that parent can controll the state
It’s useful to consider components as “controlled” (driven by props) or “uncontrolled” (driven by state).

