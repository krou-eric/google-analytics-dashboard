document.addEventListener("DOMContentLoaded", () => {

    //  CONFIGURATION & COULEURS 
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748b';
    
    // Palette de couleurs harmonisée (utilisée pour les barres et le donut)
    const categoryColors = ['#6366f1', '#f43f5e', '#fbbf24', '#10b981', '#8b5cf6'];

    //  DONNÉES 
    const gaData = {
        2023: {
            users: 9850, sessions: 14320, engagement: 58.2, conversions: 920,
            usersByMonth: [1200, 1350, 1500, 1600, 1700, 1500],
            sessionsByMonth: [1800, 1950, 2100, 2300, 2500, 2470],
            topPages: {
                labels: ['Accueil', 'Produits', 'Contact', 'Blog', 'À propos'],
                values: [4200, 3100, 1800, 1400, 900]
            },
            categories: [38, 26, 18, 10, 8]
        },
        2024: {
            users: 12450, sessions: 18320, engagement: 62.4, conversions: 1284,
            usersByMonth: [1600, 1750, 1900, 2100, 2300, 2800],
            sessionsByMonth: [2200, 2450, 2700, 2950, 3150, 3870],
            topPages: {
                labels: ['Accueil', 'Produits', 'Blog', 'Contact', 'Checkout'],
                values: [5200, 4100, 2600, 1800, 1620]
            },
            categories: [42, 28, 15, 9, 6]
        }
    };

    //  INITIALISATION DES GRAPHIQUES 

    const mainChart = new Chart(document.getElementById('mainChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
            datasets: [
                { label: 'Users', data: gaData[2024].usersByMonth, borderColor: '#6366f1', tension: 0.4, fill: true, backgroundColor: 'rgba(99, 102, 241, 0.05)', borderWidth: 3 },
                { label: 'Sessions', data: gaData[2024].sessionsByMonth, borderColor: '#10b981', tension: 0.4, borderWidth: 3 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const donutChart = new Chart(document.getElementById('donutChart'), {
        type: 'doughnut',
        data: {
            labels: ['Électronique', 'Mode', 'Maison', 'Loisirs', 'Beauté'],
            datasets: [{ data: gaData[2024].categories, backgroundColor: categoryColors, borderWidth: 0 }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            cutout: '75%',
            plugins: { legend: { position: 'bottom', labels: { usePointStyle: true } } }
        }
    });

    const barChart = new Chart(document.getElementById('barChart'), {
        type: 'bar',
        data: {
            labels: gaData[2024].topPages.labels,
            datasets: [{ label: 'Vues', data: gaData[2024].topPages.values, backgroundColor: categoryColors, borderRadius: 8 }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { legend: { display: false } },
            onClick: (event, elements) => {
                if (elements.length > 0) {
                    // EFFET INTERACTIF : On change le donut au clic sur une barre
                    const randomData = Array.from({length: 5}, () => Math.floor(Math.random() * 50) + 10);
                    donutChart.data.datasets[0].data = randomData;
                    donutChart.update();
                }
            }
        }
    });

    // --- 4. FONCTION DE MISE À JOUR (ANNÉES) ---
    window.updateData = function(year) {
        const data = gaData[year];
        const cards = document.querySelectorAll('.card, .kpi-card');
        const loader = document.getElementById('loader-bar');

        // Animation de chargement
        loader.style.width = "40%";
        loader.style.opacity = "1";
        cards.forEach(c => c.classList.add('is-loading'));

        setTimeout(() => {
            // Update KPIs (Compteurs)
            const kpis = document.querySelectorAll('.kpi-value');
            kpis[0].innerText = data.users.toLocaleString();
            kpis[1].innerText = data.sessions.toLocaleString();
            kpis[2].innerText = data.engagement + " %";
            kpis[3].innerText = data.conversions.toLocaleString();

            // Update Graphiques
            mainChart.data.datasets[0].data = data.usersByMonth;
            mainChart.data.datasets[1].data = data.sessionsByMonth;
            barChart.data.labels = data.topPages.labels;
            barChart.data.datasets[0].data = data.topPages.values;
            donutChart.data.datasets[0].data = data.categories;

            mainChart.update();
            barChart.update();
            donutChart.update();

            // Fin chargement
            loader.style.width = "100%";
            setTimeout(() => {
                loader.style.opacity = "0";
                loader.style.width = "0%";
                cards.forEach(c => c.classList.remove('is-loading'));
            }, 300);
        }, 600);
    };

    // --- 5. SYSTÈME DE RECHERCHE AMÉLIORÉ ---
    const searchInput = document.getElementById('dashboardSearch');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const allCards = document.querySelectorAll('.card');

            allCards.forEach(card => {
                //  On récupère le titre de la carte
                const titleText = card.querySelector('h3').innerText.toLowerCase();
                
                //  On récupère les labels du graphique à l'intérieur de cette carte (si applicable)
                const canvas = card.querySelector('canvas');
                let chartLabels = "";
                if (canvas) {
                    const chartInstance = Chart.getChart(canvas); // Récupère l'instance Chart.js
                    if (chartInstance && chartInstance.data.labels) {
                        chartLabels = chartInstance.data.labels.join(" ").toLowerCase();
                    }
                }

                //  On vérifie si le terme est dans le titre OU dans les labels
                if (titleText.includes(term) || chartLabels.includes(term)) {
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                    card.style.pointerEvents = "auto";
                    card.style.filter = "grayscale(0%)";
                } else {
                    card.style.opacity = "0.15";
                    card.style.transform = "scale(0.98)";
                    card.style.pointerEvents = "none";
                    card.style.filter = "grayscale(100%)"; // Ajoute un petit effet gris pour mieux distinguer
                }
            });
        });
    }

    // AUTRES ACTIONS 
    const themeBtn = document.getElementById('themeToggle');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        const icon = themeBtn.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });

    window.exportToPDF = function() {
        const element = document.querySelector('.main-content');
        html2pdf().from(element).save('dashboard-analytics.pdf');
    };

    // Lancement par défaut
    window.updateData('2024');



// --- GESTION DU MENU BURGER ---
const menuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.querySelector('.sidebar');

if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        // Change l'icône entre barres et croix
        const icon = menuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });
}

// Fermer le menu quand on clique sur un bouton de la sidebar (sur mobile)
sidebar.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
        if (window.innerWidth <= 1024) {
            sidebar.classList.remove('active');
            menuBtn.querySelector('i').classList.add('fa-bars');
            menuBtn.querySelector('i').classList.remove('fa-times');
        }
    });
});
});