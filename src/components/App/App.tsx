import classNames from 'classnames';
import { PlayerProvider, usePlayer } from '../../player/PlayerContext';
import { AudioPlayer } from '../AudioPlayer/AudioPlayer';
import { DiscoverFeed } from '../DiscoverFeed/DiscoverFeed';
import { Header } from '../Header/Header';
import styles from './App.module.scss';

const AppLayout = () => {
  const { currentTrack } = usePlayer();

  return (
    <div className={styles.app}>
      <Header />
      <main className={classNames(styles.main, currentTrack && styles.withPlayer)}>
        <DiscoverFeed />
      </main>
      <AudioPlayer />
    </div>
  );
};

export const App = () => (
  <PlayerProvider>
    <AppLayout />
  </PlayerProvider>
);
