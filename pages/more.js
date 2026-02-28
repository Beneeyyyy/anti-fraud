// More Page Component (CLV Engine)
const MorePage = {
    render: () => {
        setTimeout(() => {
            MorePage.initCharts();
        }, 100);
        
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Total CLV</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                <line x1="12" y1="5" x2="12" y2="19"/>
                                <line x1="5" y1="12" x2="19" y2="12"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800">Rp 13.2M</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Avg CLV</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                                <polyline points="17 6 23 6 23 12"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-blue-600">Rp 1.1M</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">High Value</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-purple-600">1</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">At Risk High CLV</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                <line x1="12" y1="9" x2="12" y2="13"/>
                                <line x1="12" y1="17" x2="12.01" y2="17"/>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-red-600">0</h3>
                    </div>
                </div>

                <!-- Top 10 Customers -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Top 10 Customers by Lifetime Value</h3>
                    <div class="space-y-3">
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-yellow-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                                <div><h4 class="font-semibold text-gray-800">Agus Setiawan</h4><p class="text-xs text-gray-500">High Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">VIP</span>
                                <div class="text-right"><p class="text-lg font-bold text-purple-600">Rp 2.405.000</p><p class="text-xs text-gray-500">32 transactions • Avg: Rp 75.156</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-gray-400 text-white rounded-full flex items-center justify-center font-bold">2</div>
                                <div><h4 class="font-semibold text-gray-800">Maya Sari</h4><p class="text-xs text-gray-500">High Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 1.905.000</p><p class="text-xs text-gray-500">28 transactions • Avg: Rp 68.036</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                                <div><h4 class="font-semibold text-gray-800">Budi Santoso</h4><p class="text-xs text-gray-500">High Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 1.705.000</p><p class="text-xs text-gray-500">24 transactions • Avg: Rp 71.042</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                                <div><h4 class="font-semibold text-gray-800">Yani Andini</h4><p class="text-xs text-gray-500">High Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 1.365.000</p><p class="text-xs text-gray-500">22 transactions • Avg: Rp 62.045</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">5</div>
                                <div><h4 class="font-semibold text-gray-800">Siti Nurhaliza</h4><p class="text-xs text-gray-500">High Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 1.245.000</p><p class="text-xs text-gray-500">20 transactions • Avg: Rp 62.250</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">6</div>
                                <div><h4 class="font-semibold text-gray-800">Rudi Hartono</h4><p class="text-xs text-gray-500">Medium Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Medium Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 1.045.000</p><p class="text-xs text-gray-500">18 transactions • Avg: Rp 58.056</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">7</div>
                                <div><h4 class="font-semibold text-gray-800">Ahmad Hidayat</h4><p class="text-xs text-gray-500">Medium Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Medium Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 905.000</p><p class="text-xs text-gray-500">16 transactions • Avg: Rp 56.563</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">8</div>
                                <div><h4 class="font-semibold text-gray-800">Hendro Gunawan</h4><p class="text-xs text-gray-500">Medium Value Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Medium Value</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 765.000</p><p class="text-xs text-gray-500">14 transactions • Avg: Rp 54.643</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">9</div>
                                <div><h4 class="font-semibold text-gray-800">Rina Kusuma</h4><p class="text-xs text-gray-500">At Risk Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">At Risk</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 645.000</p><p class="text-xs text-gray-500">12 transactions • Avg: Rp 53.750</p></div>
                            </div>
                        </div>
                        <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div class="flex items-center gap-3 flex-1">
                                <div class="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">10</div>
                                <div><h4 class="font-semibold text-gray-800">Dewi Lestari</h4><p class="text-xs text-gray-500">At Risk Customer</p></div>
                            </div>
                            <div class="flex items-center gap-3">
                                <span class="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">At Risk</span>
                                <div class="text-right"><p class="text-lg font-bold text-gray-800">Rp 565.000</p><p class="text-xs text-gray-500">10 transactions • Avg: Rp 56.500</p></div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Charts -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">CLV Distribution</h3>
                        <div style="height: 180px;">
                            <canvas id="clvDistChart"></canvas>
                        </div>
                    </div>
                    <div class="bg-white border border-gray-200 rounded-xl p-6">
                        <h3 class="text-lg font-semibold text-gray-800 mb-4">CLV vs Transaction Frequency</h3>
                        <div style="height: 180px;">
                            <canvas id="clvScatterChart"></canvas>
                        </div>
                    </div>
                </div>

                <!-- Retention Strategies -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                            <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                        Recommended Retention Strategies
                    </h3>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2">
                                    <polyline points="20 12 20 22 4 22 4 12"/>
                                    <rect x="2" y="7" width="20" height="5"/>
                                    <line x1="12" y1="22" x2="12" y2="7"/>
                                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-purple-800 mb-1">VIP Program</h5>
                                    <p class="text-xs text-purple-700 mb-2">Create exclusive benefits for customers with CLV > Rp 2M</p>
                                    <p class="text-xs text-purple-600 font-medium">Target: 1 customers</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                    <polyline points="20 12 20 22 4 22 4 12"/>
                                    <rect x="2" y="7" width="20" height="5"/>
                                    <line x1="12" y1="22" x2="12" y2="7"/>
                                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-green-800 mb-1">Loyalty Rewards</h5>
                                    <p class="text-xs text-green-700 mb-2">Point-based rewards for medium-high value customers</p>
                                    <p class="text-xs text-green-600 font-medium">Target: 6 customers</p>
                                </div>
                            </div>
                        </div>
                        <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
                            <div class="flex items-start gap-3">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                                </svg>
                                <div>
                                    <h5 class="font-semibold text-orange-800 mb-1">Win-Back Campaign</h5>
                                    <p class="text-xs text-orange-700 mb-2">Special offers for dormant high-value customers</p>
                                    <p class="text-xs text-orange-600 font-medium">Target: 2 at-risk customers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    initCharts: () => {
        const ctx1 = document.getElementById('clvDistChart');
        if (ctx1) {
            new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['< 500K', '500K-1M', '1M-1.5M', '1.5M-2M', '> 2M'],
                    datasets: [{
                        label: 'Customers',
                        data: [2, 4, 3, 2, 1],
                        backgroundColor: '#a855f7',
                        borderRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: { 
                            beginAtZero: true, 
                            max: 5,
                            ticks: { stepSize: 1 }
                        }
                    }
                }
            });
        }

        const ctx2 = document.getElementById('clvScatterChart');
        if (ctx2) {
            new Chart(ctx2, {
                type: 'scatter',
                data: {
                    datasets: [{
                        label: 'CLV vs Transactions',
                        data: [
                            {x: 10, y: 0.6}, {x: 12, y: 0.6}, {x: 14, y: 0.8},
                            {x: 16, y: 0.9}, {x: 18, y: 1.0}, {x: 20, y: 1.2},
                            {x: 22, y: 1.4}, {x: 24, y: 1.7}, {x: 28, y: 1.9},
                            {x: 32, y: 2.4}
                        ],
                        backgroundColor: '#3b82f6',
                        borderColor: '#3b82f6',
                        pointRadius: 5
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        x: { 
                            title: { display: true, text: 'Transactions' },
                            max: 35
                        },
                        y: { 
                            title: { display: true, text: 'CLV (M Rp)' }, 
                            beginAtZero: true,
                            max: 3
                        }
                    }
                }
            });
        }
    }
};
