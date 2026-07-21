const fs = require('fs')
const buf = fs.readFileSync('public/electrocom.png')
const base64 = buf.toString('base64')
fs.writeFileSync(
  'src/data/logoBase64.ts',
  `const logoBase64 = "data:image/png;base64,${base64}";\nexport default logoBase64;\n`,
)

// Let's also copy the png as favicons, instead of resizing we'll just use the same file for simplicity,
// or we can resize if we want to be exact. Using the same file will work.
;['favicon-32x32.png', 'favicon-16x16.png', 'apple-touch-icon.png', 'favicon.ico'].forEach(
  (name) => {
    fs.copyFileSync('public/electrocom.png', `public/${name}`)
  },
)

const manifest = {
  name: 'Electrocom',
  short_name: 'Electrocom',
  icons: [
    {
      src: '/android-chrome-192x192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/android-chrome-512x512.png',
      sizes: '512x512',
      type: 'image/png',
    },
  ],
  theme_color: '#ffffff',
  background_color: '#ffffff',
  display: 'standalone',
}
fs.writeFileSync('public/site.webmanifest', JSON.stringify(manifest, null, 2))

// For android chrome icons
;['android-chrome-192x192.png', 'android-chrome-512x512.png'].forEach((name) => {
  fs.copyFileSync('public/electrocom.png', `public/${name}`)
})
