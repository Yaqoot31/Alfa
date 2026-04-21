import { OSProvider } from '@/contexts/OSContext';
import Home from './pages/Home';

export default function App() {
  return (
    <OSProvider>
      <Home />
    </OSProvider>
  );
}
