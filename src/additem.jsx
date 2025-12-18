import { useContext } from "react";
import Todoitemsingle from "./todoitemsingle";
import { Todocontext } from "./storeitems";





function Additem() {

let {todoItems} = useContext(Todocontext);
let {deleteit} = useContext(Todocontext);

return (
    <div>
        {todoItems.map((item) =>(
        <Todoitemsingle name = {item.name} date = {item.Date} deleteit = {deleteit}></Todoitemsingle>))}
    </div>

)
}
export default Additem;