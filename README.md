# Bishal Kumar Mahato - Portfolio

## Run (Node.js 18+)
    npm install
    npm run dev

## Personalise
- Email, GitHub, LinkedIn: `me` in src/components/Shared.jsx
- Photo: replace public/assets/profile.jpg (4:5 portrait)
- Project images: public/assets/project1.jpg, project2.jpg (16:9)
- CV: replace public/resume.pdf
- Text: edit the arrays at the top of each component; fill every [bracket]
- `src/assets` is spare; the site reads images from public/

## Deploy
Vercel: push to GitHub, import the repo, choose the Vite preset, Deploy.

GitHub Pages:
    npm run build
    npx gh-pages@6.3.0 -d dist
Then in Settings > Pages, select the gh-pages branch.
