import { Icon, IconProps } from './Icon';

const SKIP_PATHS = [
  'M16.5 16.5v108l131.2 131.2L16.5 386.8v108l239.2-239.1z',
  'M255.7 16.5v108l131.1 131.2-131.1 131.1v108l239.1-239.1z',
];

const SPEAKER_PATH = 'M0 149.3v213.3h85.3L234.6 512V0L85.3 149.3H0Z';

export const PlayIcon = (props: IconProps) => (
  <Icon viewBox="0 0 13 14" {...props}>
    <path d="M.5 0v14l11-7-11-7Z" fillRule="evenodd" />
  </Icon>
);

export const PauseIcon = (props: IconProps) => (
  <Icon viewBox="0 0 6 8" {...props}>
    <path
      fillRule="evenodd"
      d="M1 0a1 1 0 0 0-1 1v6a1 1 0 0 0 2 0V1a1 1 0 0 0-1-1m5 1v6a1 1 0 0 1-2 0V1a1 1 0 0 1 2 0"
    />
  </Icon>
);

export const NextIcon = (props: IconProps) => (
  <Icon viewBox="0 0 512 512" {...props}>
    {SKIP_PATHS.map((path) => (
      <path key={path} d={path} />
    ))}
  </Icon>
);

export const PreviousIcon = (props: IconProps) => (
  <Icon viewBox="0 0 512 512" {...props}>
    <g transform="matrix(-1 0 0 1 512 0)">
      {SKIP_PATHS.map((path) => (
        <path key={path} d={path} />
      ))}
    </g>
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon viewBox="0 0 60.963 60.842" {...props}>
    <path d="M59.595 52.861 37.094 30.359 59.473 7.98a4.676 4.676 0 0 0-6.611-6.611L30.483 23.748 8.105 1.369A4.676 4.676 0 0 0 1.494 7.98l22.378 22.379L1.369 52.861a4.674 4.674 0 0 0 3.306 7.98 4.66 4.66 0 0 0 3.306-1.369L30.483 36.97l22.501 22.502c.913.913 2.109 1.369 3.306 1.369s2.393-.456 3.306-1.369a4.677 4.677 0 0 0-.001-6.611z" />
  </Icon>
);

export const LoopIcon = (props: IconProps) => (
  <Icon viewBox="0 0 16 22" {...props}>
    <path d="M8 3V0L4 4l4 4V5c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46A7.93 7.93 0 0 0 16 11c0-4.42-3.58-8-8-8Zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L1.24 6.74A7.93 7.93 0 0 0 0 11c0 4.42 3.58 8 8 8v3l4-4-4-4v3Z" />
  </Icon>
);

export const RestartIcon = (props: IconProps) => (
  <Icon viewBox="0 0 16 20" {...props}>
    <path d="M8 4V0L3 5l5 5V6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H0c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8Z" />
  </Icon>
);

export const VolumeIcon = (props: IconProps) => (
  <Icon viewBox="0 0 512 512" {...props}>
    <path d="M391 256c0-35.5-21.7-65.9-52.5-78.7l-16.4 39.4c15.4 6.4 26.2 21.6 26.2 39.4 0 17.7-10.8 32.9-26.2 39.4l16.4 39.4c30.8-13 52.5-43.4 52.5-78.9zM371.3 98.5l-16.4 39.4c46.3 19.3 78.8 64.9 78.8 118.1 0 53.3-32.5 98.8-78.8 118.1l16.4 39.4c61.7-25.7 105-86.5 105-157.5S433 124.2 371.3 98.5zM49.7 149.3v213.3H135L284.3 512V0L135 149.3H49.7z" />
  </Icon>
);

export const MuteIcon = (props: IconProps) => (
  <Icon viewBox="0 0 512 512" {...props}>
    <path d={SPEAKER_PATH} />
    <rect width={268.204} height={43.414} transform="rotate(45 -12.172 491.788) scale(.88489 1.26667)" />
    <rect width={268.204} height={43.414} transform="matrix(-.62571 .62571 -.89567 -.89567 512 191.533)" />
  </Icon>
);

export const DiscIcon = (props: IconProps) => (
  <Icon viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
    <circle cx={12} cy={12} r={10} />
    <circle cx={12} cy={12} r={3} />
  </Icon>
);
