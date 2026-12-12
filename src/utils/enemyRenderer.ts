/**
 * Procedural sprite renderer for the original enemies of "Thistle & the Raccoon Bandits".
 * Every character here is an original design drawn with canvas paths.
 */

import { Entity } from '../types/game';

export interface RenderEnemyContext {
  ctx: CanvasRenderingContext2D;
  ent: Entity;
  time: number; // for smooth idle animation / walk cycle
}

function eye(ctx: CanvasRenderingContext2D, x: number, y: number, r = 2.6) {
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x - r * 0.4, y - r * 0.6, r * 0.6, r * 0.6);
}

/**
 * 1. 橡果芽 (Acorn Sprout) — walking acorn with a leaf on its cap
 */
export function drawAcornSprout(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const bob = Math.sin(time * 0.15 + ent.x) * 1.5;
  const facing = ent.facing || 1;

  // Feet
  ctx.fillStyle = '#78350F';
  const step = Math.sin(time * 0.3 + ent.x) * 3;
  ctx.fillRect(cx - 9 + step, cy + 11, 6, 5);
  ctx.fillRect(cx + 3 - step, cy + 11, 6, 5);

  // Nut body
  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2 + bob, 12, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#92400E';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Cap with cross-hatch
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 7 + bob, 14, 7, 0, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#A16207';
  ctx.lineWidth = 1;
  for (let i = -10; i <= 10; i += 5) {
    ctx.beginPath();
    ctx.moveTo(cx + i - 2, cy - 12 + bob);
    ctx.lineTo(cx + i + 2, cy - 7 + bob);
    ctx.stroke();
  }
  // Leaf
  ctx.fillStyle = '#22C55E';
  ctx.beginPath();
  ctx.ellipse(cx + 4, cy - 16 + bob, 6, 2.5, -0.5, 0, Math.PI * 2);
  ctx.fill();

  eye(ctx, cx + facing * 3, cy + bob);
  eye(ctx, cx + facing * 9, cy + bob);
}

/**
 * 2. 迴旋甲蟲 (Boomer Beetle) — beetle that throws its own horn like a boomerang
 */
export function drawBoomerBeetle(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const bob = Math.sin(time * 0.12 + ent.x) * 1.5;

  // Legs
  ctx.strokeStyle = '#1E3A8A';
  ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * 7, cy + 6);
    ctx.lineTo(cx + i * 9, cy + 15);
    ctx.stroke();
  }

  // Shell
  ctx.fillStyle = '#2563EB';
  ctx.beginPath();
  ctx.ellipse(cx, cy + bob, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#93C5FD';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - facing * 2, cy - 11 + bob);
  ctx.lineTo(cx - facing * 2, cy + 11 + bob);
  ctx.stroke();

  // Curved horn (boomerang)
  ctx.strokeStyle = '#FBBF24';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx + facing * 14, cy - 6 + bob, 7, facing === 1 ? Math.PI * 0.9 : -Math.PI * 0.1, facing === 1 ? Math.PI * 1.9 : Math.PI * 0.9);
  ctx.stroke();

  eye(ctx, cx + facing * 9, cy - 2 + bob, 2.2);
}

/**
 * 3. 炭火小狗 (Cinder Pup) — charcoal pup with an ember tail
 */
