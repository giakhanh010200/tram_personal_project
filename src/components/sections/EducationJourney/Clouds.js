// Mây xốp vẽ bằng SVG (nhiễu fractal làm rìa tơi), trình duyệt chỉ dựng ảnh một lần
const cloud = (seed) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
  <filter id="f" x="-30%" y="-40%" width="160%" height="180%">
    <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="6" seed="${seed}"/>
    <feDisplacementMap in="SourceGraphic" scale="150" xChannelSelector="R" yChannelSelector="G"/>
    <feGaussianBlur stdDeviation="7"/>
  </filter>
  <linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="90" x2="0" y2="310">
    <stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe4ee"/>
  </linearGradient>
  <g filter="url(#f)" fill="url(#g)">
    <ellipse cx="400" cy="250" rx="260" ry="55"/>
    <circle cx="300" cy="215" r="75"/><circle cx="420" cy="180" r="100"/><circle cx="525" cy="225" r="68"/>
  </g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

export const CLOUD_IMAGES = [cloud(3), cloud(11), cloud(27)];

// [trên %, rộng px, thời gian trôi hết màn hình s, độ rõ]
export const SKY = [
  [3, 560, 70, 0.95], [14, 380, 95, 0.75], [27, 720, 120, 0.9], [44, 460, 80, 0.85],
  [58, 640, 105, 0.8], [72, 420, 90, 0.9], [86, 700, 130, 0.85]
];