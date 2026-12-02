import { PlayerProvider } from '../../player/PlayerContext';
import { AudioPlayer } from '../AudioPlayer/AudioPlayer';
import { DiscoverFeed } from '../DiscoverFeed/DiscoverFeed';
import { ErrorBoundary } from '../ErrorBoundary/ErrorBoundary';
import { Header } from '../Header/Header';
import styles from './App.module.scss';

export const App = () => (
  <ErrorBoundary>
    <PlayerProvider>
      <div className={styles.app}>
        <Header />
        <main className={styles.main}>
          <AudioPlayer />
          <DiscoverFeed />
        </main>
      </div>
    </PlayerProvider>
  </ErrorBoundary>
);
