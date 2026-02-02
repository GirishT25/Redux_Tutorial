import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard';
import { clearCollections } from '../redux/features/collectionSlice';

const CollectionPages = () => {
    const collection = useSelector(state => state.collection.items);
    const dispatch = useDispatch();

    const clearFromCollection = () =>{
        dispatch(clearCollections())
    }
  return (
<div className='overflow-auto px-10 py-6'>
 { 
    collection.length > 0 ?
       <div className='flex justify-between mb-6'>
        <h2 className='text-2xl font-medium'>Clear Collection</h2>
        <button onClick={()=>{
                clearFromCollection()
        }} className='active:scale-95 transition cursor-pointer bg-red-700 px-8 py-3 text-lg font-medium rounded'>
            Clear Collection
        </button>
    </div> :
    <h2 className='text-2xl font-medium'>
            Collection is Empty
    </h2>
 }

    <div className='flex flex-wrap gap-5  w-full justify-start '>
        {
            collection.map((ele , idx) =>{
                return <div key={idx}>
                    <CollectionCard ele={ele} />
                </div>
            })
        }
    </div>
        </div>
  )
}

export default CollectionPages