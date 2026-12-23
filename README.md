# Portfolio
Requires Node 20+.

    npm install
    npm run dev      # http://localhost:5173
    npm run build

Edit content in `src/data/portfolio.ts`. Add `public/portrait.jpg` for your photo, and set `image` on a project for a real screenshot. Replace `public/resume.pdf` to update the resume.

## Deploy (Vercel Hobby, free)
    npx vercel login
    npx vercel          # first run: accept defaults, framework Vite
    npx vercel --prod
