import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  Drawer,
  Typography,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { navigation } from '../../lib/navigation';
import { HEADER_HEIGHT } from './Header';

const DRAWER_WIDTH = 288;

const sectionGradients = [
  ['#2997ff', '#5ac8fa'],
  ['#bf5af2', '#ff375f'],
  ['#30d158', '#63e6be'],
  ['#ff9f0a', '#ffd60a'],
  ['#5e5ce6', '#bf5af2'],
  ['#ff453a', '#ff9f0a'],
  ['#0a84ff', '#5e5ce6'],
  ['#64d2ff', '#30d158'],
  ['#ff375f', '#bf5af2'],
  ['#ffd60a', '#30d158'],
];

function SidebarContent() {
  const router = useRouter();
  const [openSections, setOpenSections] = useState({});

  useEffect(() => {
    for (const section of navigation) {
      for (const link of section.links) {
        if (router.asPath === link.href || router.asPath.startsWith(link.href + '/')) {
          setOpenSections((prev) => ({ ...prev, [section.title]: true }));
          break;
        }
      }
    }
  }, [router.asPath]);

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <Box sx={{ py: 2.5, px: 1.5 }}>
      {navigation.map((section, sectionIdx) => {
        const isOpen = !!openSections[section.title];
        const [gradStart, gradEnd] = sectionGradients[sectionIdx % sectionGradients.length];
        const sectionHasActive = section.links.some(
          (l) => router.asPath === l.href || router.asPath.startsWith(l.href + '/')
        );

        return (
          <Box key={section.title} sx={{ mb: 0.25 }}>
            <ListItemButton
              onClick={() => toggleSection(section.title)}
              disableRipple
              sx={{
                py: 0.875,
                px: 1.25,
                borderRadius: 1.5,
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  mr: 1.25,
                  flexShrink: 0,
                  background: `linear-gradient(135deg, ${gradStart} 0%, ${gradEnd} 100%)`,
                  boxShadow: sectionHasActive
                    ? `0 0 10px ${gradStart}80`
                    : `0 0 0 transparent`,
                  opacity: sectionHasActive ? 1 : 0.85,
                  transition: 'box-shadow 0.25s ease, opacity 0.25s ease',
                }}
              />
              <ListItemText
                primary={section.title}
                primaryTypographyProps={{
                  sx: {
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'text.primary',
                    letterSpacing: '-0.005em',
                  },
                }}
              />
              <Box
                sx={{
                  transition: 'transform 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
                  display: 'flex',
                  alignItems: 'center',
                  color: 'text.secondary',
                  opacity: 0.7,
                }}
              >
                <ExpandMore sx={{ fontSize: 16 }} />
              </Box>
            </ListItemButton>
            <Collapse in={isOpen} timeout={220} unmountOnExit>
              <List component="div" disablePadding sx={{ mt: 0.25, mb: 0.5 }}>
                {section.links.map((link) => {
                  const isActive = router.asPath === link.href;
                  return (
                    <Link key={link.href} href={link.href} passHref legacyBehavior>
                      <ListItemButton
                        component="a"
                        disableRipple
                        sx={{
                          ml: 1.25,
                          py: 0.5,
                          pl: 2.75,
                          pr: 1.25,
                          borderRadius: 1.5,
                          position: 'relative',
                          backgroundColor: isActive ? 'action.selected' : 'transparent',
                          '&:hover': {
                            backgroundColor: isActive ? 'action.selected' : 'action.hover',
                          },
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            left: 8,
                            top: '50%',
                            transform: isActive
                              ? 'translateY(-50%) scaleY(1)'
                              : 'translateY(-50%) scaleY(0.4)',
                            width: 3,
                            height: 16,
                            borderRadius: 999,
                            background: isActive
                              ? `linear-gradient(180deg, ${gradStart} 0%, ${gradEnd} 100%)`
                              : 'transparent',
                            opacity: isActive ? 1 : 0,
                            boxShadow: isActive ? `0 0 8px ${gradStart}80` : 'none',
                            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                          },
                        }}
                      >
                        <ListItemText
                          primary={link.title}
                          primaryTypographyProps={{
                            sx: {
                              fontSize: '0.8125rem',
                              color: isActive ? 'text.primary' : 'text.secondary',
                              fontWeight: isActive ? 500 : 400,
                              letterSpacing: '-0.003em',
                              transition: 'color 0.15s ease',
                            },
                          }}
                        />
                      </ListItemButton>
                    </Link>
                  );
                })}
              </List>
            </Collapse>
          </Box>
        );
      })}

      <Box sx={{ mt: 4, pt: 3, px: 1.25, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography
          sx={{
            fontSize: '0.6875rem',
            color: 'text.disabled',
            letterSpacing: '0.02em',
          }}
        >
          AuthScape Developer Documentation
        </Typography>
      </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  const sidebarInner = (
    <Box
      sx={{
        width: DRAWER_WIDTH,
        height: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      <SidebarContent />
    </Box>
  );

  return (
    <>
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            top: `${HEADER_HEIGHT}px`,
            height: `calc(100% - ${HEADER_HEIGHT}px)`,
            backgroundColor: 'background.default',
            backgroundImage: 'none',
            borderRight: '1px solid',
            borderColor: 'divider',
          },
        }}
      >
        {sidebarInner}
      </Drawer>

      <Box
        component="nav"
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'fixed',
          left: 0,
          top: `${HEADER_HEIGHT}px`,
          width: DRAWER_WIDTH,
          height: `calc(100vh - ${HEADER_HEIGHT}px)`,
          overflowY: 'auto',
          borderRight: '1px solid',
          borderColor: 'divider',
          backgroundColor: (theme) =>
            theme.palette.mode === 'dark'
              ? 'rgba(29, 29, 31, 0.6)'
              : 'rgba(255, 255, 255, 0.6)',
          backdropFilter: 'saturate(180%) blur(20px)',
          WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          zIndex: 2,
        }}
      >
        <SidebarContent />
      </Box>
    </>
  );
}

export { DRAWER_WIDTH };
