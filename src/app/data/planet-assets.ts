// SVG strings for each celestial body
// Using simple SVG shapes to create infographic-style planets

export const PLANET_SVGS: { [key: string]: string } = {
  sun: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
          <stop offset="0%" stop-color="#FFF700" />
          <stop offset="70%" stop-color="#FF8C00" />
          <stop offset="100%" stop-color="#FF4500" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#sunGrad)" filter="url(#glow)" />
      <circle cx="50" cy="50" r="40" fill="rgba(255,255,255,0.2)" opacity="0.5">
        <animate attributeName="r" values="40;42;40" dur="3s" repeatCount="indefinite" />
      </circle>
    </svg>
  `,

  mercury: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="mercuryGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#E0E0E0" />
          <stop offset="100%" stop-color="#616161" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#mercuryGrad)" />
      <!-- Craters -->
      <circle cx="30" cy="30" r="8" fill="#555" opacity="0.2" />
      <circle cx="70" cy="60" r="5" fill="#555" opacity="0.2" />
      <circle cx="50" cy="80" r="10" fill="#555" opacity="0.1" />
      <circle cx="20" cy="70" r="3" fill="#555" opacity="0.3" />
    </svg>
  `,

  venus: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="venusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F5DEB3" />
          <stop offset="100%" stop-color="#D2691E" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#venusGrad)" />
      <!-- Atmosphere bands -->
      <path d="M10,30 Q50,50 90,30" stroke="#CD853F" stroke-width="8" fill="none" opacity="0.3" />
      <path d="M10,70 Q50,50 90,70" stroke="#8B4513" stroke-width="8" fill="none" opacity="0.3" />
    </svg>
  `,

  earth: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="earthOcean" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4facfe" />
          <stop offset="100%" stop-color="#00f2fe" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="#1E90FF" />
      <!-- Continents -->
      <path d="M30,30 Q40,10 60,30 T80,50 T60,80 T30,60 Z" fill="#32CD32" opacity="0.8" />
      <path d="M70,20 Q80,20 85,30" fill="#32CD32" opacity="0.8" />
      <!-- Clouds -->
      <path d="M20,40 Q40,30 60,40" stroke="white" stroke-width="4" fill="none" opacity="0.6" />
      <path d="M40,70 Q60,80 80,70" stroke="white" stroke-width="3" fill="none" opacity="0.5" />
    </svg>
  `,

  mars: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="marsGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#FF6347" />
          <stop offset="100%" stop-color="#8B0000" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#marsGrad)" />
      <!-- Polar Cap -->
      <path d="M30,10 Q50,20 70,10" fill="#FFF" opacity="0.7" />
      <!-- Terrain -->
      <path d="M20,60 Q50,50 80,70" stroke="#600" stroke-width="5" fill="none" opacity="0.3" />
    </svg>
  `,

  jupiter: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="jupiterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#D2B48C" />
          <stop offset="20%" stop-color="#8B4513" />
          <stop offset="40%" stop-color="#F4A460" />
          <stop offset="60%" stop-color="#DEB887" />
          <stop offset="80%" stop-color="#8B4513" />
          <stop offset="100%" stop-color="#D2B48C" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#jupiterGrad)" />
      <!-- Great Red Spot -->
      <ellipse cx="70" cy="65" rx="12" ry="8" fill="#CD5C5C" opacity="0.8" />
    </svg>
  `,

  saturn: `
    <svg viewBox="0 0 150 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Rings (Back) -->
      <ellipse cx="75" cy="50" rx="70" ry="20" fill="none" stroke="#D2B48C" stroke-width="10" opacity="0.6" />
      
      <!-- Planet -->
      <circle cx="75" cy="50" r="35" fill="#F0E68C" />
      <path d="M45,40 Q75,45 105,40" stroke="#BDB76B" stroke-width="2" fill="none" opacity="0.5" />
      
      <!-- Rings (Front) -->
      <path d="M5,50 A70,20 0 0,0 145,50" fill="none" stroke="#D2B48C" stroke-width="10" opacity="0.8" />
    </svg>
  `,

  uranus: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="uranusGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#E0FFFF" />
          <stop offset="100%" stop-color="#00CED1" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#uranusGrad)" />
      <!-- Vertical Ring hint (since it rotates on side) -->
      <ellipse cx="50" cy="50" rx="10" ry="48" fill="none" stroke="#FFF" stroke-width="1" opacity="0.3" />
    </svg>
  `,

  neptune: `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="neptuneGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stop-color="#4169E1" />
          <stop offset="100%" stop-color="#000080" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="48" fill="url(#neptuneGrad)" />
      <!-- Storm spot -->
      <ellipse cx="30" cy="40" rx="8" ry="5" fill="#00008B" opacity="0.5" />
      <path d="M20,70 Q50,80 80,70" stroke="#FFF" stroke-width="2" fill="none" opacity="0.2" />
    </svg>
  `
};

export const PLANET_IMAGE_POSITIONS: { [key: string]: { x: string, y: string } } = {
  sun: { x: '0%', y: '0%' },
  mercury: { x: '20%', y: '0%' },
  venus: { x: '40%', y: '0%' },
  earth: { x: '60%', y: '0%' },
  mars: { x: '100%', y: '0%' }, // Reddish one
  jupiter: { x: '0%', y: '100%' },
  saturn: { x: '20%', y: '100%' },
  uranus: { x: '40%', y: '100%' },
  neptune: { x: '60%', y: '100%' }
};
