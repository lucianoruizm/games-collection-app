import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { GameDetails } from './pages/GameDetails';
import GameContextProvider from './contexts/GameContextProvider';
import PlatformContextProvider from './contexts/PlatformContextProvider';

function App() {

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route element={<PlatformContextProvider />}>
          <Route element={<GameContextProvider />}>
            <Route path='/' element={<LandingPage />} />
          </Route>
        </Route>
        <Route path='/games/details/:gameId' element={<GameDetails />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
