// Geolocation Page Component
const GeolocationPage = {
    render: () => {
        setTimeout(() => {
            GeolocationPage.initMap();
        }, 100);
        
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Header -->
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-2xl font-bold text-gray-800">Customer Geolocation Mapping</h2>
                        <p class="text-sm text-gray-500 mt-1">Visualisasi persebaran pelanggan & potensi ekspansi</p>
                    </div>
                </div>

                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Total Locations</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                                <circle cx="12" cy="10" r="3"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800">12</h3>
                        <p class="text-xs text-gray-500 mt-1">Active areas</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Top Area</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                        <h3 class="text-xl font-bold text-green-600">Jakarta Selatan</h3>
                        <p class="text-xs text-gray-500 mt-1">45% customers</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Coverage Area</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="2" y1="12" x2="22" y2="12"/>
                                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-purple-600">8</h3>
                        <p class="text-xs text-gray-500 mt-1">Cities covered</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Expansion Potential</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                                <polyline points="17 6 23 6 23 12"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-amber-600">High</h3>
                        <p class="text-xs text-gray-500 mt-1">3 new areas</p>
                    </div>
                </div>

                <!-- Map Container -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Customer Distribution Map</h3>
                    <div id="map" style="height: 500px; border-radius: 8px;"></div>
                </div>

                <!-- Area Clusters -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Top Performing Areas</h3>
                        <div class="space-y-3">
                            <div data-city="Jakarta Selatan" class="flex items-center justify-between p-3 bg-green-50 rounded-lg cursor-pointer hover:bg-green-100 transition-colors">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Jakarta Selatan</h4>
                                        <p class="text-xs text-gray-500">DKI Jakarta</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-lg font-bold text-green-600">45%</p>
                                    <p class="text-xs text-gray-500">54 customers</p>
                                </div>
                            </div>
                            <div data-city="Bandung" class="flex items-center justify-between p-3 bg-blue-50 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Bandung</h4>
                                        <p class="text-xs text-gray-500">Jawa Barat</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-lg font-bold text-blue-600">22%</p>
                                    <p class="text-xs text-gray-500">26 customers</p>
                                </div>
                            </div>
                            <div data-city="Surabaya" class="flex items-center justify-between p-3 bg-purple-50 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Surabaya</h4>
                                        <p class="text-xs text-gray-500">Jawa Timur</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-lg font-bold text-purple-600">18%</p>
                                    <p class="text-xs text-gray-500">22 customers</p>
                                </div>
                            </div>
                            <div data-city="Yogyakarta" class="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                                <div class="flex items-center gap-3">
                                    <div class="w-10 h-10 bg-gray-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                                    <div>
                                        <h4 class="font-semibold text-gray-800">Yogyakarta</h4>
                                        <p class="text-xs text-gray-500">DI Yogyakarta</p>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <p class="text-lg font-bold text-gray-600">15%</p>
                                    <p class="text-xs text-gray-500">18 customers</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">Expansion Opportunities</h3>
                        <div class="space-y-3">
                            <div data-city="Semarang" class="bg-amber-50 border border-amber-200 rounded-lg p-4 cursor-pointer hover:bg-amber-100 transition-colors">
                                <div class="flex items-start gap-3">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    <div>
                                        <h5 class="font-semibold text-amber-800 mb-1">Semarang</h5>
                                        <p class="text-xs text-amber-700 mb-2">High potential market with growing demand</p>
                                        <p class="text-xs text-amber-600 font-medium">Estimated: 15-20 new customers</p>
                                    </div>
                                </div>
                            </div>
                            <div data-city="Bali" class="bg-amber-50 border border-amber-200 rounded-lg p-4 cursor-pointer hover:bg-amber-100 transition-colors">
                                <div class="flex items-start gap-3">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    <div>
                                        <h5 class="font-semibold text-amber-800 mb-1">Bali</h5>
                                        <p class="text-xs text-amber-700 mb-2">Tourism hub with premium customer base</p>
                                        <p class="text-xs text-amber-600 font-medium">Estimated: 10-15 new customers</p>
                                    </div>
                                </div>
                            </div>
                            <div data-city="Medan" class="bg-amber-50 border border-amber-200 rounded-lg p-4 cursor-pointer hover:bg-amber-100 transition-colors">
                                <div class="flex items-start gap-3">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"/>
                                        <polyline points="12 6 12 12 16 14"/>
                                    </svg>
                                    <div>
                                        <h5 class="font-semibold text-amber-800 mb-1">Medan</h5>
                                        <p class="text-xs text-amber-700 mb-2">Untapped market in North Sumatra region</p>
                                        <p class="text-xs text-amber-600 font-medium">Estimated: 8-12 new customers</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    initMap: () => {
        // Initialize Leaflet map - centered on Indonesia
        const map = L.map('map').setView([-2.5, 118.0], 5);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(map);
        
        // City coordinates for area cards
        const cityCoords = {
            'Jakarta Selatan': [-6.2615, 106.8106, 12],
            'Bandung': [-6.9175, 107.6191, 12],
            'Surabaya': [-7.2575, 112.7521, 12],
            'Yogyakarta': [-7.7956, 110.3695, 12],
            'Semarang': [-6.9667, 110.4167, 12],
            'Bali': [-8.4095, 115.1889, 11],
            'Medan': [3.5952, 98.6722, 12]
        };
        
        // Store map reference
        GeolocationPage.map = map;
        GeolocationPage.cityCoords = cityCoords;
        
        // Customer locations data - All cities
        const locations = [
            // Jakarta Selatan (54 customers - 45%)
            { lat: -6.2615, lng: 106.7810, name: 'Agus Setiawan', area: 'Kebayoran Baru', city: 'Jakarta Selatan', customers: 8 },
            { lat: -6.2297, lng: 106.8253, name: 'Maya Sari', area: 'Tebet', city: 'Jakarta Selatan', customers: 6 },
            { lat: -6.2476, lng: 106.8408, name: 'Yani Andini', area: 'Pancoran', city: 'Jakarta Selatan', customers: 7 },
            { lat: -6.2088, lng: 106.8456, name: 'Siti Nurhaliza', area: 'Menteng', city: 'Jakarta Selatan', customers: 9 },
            { lat: -6.1944, lng: 106.8229, name: 'Rudi Hartono', area: 'Kemang', city: 'Jakarta Selatan', customers: 4 },
            { lat: -6.2615, lng: 106.8106, name: 'Ahmad Hidayat', area: 'Senayan', city: 'Jakarta Selatan', customers: 5 },
            { lat: -6.2297, lng: 106.7890, name: 'Rina Kusuma', area: 'Pondok Indah', city: 'Jakarta Selatan', customers: 4 },
            { lat: -6.2088, lng: 106.7650, name: 'Dewi Lestari', area: 'Bintaro', city: 'Jakarta Selatan', customers: 3 },
            { lat: -6.2400, lng: 106.8000, name: 'Cluster A', area: 'Cilandak', city: 'Jakarta Selatan', customers: 5 },
            { lat: -6.2700, lng: 106.7900, name: 'Cluster B', area: 'Lebak Bulus', city: 'Jakarta Selatan', customers: 3 },
            
            // Bandung (26 customers - 22%)
            { lat: -6.9175, lng: 107.6191, name: 'Toko Bandung 1', area: 'Dago', city: 'Bandung', customers: 7 },
            { lat: -6.9147, lng: 107.6098, name: 'Toko Bandung 2', area: 'Cihampelas', city: 'Bandung', customers: 6 },
            { lat: -6.9039, lng: 107.6186, name: 'Toko Bandung 3', area: 'Pasteur', city: 'Bandung', customers: 5 },
            { lat: -6.9344, lng: 107.6407, name: 'Toko Bandung 4', area: 'Buah Batu', city: 'Bandung', customers: 4 },
            { lat: -6.8889, lng: 107.6194, name: 'Toko Bandung 5', area: 'Setiabudhi', city: 'Bandung', customers: 4 },
            
            // Surabaya (22 customers - 18%)
            { lat: -7.2575, lng: 112.7521, name: 'Toko Surabaya 1', area: 'Tunjungan', city: 'Surabaya', customers: 6 },
            { lat: -7.2819, lng: 112.7950, name: 'Toko Surabaya 2', area: 'Gubeng', city: 'Surabaya', customers: 5 },
            { lat: -7.2492, lng: 112.7508, name: 'Toko Surabaya 3', area: 'Darmo', city: 'Surabaya', customers: 5 },
            { lat: -7.3207, lng: 112.7278, name: 'Toko Surabaya 4', area: 'Wiyung', city: 'Surabaya', customers: 3 },
            { lat: -7.2754, lng: 112.6426, name: 'Toko Surabaya 5', area: 'Lakarsantri', city: 'Surabaya', customers: 3 },
            
            // Yogyakarta (18 customers - 15%)
            { lat: -7.7956, lng: 110.3695, name: 'Toko Jogja 1', area: 'Malioboro', city: 'Yogyakarta', customers: 5 },
            { lat: -7.7826, lng: 110.3608, name: 'Toko Jogja 2', area: 'Sleman', city: 'Yogyakarta', customers: 4 },
            { lat: -7.8014, lng: 110.3644, name: 'Toko Jogja 3', area: 'Kota Gede', city: 'Yogyakarta', customers: 4 },
            { lat: -7.7689, lng: 110.3772, name: 'Toko Jogja 4', area: 'Seturan', city: 'Yogyakarta', customers: 3 },
            { lat: -7.8034, lng: 110.3900, name: 'Toko Jogja 5', area: 'Bantul', city: 'Yogyakarta', customers: 2 }
        ];
        
        // Add markers with clustering
        locations.forEach(loc => {
            const marker = L.circleMarker([loc.lat, loc.lng], {
                radius: 6 + (loc.customers * 1.5),
                fillColor: loc.customers > 6 ? '#10b981' : loc.customers > 4 ? '#3b82f6' : '#a855f7',
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.7
            }).addTo(map);
            
            marker.bindPopup(`
                <div style="padding: 8px;">
                    <h4 style="font-weight: bold; margin-bottom: 4px;">${loc.area}</h4>
                    <p style="font-size: 11px; color: #888; margin-bottom: 4px;">${loc.city}</p>
                    <p style="font-size: 12px; color: #666; margin-bottom: 4px;">Lead: ${loc.name}</p>
                    <p style="font-size: 12px; font-weight: bold; color: #3b82f6;">${loc.customers} customers</p>
                </div>
            `);
        });
        
        // Add click handlers to area cards
        setTimeout(() => {
            document.querySelectorAll('[data-city]').forEach(card => {
                card.addEventListener('click', function() {
                    const city = this.getAttribute('data-city');
                    GeolocationPage.flyToCity(city);
                });
            });
        }, 200);
    },
    
    flyToCity: (cityName) => {
        const coords = GeolocationPage.cityCoords[cityName];
        if (coords && GeolocationPage.map) {
            GeolocationPage.map.flyTo([coords[0], coords[1]], coords[2], {
                duration: 1.5
            });
            
            // Scroll to map
            document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
};
