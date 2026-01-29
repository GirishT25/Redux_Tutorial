import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { setActiveTabs } from '../redux/features/searchSlice';

const Tabs = () => {
    const tabs = ['Photos' , 'Videos', 'GIF'];
    const dispatch = useDispatch();
    const activeTabValue = useSelector((state)=> state.search.activeTabs)
  return (
    <div className='flex gap-5 p-10'>
            {
                tabs.map((ele , idx)=>{
                  return (
                    <button  
                    className={`${(activeTabValue == ele ? " bg-green-600":"bg-gray-600")} px-5 py-3 rounded active:scale-95 cursor-pointer uppercase`}
                    key={idx}
                    onClick={()=>{
                        dispatch(setActiveTabs(ele))
                    }}   
                    >
                      {ele}
                    </button>
                  )
                })
            }
    </div>
  )
}

export default Tabs