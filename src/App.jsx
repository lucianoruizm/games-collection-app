import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { useRoutes } from 'react-router-dom';
import routes from './routes';
import AppProviders from './AppProvider';

function App() {

  const content = useRoutes(routes)

  return (
    <AppProviders>
      <Navbar />
      {content}
      <Footer />
    </AppProviders>
  );
}

export default App;
