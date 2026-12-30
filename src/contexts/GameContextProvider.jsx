import { createContext, useEffect, useState } from 'react';
import { gamesByFilterGet, newGamesGet, popularGamesGet, searchGamesGet, upcomingGamesGet } from '../utils/httpClient';

export const GameContext = createContext();

const GameContextProvider = ({children}) => {

    const [popularGames, setPopularGames] = useState([]);
    const [upcomingGames, setUpcomingGames] = useState([]);
    const [newGames, setNewGames] = useState([]);
    const [fetchedPopularGames, setFetchedPopularGames] = useState(false)
    const [fetchedUpcomingGames, setFetchedUpcomingGames] = useState(false)
    const [fetchedNewGames, setFetchedNewGames] = useState(false)

    const [searchTerm, setSearchTerm] = useState("")
    const [nameResult, setNameResult] = useState("")
    const [queryGame, setQueryGame] = useState([])
    const [fetchedSearch, setFetchedSearch] = useState(false);

    const [selectedFilter, setSelectedFilter] = useState(null)
    const [filteredGames, setFilteredGames] = useState([])
    const [fetchedFilter, setFetchedFilter] = useState(false)
    
    useEffect(() => { 
        const getPopularGames = async () => {
            let response = await fetch(popularGamesGet());
            let data = await response.json();
            setFetchedPopularGames(true)
            setFetchedSearch(false)
            setPopularGames(data.results);
        }
        getPopularGames()
    }, []);
    
    useEffect(() => getUpcomingGames(), []);
    useEffect(() => getNewGames(), []);

    const getUpcomingGames = () => {
        fetch(upcomingGamesGet())
          .then(res => res.json())
          .then(data => {
            setFetchedUpcomingGames(true)
            setFetchedSearch(false)
            setUpcomingGames(data.results)
          })
          .catch(error => console.log(error));
    }

    const getNewGames = () => {
        fetch(newGamesGet())
          .then(res => res.json())
          .then(data => {
            setFetchedNewGames(true)
            setFetchedSearch(false)
            setNewGames(data.results)
          })
          .catch(error => console.log(error));
    }

    const getQueryGame = async (slug) => { 
      setNameResult(searchTerm);
      setQueryGame([])
      setSelectedFilter(null)
      setFilteredGames([])
      setFetchedFilter(false)
      let response = await fetch(searchGamesGet(slug));
      let data = await response.json()
      setFetchedPopularGames(false)
      setFetchedUpcomingGames(false)
      setFetchedNewGames(false)
      setQueryGame(data.results)
      data ? setFetchedSearch(true) : setFetchedSearch(false)
      setSearchTerm("")
  }

    const applyFilter = async (type, item) => {
      setSelectedFilter({ type, id: item.id, name: item.name })
      setFilteredGames([])
      setFetchedFilter(false)
      setFetchedSearch(false)
      try {
        const response = await fetch(gamesByFilterGet(type, item.id))
        const data = await response.json()
        setFilteredGames(data.results || [])
      } catch (error) {
        console.log(error)
        setFilteredGames([])
      } finally {
        setFetchedFilter(true)
      }
    }

    const clearFilter = () => {
      setSelectedFilter(null)
      setFilteredGames([])
      setFetchedFilter(false)
      setFetchedPopularGames(true)
      setFetchedUpcomingGames(true)
      setFetchedNewGames(true)
      setFetchedSearch(false)
      setQueryGame([])
    }

    return (
      <GameContext.Provider value={{popularGames, upcomingGames, newGames, fetchedPopularGames, fetchedUpcomingGames, fetchedNewGames, fetchedSearch, searchTerm, setSearchTerm, nameResult, getQueryGame, queryGame, selectedFilter, filteredGames, fetchedFilter, applyFilter, clearFilter}}>
        {children}
      </GameContext.Provider>
    )
}

export default GameContextProvider;