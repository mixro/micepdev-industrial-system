// Every prototype shown in the gallery.
// To publish a link, set `url`. Leave it empty ('') to show "Link coming soon".
// Images live in public/images/prototypes/.

export const sectors = [
  { id: 'all', label: 'All' },
  { id: 'power', label: 'Power' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'water', label: 'Water' },
  { id: 'transport', label: 'Transport' },
  { id: 'buildings', label: 'Buildings' },
];

export const prototypes = [
  {
    id: 'tanzania-grid-twin',
    sector: 'power',
    use: 'Industry · Learning',
    title: 'Tanzania Grid Twin',
    description: 'National grid twin: live load flow across 400, 220 and 132 kV lines, N-1 contingency, faults and protection.',
    image: '/images/prototypes/tanzania-grid-twin.jpg',
    url: 'https://national-grid-digital-twin.micepdev.com/',
  },
  {
    id: 'industrial-scada-twin',
    sector: 'industrial',
    use: 'Industry · Training',
    title: 'Northfield Smart Plant: Digital Twin & SCADA Simulator',
    description: 'A live industrial plant with electrical, motor, thermal and process systems, alarms and a simulation lab for SCADA training.',
    image: '/images/prototypes/industrial-scada-twin.jpg',
    url: 'https://industrial-digital-twin.micepdev.com/',
  },
  {
    id: 'gridtwin-microgrid',
    sector: 'power',
    use: 'Industry · Learning',
    title: 'GridTwin: Renewable Microgrid',
    description: 'Solar, wind, battery and diesel microgrid with a control room, forecasting and scenario testing.',
    image: '/images/prototypes/gridtwin-microgrid.jpg',
    url: 'https://renewable-energy-management.micepdev.com/',
  },
  {
    id: 'aquatwin',
    sector: 'water',
    use: 'Industry · Learning',
    title: 'AquaTwin: Water Supply & Distribution',
    description: 'Urban water network from treatment to taps: pumping, reservoirs, pressure, leakage and energy per cubic metre.',
    image: '/images/prototypes/aquatwin.jpg',
    url: 'https://water-distribution-digital-twin.micepdev.com/',
  },
  {
    id: 'sgr-twin',
    sector: 'transport',
    use: 'Industry · Learning',
    title: 'Tanzania SGR Integrated Digital Twin',
    description: 'Railway operations and engineering simulator: trains, traction power, signalling and the Dar es Salaam to Dodoma corridor.',
    image: '/images/prototypes/sgr-twin.jpg',
    url: 'https://sgr-digital-twin.micepdev.com/',
  },
  {
    id: 'smart-city-twin',
    sector: 'buildings',
    use: 'Industry',
    title: 'Smart City Infrastructure Twin',
    description: 'City-wide view of power, water, drainage and transport on one live map.',
    image: '/images/prototypes/smart-city-twin.jpg',
    url: 'https://smart-city-digital-twin.micepdev.com/',
  },
  {
    id: 'hospital-twin',
    sector: 'buildings',
    use: 'Industry',
    title: 'Hospital Infrastructure Management Twin',
    description: '3D hospital model with electrical, HVAC, medical gas, water, lifts and fire safety by floor and department.',
    image: '/images/prototypes/hospital-twin.jpg',
    url: 'https://hospital-management-digital-twin.micepdev.com/',
  },
  {
    id: 'robotic-arm-twin',
    sector: 'industrial',
    use: 'Learning',
    title: 'Robotic Arm Digital Twin',
    description: 'Browser workstation for a six-axis robot: jog joints, teach points and run pick-and-place programs.',
    image: '/images/prototypes/robotic-arm-twin.jpg',
    url: 'https://robotic-arm-twin.micepdev.com/',
  },
];
