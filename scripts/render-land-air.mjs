import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const asset = name => fileURLToPath(new URL('../src/assets/' + name, import.meta.url));
const source = asset('land-air-source.png');
const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
// Neutralize the blue CAD selection indicators in the exported view.
for (let i = 0; i < data.length; i += 4) {
 if (data[i + 2] > 180 && data[i + 2] > data[i] + 60 && data[i + 2] > data[i + 1] + 45) {
  const gray = Math.round((data[i] + data[i + 1] + data[i + 2]) / 3);
  data[i] = data[i + 1] = data[i + 2] = gray;
 }
}
const cleaned = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
const background = (w, h) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<defs>
<radialGradient id="g" cx="70%" cy="38%" r="78%"><stop stop-color="#647e94"/><stop offset=".48" stop-color="#283e53"/><stop offset="1" stop-color="#0b1421"/></radialGradient>
<linearGradient id="floor" x2="0" y2="1"><stop stop-color="#172b3d" stop-opacity="0"/><stop offset="1" stop-color="#08111e" stop-opacity=".8"/></linearGradient>
</defs><path fill="url(#g)" d="M0 0h${w}v${h}H0z"/>
<path fill="url(#floor)" d="M0 ${h*.64}h${w}v${h*.36}H0z"/>
</svg>`);
async function scene(name, box, width, height, subjectWidth, left, top) {
 const subject = await sharp(cleaned).extract(box).resize({width:subjectWidth}).png().toBuffer();
 await sharp(background(width,height)).composite([{input:subject,left,top}]).webp({quality:92}).toFile(asset(name));
}
await scene('land-air-hero.webp',{left:558,top:220,width:832,height:540},2400,1350,1450,890,205);
await scene('land-air-overview.webp',{left:558,top:220,width:832,height:540},1600,900,1240,180,48);
await scene('land-air-detail.webp',{left:558,top:360,width:570,height:400},1600,900,1200,200,25);
await scene('land-air-rotors.webp',{left:750,top:220,width:640,height:230},1600,900,1300,150,215);
