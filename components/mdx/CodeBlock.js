import { useState, useCallback } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useTheme } from '../../contexts/ThemeContext';

const languageMeta = {
  js: { label: 'JavaScript', color: '#f7df1e' },
  jsx: { label: 'JSX', color: '#61dafb' },
  ts: { label: 'TypeScript', color: '#3178c6' },
  tsx: { label: 'TSX', color: '#3178c6' },
  json: { label: 'JSON', color: '#8e8e93' },
  bash: { label: 'Shell', color: '#30d158' },
  sh: { label: 'Shell', color: '#30d158' },
  zsh: { label: 'Shell', color: '#30d158' },
  shell: { label: 'Shell', color: '#30d158' },
  powershell: { label: 'PowerShell', color: '#0a84ff' },
  ps1: { label: 'PowerShell', color: '#0a84ff' },
  cs: { label: 'C#', color: '#9b4f96' },
  csharp: { label: 'C#', color: '#9b4f96' },
  py: { label: 'Python', color: '#3776ab' },
  python: { label: 'Python', color: '#3776ab' },
  go: { label: 'Go', color: '#00add8' },
  rust: { label: 'Rust', color: '#dea584' },
  rs: { label: 'Rust', color: '#dea584' },
  yaml: { label: 'YAML', color: '#ff9f0a' },
  yml: { label: 'YAML', color: '#ff9f0a' },
  xml: { label: 'XML', color: '#ff6961' },
  html: { label: 'HTML', color: '#e34c26' },
  css: { label: 'CSS', color: '#2997ff' },
  sql: { label: 'SQL', color: '#bf5af2' },
  text: { label: 'Text', color: '#8e8e93' },
};

export default function CodeBlock({ children, className, title, showLineNumbers = false }) {
  const { mode } = useTheme();
  const [copied, setCopied] = useState(false);

  const language = (className?.replace(/language-/, '') || 'text').toLowerCase();
  const code = typeof children === 'string' ? children.trim() : '';
  const meta = languageMeta[language] || { label: language.toUpperCase(), color: '#8e8e93' };
  const label = title || meta.label;

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [code]);

  const blockBg = mode === 'dark' ? '#161618' : '#fafafc';
  const headerBg = mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)';

  return (
    <Box
      sx={{
        position: 'relative',
        my: 3,
        borderRadius: 2.5,
        overflow: 'hidden',
        border: '1px solid',
        borderColor: 'divider',
        backgroundColor: blockBg,
        boxShadow: (theme) =>
          theme.palette.mode === 'dark'
            ? '0 1px 0 rgba(255,255,255,0.04) inset, 0 8px 24px rgba(0,0,0,0.25)'
            : '0 1px 0 rgba(255,255,255,1) inset, 0 4px 16px rgba(0,0,0,0.04)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pl: 2,
          pr: 1,
          py: 0.875,
          borderBottom: '1px solid',
          borderColor: 'divider',
          backgroundColor: headerBg,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Box sx={{ display: 'flex', gap: 0.625 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ff5f56', opacity: 0.85 }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#ffbd2e', opacity: 0.85 }} />
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#27c93f', opacity: 0.85 }} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.625, ml: 0.5 }}>
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: meta.color,
                boxShadow: `0 0 6px ${meta.color}80`,
              }}
            />
            <Typography
              sx={{
                fontSize: '0.75rem',
                fontWeight: 500,
                color: 'text.secondary',
                letterSpacing: '-0.002em',
              }}
            >
              {label}
            </Typography>
          </Box>
        </Box>
        <Tooltip title={copied ? 'Copied' : 'Copy'} placement="left" arrow>
          <IconButton
            size="small"
            onClick={handleCopy}
            disableRipple
            sx={{
              width: 28,
              height: 28,
              color: copied ? '#30d158' : 'text.secondary',
              transition: 'all 0.2s ease',
              '&:hover': {
                color: 'text.primary',
                backgroundColor: 'action.hover',
              },
            }}
          >
            {copied ? (
              <CheckRoundedIcon sx={{ fontSize: 15 }} />
            ) : (
              <ContentCopyRoundedIcon sx={{ fontSize: 14 }} />
            )}
          </IconButton>
        </Tooltip>
      </Box>
      <Highlight
        theme={mode === 'dark' ? themes.nightOwl : themes.github}
        code={code}
        language={language}
      >
        {({ className: highlightClass, style, tokens, getLineProps, getTokenProps }) => (
          <Box
            component="pre"
            className={highlightClass}
            sx={{
              ...style,
              m: 0,
              px: 2.5,
              py: 2,
              overflow: 'auto',
              fontSize: '0.875rem',
              lineHeight: 1.65,
              fontFamily:
                '"SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace',
              backgroundColor: 'transparent !important',
              tabSize: 2,
            }}
          >
            {tokens.map((line, i) => (
              <Box
                key={i}
                {...getLineProps({ line })}
                sx={{ display: 'table-row', minHeight: '1.65em' }}
              >
                {showLineNumbers && (
                  <Box
                    component="span"
                    sx={{
                      display: 'table-cell',
                      pr: 2,
                      color: 'text.disabled',
                      userSelect: 'none',
                      textAlign: 'right',
                      width: '2.5em',
                      fontSize: '0.8125rem',
                    }}
                  >
                    {i + 1}
                  </Box>
                )}
                <Box component="span" sx={{ display: 'table-cell' }}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </Highlight>
    </Box>
  );
}
