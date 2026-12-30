import * as THREE from 'three';

/**
 * Octane-style studio softbox PMREM environment map calibrated for pearlescent chrome
 * and cool couture rose-pink reflections (zero orange/red shift!).
 */
export function createStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0c0910);

  const shellGeo = new THREE.BoxGeometry(24, 18, 24);
  const shellMat = new THREE.MeshBasicMaterial({ color: 0x0d0a12, side: THREE.BackSide });
  envScene.add(new THREE.Mesh(shellGeo, shellMat));

  const addPanel = (color, intensity, w, h, pos, rot) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(color).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(pos[0], pos[1], pos[2]);
    if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
    envScene.add(mesh);
  };

  // Overhead crisp white & pearl-blush architectural softboxes
  addPanel(0xffffff, 7.2, 13, 3.2, [0, 8.6, 1.5], [Math.PI / 2, 0, 0]);
  addPanel(0xffeef6, 5.8, 9, 1.8, [-3.5, 8.5, -5.5], [Math.PI / 2, 0, 0.2]);

  // Crisp left & right pearlescent silver strips
  addPanel(0xfaf2ff, 5.4, 2.2, 13, [-11.5, 1.2, 3.5], [0, Math.PI / 2, 0]);
  addPanel(0xffe6f2, 5.0, 2.8, 12, [11.5, 2.0, -2.5], [0, -Math.PI / 2, 0]);

  // Front fill & back rim
  addPanel(0xffffff, 3.4, 10, 1.6, [0, 4.2, 11.4], [0, Math.PI, 0]);
  addPanel(0xfff0f7, 4.8, 14, 2.4, [0, 3.8, -11.4], [0, 0, 0]);

  // Signature Couture Rose-Pink studio bounce strips (cool magenta-pink undertone)
  addPanel(0xff4da6, 5.2, 9.5, 2.2, [0, -7.8, 2.0], [-Math.PI / 2, 0, 0]);
  addPanel(0xe62e8a, 3.8, 2.4, 8.5, [-11.4, -2.5, -5.2], [0, Math.PI / 2, 0]);
  addPanel(0xff66b5, 3.4, 2.2, 7.0, [11.4, -3.2, 5.5], [0, -Math.PI / 2, 0]);

  const rt = pmrem.fromScene(envScene, 0.032);
  pmrem.dispose();
  return rt.texture;
}

export function drawBotanicalStar(ctx, cx, cy, outerR, innerR, color, points = 12) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export const PETAL_LEGENDS = [
  { id: 'bloom', label: 'АВТОРСКАЯ ФЛОРИСТИКА', desc: 'Соберём уникальный букет за 25 минут из свежей поставки.' },
  { id: 'time', label: 'ДОСТАВКА ЗА 60 МИН', desc: '9 районов Улан-Удэ с точными часовыми окнами (от 450 ₽).' },
  { id: 'camera', label: 'ФОТО ДО ОТПРАВКИ', desc: 'Пришлём живое фото собранного букета в Max или Telegram до выезда курьера.' },
  { id: 'uds', label: 'БОНУСЫ UDS ДО 14%', desc: 'Активируйте промокод ebqp5882 — кэшбэк и оплата баллами.' },
  { id: 'heart', label: '14 ФЕВРАЛЯ И 8 МАРТА', desc: 'Предзаказ без очередей и переплат с фиксацией цены и слота.' },
  { id: 'gift', label: 'ПРИЯТНЫЕ ДОПЫ', desc: 'Открытка 50 ₽, конфеты Raffaello 900 ₽, воздушные шары 1 050 ₽.' },
  { id: 'pin', label: 'САМОВЫВОЗ 0 ₽', desc: 'Два салона в Улан-Удэ: ул. Балтахинова, 36 и ул. Терешковой, 11.' },
  { id: 'spark', label: 'СЮРПРИЗ ПО ТЕЛЕФОНУ', desc: 'Не знаете адрес получателя? Аккуратно уточним время и место сами.' },
  { id: 'rose', label: 'ЭКВАДОР 60 СМ', desc: 'Бархатные розы с крупным бутоном — от 17 до 51 розы в наличии.' },
  { id: 'star', label: 'ДИАНА ФЛОРА', desc: 'Цветы для событий, которые хочется запомнить. Ежедневно 09:00–21:00.' },
  { id: 'check', label: 'СВЕЖЕСТЬ 7+ ДНЕЙ', desc: 'Подкормка Chrysal и памятка по уходу в каждом букете.' },
  { id: 'world', label: 'ЗАКАЗ ИЗ ЛЮБОГО ГОРОДА', desc: 'Оформляйте доставку близким в Улан-Удэ за 1 минуту с телефона.' },
];

