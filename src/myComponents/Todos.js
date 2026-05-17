import React from 'react'
import {TodoItem} from '../myComponents/TodoItem';
export const Todos = (props) => {
  let myStyle = {
    minHeight: "50vh",
    margin: "60px ",
    backgroundColor: "white",
    border: "2px solid black",
    padding: "10px"
  }
  return (
    <div className="container my-3" style={myStyle}>
      <h2 className="my-4 text-center" ><b><u>TODOS LIST</u></b></h2>
      {props.todos.length ===0 ? "No Todos to display" :props.todos.map((todo)=>{
        return(
          <TodoItem todo={todo} key={todo.sno} onDelete={props.onDelete}/>
         
        )
      })} 
      </div>
  )
}
