import {useDispatch , useSelector} from 'react-redux'
import {fetchPhotos , fetchVideos} from '../api/mediaApi'
import {setQuery , setLoading , setResults , setError} from '../redux/features/searchSlice'
import { useEffect } from 'react';
import ResultCard from './ResultCard';


const ResultGrid = () => {
    const dispatch = useDispatch();
    const {query , activeTabs , results , loading , error} = useSelector((store)=> store.search);
    useEffect(function(){
        
        const getData = async () =>{
            if(!query) return 
            try {
            let data = [];
            dispatch(setLoading())
            if(activeTabs === 'Photos'){
            let response = await fetchPhotos(query);
            data = response.results.map((item)=>(
               { 
                   id : item.id,
                   title : item.alt_description,
                   type : 'photo',
                   thumbnail: item.urls.small,
                   src : item.urls.full,
                   url : item.links.html
                }   
    ))
        } 
        if(activeTabs === 'Videos'){
            let response = await fetchVideos(query);
            data = response.videos.map((ele) =>(
                {
                    id : ele.id,
                    type : 'video',
                    title : ele.user.name,
                    thumbnail : ele.image ,
                    src : ele.video_files[0].link,
                    url:ele.url
                }
            ))   
        }  
         dispatch(setResults(data));
        } catch (error) {
            dispatch(setError(error.message))
        }
    }
    getData()
    },[query , activeTabs , dispatch])
    if(error) return <h1>Error</h1>
    if(loading) return <h1>Loading</h1>
  return (
    <div className='flex flex-wrap gap-5 overflow-auto px-10 w-full justify-between'>
        {
            results.map((ele , idx)=>{
                return <div key={idx}>
                        <a target='_blank' href={ele.url}><ResultCard ele={ele} /></a>
                </div>
                
            })
        }
    </div>
  )
}

export default ResultGrid
 