import { useState } from 'react';

export default function AddTodo({ onAddTodo }) {
  const [title, setTitle] = useState('');
  return (
    <> <section className='p-10 flex gap-4'>
      <input className='h-10 w-[15rem] p-4 bg-white text-black border border-black rounded-md '
        placeholder="Add todo"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button className='bg-black text-white h-9 p-2' onClick={() => {
        setTitle('');
        onAddTodo(title);
      }}>Add</button></section>
    </>
  )
}
