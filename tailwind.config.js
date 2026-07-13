import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            colors: {
                cocoa: '#311400',
                'cocoa-soft': '#5C3A1E',
                gold: '#FABB45',
                'gold-deep': '#E8A52B',
                cream: '#FAF1DF',
                card: '#FFF8EA',
                'card-line': '#F0E2C8',
                'stats-line': '#F3EADA',
            },
            fontFamily: {
                sans: ['"Work Sans"', ...defaultTheme.fontFamily.sans],
                display: ['"Plus Jakarta Sans"', ...defaultTheme.fontFamily.sans],
            },
            boxShadow: {
                soft: '0 18px 40px -18px rgba(49, 20, 0, 0.25)',
                card: '0 6px 18px -8px rgba(49, 20, 0, 0.12)',
                glow: '0 8px 26px -6px rgba(250, 187, 69, 0.45)',
            },
        },
    },

    plugins: [forms],
};
