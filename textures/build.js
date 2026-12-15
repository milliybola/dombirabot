// Teksturalarni textures.js ga joylaydi (file:// orqali ochganda WebGL ruxsat berishi uchun).
// Ishga tushirish: node textures/build.js
const fs = require('fs'), path = require('path');
const dir = __dirname, out = {};
for (const f of fs.readdirSync(dir).filter(f => /\.(jpe?g|png)$/i.test(f))) {
  const mime = f.endsWith('.png') ? 'image/png' : 'image/jpeg';
  out[path.parse(f).name] = `data:${mime};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64');
}
fs.writeFileSync(path.join(dir, '..', 'textures.js'), '// Avtomatik yaratilgan: node textures/build.js\nwindow.TEX = ' + JSON.stringify(out) + ';\n');
console.log('textures.js:', Object.keys(out).join(', '));