export function drawCinderPup(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const wag = Math.sin(time * 0.4) * 4;

  // Ember tail
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(cx - facing * 10, cy);
  ctx.lineTo(cx - facing * 22, cy - 10 + wag);
  ctx.lineTo(cx - facing * 14, cy + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(cx - facing * 20, cy - 8 + wag, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Body
  ctx.fillStyle = '#374151';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 3, 13, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Glowing cracks
  ctx.strokeStyle = '#FB923C';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy);
  ctx.lineTo(cx - 2, cy + 4);
  ctx.lineTo(cx + 2, cy + 1);
  ctx.stroke();

  // Head + ears
  ctx.fillStyle = '#4B5563';
  ctx.beginPath();
  ctx.arc(cx + facing * 10, cy - 6, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + facing * 6, cy - 12);
  ctx.lineTo(cx + facing * 5, cy - 20);
  ctx.lineTo(cx + facing * 11, cy - 13);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#FDE047';
  ctx.beginPath();
  ctx.arc(cx + facing * 12, cy - 7, 2.2, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.fillStyle = '#1F2937';
  ctx.fillRect(cx - 9, cy + 10, 4, 6);
  ctx.fillRect(cx + 5, cy + 10, 4, 6);
}

/**
 * 4. 炸彈兔 (Bomb Bunny) — hopping rabbit carrying a round bomb
 */
export function drawBombBunny(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const hop = Math.abs(Math.sin(time * 0.15 + ent.x)) * -6;

  // Ears
  ctx.fillStyle = '#E5E7EB';
  ctx.beginPath();
  ctx.ellipse(cx - 4, cy - 18 + hop, 3, 9, -0.2, 0, Math.PI * 2);
  ctx.ellipse(cx + 4, cy - 18 + hop, 3, 9, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FBCFE8';
  ctx.fillRect(cx - 5, cy - 23 + hop, 2, 8);
  ctx.fillRect(cx + 3, cy - 23 + hop, 2, 8);

  // Body
  ctx.fillStyle = '#F3F4F6';
  ctx.beginPath();
  ctx.ellipse(cx, cy + hop, 11, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9CA3AF';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Goggles
  ctx.fillStyle = '#0EA5E9';
  ctx.beginPath();
  ctx.arc(cx + facing * 3, cy - 4 + hop, 3, 0, Math.PI * 2);
  ctx.arc(cx + facing * 9, cy - 4 + hop, 3, 0, Math.PI * 2);
  ctx.fill();

  // Bomb in hands
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(cx + facing * 12, cy + 6 + hop, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = Math.floor(time / 6) % 2 ? '#F97316' : '#FDE047';
  ctx.fillRect(cx + facing * 12 - 1, cy - 2 + hop, 2, 3);
}

/**
 * 5. 霜企鵝 (Frost Penguin) — penguin in a knitted scarf that breathes frost
 */
export function drawFrostPenguin(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const sway = Math.sin(time * 0.15 + ent.x) * 0.12;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(sway);

  // Body
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(0, 2, 12, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.ellipse(facing * 3, 5, 8, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Scarf
  ctx.fillStyle = '#38BDF8';
  ctx.fillRect(-11, -5, 22, 4);
  ctx.fillRect(-facing * 9, -3, 4, 9);

  // Beak + eye
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(facing * 8, -9);
  ctx.lineTo(facing * 15, -7);
  ctx.lineTo(facing * 8, -5);
  ctx.closePath();
  ctx.fill();
  eye(ctx, facing * 4, -10, 2);

  // Feet
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(-8, 15, 6, 3);
  ctx.fillRect(2, 15, 6, 3);
  ctx.restore();
}

/**
 * 6. 電光蛞蝓 (Volt Slug) — slug with lightning antennae
 */
export function drawVoltSlug(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const squish = Math.sin(time * 0.2 + ent.x) * 2;

  ctx.fillStyle = '#A3E635';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 6, 15 + squish, 8 - squish * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4D7C0F';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // Head bump
  ctx.fillStyle = '#BEF264';
  ctx.beginPath();
  ctx.arc(cx + facing * 9, cy + 1, 7, 0, Math.PI * 2);
  ctx.fill();
  // Antennae with sparks
  ctx.strokeStyle = '#4D7C0F';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx + facing * 8, cy - 4);
  ctx.lineTo(cx + facing * 6, cy - 14);
  ctx.moveTo(cx + facing * 12, cy - 4);
  ctx.lineTo(cx + facing * 14, cy - 14);
  ctx.stroke();
  const on = Math.floor(time / 5) % 2 === 0;
  ctx.fillStyle = on ? '#FACC15' : '#FFFFFF';
  ctx.beginPath();
  ctx.arc(cx + facing * 6, cy - 15, 2.5, 0, Math.PI * 2);
  ctx.arc(cx + facing * 14, cy - 15, 2.5, 0, Math.PI * 2);
  ctx.fill();
  eye(ctx, cx + facing * 11, cy, 1.8);
}

function raccoonHead(ctx: CanvasRenderingContext2D, x: number, y: number, facing: number, scale = 1) {
  // Ears
  ctx.fillStyle = '#6B7280';
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y - 8 * scale, 4 * scale, 0, Math.PI * 2);
  ctx.arc(x + 7 * scale, y - 8 * scale, 4 * scale, 0, Math.PI * 2);
  ctx.fill();
  // Head
  ctx.fillStyle = '#9CA3AF';
  ctx.beginPath();
  ctx.ellipse(x, y, 11 * scale, 9 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  // Mask band
  ctx.fillStyle = '#1F2937';
  ctx.beginPath();
  ctx.ellipse(x + facing * 2 * scale, y - 1 * scale, 10 * scale, 3.5 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(x + facing * 0.5 * scale, y - 1 * scale, 1.8 * scale, 0, Math.PI * 2);
  ctx.arc(x + facing * 6 * scale, y - 1 * scale, 1.8 * scale, 0, Math.PI * 2);
  ctx.fill();
  // Muzzle + nose
  ctx.fillStyle = '#F3F4F6';
  ctx.beginPath();
  ctx.ellipse(x + facing * 7 * scale, y + 4 * scale, 5 * scale, 3.5 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(x + facing * 11 * scale, y + 3 * scale, 1.6 * scale, 0, Math.PI * 2);
  ctx.fill();
}

function ringedTail(ctx: CanvasRenderingContext2D, x: number, y: number, facing: number, time: number) {
  const sway = Math.sin(time * 0.2) * 3;
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#6B7280' : '#1F2937';
    ctx.beginPath();
    ctx.ellipse(x - facing * (6 + i * 5), y - i * 3 + sway * (i / 3), 5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * 7. 浣熊小嘍囉 (Raccoon Grunt) — bandit with a striped shirt and a sack
 */
export function drawRaccoonGrunt(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const run = Math.sin(time * 0.4 + ent.x) * 3;

  ringedTail(ctx, cx - facing * 6, cy + 6, facing, time);

  // Legs
  ctx.fillStyle = '#374151';
  ctx.fillRect(cx - 6 + run, cy + 10, 4, 7);
  ctx.fillRect(cx + 2 - run, cy + 10, 4, 7);

  // Striped shirt
  ctx.fillStyle = '#F9FAFB';
  ctx.fillRect(cx - 8, cy - 2, 16, 13);
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(cx - 8, cy + 1, 16, 2);
  ctx.fillRect(cx - 8, cy + 6, 16, 2);

  raccoonHead(ctx, cx, cy - 10, facing);

  // Loot sack
  ctx.fillStyle = '#A16207';
  ctx.beginPath();
  ctx.arc(cx - facing * 12, cy - 2, 6, 0, Math.PI * 2);
  ctx.fill();
}

/**
 * 8. 浣熊壯漢 (Raccoon Brute) — big bandit with a spiked club
 */
export function drawRaccoonBrute(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || 1;
  const swing = Math.sin(time * 0.15) * 0.4;

  ringedTail(ctx, cx - facing * 10, cy + 8, facing, time);

  // Body (vest)
  ctx.fillStyle = '#4B5563';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 4, 14, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7C2D12';
  ctx.fillRect(cx - 9, cy - 4, 18, 14);
  ctx.fillStyle = '#FBBF24';
  ctx.fillRect(cx - 1, cy - 2, 2, 2);
  ctx.fillRect(cx - 1, cy + 3, 2, 2);

  raccoonHead(ctx, cx, cy - 12, facing, 1.15);

  // Club
  ctx.save();
  ctx.translate(cx + facing * 14, cy);
  ctx.rotate(facing * (-0.6 + swing));
  ctx.fillStyle = '#92400E';
  ctx.fillRect(-2, -20, 5, 22);
  ctx.fillStyle = '#D1D5DB';
  ctx.fillRect(-4, -20, 2, 2);
  ctx.fillRect(3, -16, 2, 2);
  ctx.restore();

  // Feet
  ctx.fillStyle = '#1F2937';
  ctx.fillRect(cx - 10, cy + 15, 8, 4);
  ctx.fillRect(cx + 2, cy + 15, 8, 4);
}

/**
 * 9. 浣熊首領 面具男爵 (Baron Masko) — bandit boss with goggles, aviator scarf and a lantern
 */
export function drawBaronMasko(ctx: CanvasRenderingContext2D, ent: Entity, time: number) {
  const cx = ent.x + ent.w / 2;
  const cy = ent.y + ent.h / 2;
  const facing = ent.facing || -1;
  const floatBob = Math.sin(time * 0.08) * 3;

  // Propeller backpack (lets the boss hover)
  ctx.fillStyle = '#6B7280';
  ctx.fillRect(cx - facing * 16 - 5, cy - 6 + floatBob, 10, 18);
  const spin = Math.abs(Math.sin(time * 0.6)) * 16 + 2;
  ctx.fillStyle = '#D1D5DB';
  ctx.fillRect(cx - facing * 16 - spin / 2, cy - 12 + floatBob, spin, 3);

  ringedTail(ctx, cx - facing * 12, cy + 18 + floatBob, facing, time);

  // Body: green aviator jacket
  ctx.fillStyle = '#365314';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 10 + floatBob, 16, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#A3E635';
  ctx.fillRect(cx - 2, cy - 2 + floatBob, 4, 22);

  // Long scarf
  ctx.fillStyle = '#EF4444';
  ctx.fillRect(cx - 12, cy - 6 + floatBob, 24, 5);
  ctx.beginPath();
  ctx.moveTo(cx - facing * 10, cy - 4 + floatBob);
  ctx.lineTo(cx - facing * 28, cy + 2 + Math.sin(time * 0.3) * 4 + floatBob);
  ctx.lineTo(cx - facing * 26, cy + 8 + floatBob);
  ctx.lineTo(cx - facing * 8, cy + 1 + floatBob);
  ctx.closePath();
  ctx.fill();

  raccoonHead(ctx, cx, cy - 16 + floatBob, facing, 1.4);

  // Aviator goggles on forehead
  ctx.fillStyle = '#92400E';
  ctx.fillRect(cx - 15, cy - 30 + floatBob, 30, 4);
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(cx - 5, cy - 28 + floatBob, 4, 0, Math.PI * 2);
  ctx.arc(cx + 5, cy - 28 + floatBob, 4, 0, Math.PI * 2);
  ctx.fill();

  // Lantern
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(cx + facing * 18 - 5, cy + 4 + floatBob, 10, 12);
  ctx.fillStyle = Math.floor(time / 8) % 2 ? '#FEF08A' : '#FDE047';
  ctx.fillRect(cx + facing * 18 - 3, cy + 7 + floatBob, 6, 6);
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx + facing * 18, cy + 4 + floatBob, 4, Math.PI, 0);
  ctx.stroke();
}
