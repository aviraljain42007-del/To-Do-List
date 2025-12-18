import { useContext } from "react";
import { Todocontext } from "./storeitems";


function Error() {
    
let {todoItems} = useContext(Todocontext)
if(todoItems.length ===0)
    return <center><h1>Enjoy your day</h1></center>
}
export default Error;
