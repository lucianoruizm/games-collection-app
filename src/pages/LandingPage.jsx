import { useContext } from 'react';
import { GameCard } from '../components/GameCard';
import { GamesGrid } from '../components/GamesGrid';
import { Search } from '../components/Search';
import { GameContext } from '../contexts/GameContextProvider';
import styles from '../components/GamesGrid.module.css';
import { Spinner } from '../components/Spinner';

export const LandingPage = () => {
  const {
    popularGames,
    upcomingGames,
    newGames,
    fetchedPopularGames,
    fetchedUpcomingGames,
    fetchedNewGames,
    fetchedSearch,
    searchTerm,
    setSearchTerm,
    nameResult,
    getQueryGame,
    queryGame,
    selectedFilter,
    filteredGames,
    fetchedFilter,
  } = useContext(GameContext);

  return (
    <main>
      <Search
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        getQueryGame={getQueryGame}
      />
      {selectedFilter ? (
        <div className={styles.listContainer}>
          <h1>
            {selectedFilter.type === 'genre' ? 'Genre' : 'Platform'}: {selectedFilter.name}
          </h1>
          {!fetchedFilter ? (
            <Spinner />
          ) : filteredGames.length ? (
            <div className={styles.gamesGrid}>
              {filteredGames.map((game) => (
                <GameCard key={game.id} games={game} />
              ))}
            </div>
          ) : (
            <p className={styles.emptyMessage}>No games found for this filter.</p>
          )}
        </div>
      ) : !fetchedSearch ? (
        fetchedPopularGames &&
          fetchedUpcomingGames &&
          fetchedNewGames ? (
          <GamesGrid
            popularGames={popularGames}
            upcomingGames={upcomingGames}
            newGames={newGames}
          />
        ) : (
          <Spinner />
        )
      ) : queryGame.length ? (
        <>
          <div className={styles.listContainer}>
            <h1>Search Results For: {nameResult}</h1>
            <div className={styles.gamesGrid}>
              {queryGame?.map((queryGame) => (
                <GameCard key={queryGame.id} games={queryGame} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <Spinner />
      )
      }
    </main>
  )
}
