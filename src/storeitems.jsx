import { createContext , useReducer } from "react";

export let Todocontext = createContext();



 function actionmethod(currentstate, action) {
    let finalarr = currentstate;

    if (action.type === "newitem") {
      finalarr = [
        ...currentstate,
        {
          name: action.payload.name,
          Date: action.payload.Date,
        },
      ];
    } else if (action.type === "delete") {
      finalarr =  currentstate.filter((i) => i.name !== action.payload.name);
    }

    return finalarr;
  }




function Todoitemcontextprovider({children}){
let [todoItems, dispatchtodoItems] = useReducer(actionmethod, []);

  function add(todoname , tododate) {
    let newitem = {
      type: "newitem",
      payload: {
        name: todoname,
        Date: tododate,
      },
    };

    dispatchtodoItems(newitem);
  }
  function deleteit(todoitename) {
    let deleteitem = {
      type: "delete",
      payload: {
        name: todoitename,
      },
    };
    dispatchtodoItems(deleteitem);
  }

  return(
     <Todocontext.Provider
        value={{
          add,
          todoItems,
          deleteit,
        }}
      >
{children}

      </Todocontext.Provider>
  )
}


export default Todoitemcontextprovider;