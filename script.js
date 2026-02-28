// Router - mapping page number ke component
const router = {
    1: DashboardPage,
    2: SalesPage,
    3: CustomersPage,
    4: GeolocationPage,
    5: AnalyticsPage,
    6: MessagesPage,
    7: MorePage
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
    } else {
        contentDisplay.innerHTML = '<p class="text-gray-400 text-lg">Halaman tidak ditemukan</p>';
    }
}

// Load dashboard on startup
window.addEventListener('DOMContentLoaded', () => {
    showContent(1);
});
