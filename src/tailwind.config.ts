import { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        accent: '#06b6d4'
      },
      backgroundImage: {
        'hero-pattern': "url('/bg.jpg')"
      }
    }
  },
  plugins: []
}

export default config
