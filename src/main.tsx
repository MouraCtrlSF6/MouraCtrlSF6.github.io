import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { initializeLocalization } from './app/i18n';
import './styles.css';

const root = createRoot(document.getElementById('root')!);

void initializeLocalization().then(
  () => root.render(<App />),
  () => root.render(
    <main className="p-4">
      <p role="alert">The site languages could not be loaded.</p>
      <button className="control mt-2" type="button" onClick={() => window.location.reload()}>
        Reload
      </button>
    </main>,
  ),
);
