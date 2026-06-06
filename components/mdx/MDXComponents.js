import { Typography, Box, Divider, Link as MuiLink } from '@mui/material';
import Link from 'next/link';
import CodeBlock from './CodeBlock';
import CodePlayground from './CodePlayground';
import Callout from './Callout';
import FlowTemplateGenerator from './FlowTemplateGenerator';

const MDXComponents = {
  h1: (props) => (
    <Typography
      variant="h1"
      component="h1"
      sx={{
        mt: 6,
        mb: 2.5,
        letterSpacing: '-0.025em',
      }}
      {...props}
    />
  ),
  h2: (props) => (
    <Typography
      variant="h2"
      component="h2"
      sx={{
        mt: 7,
        mb: 2,
        pt: 0,
        pl: 2,
        position: 'relative',
        letterSpacing: '-0.02em',
        scrollMarginTop: '88px',
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: '0.18em',
          bottom: '0.18em',
          width: 4,
          borderRadius: 999,
          background: 'linear-gradient(180deg, #2997ff 0%, #bf5af2 100%)',
          boxShadow: '0 0 12px rgba(41,151,255,0.4)',
        },
      }}
      {...props}
    />
  ),
  h3: (props) => (
    <Typography
      variant="h3"
      component="h3"
      sx={{
        mt: 5,
        mb: 1.5,
        pl: 1.75,
        position: 'relative',
        letterSpacing: '-0.012em',
        scrollMarginTop: '88px',
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: '0.3em',
          bottom: '0.3em',
          width: 3,
          borderRadius: 999,
          background: (theme) =>
            theme.palette.mode === 'dark'
              ? 'rgba(255,255,255,0.2)'
              : 'rgba(0,0,0,0.15)',
        },
      }}
      {...props}
    />
  ),
  h4: (props) => (
    <Typography
      variant="h4"
      component="h4"
      sx={{
        mt: 4,
        mb: 1.25,
        letterSpacing: '-0.008em',
        scrollMarginTop: '88px',
      }}
      {...props}
    />
  ),

  p: (props) => (
    <Typography
      component="p"
      sx={{
        mb: 2.25,
        fontSize: '1.0625rem',
        lineHeight: 1.6,
        letterSpacing: '-0.003em',
        color: 'text.primary',
      }}
      {...props}
    />
  ),

  ul: (props) => (
    <Box
      component="ul"
      sx={{
        pl: 0,
        mb: 2.5,
        listStyle: 'none',
        '& > li': {
          position: 'relative',
          pl: 3,
        },
        '& > li::before': {
          content: '""',
          position: 'absolute',
          left: '0.5rem',
          top: '0.7em',
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #2997ff 0%, #bf5af2 100%)',
          boxShadow: '0 0 6px rgba(41,151,255,0.4)',
        },
      }}
      {...props}
    />
  ),
  ol: (props) => (
    <Box
      component="ol"
      sx={{
        pl: 0,
        mb: 2.5,
        listStyle: 'none',
        counterReset: 'step-counter',
        '& > li': {
          position: 'relative',
          pl: 4,
          counterIncrement: 'step-counter',
        },
        '& > li::before': {
          content: 'counter(step-counter)',
          position: 'absolute',
          left: 0,
          top: '0.15em',
          width: 22,
          height: 22,
          borderRadius: '50%',
          fontSize: '0.75rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          background: 'linear-gradient(135deg, #2997ff 0%, #bf5af2 100%)',
          boxShadow: '0 2px 8px rgba(41,151,255,0.35)',
        },
      }}
      {...props}
    />
  ),
  li: (props) => (
    <Typography
      component="li"
      sx={{
        mb: 0.875,
        fontSize: '1.0625rem',
        lineHeight: 1.6,
        letterSpacing: '-0.003em',
        color: 'text.primary',
      }}
      {...props}
    />
  ),

  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith('http');
    const linkSx = {
      color: (theme) => (theme.palette.mode === 'dark' ? '#5ac8fa' : '#0066cc'),
      textDecoration: 'none',
      fontWeight: 500,
      position: 'relative',
      backgroundImage: (theme) =>
        theme.palette.mode === 'dark'
          ? 'linear-gradient(90deg, #5ac8fa, #bf5af2)'
          : 'linear-gradient(90deg, #0066cc, #af52de)',
      backgroundSize: '0% 1.5px',
      backgroundPosition: '0 100%',
      backgroundRepeat: 'no-repeat',
      transition: 'background-size 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      '&:hover': {
        backgroundSize: '100% 1.5px',
      },
    };
    if (isExternal) {
      return (
        <MuiLink
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          sx={linkSx}
          {...props}
        >
          {children}
        </MuiLink>
      );
    }
    return (
      <Link href={href || '#'} passHref legacyBehavior>
        <MuiLink sx={linkSx} {...props}>
          {children}
        </MuiLink>
      </Link>
    );
  },

  pre: ({ children }) => {
    const codeElement = children?.props;
    if (codeElement) {
      return (
        <CodeBlock className={codeElement.className}>
          {codeElement.children}
        </CodeBlock>
      );
    }
    return <pre>{children}</pre>;
  },

  code: ({ children, className }) => {
    if (!className) {
      return (
        <Box
          component="code"
          sx={{
            fontFamily:
              '"SF Mono", "JetBrains Mono", Menlo, Monaco, Consolas, "Liberation Mono", monospace',
            fontSize: '0.875em',
            fontWeight: 500,
            px: '0.4em',
            py: '0.15em',
            borderRadius: '6px',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark'
                ? 'rgba(255,255,255,0.08)'
                : 'rgba(0,0,0,0.05)',
            color: 'text.primary',
            whiteSpace: 'nowrap',
          }}
        >
          {children}
        </Box>
      );
    }
    return <code className={className}>{children}</code>;
  },

  table: (props) => (
    <Box
      sx={{
        my: 3,
        overflowX: 'auto',
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box
        component="table"
        sx={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.9375rem',
          letterSpacing: '-0.002em',
        }}
        {...props}
      />
    </Box>
  ),
  thead: (props) => (
    <Box
      component="thead"
      sx={{
        background: (theme) =>
          theme.palette.mode === 'dark'
            ? 'linear-gradient(135deg, rgba(41,151,255,0.08), rgba(191,90,242,0.05))'
            : 'linear-gradient(135deg, rgba(0,102,204,0.05), rgba(175,82,222,0.03))',
      }}
      {...props}
    />
  ),
  tbody: (props) => (
    <Box
      component="tbody"
      sx={{
        '& tr': {
          transition: 'background-color 0.15s ease',
        },
        '& tr:hover': {
          backgroundColor: 'action.hover',
        },
      }}
      {...props}
    />
  ),
  th: (props) => (
    <Box
      component="th"
      sx={{
        px: 2,
        py: 1.5,
        textAlign: 'left',
        fontWeight: 600,
        fontSize: '0.8125rem',
        color: 'text.secondary',
        letterSpacing: '0',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
      {...props}
    />
  ),
  td: (props) => (
    <Box
      component="td"
      sx={{
        px: 2,
        py: 1.5,
        borderBottom: '1px solid',
        borderColor: 'divider',
        color: 'text.primary',
        '&:last-child': {
          borderBottom: 0,
        },
      }}
      {...props}
    />
  ),
  tr: (props) => (
    <Box
      component="tr"
      sx={{
        '&:last-child td': { borderBottom: 0 },
      }}
      {...props}
    />
  ),

  blockquote: (props) => (
    <Box
      component="blockquote"
      sx={{
        my: 3,
        px: 2.5,
        py: 2,
        borderLeft: '2px solid',
        borderColor: 'text.disabled',
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark'
            ? 'rgba(255,255,255,0.025)'
            : 'rgba(0,0,0,0.025)',
        borderTopRightRadius: 8,
        borderBottomRightRadius: 8,
        color: 'text.secondary',
        fontStyle: 'normal',
        '& p': {
          m: 0,
          fontSize: '0.9375rem',
          color: 'text.secondary',
        },
        '& p + p': { mt: 1 },
      }}
      {...props}
    />
  ),

  hr: () => (
    <Divider
      sx={{
        my: 6,
        borderColor: 'divider',
      }}
    />
  ),

  strong: (props) => (
    <Box
      component="strong"
      sx={{ fontWeight: 600, color: 'text.primary' }}
      {...props}
    />
  ),
  em: (props) => <Box component="em" sx={{ fontStyle: 'italic' }} {...props} />,

  img: (props) => (
    <Box
      component="img"
      sx={{
        maxWidth: '100%',
        height: 'auto',
        my: 3,
        borderRadius: 2.5,
        border: '1px solid',
        borderColor: 'divider',
      }}
      {...props}
    />
  ),

  CodePlayground,
  Callout,
  FlowTemplateGenerator,
};

export default MDXComponents;
