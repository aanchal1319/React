function Item({name,isPacked,isClean}){
  // if(isPacked){
  //     return(
  //   <li className="item">{name} ✅ </li>
  // )
  // }
  // else{
  //       return(
  //   <li className="item">{name} </li>
  // )
  // }
  //--------------using ternery statement
  return(
    <li className="item">
      {isPacked ? <del>{name + '✅ '}</del>: name }
      {isClean && '+'} {/* && gives first falsy value so if isclean is false it return it which is nothing else if its true it reutnr the second*/ }
    </li>
  )
}
export default function Packing (){
  return(
    <section>
      <h2>Sally's Packing List</h2><br/>
      <ul>
        <Item 
        name = "suit"
        isPacked={true}
        isClean={false}
        />
        <Item
        name= "snacks"
        isPacked={true}
        isClean={true}
         />
        <Item 
        name="blanket"
        isPacked={false}
        isClean={false}
        />
      </ul>
    </section>
  )
}