// Run this once: node copy-hero.mjs
import { copyFileSync } from 'fs';
const src = 'C:/Users/tamir/.gemini/antigravity-ide/brain/3d06cad0-59b3-4e62-827d-fd2c611c8ccc/hero_wood_floor_interior_1782975813141.png';
const dst = './public/hero-floor.png';
copyFileSync(src, dst);
console.log('✅ hero-floor.png copied to public/');
