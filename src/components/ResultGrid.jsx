import {useDispatch , useSelector} from 'react-redux'
import {fetchPhotos , fetchVideos} from '../api/mediaApi'
import {setQuery , setLoading , setResults , setError} from '../redux/features/searchSlice'
import { useEffect } from 'react';


const ResultGrid = () => {
    const {query , activeTabs , results , loading , error} = useSelector((store)=> store.search);
    useEffect(function(){
        const getData = async () =>{
        let data;
        if(activeTabs == 'Photos'){
            let response = await fetchPhotos(query);
            data = response.results
        } 
        if(activeTabs == 'Videos'){
            let response = await fetchVideos(query);
            data = response.videos    
        }  
        console.log(data);
    }
    getData()
    },[query , activeTabs])
  return (
    <div>

    </div>
  )
}

export default ResultGrid
 