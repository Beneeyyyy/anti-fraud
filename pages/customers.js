// Stock Opname & Discrepancy Monitoring Page Component
const CustomersPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Header -->
                <div class="mb-6">
                    <h2 class="text-2xl font-bold text-gray-800">Stock Opname & Discrepancy Monitoring</h2>
                    <p class="text-sm text-gray-500">Monitoring selisih stok sistem vs fisik dengan threshold alert</p>
                </div>

                <!-- Summary Cards -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Total Selisih Nilai</p>
                        <h3 class="text-2xl font-bold text-red-600 mb-1">Rp 460.000</h3>
                        <p class="text-xs text-gray-500">Akumulasi dari semua produk</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Critical Issues</p>
                        <div class="flex items-center gap-2 mb-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <line x1="12" y1="8" x2="12" y2="12"/>
                                <line x1="12" y1="16" x2="12.01" y2="16"/>
                            </svg>
                            <h3 class="text-2xl font-bold text-gray-800">0</h3>
                        </div>
                        <p class="text-xs text-gray-500">Selisih > 10 unit</p>
                    </div>
                    <div class="bg-white border border-gray-200 p-5 rounded-lg">
                        <p class="text-xs text-gray-500 mb-2">Warning</p>
                        <div class="flex items-center gap-2 mb-1">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                                <line x1="12" y1="9" x2="12" y2="13"/>
                                <line x1="12" y1="17" x2="12.01" y2="17"/>
                            </svg>
                            <h3 class="text-2xl font-bold text-gray-800">5</h3>
                        </div>
                        <p class="text-xs text-gray-500">Selisih 5-10 unit</p>
                    </div>
                </div>

                <!-- Filter Section -->
                <div class="bg-white border border-gray-200 p-4 rounded-lg flex items-center gap-4">
                    <button class="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">
                        Cabang Jakarta Pusat
                    </button>
                    <button class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300">
                        Semua Status
                    </button>
                    <div class="flex items-center gap-2 ml-4">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.35-4.35"/>
                        </svg>
                        <input type="text" placeholder="Cari produk..." class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                    </div>
                </div>

                <!-- Stock Opname Table -->
                <div class="bg-white border border-gray-200 rounded-lg overflow-hidden">
                    <div class="p-5 border-b border-gray-200 flex items-center justify-between">
                        <h3 class="text-base font-semibold text-gray-800">Stock Opname - Cabang Jakarta Pusat</h3>
                        <span class="text-sm text-gray-500">8 produk</span>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead class="bg-gray-50">
                                <tr>
                                    <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Produk</th>
                                    <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Stok Sistem</th>
                                    <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Stok Fisik</th>
                                    <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Selisih</th>
                                    <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Nilai Selisih</th>
                                    <th class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-200">
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Kopi Arabika</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">65</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">77</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-green-600">+12</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-red-600">Rp 60.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded">Warning</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Teh Tarik</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">70</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">80</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-green-600">+10</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-red-600">Rp 48.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded">Warning</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Nasi Goreng</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">95</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">88</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-red-600">-7</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-red-600">Rp 90.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded">Warning</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Mie Goreng</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">95</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">103</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-green-600">+8</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-red-600">Rp 72.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded">Warning</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Sandwich</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">161</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">97</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-red-600">-64</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-green-600">Rp 44.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">Normal</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Jus Jeruk</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">109</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">96</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-red-600">-13</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-green-600">Rp 22.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">Normal</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Cappuccino</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">62</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">68</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-green-600">+6</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-green-600">Rp 44.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded">Normal</span>
                                    </td>
                                </tr>
                                <tr class="hover:bg-gray-50">
                                    <td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div class="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2">
                                                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                                                </svg>
                                            </div>
                                            <span class="text-sm font-medium text-gray-800">Croissant</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">92</td>
                                    <td class="px-6 py-4 text-center text-sm text-gray-800">62</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="text-sm font-semibold text-green-600">+30</span>
                                    </td>
                                    <td class="px-6 py-4 text-right text-sm font-semibold text-red-600">Rp 144.000</td>
                                    <td class="px-6 py-4 text-center">
                                        <span class="px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded">Warning</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Threshold Alert Settings -->
                <div class="bg-white border border-gray-200 rounded-lg p-5">
                    <div class="flex items-start gap-3">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" class="flex-shrink-0 mt-0.5">
                            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                            <line x1="12" y1="9" x2="12" y2="13"/>
                            <line x1="12" y1="17" x2="12.01" y2="17"/>
                        </svg>
                        <div class="flex-1">
                            <h4 class="font-semibold text-gray-800 mb-2">Threshold Alert Settings</h4>
                            <div class="space-y-2 text-sm">
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 bg-green-500 rounded-full"></div>
                                    <span class="text-gray-700"><span class="font-semibold">Normal:</span> Selisih &lt; 5 unit</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 bg-orange-500 rounded-full"></div>
                                    <span class="text-gray-700"><span class="font-semibold">Warning:</span> Selisih 5-10 unit</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <div class="w-3 h-3 bg-red-500 rounded-full"></div>
                                    <span class="text-gray-700"><span class="font-semibold">Critical:</span> Selisih > 10 unit</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Pagination -->
                <div class="flex items-center justify-between">
                    <p class="text-sm text-gray-500">Total 48 produk</p>
                    <div class="flex items-center gap-2">
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">0</button>
                        <button class="px-3 py-1 bg-indigo-600 text-white rounded text-sm">1</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">2</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">3</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">4</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">5</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">6</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">7</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">8</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">9</button>
                        <button class="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-50">10</button>
                    </div>
                </div>
            </div>
        `;
    }
};
