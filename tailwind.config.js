/** @type {import('tailwindcss').Config} */
const wpColor = (token) => `rgb(var(${token}) / <alpha-value>)`

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto',
          'Oxygen-Sans', 'Ubuntu', 'Cantarell', '"Helvetica Neue"', 'sans-serif',
        ],
      },
      colors: {
        /* WordPress admin palette backed by runtime CSS custom properties */
        wp: {
          bg:                   wpColor('--wp-bg'),
          surface:              wpColor('--wp-surface'),
          'surface-alt':        wpColor('--wp-surface-alt'),
          border:               wpColor('--wp-border'),
          'border-light':       wpColor('--wp-border-light'),
          text:                 wpColor('--wp-text'),
          muted:                wpColor('--wp-muted'),
          link:                 wpColor('--wp-link'),
          'link-hover':         wpColor('--wp-link-hover'),
          primary:              wpColor('--wp-primary'),
          'primary-hover':      wpColor('--wp-primary-hover'),
          'primary-light':      wpColor('--wp-primary-light'),
          success:              wpColor('--wp-success'),
          'success-bg':         wpColor('--wp-success-bg'),
          'success-text':       wpColor('--wp-success-text'),
          warning:              wpColor('--wp-warning'),
          'warning-bg':         wpColor('--wp-warning-bg'),
          'warning-text':       wpColor('--wp-warning-text'),
          danger:               wpColor('--wp-danger'),
          'danger-bg':          wpColor('--wp-danger-bg'),
          'danger-text':        wpColor('--wp-danger-text'),
          info:                 wpColor('--wp-info'),
          'info-bg':            wpColor('--wp-info-bg'),
          'info-text':          wpColor('--wp-info-text'),
          dark:                 wpColor('--wp-dark'),
          'dark-surface':       wpColor('--wp-dark-surface'),
          topbar:               wpColor('--wp-topbar'),
          'topbar-text':        wpColor('--wp-topbar-text'),
          'topbar-brand':       wpColor('--wp-topbar-brand'),
          sidebar:              wpColor('--wp-sidebar'),
          'sidebar-text':       wpColor('--wp-sidebar-text'),
          'sidebar-hover':      wpColor('--wp-sidebar-hover'),
          'sidebar-active-bg':  wpColor('--wp-sidebar-active-bg'),
          'sidebar-active-text':wpColor('--wp-sidebar-active-text'),
        },
      },
      borderRadius: {
        sm:  '2px',
        DEFAULT: '4px',
        md:  '6px',
        lg:  '8px',
      },
      boxShadow: {
        sm:  '0 1px 1px rgba(0,0,0,.04)',
        DEFAULT: '0 1px 4px rgba(0,0,0,.07)',
        md:  '0 2px 8px rgba(0,0,0,.10)',
        lg:  '0 4px 16px rgba(0,0,0,.14)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0', opacity: '0' },
          to:   { height: 'var(--radix-accordion-content-height, var(--radix-collapsible-content-height))', opacity: '1' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height, var(--radix-collapsible-content-height))', opacity: '1' },
          to:   { height: '0', opacity: '0' },
        },
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(-8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 220ms ease-out',
        'accordion-up':   'accordion-up 220ms ease-out',
        'fade-in':        'fade-in 200ms ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
