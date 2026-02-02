import React from 'react'
import { useDispatch } from 'react-redux'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ele}) => {
    const dispatch = useDispatch()
    const removeFromCollection = (item) =>{
        dispatch(removeCollection(item.id))
        dispatch(removeToast())
    
    }
  return (
    <div className="w-[18vw] relative h-80 bg-white rounded-xl overflow-hidden">

      {/* MEDIA LINK */}
      <a
        href={ele.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block h-full"
      >
        {ele.type === 'photo' && (
          <img
            className="h-full w-full object-cover object-center"
            src={ele.src}
            alt={ele.title}
          />
        )}

        {ele.type === 'video' && (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            src={ele.src}
          />
        )}
      </a>

      {/* BOTTOM OVERLAY */}
      <div
        id="bottom"
        className="absolute bottom-0 w-full px-6 py-4
                   flex justify-between items-center gap-2
                   text-white bg-gradient-to-t from-black/70"
      >
        <h2 className="text-lg font-semibold capitalize h-12 overflow-hidden">
          {ele.title}
        </h2>

        <button
          onClick={()=>{
            removeFromCollection(ele)
          }}
          className="bg-blue-700 rounded px-3 py-2
                     font-medium cursor-pointer
                     active:scale-95 hover:bg-blue-800"
        >
          Remove
        </button>
      </div>
    </div>
  )
}

export default CollectionCard