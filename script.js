document.addEventListener('DOMContentLoaded', () => {
    
    // Simulate biometric scanning process continuously
    const matchStatus = document.getElementById('match-status');
    const matchedStudent = document.getElementById('matched-student');
    const scannerFeed = document.querySelector('.scanner-feed');
    const trackingBox = document.querySelector('.tracking-box');
    const logList = document.querySelector('.log-list');

    const students = [
        { name: "Sarah Jenkins", id: "SC-2489", course: "Computer Science" },
        { name: "Marcus Johnson", id: "SC-1102", course: "Business Admin" },
        { name: "Emily Chen", id: "SC-3991", course: "Engineering" }
    ];

    // Initialize Log
    const initLogs = () => {
        logList.innerHTML = '';
        const now = new Date();
        for(let i=0; i<3; i++) {
            const timeStr = new Date(now.getTime() - (i*5*60000)).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            const logItem = `
                <div class="log-item">
                    <div class="log-time">${timeStr}</div>
                    <div class="log-details">
                        <h4>${students[i].name}</h4>
                        <p>Authorized - Main Entrance</p>
                    </div>
                </div>
            `;
            logList.insertAdjacentHTML('beforeend', logItem);
        }
    };
    initLogs();

    const simulateScan = () => {
        // Reset state
        scannerFeed.classList.add('scanning');
        trackingBox.classList.remove('matched');
        matchStatus.className = 'match-verifying';
        matchStatus.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying Identity...';
        matchedStudent.classList.add('hide');

        // Simulate processing time
        setTimeout(() => {
            scannerFeed.classList.remove('scanning');
            trackingBox.classList.add('matched');
            matchStatus.className = 'match-success';
            matchStatus.innerHTML = 'Match Found <i class="fa-solid fa-check"></i>';
            matchedStudent.classList.remove('hide');

            // Pick random student mock update
            const randomStudent = students[Math.floor(Math.random() * students.length)];
            const valueElements = matchedStudent.querySelectorAll('.value');
            if(valueElements.length > 2) {
                valueElements[0].innerText = randomStudent.name;
                valueElements[1].innerText = '#' + randomStudent.id;
                valueElements[2].innerText = randomStudent.course;
            }

            // After 4 seconds, restart scanning
            setTimeout(simulateScan, 4000);

        }, 2500); // 2.5 seconds to scan
    };

    // Start simulation cycle
    setTimeout(simulateScan, 1000);

});
