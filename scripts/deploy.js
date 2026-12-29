import { execSync } from 'child_process'
import fs from 'fs'
import path from 'path'

console.log('🚀 Initiating Cyber-Blueprint GitHub Pages Deployment...')

try {
  // 1. Build the project
  console.log('📦 Executing Vite build...')
  execSync('npm run build', { stdio: 'inherit' })

  // 2. Ensure .nojekyll exists in dist
  const distPath = path.resolve('dist')
  fs.writeFileSync(path.join(distPath, '.nojekyll'), '')

  console.log('✅ Build successful! Output generated in dist/')
  console.log('💡 To push to GitHub Pages gh-pages branch, run:')
  console.log('   git subtree push --prefix dist origin gh-pages')

} catch (err) {
  console.error('❌ Deployment build failed:', err.message)
  process.exit(1)
}
