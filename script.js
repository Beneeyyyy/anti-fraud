// Router - mapping page number ke component
const router = {
    1: DashboardPage,
    2: SalesPage,
    3: CustomersPage,
    4: GeolocationPage
};

function showContent(pageNumber) {
    const contentDisplay = document.getElementById('content-display');

    // Update active button
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach((btn, index) => {
        if (index === pageNumber - 1) {
            btn.classList.remove('bg-gray-300', 'text-gray-600');
            btn.classList.add('bg-indigo-500', 'text-white');
        } else {
            btn.classList.remove('bg-indigo-500', 'text-white');
            btn.classList.add('text-gray-600');
        }
    });

    // Render page component
    const page = router[pageNumber];
    if (page) {
        contentDisplay.innerHTML = page.render();
        
        // Initialize charts if on dashboard
        if (pageNumber === 1) {
            setTimeout(() => {
                initDashboardCharts();
            }, 100);
        }
    } else {
        contentDisplay.innerHTML = '<p class="text-gray-400 text-lg">Halaman tidak ditemukan</p>';
    }
}

// Initialize Dashboard Charts
function initDashboardCharts() {
    // Bar Chart - Branch Performance
    const branchCtx = document.getElementById('branchChart');
    if (branchCtx) {
        new Chart(branchCtx, {
            type: 'bar',
            data: {
                labels: ['Jakarta', 'Bandung', 'Surabaya', 'Medan', 'Bali'],
                datasets: [{
                    label: 'Penjualan',
                    data: [437, 482, 396, 404, 401],
                    backgroundColor: '#6366f1',
                    borderRadius: 6
                }, {
                    label: 'Target',
                    data: [400, 450, 400, 400, 420],
                    backgroundColor: '#10b981',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 600,
                        ticks: {
                            callback: function(value) {
                                return value;
                            }
                        }
                    }
                }
            }
        });
    }

    // Pie Chart - Payment Methods
    const paymentCtx = document.getElementById('paymentChart');
    if (paymentCtx) {
        new Chart(paymentCtx, {
            type: 'pie',
            data: {
                labels: ['Debit 31%', 'E-Wallet 21%', 'Cash 13%', 'Credit 19%', 'QRIS 16%'],
                datasets: [{
                    data: [31, 21, 13, 19, 16],
                    backgroundColor: [
                        '#10b981',
                        '#3b82f6',
                        '#f59e0b',
                        '#8b5cf6',
                        '#ef4444'
                    ],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'right'
                    }
                }
            }
        });
    }
}

// Load dashboard on startup
window.addEventListener('DOMContentLoaded', () => {
    showContent(1);
});
