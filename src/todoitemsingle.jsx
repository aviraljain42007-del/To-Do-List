import css from "./todoitemsingle.module.css"
function Todoitemsingle({name , date , deleteit}) {
return (<center><div className= {`${css.single} row`}>
    <div class="col ">
      {name}
    </div>
    <div class= "col single" >
      {date}
    </div>
    <div class="col single">
    <button type="button" onClick={() => deleteit(name)} class="btn btn-danger" >delete</button>
    </div>
  </div></center>
)
}
export default Todoitemsingle;