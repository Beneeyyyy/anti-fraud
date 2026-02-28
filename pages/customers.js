// Customers Page Component
const CustomersPage = {
    render: () => {
        return `
            <div class="w-full space-y-6 text-left">
                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Total Customers</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-800">12</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Active</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                <polyline points="17 6 23 6 23 12"></polyline>
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-green-600">10</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Dormant</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </div>
                        <h3 class="text-3xl font-bold text-orange-600">2</h3>
                    </div>
                    <div class="bg-white border border-gray-200 p-6 rounded-xl">
                        <div class="flex justify-between items-start mb-3">
                            <p class="text-xs text-gray-500">Total Revenue</p>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#eab308" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                            </svg>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-800">Rp 6.580.000</h3>
                    </div>
                </div>

                <!-- Customer Segmentation -->
                <div class="bg-white border border-gray-200 p-6 rounded-xl">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Customer Segmentation</h3>
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div class="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 class="text-3xl font-bold text-gray-800 mb-1">1</h4>
                            <p class="text-sm text-gray-600">VIP</p>
                        </div>
                        <div class="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 class="text-3xl font-bold text-gray-800 mb-1">4</h4>
                            <p class="text-sm text-gray-600">High Value</p>
                        </div>
                        <div class="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 class="text-3xl font-bold text-gray-800 mb-1">3</h4>
                            <p class="text-sm text-gray-600">Medium Value</p>
                        </div>
                        <div class="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 class="text-3xl font-bold text-gray-800 mb-1">2</h4>
                            <p class="text-sm text-gray-600">New Customer</p>
                        </div>
                        <div class="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 class="text-3xl font-bold text-gray-800 mb-1">2</h4>
                            <p class="text-sm text-gray-600">At Risk</p>
                        </div>
                    </div>
                </div>

                <!-- Customer Database Table -->
                <div class="bg-white border border-gray-200 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-800 mb-4">Customer Database</h3>
                    
                    <!-- Search & Filters -->
                    <div class="flex gap-3 mb-4">
                        <div class="flex-1 relative">
                            <svg class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            <input type="text" placeholder="Search by name or phone..." class="w-full pl-10 pr-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                        </div>
                        <select class="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                            <option>All Segments</option>
                            <option>VIP</option>
                            <option>High Value</option>
                            <option>Medium Value</option>
                            <option>New Customer</option>
                            <option>At Risk</option>
                        </select>
                        <select class="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                            <option>All Status</option>
                            <option>Active</option>
                            <option>Inactive</option>
                        </select>
                    </div>

                    <!-- Table -->
                    <div class="overflow-x-auto">
                        <table class="w-full">
                            <thead>
                                <tr class="border-b border-gray-200 bg-gray-50">
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Customer</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">WhatsApp</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Location</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Segment</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Transactions</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Total Spent</th>
                                    <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr class="border-b border-gray-100 hover:bg-gray-50">
                                    <td class="py-4 px-4">
                                        <div class="font-semibold text-gray-800 text-sm">Budi Santoso</div>
                                        <div class="text-xs text-gray-500">Since Oct 2025</div>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-600">+628123456081</td>
                                    <td class="py-4 px-4 text-sm text-gray-600">Jakarta Pusat</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">28</td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">Rp 850.000</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-gray-800 text-white rounded-full text-xs font-medium">active</span>
                                    </td>
                                </tr>
                                <tr class="border-b border-gray-100 hover:bg-gray-50">
                                    <td class="py-4 px-4">
                                        <div class="font-semibold text-gray-800 text-sm">Siti Nurhalizа</div>
                                        <div class="text-xs text-gray-500">Since Nov 2025</div>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-600">+628123456082</td>
                                    <td class="py-4 px-4 text-sm text-gray-600">Jakarta Timur</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">High Value</span>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">22</td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">Rp 620.000</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-gray-800 text-white rounded-full text-xs font-medium">active</span>
                                    </td>
                                </tr>
                                <tr class="border-b border-gray-100 hover:bg-gray-50">
                                    <td class="py-4 px-4">
                                        <div class="font-semibold text-gray-800 text-sm">Ahmad Hidayat</div>
                                        <div class="text-xs text-gray-500">Since Dec 2025</div>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-600">+628123456083</td>
                                    <td class="py-4 px-4 text-sm text-gray-600">Jakarta Selatan</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Medium Value</span>
                                    </td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">15</td>
                                    <td class="py-4 px-4 text-sm text-gray-800 font-semibold">Rp 450.000</td>
                                    <td class="py-4 px-4">
                                        <span class="px-3 py-1 bg-gray-800 text-white rounded-full text-xs font-medium">active</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    }
};
