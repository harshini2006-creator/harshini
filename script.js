document.addEventListener('DOMContentLoaded', () => {
    const sidebarLinks = document.querySelectorAll('.sidebar li a');
    const contentSections = document.querySelectorAll('.content-section');
    const alumniTableBody = document.querySelector('#alumni-table tbody');
    const alumniSearch = document.getElementById('alumni-search');

    // Sample Data (This would come from a backend API in a real application)
    const alumniData = [
        { name: "Alice Johnson", batch: 2018, industry: "Technology", email: "alice.j@uni.edu" },
        { name: "Bob Smith", batch: 2010, industry: "Finance", email: "bob.s@uni.edu" },
        { name: "Charlie Brown", batch: 2022, industry: "Healthcare", email: "charlie.b@uni.edu" },
        { name: "Dana Scully", batch: 1998, industry: "Research", email: "dana.s@uni.edu" },
        // Add more alumni data...
    ];

    /**
     * Navigation Logic
     */
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            // 1. Update Active State in Sidebar
            document.querySelector('.sidebar li.active').classList.remove('active');
            link.closest('li').classList.add('active');

            // 2. Hide/Show Content Sections
            contentSections.forEach(section => {
                if (section.id === targetId) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            });
        });
    });
    
    /**
     * Alumni Table Rendering
     */
    function renderAlumniTable(data) {
        alumniTableBody.innerHTML = ''; // Clear existing rows
        data.forEach(alumnus => {
            const row = alumniTableBody.insertRow();
            row.insertCell().textContent = alumnus.name;
            row.insertCell().textContent = alumnus.batch;
            row.insertCell().textContent = alumnus.industry;
            row.insertCell().textContent = alumnus.email;
            
            // Action button
            const actionCell = row.insertCell();
            const editBtn = document.createElement('button');
            editBtn.innerHTML = '<i class="fas fa-edit"></i>';
            editBtn.onclick = () => alert(`Editing ${alumnus.name}`);
            actionCell.appendChild(editBtn);
        });
    }

    // Initial load
    renderAlumniTable(alumniData);

    /**
     * Search Functionality
     */
    alumniSearch.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        
        const filteredData = alumniData.filter(alumnus => 
            alumnus.name.toLowerCase().includes(searchTerm) ||
            String(alumnus.batch).includes(searchTerm) ||
            alumnus.industry.toLowerCase().includes(searchTerm)
        );
        
        renderAlumniTable(filteredData);
    });
});