export function createPetalTileTexture(variant, legendId) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  let bg = '#151118';
  let fg = '#FAF2F6';
  let subtle = 'rgba(255,255,255,0.08)';

  if (variant === 'ivory') {
    bg = '#F6ECEF';
    fg = '#1A1318';
    subtle = 'rgba(224, 75, 134, 0.14)';
  } else if (variant === 'rose') {
    bg = '#D93B80';
    fg = '#FFF5FA';
    subtle = 'rgba(255,255,255,0.18)';
  }

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.04, size * 0.5, size * 0.5, size * 0.45);
  if (variant === 'ivory') {
    grad.addColorStop(0, 'rgba(255,255,255,0.65)');
    grad.addColorStop(0.65, 'rgba(246,232,238,0.12)');
    grad.addColorStop(1, 'rgba(180,145,162,0.22)');
  } else if (variant === 'rose') {
    grad.addColorStop(0, 'rgba(255,150,200,0.28)');
    grad.addColorStop(0.7, 'rgba(217,59,128,0)');
    grad.addColorStop(1, 'rgba(98,12,54,0.38)');
  } else {
    grad.addColorStop(0, 'rgba(255,215,235,0.1)');
    grad.addColorStop(0.65, 'rgba(21,17,24,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.48)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = subtle;
  ctx.lineWidth = 4;
  roundRect(ctx, 74, 74, size - 148, size - 148, 42);
  ctx.stroke();

  const cx = size / 2;
  const cy = size / 2;
  ctx.strokeStyle = fg;
  ctx.fillStyle = fg;
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (legendId) {
    case 'star':
      drawBotanicalStar(ctx, cx, cy, 118, 38, fg, 12);
      break;
    case 'bloom':
      for (let i = 0; i < 6; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, -54, 28, 52, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 22, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'heart':
      ctx.beginPath();
      ctx.moveTo(cx, cy + 78);
      ctx.bezierCurveTo(cx - 115, cy + 12, cx - 102, cy - 88, cx, cy - 28);
      ctx.bezierCurveTo(cx + 102, cy - 88, cx + 115, cy + 12, cx, cy + 78);
      ctx.fill();
      break;
    case 'time':
      ctx.font = '800 84px "Space Grotesk", "Manrope", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('60m', cx, cy + 4);
      break;
    case 'uds':
      ctx.font = '800 78px "Space Grotesk", "Manrope", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('UDS', cx, cy + 4);
      break;
    case 'camera':
      roundRect(ctx, cx - 92, cy - 58, 184, 124, 26);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy + 4, 36, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'pin':
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 58, Math.PI, 0);
      ctx.lineTo(cx, cy + 88);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy - 18, 20, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'check':
      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = bg;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.moveTo(cx - 40, cy + 4);
      ctx.lineTo(cx - 10, cy + 34);
      ctx.lineTo(cx + 46, cy - 28);
      ctx.stroke();
      break;
    case 'rose':
      for (let r = 82; r >= 22; r -= 28) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 1.65);
        ctx.stroke();
      }
      break;
    case 'gift':
      roundRect(ctx, cx - 76, cy - 42, 152, 118, 16);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx, cy - 42);
      ctx.lineTo(cx, cy + 76);
      ctx.moveTo(cx - 76, cy + 12);
      ctx.lineTo(cx + 76, cy + 12);
      ctx.stroke();
      break;
    case 'world':
      ctx.beginPath();
      ctx.arc(cx, cy, 86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, 42, 86, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - 86, cy);
      ctx.lineTo(cx + 86, cy);
      ctx.stroke();
      break;
    default:
      drawBotanicalStar(ctx, cx, cy, 94, 24, fg, 4);
      break;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * ACES-calibrated rich Velvet Couture Rose-Pink front texture for the Finale 3D hanging VIP UDS tag.
 */
