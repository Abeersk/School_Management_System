// Dashboard JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize data arrays
    let students = [];
    let teachers = [];
    let books = [];
    let admins = [];

    // Initialize the dashboard
    initializeDashboard();

    function initializeDashboard() {
        // Set up navigation
        setupNavigation();

        // Load sample data
        loadSampleData();

        // Update statistics
        updateStatistics();

        // Set up form submissions
        setupFormSubmissions();

        // Display data tables
        renderTables();
    }

    function setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item:not(.logout-btn)');
        const tabContents = document.querySelectorAll('.tab-content');

        navItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.preventDefault();

                const targetTab = this.getAttribute('data-tab');

                // Update active nav item
                navItems.forEach(navItem => navItem.classList.remove('active'));
                this.classList.add('active');

                // Show target tab content
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === targetTab) {
                        content.classList.add('active');
                    }
                });

                // Update page title
                document.querySelector('.page-title h1').textContent =
                    targetTab.charAt(0).toUpperCase() + targetTab.slice(1);
            });
        });

        // Setup logout button
        const logoutBtn = document.querySelector('.logout-btn');
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = 'index.html';
            }
        });

        // Set current role in badge (would normally come from login session)
        document.getElementById('current-role').textContent = 'Admin';
    }

    function loadSampleData() {
        // Sample students
        students = [
            { id: 1, name: 'John Smith', email: 'john.smith@example.com', class: 'Grade 10', roll: 'S001' },
            { id: 2, name: 'Emma Johnson', email: 'emma.johnson@example.com', class: 'Grade 9', roll: 'S002' },
            { id: 3, name: 'Michael Brown', email: 'michael.brown@example.com', class: 'Grade 11', roll: 'S003' }
        ];

        // Sample teachers
        teachers = [
            { id: 1, name: 'Sarah Wilson', email: 'sarah.wilson@example.com', subject: 'Mathematics', department: 'Science' },
            { id: 2, name: 'David Miller', email: 'david.miller@example.com', subject: 'English', department: 'Arts' },
            { id: 3, name: 'Lisa Davis', email: 'lisa.davis@example.com', subject: 'Physics', department: 'Science' }
        ];

        // Sample books
        books = [
            { id: 1, title: 'Introduction to Computer Science', author: 'John Doe', isbn: '978-0123456789', category: 'Computer Science' },
            { id: 2, title: 'Advanced Mathematics', author: 'Jane Smith', isbn: '978-1234567890', category: 'Mathematics' },
            { id: 3, title: 'Literature Classics', author: 'Robert Johnson', isbn: '978-2345678901', category: 'English' }
        ];

        // Sample admins
        admins = [
            { id: 1, name: 'Admin User', email: 'admin@example.com', username: 'admin', role: 'super_admin' },
            { id: 2, name: 'Moderator User', email: 'mod@example.com', username: 'moderator', role: 'moderator' }
        ];
    }

    function updateStatistics() {
        document.getElementById('total-students').textContent = students.length;
        document.getElementById('total-teachers').textContent = teachers.length;
        document.getElementById('total-books').textContent = books.length;
        document.getElementById('total-admins').textContent = admins.length;
    }

    function setupFormSubmissions() {
        // Add Student Form
        document.getElementById('add-student-form').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('student-name').value;
            const email = document.getElementById('student-email').value;
            const classValue = document.getElementById('student-class').value;
            const roll = document.getElementById('student-roll').value;

            if (!name || !email || !classValue || !roll) {
                alert('Please fill in all fields');
                return;
            }

            const newStudent = {
                id: Date.now(),
                name: name,
                email: email,
                class: classValue,
                roll: roll
            };

            students.push(newStudent);
            renderTable(students, 'students-table', 'students');
            updateStatistics();

            // Reset form
            this.reset();

            alert('Student added successfully!');
        });

        // Add Teacher Form
        document.getElementById('add-teacher-form').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('teacher-name').value;
            const email = document.getElementById('teacher-email').value;
            const subject = document.getElementById('teacher-subject').value;
            const department = document.getElementById('teacher-department').value;

            if (!name || !email || !subject || !department) {
                alert('Please fill in all fields');
                return;
            }

            const newTeacher = {
                id: Date.now(),
                name: name,
                email: email,
                subject: subject,
                department: department
            };

            teachers.push(newTeacher);
            renderTable(teachers, 'teachers-table', 'teachers');
            updateStatistics();

            // Reset form
            this.reset();

            alert('Teacher added successfully!');
        });

        // Add Book Form
        document.getElementById('add-book-form').addEventListener('submit', function(e) {
            e.preventDefault();

            const title = document.getElementById('book-title').value;
            const author = document.getElementById('book-author').value;
            const isbn = document.getElementById('book-isbn').value;
            const category = document.getElementById('book-category').value;

            if (!title || !author || !isbn || !category) {
                alert('Please fill in all fields');
                return;
            }

            const newBook = {
                id: Date.now(),
                title: title,
                author: author,
                isbn: isbn,
                category: category
            };

            books.push(newBook);
            renderTable(books, 'books-table', 'library');
            updateStatistics();

            // Reset form
            this.reset();

            alert('Book added successfully!');
        });

        // Add Admin Form
        document.getElementById('add-admin-form').addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('admin-name').value;
            const email = document.getElementById('admin-email').value;
            const username = document.getElementById('admin-username').value;
            const role = document.getElementById('admin-role').value;

            if (!name || !email || !username || !role) {
                alert('Please fill in all fields');
                return;
            }

            const newAdmin = {
                id: Date.now(),
                name: name,
                email: email,
                username: username,
                role: role
            };

            admins.push(newAdmin);
            renderTable(admins, 'admins-table', 'admin');
            updateStatistics();

            // Reset form
            this.reset();

            alert('Admin added successfully!');
        });
    }

    function renderTables() {
        renderTable(students, 'students-table', 'students');
        renderTable(teachers, 'teachers-table', 'teachers');
        renderTable(books, 'books-table', 'library');
        renderTable(admins, 'admins-table', 'admin');
    }

    function renderTable(data, tableId, type) {
        const tableBody = document.querySelector(`#${tableId} tbody`);
        tableBody.innerHTML = '';

        data.forEach(item => {
            const row = document.createElement('tr');

            switch(type) {
                case 'students':
                    row.innerHTML = `
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.class}</td>
                        <td>${item.roll}</td>
                        <td class="action-buttons">
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">View</button>
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteItem('${type}', ${item.id})">Delete</button>
                        </td>
                    `;
                    break;
                case 'teachers':
                    row.innerHTML = `
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.subject}</td>
                        <td>${item.department}</td>
                        <td class="action-buttons">
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">View</button>
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteItem('${type}', ${item.id})">Delete</button>
                        </td>
                    `;
                    break;
                case 'library':
                    row.innerHTML = `
                        <td>${item.title}</td>
                        <td>${item.author}</td>
                        <td>${item.isbn}</td>
                        <td>${item.category}</td>
                        <td class="action-buttons">
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">View</button>
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteItem('${type}', ${item.id})">Delete</button>
                        </td>
                    `;
                    break;
                case 'admin':
                    row.innerHTML = `
                        <td>${item.name}</td>
                        <td>${item.email}</td>
                        <td>${item.username}</td>
                        <td>${item.role.replace('_', ' ').toUpperCase()}</td>
                        <td class="action-buttons">
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">View</button>
                            <button class="btn-secondary" onclick="showEditModal('${type}', ${item.id})">Edit</button>
                            <button class="btn-danger" onclick="deleteItem('${type}', ${item.id})">Delete</button>
                        </td>
                    `;
                    break;
            }

            tableBody.appendChild(row);
        });
    }

    // Global functions for delete and edit (window scope)
    window.deleteItem = function(type, id) {
        if (confirm('Are you sure you want to delete this item?')) {
            switch(type) {
                case 'students':
                    students = students.filter(item => item.id !== id);
                    renderTable(students, 'students-table', 'students');
                    break;
                case 'teachers':
                    teachers = teachers.filter(item => item.id !== id);
                    renderTable(teachers, 'teachers-table', 'teachers');
                    break;
                case 'library':
                    books = books.filter(item => item.id !== id);
                    renderTable(books, 'books-table', 'library');
                    break;
                case 'admin':
                    admins = admins.filter(item => item.id !== id);
                    renderTable(admins, 'admins-table', 'admin');
                    break;
            }
            updateStatistics();
        }
    };

    window.showEditModal = function(type, id) {
        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} with ID ${id} selected for viewing/editing.`);
        // In a real application, this would open a modal or navigate to an edit page
    };
});

// Additional helper functions
function showAlert(message, type = 'info') {
    // Create alert element
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        z-index: 10000;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    `;

    document.body.appendChild(alertDiv);

    // Remove after 3 seconds
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.parentNode.removeChild(alertDiv);
        }
    }, 3000);
}