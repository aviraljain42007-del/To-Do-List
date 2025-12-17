import './App.css'
import Additem from './additem.jsx';
import Additems from './additems.jsx';
import Todoname from "./todoname.jsx"
import Error from "./errormsg"
import { useState } from 'react';

function App() {
  let[todoItems , settodoItems] = useState( [
  ])
  function add(todoname , tododate){
  let todoitemss = [...todoItems , {
      name: todoname,
      Date: tododate,
    }]
    settodoItems(todoitemss)
  }
  function deleteit(todoitename){
let newarr = todoItems.filter(i => i.name !== todoitename);
settodoItems(newarr)
  }

  return (
    <>
    <Todoname></Todoname>
    <Additems add = {add}></Additems>
    <Error todoitems = {todoItems}></Error>
    <Additem itemnames = {todoItems} deleteit = {deleteit}></Additem>
    </>
    
  )

  

}

export default App
