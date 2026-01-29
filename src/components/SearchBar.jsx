import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';


const SearchBar = () => {
    const dispatch = useDispatch();
    const [text, setText] = useState('');
    const submitHandler = (e)=>{
        e.preventDefault();
        
        dispatch(setQuery(text));
        
         setText('');  
    }

  return (
    <div>
        <form action=""
        onSubmit={(e)=>{
            submitHandler(e);
        }
        }   
        className='flex px-14 py-10 gap-4 bg-gray-900 '
        >   
            <input 
            required
            value={text}
            onChange={(e)=>{
                setText(e.target.value)

            }}
            className='px-4 py-3 border-2 outline-none rounded w-full text-3xl '
            placeholder='Search Anything...'
            type="text" />

            <button className='px-4 py-3 border-2 outline-none rounded active:scale-95 text-3xl'>Search</button>
        </form>
    </div>
  )
}

export default SearchBar