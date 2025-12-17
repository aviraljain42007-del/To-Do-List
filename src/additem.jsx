import Todoitemsingle from "./todoitemsingle";
function Additem({itemnames , deleteit}) {
return (
    <div>
        {itemnames.map((item) =>(
        <Todoitemsingle name = {item.name} date = {item.Date} deleteit = {deleteit}></Todoitemsingle>))}
    </div>

)
}
export default Additem;