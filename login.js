document.addEventListener('DOMContentLoaded', () => {

    const biometricBtn = document.getElementById('btn-face-login');
    const biometricUI = document.getElementById('biometric-ui');
    const loginArt = document.getElementById('login-art');
    const closeScan = document.getElementById('close-scan');
    const scanStatus = document.getElementById('login-scan-status');
    const trackingBox = document.getElementById('login-tracking-box');

    let scanInterval;
    let authTimeout;

    // Open Biometric Scanner
    biometricBtn.addEventListener('click', (e) => {
        e.preventDefault();

        loginArt.style.opacity = '0';
        setTimeout(() => {
            biometricUI.classList.add('active');
            startFakeScan();
        }, 300);
    });

    // Close Biometric Scanner
    closeScan.addEventListener('click', () => {
        stopFakeScan();
        biometricUI.classList.remove('active');
        loginArt.style.opacity = '1';
    });

    function startFakeScan() {
        biometricUI.classList.add('scanning');
        trackingBox.classList.remove('matched');
        scanStatus.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Initializing camera...';
        scanStatus.style.color = "var(--text-main)";

        setTimeout(() => {
            scanStatus.innerHTML = '<i class="fa-solid fa-face-viewfinder"></i> Scanning face...';
            scanStatus.style.color = "var(--accent)";

            // Mock random auth time
            authTimeout = setTimeout(() => {
                biometricUI.classList.remove('scanning');
                trackingBox.classList.add('matched');
                scanStatus.innerHTML = '<i class="fa-solid fa-check-circle"></i> Identity Verified! Redirecting...';
                scanStatus.style.color = "var(--success)";

                // Redirect loop
                setTimeout(() => {
                    window.location.href = 'index.html'; // Redirect to dashboard
                }, 1500);

            }, 3000);

        }, 1000); // 1 sec to "initialize"
    }

    function stopFakeScan() {
        clearTimeout(authTimeout);
        biometricUI.classList.remove('scanning');
        trackingBox.classList.remove('matched');
    }

    // Standard Form Handlng
    document.getElementById('standard-login').addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = document.querySelector('.btn-primary');
        const origText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Authenticating';

        setTimeout(() => {
            window.location.href = 'index.html'; // Redirect on standard login
        }, 1200);
    });

});
