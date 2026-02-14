import { createContext, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { platformsGet } from '../utils/httpClient';

export const PlatformContext = createContext();

const PlatformContextProvider = ({children}) => {

    const [platforms, setPlatforms] = useState([]);
    const [fetchedPlatforms, setfetchedPlatforms] = useState(false)
    
    useEffect(() => { 
        const getplatforms = async () => {
            let response = await fetch(platformsGet());
            let data = await response.json();
            setfetchedPlatforms(true)
            setPlatforms(data.results);
        }
        getplatforms()
    }, []);

    useEffect(() => {
        if (platforms) {
            console.log(platforms)
        }
    }, [platforms])

    return (
      <PlatformContext.Provider value={{platforms, fetchedPlatforms}}>
        <Outlet />
      </PlatformContext.Provider>
    )
}

export default PlatformContextProvider;