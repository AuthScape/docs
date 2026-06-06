import { Box, Typography, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import { useEffect, useState } from 'react';
import { HEADER_HEIGHT } from './Header';

const TOC_WIDTH = 248;

export default function TableOfContents({ headings = [] }) {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-88px 0px -80% 0px',
        threshold: 0,
      }
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <Box
      component="aside"
      sx={{
        display: { xs: 'none', lg: 'block' },
        position: 'fixed',
        right: 0,
        top: `${HEADER_HEIGHT}px`,
        width: TOC_WIDTH,
        height: `calc(100vh - ${HEADER_HEIGHT}px)`,
        overflowY: 'auto',
        py: 4,
        px: 2.5,
        backgroundColor: 'transparent',
      }}
    >
      <Typography
        sx={{
          fontSize: '0.75rem',
          fontWeight: 600,
          color: 'text.secondary',
          letterSpacing: '0.02em',
          mb: 1.5,
          px: 1.25,
        }}
      >
        On this page
      </Typography>
      <List dense sx={{ p: 0 }}>
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <ListItem key={heading.id} disablePadding>
              <ListItemButton
                component="a"
                href={`#${heading.id}`}
                disableRipple
                sx={{
                  pl: heading.level === 3 ? 3 : 1.75,
                  pr: 1.25,
                  py: 0.5,
                  borderRadius: 1.5,
                  position: 'relative',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    left: heading.level === 3 ? 18 : 6,
                    top: '50%',
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    transform: 'translateY(-50%)',
                    background: isActive
                      ? 'linear-gradient(135deg, #2997ff 0%, #bf5af2 100%)'
                      : 'transparent',
                    boxShadow: isActive ? '0 0 6px rgba(41,151,255,0.6)' : 'none',
                    transition: 'all 0.2s ease',
                  },
                }}
              >
                <ListItemText
                  primary={heading.text}
                  primaryTypographyProps={{
                    sx: {
                      fontSize: '0.8125rem',
                      lineHeight: 1.5,
                      color: isActive ? 'text.primary' : 'text.secondary',
                      fontWeight: isActive ? 500 : 400,
                      letterSpacing: '-0.002em',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      transition: 'color 0.15s ease',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}

export { TOC_WIDTH };
