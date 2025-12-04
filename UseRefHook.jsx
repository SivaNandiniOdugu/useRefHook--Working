/*UseState() =Re-renders the component when the state value changes
UseRef() = "use Reference" Does not cause re-renders when its value changes.
when you want a component to "remember" some info,but you dont want that 
info to trigger new renders
*/
 import React, {useState,useEffect,useRef} from 'react';

 function Mycomponent(){
  const Inputref1=useRef(null);
   const Inputref2=useRef(null);
    const Inputref3=useRef(null);


    useEffect(()=>{
         console.log("Number rendered");
    }
        
    );

     function handleClick1(){
       
       Inputref1.current.focus();
       Inputref1.current.style.backgroundColor="red";
       Inputref2.current.style.backgroundColor="";
       Inputref3.current.style.backgroundColor="";
     }

     function handleClick2(){
       
       Inputref2.current.focus();
       Inputref2.current.style.backgroundColor="red";
        Inputref1.current.style.backgroundColor="";
        Inputref3.current.style.backgroundColor="";



     }
     function handleClick3(){
       
       Inputref3.current.focus();
       Inputref3.current.style.backgroundColor="red";
        Inputref2.current.style.backgroundColor="";
       Inputref1.current.style.backgroundColor="";

     }

    return(<>
<div>
 <button onClick={handleClick1}>
        ClickMe1
        </button><br/>
        <input ref={Inputref1}/>
</div>

<div>
 <button onClick={handleClick2}>
        ClickMe2
        </button><br/>
        <input ref={Inputref2}/>
</div>
<div>
 <button onClick={handleClick3}>
        ClickMe3
        </button><br/>
        <input ref={Inputref3}/>
</div>
   
    </>);
 }
 export default Mycomponent