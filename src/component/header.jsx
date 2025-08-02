import { useState } from 'react'


function Header() {
  const [Open, setisOpen] = useState(false);

const Handleopen = () => {
  setisOpen(true);
};


  return (
    <>
<div className='bg-black w-[100%] px-5 flex justify-between items-center  '>
<div className='text-white text-2xl bg-red-700 w-[20%] h-[70px]  sm:flex space-x-4 justify-start items-center hidden '>
     
         <i class="fa fa-bars "></i>
        <h3>All Categories</h3>
        <i class="fas fa-angle-down "></i>

       
       
</div>
 <div className="sm:hidden text-white text-4xl">
          <h1>MAAJID</h1>
        </div>
       {/* navbar */}
         
         {/* desktop responsive */}
       <div className='text-white hidden sm:block'>
        <ul className='flex space-x-4'>
         <div className='flex justify-between items-center space-x-2'>
         <li className=''>Home </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2'>
         <li>About </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2 text-red-900'>
         <li className=''>Contact </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2'>
         <li>Service </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          
          
        </ul>
       </div>




       {/* end navbar */}
         <div className='bg-white w-[5px] h-[70px]'>

      </div>

       {/* right */}
    <div className='sm:flex sm:justify-between items-center text-white space-x-5  hidden'>
    
      <div>
        <i class="fas fa-headphones text-4xl text-red-700"></i>

      </div>
      <div>
        <h3>
          <p>Contact us 24/7</p>
          <h2>61788907809</h2>
        </h3>
      </div>
    </div>

       {/* end right side */}

       {/* bar */}
       <div>
        <i onClick={Handleopen} className="fa fa-bars text-white text-4xl sm:hidden"></i>

       </div>

      </div>


      {/* mobile responsive========================================== */}

<div
  style={{ display: Open === "true" ? "block" : "none" }}
  className="bg-orange-600 w-full px-5 flex justify-between items-center sm:none">

<div className='text-white text-2xl bg-red-700 w-[20%] h-[70px]  sm:flex space-x-4 justify-start items-center hidden'>
     
         <i class="fa fa-bars"></i>
        <h3>All Categories</h3>
        <i class="fas fa-angle-down"></i>
       
</div>
       {/* navbar */}
         
       



       {/* mobile responsive */}
       <div style={{}} className='text-white sm:hidden block text-2xl'>
        <ul className='space-y-10'>
          <div className='flex justify-between items-center space-x-2'>
         <li className=''>Home </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2'>
         <li>About </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2 text-black'>
         <li className=''>Contact </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          <div className='flex justify-between items-center space-x-2'>
         <li>Service </li>
         <i class="fas fa-angle-down mt-1"></i>
          </div>
          
        </ul>

       </div>

       {/* end navbar */}
         
         

       {/* right */}
    <div className='sm:flex sm:justify-between items-center text-white space-x-5  hidden'>
  <div>
        <h3>
          <p>Contact us 24/7</p>
          <h2>61788907809</h2>
        </h3>
      </div>
    </div>

       {/* end right side */}

       {/* bar */}
      
      

      </div>

      <div className='flex justify-center items-center mt-20 space-y-8'>
        <div>
<h1 className='text-3xl mb-5'>TV COLLECTION</h1>
        <p>home/CONTACT/TV COLLECTION</p>
        </div>
        
      </div>
      
    </>
  )
}

export default Header
