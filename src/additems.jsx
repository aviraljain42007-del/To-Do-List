import { useContext, useState } from "react"
import css from "./additems.module.css"
import { Todocontext } from "./storeitems";
function Additems() {


let{add} = useContext(Todocontext);



let[todoname , settodoname] = useState();
let[tododate , settododate] = useState();

  function addname(e) {
    settodoname(e.target.value)
  }
   function adddate(e) {
    settododate(e.target.value)
  }
  function newfunction() {
    add(todoname, tododate);
    settodoname("");
    settododate("");

  }
return (<center><div class={`${css.b1} row`}>
    <div class="col input">
      <input type = "text" placeholder = "Enter task" onChange={addname} value ={todoname} class ={`${css.button}`}></input>
    </div>
    <div class="col input">
      <input type = "date" onChange={adddate} value = {tododate} class ={`${css.button}`}></input>
    </div>
    <div class="col">
    <button type="button" class="btn btn-success" onClick = {newfunction}>Add</button>
    </div>
  </div></center>
)
}
export default Additems;