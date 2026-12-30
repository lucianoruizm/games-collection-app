import { useContext, useState } from 'react';
import styles from './Navbar.module.css';
import { HiMenu } from "react-icons/hi";
import { FiltersContext } from '../contexts/FiltersContextProvider';
import { GameContext } from '../contexts/GameContextProvider';

export function Navbar() {
    const { platforms, genres } = useContext(FiltersContext);
    const { selectedFilter, applyFilter, clearFilter } = useContext(GameContext);
    const [navbarOpen, setNavbarOpen] = useState(false);

    const handleClick = () => {
        setNavbarOpen(prev => !prev)
    }

    const handleFilter = (type, item) => {
        applyFilter(type, item)
        setNavbarOpen(false)
    }

    const handleClearFilter = () => {
        clearFilter()
        setNavbarOpen(false)
    }

    return (
        <>
            <header>
                <div className={styles.headerNavigation}>
                    <nav className={styles.desktopNavbar}>
                        <ul className={styles.desktopNavbarItems}>
                            <li>-</li>
                        </ul>
                    </nav>
                    <HiMenu className={styles.hiMenu} onClick={handleClick} />
                    <div className={styles.logoContainer}>
                        <a href="/"><img className={styles.logo} src='./logoGamedictionPortalDark.png' alt='' /></a>
                    </div>
                </div>
            </header>
            <div className={`${navbarOpen ? styles.showMenu : styles.hideMenu}`}>
                <nav className={styles.modalNavbar}>
                    <ul className={styles.modalNavbarItems}>
                        {
                            selectedFilter && (
                                <li>
                                    <button
                                        type="button"
                                        className={`${styles.filterButton} ${styles.clearFilter}`}
                                        onClick={handleClearFilter}
                                    >
                                        Clear filter ({selectedFilter.name})
                                    </button>
                                </li>
                            )
                        }
                        <li className={styles.categoryTitle}>Plataformas</li>
                        {
                            platforms?.map((platform) => (
                                <li key={platform.id} className={styles.filterList}>
                                    <button
                                        type="button"
                                        className={`${styles.filterButton} ${selectedFilter?.type === 'platform' && selectedFilter?.id === platform.id ? styles.activeFilter : ''}`}
                                        onClick={() => handleFilter('platform', platform)}
                                    >
                                        {platform.name}
                                    </button>
                                </li>
                            ))
                        }
                        <li className={styles.categoryTitle}>Géneros</li>
                        {
                            genres?.map((genre) => (
                                <li key={genre.id} className={styles.filterList}>
                                    <button
                                        type="button"
                                        className={`${styles.filterButton} ${selectedFilter?.type === 'genre' && selectedFilter?.id === genre.id ? styles.activeFilter : ''}`}
                                        onClick={() => handleFilter('genre', genre)}
                                    >
                                        {genre.name}
                                    </button>
                                </li>
                            ))
                        }
                    </ul>
                </nav>
            </div>
        </>
    )
}
