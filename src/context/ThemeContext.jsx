// src/context/ThemeContext.jsx
import React, { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

// Helper to check brightness and calculate contrasting wave color
export const getContrastingColor = (rgbString) => {
  if (!rgbString) return '#3c9bf9';

  // Extract RGB values from string like "rgb(255, 99, 71)"
  const rgbValues = rgbString.match(/\d+/g);
  if (!rgbValues || rgbValues.length < 3) return '#1a1a1a';

  const [r, g, b] = rgbValues.map(Number);

  // Calculate relative luminance / perceptual brightness (0 to 255)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  // If background is bright, return dark contrast wave; if dark, return light/vibrant wave
  return brightness > 150 ? '#0f172a' : '#f8fafc';
};

export const ThemeProvider = ({ children }) => {
  const [waveColor, setWaveColor] = useState('#3c9bf9');

  return (
    <ThemeContext.Provider value={{ waveColor, setWaveColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);