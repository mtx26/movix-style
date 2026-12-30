import { createRoot } from 'react-dom/client';
import '@/index.css';
import '@/styles/light-mode.css';
import './titre.css';
import './page.css';
import '@/i18n';
import { App } from './App';

createRoot(document.getElementById('root')!).render(<App />);
