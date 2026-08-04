// src/components/WebsiteFooter.jsx
import Wave from 'react-wavify';
import { useTheme } from '../context/ThemeContext.jsx';

function WebsiteFooter() {
  const { waveColor } = useTheme();

  return (
    <footer style={{ lineHeight: 0 }}>
      <Wave
        fill={waveColor}
        paused={false}
        options={{ height: 20, amplitude: 25, speed: 0.15, points: 4 }}
        style={{
          width: '100%',
          height: '120px',
          display: 'block',
          transition: 'fill 0.4s ease', // Smooth transition when color changes
        }}
      />
    </footer>
  );
}

export default WebsiteFooter;