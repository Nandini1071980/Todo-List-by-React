import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    let [Todos,setTodos] = useState([{task :"sample task" ,id :uuidv4(),isDone :false}]);
    let [newTodo ,setnewTodo] = useState("");

    let addNewTask = () => {
        setTodos( (prevTodos)=>{
           return  [...prevTodos,{task:newTodo , id :uuidv4(),isDone :false}]
        });
        setnewTodo("");
    };

    let updateTodoval =(event) => {
        setnewTodo(event.target.value);
    }

    let DeleteTodo =(id)=>{
      setTodos( (prevTodos) => prevTodos.filter((PrevTodos) => PrevTodos.id != id)) 
        
    };

    let markAllDone = ()=>{
      setTodos( (prevTodos) => (
        prevTodos.map((todo)=> {
        return {
            ...todo,
           isDone :true,
         } ;
      })
    ));
    };

    let markAsDone = (id) => {
         setTodos( (prevTodos) => (
         prevTodos.map((todo)=> {
            if(todo.id == id){
                return {
                ...todo,
                isDone : true,
             } ;
            }else{
                return todo;
            }
        })
      ));       
    };

    return (
       <div>
        <input type="text"  
              placeholder="add a task"
              value={newTodo} 
              onChange={updateTodoval}>
        </input>
        <br />
        <br />
        <button onClick={addNewTask}>Add a task</button>
        <br /><br /><br /><br />
        <hr />
        <h3 >Tasks to do</h3>
        <ul>
            {
               Todos.map((todo)=>{
                 return <li key={todo.id}>
                  <span style={todo.isDone ? {textDecorationLine:"line-through" } :{}}>
                    {todo.task}
                    </span>
                  &nbsp; &nbsp;
                  <button onClick={ ()=>DeleteTodo(todo.id)}>Delete</button>
                  &nbsp; &nbsp; &nbsp;
                  <button onClick={ ()=>markAsDone(todo.id)}> mark as Done</button>
                   &nbsp; &nbsp; &nbsp;
                 </li>
              })
            }
        </ul>
        <button onClick={markAllDone}>mark All Done</button>
       </div>
    );
}