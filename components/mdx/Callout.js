import { Box, Typography } from '@mui/material';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined';
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined';
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined';

const calloutStyles = {
  info: {
    icon: InfoOutlinedIcon,
    color: '#2997ff',
    colorEnd: '#5ac8fa',
    label: 'Note',
  },
  warning: {
    icon: WarningAmberOutlinedIcon,
    color: '#ff9f0a',
    colorEnd: '#ffd60a',
    label: 'Warning',
  },
  error: {
    icon: ErrorOutlineOutlinedIcon,
    color: '#ff453a',
    colorEnd: '#ff6961',
    label: 'Important',
  },
  success: {
    icon: CheckCircleOutlineOutlinedIcon,
    color: '#30d158',
    colorEnd: '#63e6be',
    label: 'Success',
  },
  tip: {
    icon: LightbulbOutlinedIcon,
    color: '#bf5af2',
    colorEnd: '#da8fff',
    label: 'Tip',
  },
};

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
};

export default function Callout({ type = 'info', title, children }) {
  const style = calloutStyles[type] || calloutStyles.info;
  const Icon = style.icon;
  const rgb = hexToRgb(style.color);
  const rgbEnd = hexToRgb(style.colorEnd);

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        gap: 2,
        px: 2.5,
        py: 2,
        my: 3,
        borderRadius: 3,
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? `linear-gradient(135deg, rgba(${rgb}, 0.10) 0%, rgba(${rgbEnd}, 0.04) 100%)`
            : `linear-gradient(135deg, rgba(${rgb}, 0.07) 0%, rgba(${rgbEnd}, 0.03) 100%)`,
        border: '1px solid',
        borderColor: (theme) =>
          theme.palette.mode === 'dark'
            ? `rgba(${rgb}, 0.28)`
            : `rgba(${rgb}, 0.22)`,
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          inset: 0,
          left: 0,
          width: 3,
          background: `linear-gradient(180deg, ${style.color} 0%, ${style.colorEnd} 100%)`,
        },
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: 28,
          height: 28,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mt: '1px',
          background: (theme) =>
            theme.palette.mode === 'dark'
              ? `linear-gradient(135deg, rgba(${rgb}, 0.25), rgba(${rgbEnd}, 0.15))`
              : `linear-gradient(135deg, rgba(${rgb}, 0.18), rgba(${rgbEnd}, 0.10))`,
          boxShadow: `0 0 12px rgba(${rgb}, 0.25)`,
        }}
      >
        <Icon sx={{ color: style.color, fontSize: 17 }} />
      </Box>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: style.color,
            letterSpacing: '-0.003em',
            mb: 0.5,
          }}
        >
          {title || style.label}
        </Typography>
        <Box
          sx={{
            fontSize: '0.9375rem',
            lineHeight: 1.55,
            color: 'text.primary',
            letterSpacing: '-0.002em',
            '& p': { m: 0 },
            '& p + p': { mt: 1 },
            '& code': { fontSize: '0.85em' },
            '& a': { color: style.color },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
