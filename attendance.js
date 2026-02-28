document.addEventListener('DOMContentLoaded', () => {

    const tableBody = document.getElementById('table-body');
    const entryCount = document.getElementById('entry-count');
    const searchInput = document.getElementById('attendance-search');
    const statusFilter = document.getElementById('status-filter');

    // Generate Mock Data
    const generateStudents = () => {
        const firstNames = ["James", "Olivia", "Ethan", "Sophia", "Lucas", "Liam", "Emma", "Ava", "Mia", "Noah", "Sarah", "Marcus", "Emily"];
        const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Martinez", "Hernandez", "Jenkins", "Chen"];
        const courses = ["Computer Science", "Engineering", "Business Admin", "Cybersecurity", "Data Science"];
        const locations = ["Main Entrance", "Library", "Science Lab", "Gymnasium", "Cafeteria"];

        const data = [];

        for (let i = 0; i < 45; i++) {
            const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lname = lastNames[Math.floor(Math.random() * lastNames.length)];
            const statusType = Math.random() > 0.85 ? "late" : (Math.random() > 0.95 ? "absent" : "present");

            // Build random timestamp for today
            const hour = Math.floor(Math.random() * 5) + 7; // 7am to 12pm
            const minute = Math.floor(Math.random() * 60).toString().padStart(2, '0');
            const ampm = hour >= 12 ? 'PM' : 'AM';
            const displayHour = hour > 12 ? hour - 12 : hour;
            const timeString = `${displayHour}:${minute} ${ampm}`;

            data.push({
                id: `SC-${Math.floor(Math.random() * 8000) + 1000}`,
                name: `${fname} ${lname}`,
                initials: `${fname[0]}${lname[0]}`,
                email: `${fname.toLowerCase()}.${lname.toLowerCase()}@campus.edu`,
                course: courses[Math.floor(Math.random() * courses.length)],
                location: locations[Math.floor(Math.random() * locations.length)],
                date: "2026-02-28",
                time: timeString,
                status: statusType,
                method: "Face Biometric"
            });
        }

        // Sort by time (simulated by just returning the array as we want to look like a log)
        return data;
    };

    let attendanceData = generateStudents();

    // Render Table Helper
    const getStatusBadge = (status) => {
        if (status === 'present') return '<span class="badge-status badge-present"><i class="fa-solid fa-check"></i> Present</span>';
        if (status === 'late') return '<span class="badge-status badge-late"><i class="fa-solid fa-clock"></i> Late</span>';
        if (status === 'absent') return '<span class="badge-status badge-absent"><i class="fa-solid fa-xmark"></i> Absent</span>';
        return status;
    };

    const renderTable = (dataToRender) => {
        tableBody.innerHTML = '';

        if (dataToRender.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 2rem; color: var(--text-muted);">No records found matching your criteria.</td></tr>`;
            entryCount.innerText = "0";
            return;
        }

        dataToRender.forEach(record => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="student-col">
                        <div class="avatar">${record.initials}</div>
                        <div class="student-info">
                            <span class="student-name">${record.name}</span>
                            <span class="student-email">${record.email}</span>
                        </div>
                    </div>
                </td>
                <td><strong>#${record.id}</strong></td>
                <td>${record.course}</td>
                <td>
                    <div>${record.date}</div>
                    <div class="text-muted" style="font-size: 0.85rem;">${record.time}</div>
                </td>
                <td>${record.location}</td>
                <td><i class="fa-solid fa-face-viewfinder method-icon"></i> Biometric</td>
                <td>${getStatusBadge(record.status)}</td>
                <td>
                    <button class="action-btn" title="View Details"><i class="fa-regular fa-eye"></i></button>
                    <button class="action-btn" title="Edit Log"><i class="fa-solid fa-pen-to-square"></i></button>
                </td>
            `;
            tableBody.appendChild(row);
        });

        entryCount.innerText = dataToRender.length;
    };

    // Initial render
    renderTable(attendanceData);

    // Filtering Logic
    const filterData = () => {
        const searchTerm = searchInput.value.toLowerCase();
        const statusTerm = statusFilter.value;

        const filtered = attendanceData.filter(record => {
            const matchesSearch =
                record.name.toLowerCase().includes(searchTerm) ||
                record.id.toLowerCase().includes(searchTerm) ||
                record.course.toLowerCase().includes(searchTerm);

            const matchesStatus = statusTerm === 'all' || record.status === statusTerm;

            return matchesSearch && matchesStatus;
        });

        renderTable(filtered);
    };

    // Event Listeners
    searchInput.addEventListener('input', filterData);
    statusFilter.addEventListener('change', filterData);

});
