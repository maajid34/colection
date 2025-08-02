import { useState } from 'react'


function Header() {
  const [Card, SetCard] = useState("qari");
  const [Card2, SetCard2] = useState("qari");
  const [Card3, SetCard3] = useState("qari");

  const btn1 = () =>{
    SetCard("shows");
    SetCard2("qari");
    SetCard3("qari");
  };
    const btn2 = () =>{
    SetCard2("shows");
     SetCard("qari");
    SetCard3("qari");
    
  };
    const btn3 = () =>{
    SetCard3("shows");
    SetCard2("qari");
    SetCard("qari");
  };

  return (
    <>
     
     <div className='flex justify-around p-10 mb-[50px]'>
        <button type="button" onClick={btn1}>Description</button>
        <button type="button" onClick={btn2}>Specification</button>
        <button type="button" onClick={btn3}>Reviews</button>
     </div>

     <div  className='p-10 mb-[50px] ml-[100px]  '>
        <p style={{ display: Card === "shows" ? "block" : "none" }} >Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo, incidunt.</p>
        <p style={{ display: Card2 === "shows" ? "block" : "none" }} >cali</p>
        <p style={{ display: Card3 === "shows" ? "block" : "none" }} >maajid</p>
     </div>


      
    </>
  )
}

export default Header
