export const MAP_NODES = [
  {
    id: 'hero',
    label: 'COMMAND\nCENTER',
    sublabel: 'Home Base',
    position: [0, 0, 0],
    color: 0x00F0FF,
    size: 1.2,
  },
  {
    id: 'projects',
    label: 'PROJECT\nCLUSTERS',
    sublabel: 'Deployed Systems',
    position: [-7, 0, -5],
    color: 0x00F0FF,
    size: 0.9,
  },
  {
    id: 'about',
    label: 'LOGIC\nCORE',
    sublabel: 'System Profile',
    position: [7, 0, -4],
    color: 0x7000FF,
    size: 0.9,
  },
  {
    id: 'contact',
    label: 'UPLINK\nSTATION',
    sublabel: 'Communications',
    position: [0, 0, -10],
    color: 0x7000FF,
    size: 0.9,
  },
]

export const SATELLITE_NODES = [
  { position: [-5, 0, 3], color: 0x00F0FF, size: 0.3, parentIdx: 0 },
  { position: [4, 0, 3], color: 0x7000FF, size: 0.3, parentIdx: 0 },
  { position: [-9, 0, -9], color: 0x00F0FF, size: 0.3, parentIdx: 1 },
  { position: [-4, 0, -8], color: 0x00F0FF, size: 0.3, parentIdx: 1 },
  { position: [10, 0, -2], color: 0x7000FF, size: 0.3, parentIdx: 2 },
  { position: [9, 0, -8], color: 0x7000FF, size: 0.3, parentIdx: 2 },
  { position: [3, 0, -13], color: 0x7000FF, size: 0.3, parentIdx: 3 },
  { position: [-3, 0, -13], color: 0x7000FF, size: 0.3, parentIdx: 3 },
]
