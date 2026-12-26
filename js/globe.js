import { DISTRICTS } from './city.js';

export { DISTRICTS };

export function convertWorldToGlobe(x, y, z) {
  const lat = Math.max(-90, Math.min(90, z * 0.05));
  const lng = Math.max(-180, Math.min(180, x * 0.05));
  return { lat, lng };
}

export class GlobeMap {
  constructor(onSelectDistrict) {
    this.onSelectDistrict = onSelectDistrict;
    this.isOpen = false;
    this.map = null;
    this.runnerMarker = null;

    const globeModal = document.createElement('div');
    globeModal.id = 'globe-modal';
    globeModal.style.position = 'fixed';
    globeModal.style.inset = '0';
    globeModal.style.background = 'rgba(0,0,0,0.85)';
    globeModal.style.zIndex = '1100';
    globeModal.style.display = 'none';
    globeModal.style.flexDirection = 'column';

    const headerBar = document.createElement('div');
    headerBar.style.display = 'flex';
    headerBar.style.justifyContent = 'space-between';
    headerBar.style.alignItems = 'center';
    headerBar.style.padding = '10px';
    headerBar.style.backgroundColor = '#333';
    headerBar.style.color = '#fff';

    const closeButton = document.createElement('button');
    closeButton.textContent = 'Close';
    closeButton.style.cursor = 'pointer';
    closeButton.onclick = () => this.toggle(false);

    headerBar.appendChild(closeButton);
    globeModal.appendChild(headerBar);

    const leafletMapContainer = document.createElement('div');
    leafletMapContainer.id = 'leaflet-map-container';
    leafletMapContainer.style.flex = '1';
    leafletMapContainer.style.width = '100%';
    leafletMapContainer.style.height = '100%';
    globeModal.appendChild(leafletMapContainer);

    document.body.appendChild(globeModal);
  }

  toggle(show) {
    this.isOpen = show !== undefined ? show : !this.isOpen;
    const globeModal = document.getElementById('globe-modal');
    globeModal.style.display = this.isOpen ? 'flex' : 'none';

    if (this.isOpen && !this.map) {
      this.map = L.map('leaflet-map-container').setView([0, 0], 2);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(this.map);

      this.runnerMarker = L.marker([0, 0]).addTo(this.map);

      DISTRICTS.forEach(district => {
        const marker = L.marker([district.lat, district.lng]).addTo(this.map);
        marker.on('click', () => {
          this.onSelectDistrict(district);
          this.toggle(false);
        });
      });

      setTimeout(() => this.map && this.map.invalidateSize(), 50);
    }
  }

  updateMarker(lat, lng) {
    if (this.runnerMarker) {
      this.runnerMarker.setLatLng([lat, lng]);
    }
  }
}