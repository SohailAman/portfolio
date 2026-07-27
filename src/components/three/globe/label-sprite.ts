import * as THREE from "three";

/** Generate a rounded-pill sprite texture for a skill name. */
export function makeLabelSprite(text: string, color: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;

  // pill background
  ctx.fillStyle = "rgba(6,8,15,0.88)";
  ctx.beginPath();
  const r = 14;
  ctx.moveTo(8 + r, 12);
  ctx.arcTo(248, 12, 248, 52, r);
  ctx.arcTo(248, 52, 8, 52, r);
  ctx.arcTo(8, 52, 8, 12, r);
  ctx.arcTo(8, 12, 248, 12, r);
  ctx.closePath();
  ctx.fill();

  // pill border
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.65;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.globalAlpha = 1;

  // text
  ctx.fillStyle = color;
  ctx.font = "600 22px 'JetBrains Mono', 'Menlo', monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
