import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, CssBaseline } from '@mui/material';

type ThemeMode = 'light' | 'dark';

interface ThemeContextType {
  mode: ThemeMode;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('sitegen-theme-mode');
    return (saved as ThemeMode) || 'light';
  });

  useEffect(() => {
    localStorage.setItem('sitegen-theme-mode', mode);
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const theme = useMemo(() => {
    const isDark = mode === 'dark';
    
    return createTheme({
      palette: { 
        mode,
        primary: { main: '#4f46e5', light: '#818cf8', dark: '#3730a3' }, 
        secondary: { main: '#ec4899', light: '#f472b6', dark: '#be185d' },
        background: { 
          default: isDark ? '#020617' : '#f8fafc', // Very deep slate for dark, light blue-grey for light
          paper: isDark ? '#0f172a' : '#ffffff' 
        },
        text: { 
          primary: isDark ? '#f8fafc' : '#0f172a', 
          secondary: isDark ? '#94a3b8' : '#475569' 
        },
        divider: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
      },
      typography: { 
        fontFamily: '"Inter", "Roboto", "Helvetica Neue", sans-serif',
        h1: { fontWeight: 900, letterSpacing: '-0.04em' },
        h2: { fontWeight: 800, letterSpacing: '-0.025em' },
        h3: { fontWeight: 800, letterSpacing: '-0.02em' },
        h4: { fontWeight: 800, letterSpacing: '-0.02em' },
        h5: { fontWeight: 700, letterSpacing: '-0.01em' },
        h6: { fontWeight: 600 },
        button: { textTransform: 'none', fontWeight: 600 },
      },
      shape: { borderRadius: 12 },
      components: {
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              padding: '8px 16px',
              boxShadow: 'none',
            },
            contained: {
              backgroundImage: 'linear-gradient(to right, #4f46e5, #6366f1)',
              color: '#ffffff',
            }
          },
        },
        MuiCard: {
          styleOverrides: {
            root: {
              boxShadow: isDark 
                ? '0 4px 6px -1px rgba(0,0,0,0.3), 0 2px 4px -2px rgba(0,0,0,0.3)'
                : '0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -2px rgba(0,0,0,0.02)',
              border: '1px solid',
              borderColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
              transition: 'all 0.3s ease-in-out',
            },
          },
        },
        MuiTextField: {
          styleOverrides: {
            root: {
              '& .MuiOutlinedInput-root': {
                borderRadius: 8,
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                transition: 'all 0.2s ease-in-out',
                '&:hover': { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9' },
                '&.Mui-focused': { 
                  backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#ffffff', 
                  boxShadow: '0 0 0 2px rgba(79, 70, 229, 0.2)' 
                },
              },
            },
          },
        },
      },
    });
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useThemeMode must be used within a ThemeProvider');
  }
  return context;
}
