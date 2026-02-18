import { createContext, useEffect, useState } from 'react';
import { platformsGet, genresGet } from '../utils/httpClient';

export const FiltersContext = createContext();

const FiltersContextProvider = ({children}) => {

    const [platforms, setPlatforms] = useState([]);
    const [fetchedPlatforms, setfetchedPlatforms] = useState(false)
    const [genres, setGenres] = useState([]);
    const [fetchedGenres, setFetchedGenres] = useState(false)
    
    useEffect(() => { 
        const getPlatforms = async () => {
            let response = await fetch(platformsGet());
            let data = await response.json();
            setfetchedPlatforms(true)
            setPlatforms(data.results);
        }
        getPlatforms()

        const getGenres = async () => {
            let response = await fetch(genresGet());
            let data = await response.json();
            setFetchedGenres(true)
            setGenres(data.results);
        }
        getGenres()
    }, []);

    useEffect(() => {
        if (platforms && genres) {
            console.log(platforms)
            console.log(genres)
        }
    }, [platforms, genres])

    return (
      <FiltersContext.Provider value={{platforms, fetchedPlatforms, genres, fetchedGenres}}>
        {children}
      </FiltersContext.Provider>
    )
}

export default FiltersContextProvider;