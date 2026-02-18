import { useContext, useState } from 'react';
import styles from './Navbar.module.css';
import { HiMenu } from "react-icons/hi";
import { FiltersContext } from '../contexts/FiltersContextProvider';

export function Navbar() {
    const { platforms, genres } = useContext(FiltersContext);
    const [navbarOpen, setNavbarOpen] = useState(false);

    const handleClick = () => {
        setNavbarOpen(prev => !prev)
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
                        <li className={styles.categoryTitle}>Plataformas</li>
                        {
                            platforms?.map((platform) => (
                                <li key={platform.id} className={styles.filterList}>{platform.name}</li>
                            ))
                        }
                        <li className={styles.categoryTitle}>Géneros</li>
                        {
                            genres?.map((genre) => (
                                <li key={genre.id} className={styles.filterList}>{genre.name}</li>
                            ))
                        }
                    </ul>
                </nav>
            </div>
        </>
    )
}
