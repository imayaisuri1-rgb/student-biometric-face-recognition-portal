document.addEventListener('DOMContentLoaded', () => {

    // Chart Global Defaults
    Chart.defaults.color = '#9aa0a6'; // var(--text-muted) equivalent
    Chart.defaults.font.family = "'Outfit', sans-serif";
    Chart.defaults.scale.grid.color = 'rgba(255, 255, 255, 0.05)';
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(22, 22, 35, 0.9)';
    Chart.defaults.plugins.tooltip.titleColor = '#00f2fe';
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(0, 242, 254, 0.2)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;

    // 1. Main Traffic Line Chart
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');

    // Gradient for line chart
    const gradientTraffic = ctxTraffic.createLinearGradient(0, 0, 0, 400);
    gradientTraffic.addColorStop(0, 'rgba(0, 242, 254, 0.5)');
    gradientTraffic.addColorStop(1, 'rgba(0, 242, 254, 0.05)');

    new Chart(ctxTraffic, {
        type: 'line',
        data: {
            labels: ['7am', '8am', '9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm', '5pm'],
            datasets: [{
                label: 'Successful Verifications',
                data: [120, 850, 420, 150, 600, 800, 300, 150, 400, 600, 180],
                borderColor: '#00f2fe',
                backgroundColor: gradientTraffic,
                borderWidth: 2,
                pointBackgroundColor: '#0a0a0f',
                pointBorderColor: '#00f2fe',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4 // Smooth curves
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
                    grid: { drawBorder: false }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

    // 2. Confidence Semi-Circle (Doughnut)
    const ctxConfidence = document.getElementById('confidenceChart').getContext('2d');
    new Chart(ctxConfidence, {
        type: 'doughnut',
        data: {
            labels: ['Confidence', 'Mismatches/Errors'],
            datasets: [{
                data: [98.4, 1.6],
                backgroundColor: ['#00f2fe', 'rgba(255, 255, 255, 0.05)'],
                borderWidth: 0,
                cutout: '80%',
                circumference: 180,
                rotation: 270
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }
            }
        }
    });

    // 3. Department Breakdown (Doughnut)
    const ctxDept = document.getElementById('departmentChart').getContext('2d');
    new Chart(ctxDept, {
        type: 'doughnut',
        data: {
            labels: ['Computer Science', 'Engineering', 'Business', 'Arts', 'Sciences'],
            datasets: [{
                data: [35, 25, 20, 10, 10],
                backgroundColor: [
                    '#4e54c8', '#8f94fb', '#00f2fe', '#4facfe', 'rgba(255,255,255,0.2)'
                ],
                borderWidth: 2,
                borderColor: '#0a0a0f',
                cutout: '65%'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { padding: 20, usePointStyle: true }
                }
            }
        }
    });

    // 4. Processing Times (Bar Chart)
    const ctxProcessing = document.getElementById('processingChart').getContext('2d');

    // Gradient for Bars
    const gradientBar = ctxProcessing.createLinearGradient(0, 0, 0, 400);
    gradientBar.addColorStop(0, '#8f94fb');
    gradientBar.addColorStop(1, '#4e54c8');

    new Chart(ctxProcessing, {
        type: 'bar',
        data: {
            labels: ['Main Gate', 'Library', 'Gym', 'Lab 1', 'Lab 2', 'Dorm C', 'Dorm D'],
            datasets: [{
                label: 'Avg Response Time (ms)',
                data: [120, 85, 95, 140, 155, 80, 90],
                backgroundColor: gradientBar,
                borderRadius: 4,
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
                    title: { display: true, text: 'Milliseconds (ms)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });

});
