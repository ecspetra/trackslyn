import { Icon } from './Icon';

const SKIP_PATHS = (
  <>
    <path d="M5 5.2v13.6a.8.8 0 0 0 1.24.67l10-6.8a.8.8 0 0 0 0-1.34l-10-6.8A.8.8 0 0 0 5 5.2Z" />
    <path d="M19.5 5v14" fill="none" />
  </>
);

const SPEAKER_PATH = 'M11 5 6 9H2v6h4l5 4V5Z';

export const PlayIcon = () => (
  <Icon filled>
    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
  </Icon>
);

export const PauseIcon = () => (
  <Icon filled>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </Icon>
);

export const NextIcon = () => <Icon filled>{SKIP_PATHS}</Icon>;

export const PreviousIcon = () => (
  <Icon filled>
    <g transform="matrix(-1 0 0 1 24 0)">{SKIP_PATHS}</g>
  </Icon>
);

export const CloseIcon = () => (
  <Icon>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </Icon>
);

export const LoopIcon = () => (
  <Icon>
    <path d="m17 2 4 4-4 4" />
    <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 22-4-4 4-4" />
    <path d="M21 13v1a4 4 0 0 1-4 4H3" />
  </Icon>
);

export const RestartIcon = () => (
  <Icon>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </Icon>
);

export const VolumeIcon = () => (
  <Icon>
    <path d={SPEAKER_PATH} />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </Icon>
);

export const MuteIcon = () => (
  <Icon>
    <path d={SPEAKER_PATH} />
    <path d="m22 9-6 6" />
    <path d="m16 9 6 6" />
  </Icon>
);

export const DiscIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="2" />
  </Icon>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="7.5" />
    <path d="m21 21-4.6-4.6" />
  </Icon>
);
