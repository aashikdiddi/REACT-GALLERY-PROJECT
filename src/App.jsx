import React from 'react'
import axios from "axios";
import { useEffect } from 'react';
import { useState } from 'react';
import Card from './components/Card'

const App = () => {

  const [userdata, setuserData] = useState([])

  const [index, setIndex] = useState(1)

  const getData = async () =>{
  const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=30`)
   
   setuserData(response.data);
  }

  
   useEffect(function(){
     getData()

   },[index])


  let printuserData = <h3 className="text-gray-400 text-xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">Loading....</h3>;

  if(userdata.length > 0){
    printuserData = userdata.map(function(elem,idx){

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }



  return (
    <div className='bg-black h-screen  overflow-auto p-4 text-white'>
       <div className="flex flex-wrap gap-5.5 p-2">
        {printuserData}
       </div>

       <div className="flex justify-center gap-6 items-center p-11">
        <button 
        className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold"
        onClick={()=>{
          if(index > 1)
          setIndex(index - 1);
          setuserData([]);
          printuserData = "Loading...";

        }}
        >
          Prev
         </button>
         <h4>Page {index}</h4>
        <button
         className="bg-amber-400 text-sm text-black cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold"
         onClick={()=>{
            console.log("ha bhai hum to abhi bhi zinda hai")
            setIndex(index + 1);
            setuserData([]);

         }}

         >
           Next
          </button>
       </div>
    </div>
  )
}

export default App


