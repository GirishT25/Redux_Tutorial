import React from 'react'

const ReduxBasic = () => {
  return (
    <div>
        <h1 className='text-6xl ml-22 mb-5 w-fit'>{count}</h1>
      <button 
      onClick={()=>{
          dispatch(increment())
      }}
      className='p-5 bg-gray-700 rounded-xl m-2'>Increment</button>

      <button
       onClick={()=>{
        dispatch(decrement())
       }}
       className='p-5 bg-gray-700 rounded-xl' >Decrement</button>

       <input 
       value={num}
       onChange={(e)=>{
          setNum(e.target.value)
          console.log(e.target.value)
       }} 
       className='p-5 bg-gray-700 rounded-xl m-5'
       type="number"  />

       <button 
       onClick={()=>{
        dispatch(increaseByAmount(Number(num)))
       }}
       className='p-5 bg-gray-700 rounded-xl'>
        Increase by amount
       </button>
    </div>
  )
}

export default ReduxBasic