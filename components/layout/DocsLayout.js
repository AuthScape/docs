import { useState } from 'react';
import { Box, Typography } from '@mui/material';
import Header, { HEADER_HEIGHT } from './Header';
import Sidebar, { DRAWER_WIDTH } from './Sidebar';
import TableOfContents, { TOC_WIDTH } from './TableOfContents';

export default function DocsLayout({ children, frontMatter = {}, headings = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: 'background.default',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          backgroundImage: (theme) =>
            theme.palette.mode === 'dark'
              ? `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(41,151,255,0.10), transparent 60%),
                 radial-gradient(ellipse 60% 40% at 90% 10%, rgba(191,90,242,0.08), transparent 60%),
                 radial-gradient(ellipse 50% 40% at 10% 15%, rgba(48,209,88,0.05), transparent 60%)`
              : `radial-gradient(ellipse 80% 50% at 50% -10%, rgba(0,113,227,0.07), transparent 60%),
                 radial-gradient(ellipse 60% 40% at 90% 10%, rgba(175,82,222,0.05), transparent 60%),
                 radial-gradient(ellipse 50% 40% at 10% 15%, rgba(48,209,88,0.04), transparent 60%)`,
        },
      }}
    >
      <Header onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: { xs: 0, md: `${DRAWER_WIDTH}px` },
          mr: { xs: 0, lg: `${TOC_WIDTH}px` },
          pt: `${HEADER_HEIGHT}px`,
          minHeight: '100vh',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            maxWidth: 760,
            mx: 'auto',
            px: { xs: 3, sm: 5, md: 6, lg: 7 },
            py: { xs: 5, md: 8 },
          }}
        >
          {(frontMatter.section || frontMatter.title || frontMatter.description) && (
            <Box sx={{ mb: { xs: 5, md: 7 } }}>
              {frontMatter.section && (
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.75,
                    px: 1.25,
                    py: 0.375,
                    mb: 2,
                    borderRadius: 999,
                    border: '1px solid',
                    borderColor: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'rgba(41,151,255,0.3)'
                        : 'rgba(0,102,204,0.3)',
                    background: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'linear-gradient(135deg, rgba(41,151,255,0.12), rgba(191,90,242,0.12))'
                        : 'linear-gradient(135deg, rgba(0,102,204,0.08), rgba(175,82,222,0.08))',
                  }}
                >
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background:
                        'linear-gradient(135deg, #2997ff 0%, #bf5af2 100%)',
                      boxShadow: '0 0 8px rgba(41,151,255,0.6)',
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      color: (theme) =>
                        theme.palette.mode === 'dark' ? '#5ac8fa' : '#0066cc',
                    }}
                  >
                    {frontMatter.section}
                  </Typography>
                </Box>
              )}
              {frontMatter.title && (
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    mb: frontMatter.description ? 2.5 : 0,
                    letterSpacing: '-0.028em',
                    background: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'linear-gradient(180deg, #ffffff 0%, #c7c7cc 100%)'
                        : 'linear-gradient(180deg, #1d1d1f 0%, #424245 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {frontMatter.title}
                </Typography>
              )}
              {frontMatter.description && (
                <Typography
                  sx={{
                    fontSize: '1.1875rem',
                    lineHeight: 1.45,
                    color: (theme) =>
                      theme.palette.mode === 'dark' ? '#e5e5e7' : '#424245',
                    letterSpacing: '-0.012em',
                    fontWeight: 400,
                  }}
                >
                  {frontMatter.description}
                </Typography>
              )}
            </Box>
          )}
          <Box className="mdx-content">{children}</Box>
        </Box>
      </Box>

      <TableOfContents headings={headings} />
    </Box>
  );
}
