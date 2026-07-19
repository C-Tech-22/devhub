import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppRoutes } from './routes/AppRoutes';
import './styles/app.css';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <AppRoutes />
      </main>
      <Footer />
    </div>
  );
}

export default App;
