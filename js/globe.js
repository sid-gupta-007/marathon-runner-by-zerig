// js/globe.js

import { DISTRICTS } from './city.js';

function convertWorldToGlobe(x, y, z) {
    if (x === 0 && y === 0 && z === 0) {
        return [0, 0, 0];
    }
    // Additional conversion logic here
}

class GlobeMap {
    constructor(onSelectDistrict) {
        this.onSelectDistrict = onSelectDistrict;
        this.globeModal = document.createElement('div');
        this.globeModal.id = 'globe-modal';
        this.globeModal.style.position = 'fixed';
        this.globeModal.style.top = '0';
        this.globeModal.style.left = '0';
        this.globeModal.style.width = '100%';
        this.globeModal.style.height = '100%';
        this.globeModal.style.display = 'none';
        this.globeModal.style.zIndex = '1000';
        this.globeModal.style.flexDirection = 'column';
        this.globeModal.style.justifyContent = 'center';
        this.globeModal.style.alignItems = 'center';

        const header = document.createElement('div');
        header.style.display = 'flex';
        header.style.justifyContent = 'space-between';
        header.style.width = '100%';
        header.style.padding = '10px';

        const closeButton = document.createElement('button');
        closeButton.textContent = 'Close';
        closeButton.onclick = () => this.toggle(false);

        header.appendChild(closeButton);
        this.globeModal.appendChild(header);

        const leafletContainer = document.createElement('div');
        leafletContainer.id = 'leaflet-map-container';
        leafletContainer.style.width = '100%';
        leafletContainer.style.height = '100%';
        this.globeModal.appendChild(leafletContainer);

        document.body.appendChild(this.globeModal);

        this.isOpen = false;
        this.map = null;
        this.runnerMarker = null;
    }

    toggle(show) {
        this.isOpen = show !== undefined ? show : !this.isOpen;
        this.globeModal.style.display = this.isOpen ? 'flex' : 'none';

        if (this.isOpen && !this.map) {
            this.map = L.map('leaflet-map-container').setView([51.505, -0.09], 13);
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(this.map);

            this.runnerMarker = L.marker([51.5, -0.09]).addTo(this.map);

            DISTRICTS.forEach(district => {
                const marker = L.marker(district.center).addTo(this.map);
                marker.on('click', () => this.onSelectDistrict(district));
            });

            setTimeout(() => this.map && this.map.invalidateSize(), 50);
        }
    }

    updateMarker(lat, lng) {
        if (this.runnerMarker && Number.isFinite(lat) && Number.isFinite(lng)) {
            this.runnerMarker.setLatLng([lat, lng]);
        }
    }
}

export { GlobeMap, convertWorldToGlobe, DISTRICTS };