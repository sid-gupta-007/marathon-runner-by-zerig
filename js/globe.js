// Import districts data
import { DISTRICTS } from './city.js';

export { DISTRICTS };

// Function to convert world coordinates to globe coordinates
export function convertWorldToGlobe(x, y, z) {
  // Implement conversion logic here
  const lat = Math.asin(z / Math.sqrt(x * x + y * y + z * z)) * (180 / Math.PI);
  const lng = Math.atan2(y, x) * (180 / Math.PI);
  return { lat, lng };
}

// Class to handle the globe map
export class GlobeMap {
  constructor(onSelectDistrict) {
    this.onSelectDistrict = onSelectDistrict;
    this.globeModal = document.getElementById('globe-modal');
    this.mapContainer = document.getElementById('leaflet-map-container');
  }

  toggle(show) {
    if (show) {
      this.globeModal.style.display = 'block';
      this.map = L.map('leaflet-map-container').setView([0, 0], 2);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(this.map);

      // Add live runner marker
      this.runnerMarker = L.marker([0, 0]).addTo(this.map);

      // Add district markers
      DISTRICTS.forEach(district => {
        const marker = L.marker([district.lat, district.lng]).addTo(this.map);
        marker.on('click', () => {
          this.onSelectDistrict(district);
        });
      });
    } else {
      this.globeModal.style.display = 'none';
    }
  }

  updateMarker(lat, lng) {
    if (this.runnerMarker) {
      this.runnerMarker.setLatLng([lat, lng]);
    }
  }
}