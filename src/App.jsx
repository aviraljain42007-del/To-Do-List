import "./App.css";
import Additem from "./additem.jsx";
import Additems from "./additems.jsx";
import Todoname from "./todoname.jsx";
import Error from "./errormsg";
import { useState, useReducer } from "react";
import { Todocontext } from "./storeitems.jsx";
import Todoitemcontextprovider from "./storeitems.jsx";

function App() {
 

  return (
    <>
    <Todoitemcontextprovider>
        <Todoname></Todoname>
        <Additems></Additems>
        <Error></Error>
        <Additem></Additem>
        </Todoitemcontextprovider>
    </>
  );
}

export default App;
