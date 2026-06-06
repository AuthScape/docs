import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  useMediaQuery,
  useTheme as useMuiTheme,
} from '@mui/material';
import {
  DarkModeOutlined,
  LightModeOutlined,
  Menu as MenuIcon,
  GitHub,
} from '@mui/icons-material';
import { useTheme } from '../../contexts/ThemeContext';
import Link from 'next/link';

export const HEADER_HEIGHT = 56;

export default function Header({ onMenuClick }) {
  const { mode, toggleTheme } = useTheme();
  const muiTheme = useMuiTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));

  const surface =
    mode === 'dark'
      ? 'rgba(29, 29, 31, 0.72)'
      : 'rgba(255, 255, 255, 0.72)';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        height: HEADER_HEIGHT,
        backgroundColor: surface,
        backdropFilter: 'saturate(180%) blur(20px)',
        WebkitBackdropFilter: 'saturate(180%) blur(20px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: HEADER_HEIGHT,
          height: HEADER_HEIGHT,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {isMobile && (
          <IconButton
            edge="start"
            aria-label="menu"
            onClick={onMenuClick}
            sx={{
              mr: 1.5,
              color: 'text.primary',
              width: 36,
              height: 36,
            }}
          >
            <MenuIcon sx={{ fontSize: 22 }} />
          </IconButton>
        )}

        <Link href="/" passHref legacyBehavior>
          <Box
            component="a"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
              '&:hover': { opacity: 0.85 },
            }}
          >
            <Box
              sx={{
                width: 22,
                height: 22,
                borderRadius: 1.25,
                background: 'linear-gradient(135deg, #2997ff 0%, #bf5af2 50%, #ff375f 100%)',
                boxShadow: '0 2px 8px rgba(41,151,255,0.35), 0 0 0 0.5px rgba(255,255,255,0.1) inset',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
            >
              A
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.875 }}>
              <Typography
                component="span"
                sx={{
                  fontSize: '1.0625rem',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                AuthScape
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: '1.0625rem',
                  fontWeight: 400,
                  color: 'text.secondary',
                  letterSpacing: '-0.01em',
                  display: { xs: 'none', sm: 'inline' },
                }}
              >
                Developer
              </Typography>
            </Box>
          </Box>
        </Link>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <IconButton
            onClick={toggleTheme}
            aria-label="Toggle theme"
            sx={{
              width: 36,
              height: 36,
              color: 'text.secondary',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: 'action.hover',
              },
            }}
          >
            {mode === 'dark' ? (
              <LightModeOutlined sx={{ fontSize: 20 }} />
            ) : (
              <DarkModeOutlined sx={{ fontSize: 20 }} />
            )}
          </IconButton>

          <IconButton
            component="a"
            href="https://github.com/authscape"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            sx={{
              width: 36,
              height: 36,
              color: 'text.secondary',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: 'action.hover',
              },
            }}
          >
            <GitHub sx={{ fontSize: 19 }} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
