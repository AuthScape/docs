import { createTheme } from '@mui/material/styles';

const systemFontStack = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"SF Pro Display"',
  '"SF Pro Text"',
  '"Inter"',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  'sans-serif',
].join(',');

const monoFontStack = [
  '"SF Mono"',
  '"JetBrains Mono"',
  '"Menlo"',
  '"Monaco"',
  '"Consolas"',
  '"Liberation Mono"',
  '"Courier New"',
  'monospace',
].join(',');

export const createDocsTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      ...(mode === 'dark'
        ? {
            primary: { main: '#ffffff', light: '#ffffff', dark: '#e5e5e5', contrastText: '#1d1d1f' },
            secondary: { main: '#aeaeb2', light: '#c7c7cc', dark: '#8e8e93' },
            accent: { main: '#2997ff', light: '#5ac8fa', dark: '#0a84ff' },
            background: { default: '#1d1d1f', paper: '#252527', elevated: '#2c2c2e' },
            text: { primary: '#f5f5f7', secondary: '#c7c7cc', disabled: '#8e8e93' },
            divider: 'rgba(255, 255, 255, 0.12)',
            action: {
              hover: 'rgba(255, 255, 255, 0.06)',
              selected: 'rgba(255, 255, 255, 0.1)',
              disabled: 'rgba(255, 255, 255, 0.3)',
              focus: 'rgba(255, 255, 255, 0.14)',
            },
          }
        : {
            primary: { main: '#1d1d1f', light: '#424245', dark: '#000000', contrastText: '#ffffff' },
            secondary: { main: '#6e6e73', light: '#86868b', dark: '#515154' },
            accent: { main: '#0066cc', light: '#0071e3', dark: '#004999' },
            background: { default: '#ffffff', paper: '#fbfbfd', elevated: '#f5f5f7' },
            text: { primary: '#1d1d1f', secondary: '#6e6e73', disabled: '#86868b' },
            divider: 'rgba(0, 0, 0, 0.08)',
            action: {
              hover: 'rgba(0, 0, 0, 0.03)',
              selected: 'rgba(0, 0, 0, 0.05)',
              disabled: 'rgba(0, 0, 0, 0.26)',
              focus: 'rgba(0, 0, 0, 0.08)',
            },
          }),
    },
    typography: {
      fontFamily: systemFontStack,
      h1: {
        fontSize: 'clamp(2.25rem, 4vw, 3rem)',
        fontWeight: 600,
        lineHeight: 1.08,
        letterSpacing: '-0.022em',
      },
      h2: {
        fontSize: 'clamp(1.625rem, 2.5vw, 2rem)',
        fontWeight: 600,
        lineHeight: 1.15,
        letterSpacing: '-0.018em',
      },
      h3: {
        fontSize: '1.375rem',
        fontWeight: 600,
        lineHeight: 1.25,
        letterSpacing: '-0.012em',
      },
      h4: {
        fontSize: '1.125rem',
        fontWeight: 600,
        lineHeight: 1.35,
        letterSpacing: '-0.008em',
      },
      h5: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.4,
        letterSpacing: '-0.004em',
      },
      h6: {
        fontSize: '0.9375rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      subtitle1: {
        fontSize: '1.0625rem',
        fontWeight: 400,
        lineHeight: 1.5,
        letterSpacing: '-0.005em',
      },
      body1: {
        fontSize: '1.0625rem',
        fontWeight: 400,
        lineHeight: 1.6,
        letterSpacing: '-0.003em',
      },
      body2: {
        fontSize: '0.9375rem',
        lineHeight: 1.55,
        letterSpacing: '-0.002em',
      },
      caption: {
        fontSize: '0.8125rem',
        letterSpacing: 0,
      },
      overline: {
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
      },
      button: {
        fontWeight: 500,
        letterSpacing: '-0.002em',
        textTransform: 'none',
      },
    },
    shape: {
      borderRadius: 12,
    },
    shadows: [
      'none',
      mode === 'dark'
        ? '0 1px 2px rgba(0,0,0,0.4)'
        : '0 1px 2px rgba(0,0,0,0.04)',
      mode === 'dark'
        ? '0 2px 8px rgba(0,0,0,0.5)'
        : '0 2px 8px rgba(0,0,0,0.06)',
      mode === 'dark'
        ? '0 4px 16px rgba(0,0,0,0.6)'
        : '0 4px 16px rgba(0,0,0,0.08)',
      ...Array(21).fill(
        mode === 'dark'
          ? '0 12px 40px rgba(0,0,0,0.7)'
          : '0 12px 40px rgba(0,0,0,0.12)'
      ),
    ],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          '@font-face': {
            fontDisplay: 'swap',
          },
          html: {
            scrollBehavior: 'smooth',
            scrollPaddingTop: '88px',
            WebkitFontSmoothing: 'antialiased',
            MozOsxFontSmoothing: 'grayscale',
            textRendering: 'optimizeLegibility',
          },
          body: {
            fontFeatureSettings: '"ss01", "cv11"',
          },
          code: {
            fontFamily: monoFontStack,
            fontSize: '0.875em',
            padding: '0.15em 0.4em',
            borderRadius: 6,
            backgroundColor: mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            color: mode === 'dark' ? '#f5f5f7' : '#1d1d1f',
            fontWeight: 500,
          },
          pre: {
            fontFamily: monoFontStack,
          },
          '::selection': {
            backgroundColor: mode === 'dark' ? 'rgba(41, 151, 255, 0.35)' : 'rgba(0, 102, 204, 0.18)',
          },
          '::-webkit-scrollbar': {
            width: 10,
            height: 10,
          },
          '::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '::-webkit-scrollbar-thumb': {
            background: mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.15)',
            borderRadius: 999,
            border: '2px solid transparent',
            backgroundClip: 'padding-box',
          },
          '::-webkit-scrollbar-thumb:hover': {
            background: mode === 'dark' ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.25)',
            backgroundClip: 'padding-box',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 500,
            borderRadius: 980,
            padding: '8px 20px',
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
            borderRadius: 10,
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            transition: 'all 0.18s cubic-bezier(0.4, 0, 0.2, 1)',
          },
        },
      },
      MuiDivider: {
        styleOverrides: {
          root: {
            borderColor: mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
