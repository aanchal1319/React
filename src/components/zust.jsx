import { create } from "zustand";
const useStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));

export  function Countery() {
  const { count, increment, decrement } = useStore()
  return (
    <div>
      <p>Counter:{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  )
}
let intialId = 0;
const useTaskStore = create((set) => ({
  todos: [],
  addTodo: (title) => set((state) => ({ todos: [...state.todos, { id: intialId++, title, completed: false }], }))
}))
 export default useTaskStore;