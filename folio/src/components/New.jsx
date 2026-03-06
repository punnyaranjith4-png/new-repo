import { useState } from "react";
export default function New() {
    let a = 10;
    const [val,setVal]= useState(100)
    function HandleClick() { a++ ;console.log("inside fn",a);}
    function HandleAdd() {  setVal(val+1)}    
    function HandleMinus() {  setVal(val-1)} 
    function HandleReset() {  setVal(0)} 
    console.log("outside fn",a);
    return (
        <div>
            <h1>{a}</h1>
            <h1>val : {val}</h1>
            <button onClick={HandleClick}>Increment</button>
            <button onClick={HandleAdd}> val Increment</button>
            <button onClick={HandleMinus}>val Decrement</button>
            <button onClick={HandleReset}>val Reset</button>

        </div>
    )
}