export function createTagFrontTexture(compact = false) {
  const scale = compact ? 0.5 : 1;
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  if (compact) ctx.scale(scale, scale);

  // Cool peony-rose gradient so ACES tonemapping preserves rich pink without orange shift
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#d63384');
  grad.addColorStop(0.52, '#ad1f66');
  grad.addColorStop(1, '#731044');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 232, 244, 0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 170, w - 112, h - 226);

  ctx.fillStyle = 'rgba(255, 238, 248, 0.9)';
  ctx.font = '600 32px "JetBrains Mono", monospace';
  ctx.fillText('[УЛАН-УДЭ · EST. STUDIO]', 96, 250);

  // Center delicate 6-petal flower emblem + botanical star
  ctx.save();
  ctx.translate(w * 0.5, h * 0.45);
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.fillStyle = 'rgba(20, 11, 18, 0.86)';
    ctx.beginPath();
    ctx.ellipse(0, -108, 52, 102, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  drawBotanicalStar(ctx, w * 0.5, h * 0.45, 76, 24, '#ffeaf4', 12);

  ctx.fillStyle = '#fff5fa';
  ctx.font = '800 94px "Space Grotesk", "Manrope", sans-serif';
  ctx.fillText('ДИАНА', 96, 1020);
  ctx.fillStyle = '#180c14';
  ctx.fillText('ФЛОРА', 96, 1118);

  ctx.fillStyle = '#150d14';
  roundRect(ctx, 96, 1175, w - 192, 148, 22);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 210, 232, 0.8)';
  ctx.font = '500 28px "JetBrains Mono", monospace';
  ctx.fillText('VIP КЭШБЭК ДО 14% · UDS', 132, 1230);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 48px "JetBrains Mono", monospace';
  ctx.fillText('ebqp5882', 132, 1292);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = compact ? 1 : 8;
  return tex;
}

export function createTagBackTexture(compact = false) {
  const scale = compact ? 0.5 : 1;
  const w = 1024;
  const h = 1440;
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  if (compact) ctx.scale(scale, scale);

  ctx.fillStyle = '#140f16';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(255, 182, 217, 0.2)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 170, w - 112, h - 226);

  ctx.fillStyle = '#f2629c';
  ctx.font = '600 32px "JetBrains Mono", monospace';
  ctx.fillText('САЛОНЫ · 09:00–21:00', 96, 260);

  ctx.fillStyle = '#faf2f6';
  ctx.font = '700 54px "Manrope", sans-serif';
  ctx.fillText('ул. Балтахинова, 36', 96, 390);
  ctx.fillText('ул. Терешковой, 11', 96, 475);

  ctx.fillStyle = 'rgba(255, 235, 245, 0.68)';
  ctx.font = '500 34px "Manrope", sans-serif';
  ctx.fillText('Доставка по Улан-Удэ от 60 мин', 96, 610);
  ctx.fillText('9 районов · от 450 ₽', 96, 665);
  ctx.fillText('Фото букета перед отправкой', 96, 720);

  drawBotanicalStar(ctx, w - 210, 960, 110, 32, '#e04b86', 12);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 58px "JetBrains Mono", monospace';
  ctx.fillText('+7 (924)', 96, 1140);
  ctx.fillText('458-65-86', 96, 1216);

  ctx.fillStyle = 'rgba(255, 200, 226, 0.62)';
  ctx.font = '500 30px "JetBrains Mono", monospace';
  ctx.fillText('DIANAFLORA.RU · MAX / TG', 96, 1300);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = compact ? 1 : 8;
  return tex;
}
