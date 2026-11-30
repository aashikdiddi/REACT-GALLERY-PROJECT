import React from 'react'

const Card = (props) => {


  return (
    <div>
         <a href={props.elem.url} target='_blank'>
        <div className='h-full w-44  object-cover  bg-white rounded-xl'>
        <img className='h-40 ' src={props.elem.download_url} alt=""></img>
      </div>
      <h2>{props.elem.author}</h2>
      </a>

    </div>
  )
}

export default Card