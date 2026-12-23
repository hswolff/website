function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return `rgba(var(${variableName}), ${opacityValue})`;
    }
    return `rgb(var(${variableName}))`;
  };
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    // Remove the following screen breakpoint or add other breakpoints
    // if one breakpoint is not enough for you
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
    },

    // Uncomment the following extend
    // if existing Tailwind color palette will be used

    // extend: {
    textColor: {
      skin: {
        base: withOpacity('--color-text-base'),
        accent: withOpacity('--color-accent'),
        inverted: withOpacity('--color-fill'),
        muted: withOpacity('--color-text-muted'),
        'on-bubble': withOpacity('--color-on-bubble'),
      },
    },
    backgroundColor: {
      transparent: 'transparent',
      skin: {
        fill: withOpacity('--color-fill'),
        accent: withOpacity('--color-accent'),
        inverted: withOpacity('--color-text-base'),
        bubble: withOpacity('--color-bubble'),
        card: withOpacity('--color-card'),
        'card-muted': withOpacity('--color-card-muted'),
      },
    },
    textDecorationColor: {
      current: 'currentColor',
      skin: {
        line: withOpacity('--color-card-muted'),
        bubble: withOpacity('--color-bubble'),
      },
    },
    outlineColor: {
      skin: {
        fill: withOpacity('--color-accent'),
      },
    },
    borderColor: {
      skin: {
        line: withOpacity('--color-border'),
        fill: withOpacity('--color-text-base'),
        accent: withOpacity('--color-accent'),
      },
    },
    fill: {
      skin: {
        base: withOpacity('--color-text-base'),
        accent: withOpacity('--color-accent'),
      },
      transparent: 'transparent',
    },
    fontFamily: {
      sans: ['var(--font-atkinson)'],
      mono: ['var(--font-jetbrains-mono)'],
    },
    // },
  },
  plugins: [require('@tailwindcss/typography')],
};
