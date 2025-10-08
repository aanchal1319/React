import { useState } from "react";

let nextId = 0;

export default function Namelist() {
  const [name, setName] = useState('');
  const [artist, setArtist] = useState([]);

  function handleAdd() {
    if (name.trim() === "") return; // prevent empty names
    setArtist([...artist, { id: nextId++, name }]);
    setName('');
  }

  function handleDelete(id) {
    setArtist(artist.filter(a => a.id !== id));
  }
  function handleReverse(){
    const nArtist = [...artist]
    nArtist.reverse();
    setArtist(nArtist)
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Add Artist</h2>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter artist name"
        className="border px-2 py-1 rounded"
      />
      <button onClick={handleAdd} className="ml-2 px-3 py-1 bg-blue-500 text-white rounded">
        ADD
      </button>
      <button onClick={handleReverse}>Reverse</button>

      {artist.length > 0 ? (
        <table border="1" cellPadding="10" style={{ marginTop: "20px", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Artist Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {artist.map(a => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>
                  <button onClick={() => handleDelete(a.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ marginTop: "20px" }}>No artists added yet.</p>
      )}
    </div>
  );
}

 export function Counterrr(){
  const[count,setCount] = useState([0,0,0])
  function handleIncrease(index){
    const nextc= count.map((c,i)=>{
      if(i === index) {
        return c + 1;
      }else{
        return c
      }
    })
    setCount(nextc)
  }
  return (<>
  <ul>
    {count.map((ct,i)=>(
      <li key={i}>{ct} <button onClick={()=>handleIncrease(i)}>+1</button></li>
    ))}
  </ul>
  </>)
 }
