// Sales / POS Page Component
const SalesPage = {
    render: () => {
        return `
            <div class="w-full h-full">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
                    <!-- Left Column - Products -->
                    <div class="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6 overflow-hidden flex flex-col">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">Products</h2>
                        
                        <!-- Scrollable Product Grid -->
                        <div class="overflow-y-auto flex-1 pr-2">
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <!-- Product Card 1 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Kopi Arabika</h3>
                                    <p class="text-xs text-gray-500 mb-2">Beverages</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 25.000</p>
                                    <p class="text-xs text-gray-500">Stock: 150</p>
                                </div>

                                <!-- Product Card 2 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Kopi Latte</h3>
                                    <p class="text-xs text-gray-500 mb-2">Beverages</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 30.000</p>
                                    <p class="text-xs text-gray-500">Stock: 120</p>
                                </div>

                                <!-- Product Card 3 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Cappuccino</h3>
                                    <p class="text-xs text-gray-500 mb-2">Beverages</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 28.000</p>
                                    <p class="text-xs text-gray-500">Stock: 100</p>
                                </div>

                                <!-- Product Card 4 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Espresso</h3>
                                    <p class="text-xs text-gray-500 mb-2">Beverages</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 20.000</p>
                                    <p class="text-xs text-gray-500">Stock: 80</p>
                                </div>

                                <!-- Product Card 5 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Croissant</h3>
                                    <p class="text-xs text-gray-500 mb-2">Pastry</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 15.000</p>
                                    <p class="text-xs text-gray-500">Stock: 200</p>
                                </div>

                                <!-- Product Card 6 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Chocolate Cake</h3>
                                    <p class="text-xs text-gray-500 mb-2">Dessert</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 35.000</p>
                                    <p class="text-xs text-gray-500">Stock: 50</p>
                                </div>

                                <!-- Product Card 7 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Sandwich</h3>
                                    <p class="text-xs text-gray-500 mb-2">Food</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 25.000</p>
                                    <p class="text-xs text-gray-500">Stock: 75</p>
                                </div>

                                <!-- Product Card 8 -->
                                <div class="bg-amber-50 border border-gray-200 rounded-lg p-4 hover:shadow-md transition cursor-pointer">
                                    <div class="flex items-center justify-center h-24 mb-3">
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f97316" stroke-width="2">
                                            <circle cx="9" cy="21" r="1" />
                                            <circle cx="20" cy="21" r="1" />
                                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                        </svg>
                                    </div>
                                    <h3 class="font-semibold text-gray-800 text-sm mb-1">Matcha Latte</h3>
                                    <p class="text-xs text-gray-500 mb-2">Beverages</p>
                                    <p class="font-bold text-gray-800 mb-1">Rp 32.000</p>
                                    <p class="text-xs text-gray-500">Stock: 90</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Right Column - Current Sale -->
                    <div class="bg-white rounded-xl border border-gray-200 p-6 flex flex-col">
                        <h2 class="text-xl font-bold text-gray-800 mb-4">Current Sale</h2>
                        
                        <!-- Customer Info -->
                        <div class="space-y-3 mb-6">
                            <input type="text" placeholder="Customer Name" class="w-full px-4 py-3 bg-gray-100 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                            <input type="text" placeholder="WhatsApp Number (+628...)" class="w-full px-4 py-3 bg-gray-100 rounded-lg border-0 focus:ring-2 focus:ring-indigo-500 outline-none text-sm">
                        </div>

                        <!-- Cart Items -->
                        <div class="mb-6 py-8 flex items-center justify-center border-y border-gray-200">
                            <p class="text-gray-400 text-center text-sm">Cart is empty</p>
                        </div>

                        <!-- Total & Checkout -->
                        <div class="space-y-4">
                            <div class="flex justify-between items-center pb-4 border-b border-gray-200">
                                <span class="text-lg font-semibold text-gray-800">Total</span>
                                <span class="text-2xl font-bold text-gray-800">Rp 0</span>
                            </div>
                            
                            <button class="w-full bg-gray-600 hover:bg-gray-700 text-white py-4 rounded-lg font-semibold flex items-center justify-center gap-2 transition">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                                </svg>
                                Process & Send to WhatsApp
                            </button>

                            <div class="flex justify-between text-sm text-gray-600 pt-2">
                                <span>Items: <span class="font-semibold">0</span></span>
                                <span>Products: <span class="font-semibold">0</span></span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
};
