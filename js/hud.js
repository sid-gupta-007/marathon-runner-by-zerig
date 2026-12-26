// js/hud.js

export class HUD {
  constructor(onGlobeClick) {
    this.onGlobeClick = onGlobeClick;
    this.hudElement = document.createElement('div');
    this.hudElement.id = 'game-hud';
    this.hudElement.style.position = 'absolute';
    this.hudElement.style.top = '10px';
    this.hudElement.style.left = '10px';
    this.hudElement.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
    this.hudElement.style.color = '#fff';
    this.hudElement.style.padding = '10px';
    this.hudElement.style.borderRadius = '5px';
    this.hudElement.style.zIndex = '1000';

    this.hudElement.innerHTML = `
      <div>X: <span id='x-coord'>0</span></div>
      <div>Y: <span id='y-coord'>0</span></div>
      <div>Z: <span id='z-coord'>0</span></div>
      <div>Speed: <span id='speed'>0</span> km/h</div>
      <div>Distance: <span id='distance'>0</span> m</div>
      <div>District: <span id='district'>Unknown</span></div>
      <div>Controls Legend: WASD/Arrows Move · Space Jump · E/Q Glide · G Map</div>
      <button id='btn-toggle-globe'>🌐 Globe Map (G)</button>
    `;

    document.body.appendChild(this.hudElement);
    const globeBtn = this.hudElement.querySelector('#btn-toggle-globe');
    if (globeBtn) {
      globeBtn.addEventListener('click', () => {
        if (this.onGlobeClick) this.onGlobeClick();
      });
    }
  }

  updateHUD({ x, y, z, speed, distance, district }) {
    document.getElementById('x-coord').textContent = x.toFixed(2);
    document.getElementById('y-coord').textContent = y.toFixed(2);
    document.getElementById('z-coord').textContent = z.toFixed(2);
    document.getElementById('speed').textContent = speed.toFixed(2);
    document.getElementById('distance').textContent = distance.toFixed(2);
    document.getElementById('district').textContent = district;
  }
}
