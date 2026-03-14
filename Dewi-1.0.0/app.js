// Data Management
class DashboardData {
    constructor() {
        this.events = [
            {
                id: 1,
                name: "Tech Conference 2025",
                type: "Corporate",
                date: "2024-12-15",
                location: "Mumbai Convention Center",
                capacity: 500,
                price: 2500,
                status: "Active"
            },
            {
                id: 2,
                name: "Wedding Celebration",
                type: "Private",
                date: "2024-11-20",
                location: "Grand Ballroom",
                capacity: 200,
                price: 15000,
                status: "Active"
            },
            {
                id: 3,
                name: "Music Festival",
                type: "Entertainment",
                date: "2025-01-10",
                location: "Marine Drive Ground",
                capacity: 1000,
                price: 1200,
                status: "Active"
            },
            {
                id: 4,
                name: "Business Summit",
                type: "Corporate",
                date: "2024-12-05",
                location: "Business Park",
                capacity: 300,
                price: 3500,
                status: "Completed"
            }
        ];

        this.bookings = [
            {
                id: "BK001",
                eventId: 1,
                eventName: "Tech Conference 2025",
                customerName: "Rahul Sharma",
                email: "rahul@email.com",
                phone: "+91-9876543210",
                tickets: 2,
                totalAmount: 5000,
                bookingDate: "2024-10-01",
                status: "Confirmed",
                paymentMethod: "UPI"
            },
            {
                id: "BK002",
                eventId: 2,
                eventName: "Wedding Celebration",
                customerName: "Priya Patel",
                email: "priya@email.com",
                phone: "+91-9876543211",
                tickets: 1,
                totalAmount: 15000,
                bookingDate: "2024-09-28",
                status: "Confirmed",
                paymentMethod: "Card"
            },
            {
                id: "BK003",
                eventId: 3,
                eventName: "Music Festival",
                customerName: "Amit Kumar",
                email: "amit@email.com",
                phone: "+91-9876543212",
                tickets: 4,
                totalAmount: 4800,
                bookingDate: "2024-10-02",
                status: "Pending",
                paymentMethod: "UPI"
            },
            {
                id: "BK004",
                eventId: 1,
                eventName: "Tech Conference 2025",
                customerName: "Sneha Gupta",
                email: "sneha@email.com",
                phone: "+91-9876543213",
                tickets: 1,
                totalAmount: 2500,
                bookingDate: "2024-09-30",
                status: "Confirmed",
                paymentMethod: "Net Banking"
            },
            {
                id: "BK005",
                eventId: 4,
                eventName: "Business Summit",
                customerName: "Ravi Singh",
                email: "ravi@email.com",
                phone: "+91-9876543214",
                tickets: 3,
                totalAmount: 10500,
                bookingDate: "2024-09-25",
                status: "Confirmed",
                paymentMethod: "Card"
            }
        ];

        this.monthlyData = [
            {month: "Jan", bookings: 45, revenue: 112500},
            {month: "Feb", bookings: 52, revenue: 130000},
            {month: "Mar", bookings: 38, revenue: 95000},
            {month: "Apr", bookings: 61, revenue: 152500},
            {month: "May", bookings: 49, revenue: 122500},
            {month: "Jun", bookings: 55, revenue: 137500},
            {month: "Jul", bookings: 67, revenue: 167500},
            {month: "Aug", bookings: 59, revenue: 147500},
            {month: "Sep", bookings: 71, revenue: 177500},
            {month: "Oct", bookings: 12, revenue: 37800}
        ];

        this.eventTypeData = [
            {type: "Corporate", count: 25, percentage: 45},
            {type: "Private", count: 18, percentage: 32},
            {type: "Entertainment", count: 13, percentage: 23}
        ];
    }

    // Get filtered bookings
    getFilteredBookings(searchTerm = '', statusFilter = '') {
        return this.bookings.filter(booking => {
            const matchesSearch = !searchTerm || 
                booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                booking.id.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = !statusFilter || booking.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }

    // Add new event
    addEvent(eventData) {
        const newEvent = {
            id: Math.max(...this.events.map(e => e.id)) + 1,
            ...eventData,
            status: "Active"
        };
        this.events.push(newEvent);
        return newEvent;
    }

    // Get dashboard statistics
    getStatistics() {
        const totalBookings = this.bookings.length;
        const totalRevenue = this.bookings.reduce((sum, booking) => sum + booking.totalAmount, 0);
        const activeEvents = this.events.filter(event => event.status === 'Active').length;
        const currentMonth = new Date().getMonth();
        const newRegistrations = this.bookings.filter(booking => {
            const bookingDate = new Date(booking.bookingDate);
            return bookingDate.getMonth() === currentMonth;
        }).length;

        return {
            totalBookings,
            totalRevenue,
            activeEvents,
            newRegistrations
        };
    }
}

// Dashboard Controller
class Dashboard {
    constructor() {
        this.data = new DashboardData();
        this.currentSection = 'dashboard';
        this.charts = {};

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateMetrics();
        this.renderCharts();
        this.renderRecentBookings();
        this.renderBookingsTable();
        this.renderEvents();
        this.renderAnalytics();
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.dataset.section;
                this.switchSection(section);
            });
        });

        // Add Event Modal
        const addEventBtn = document.getElementById('addEventBtn');
        const addNewEventBtn = document.getElementById('addNewEventBtn');
        const addEventModal = document.getElementById('addEventModal');
        const closeAddEventModal = document.getElementById('closeAddEventModal');
        const cancelAddEvent = document.getElementById('cancelAddEvent');
        const addEventForm = document.getElementById('addEventForm');

        [addEventBtn, addNewEventBtn].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => this.showModal('addEventModal'));
            }
        });

        [closeAddEventModal, cancelAddEvent].forEach(btn => {
            if (btn) {
                btn.addEventListener('click', () => this.hideModal('addEventModal'));
            }
        });

        if (addEventForm) {
            addEventForm.addEventListener('submit', (e) => this.handleAddEvent(e));
        }

        // Booking Details Modal
        const closeBookingDetailsModal = document.getElementById('closeBookingDetailsModal');
        if (closeBookingDetailsModal) {
            closeBookingDetailsModal.addEventListener('click', () => this.hideModal('bookingDetailsModal'));
        }

        // Search and Filter
        const searchBookings = document.getElementById('searchBookings');
        const statusFilter = document.getElementById('statusFilter');

        if (searchBookings) {
            searchBookings.addEventListener('input', (e) => this.handleSearch(e.target.value));
        }

        if (statusFilter) {
            statusFilter.addEventListener('change', (e) => this.handleStatusFilter(e.target.value));
        }

        // Export functionality
        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportData());
        }

        // View All Bookings
        const viewAllBookings = document.getElementById('viewAllBookings');
        if (viewAllBookings) {
            viewAllBookings.addEventListener('click', () => this.switchSection('bookings'));
        }

        // Modal backdrop click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                const modalId = e.target.id;
                this.hideModal(modalId);
            }
        });
    }

    switchSection(section) {
        // Update navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`[data-section="${section}"]`).classList.add('active');

        // Update content sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(`${section}-section`).classList.add('active');

        this.currentSection = section;

        // Refresh section-specific content
        if (section === 'analytics') {
            this.renderAnalytics();
        }
    }

    updateMetrics() {
        const stats = this.data.getStatistics();

        document.getElementById('totalBookings').textContent = stats.totalBookings;
        document.getElementById('totalRevenue').textContent = `₹${stats.totalRevenue.toLocaleString()}`;
        document.getElementById('activeEvents').textContent = stats.activeEvents;
        document.getElementById('newRegistrations').textContent = stats.newRegistrations;
    }

    renderCharts() {
        // Booking Trends Chart
        const bookingTrendsCtx = document.getElementById('bookingTrendsChart').getContext('2d');
        if (this.charts.bookingTrends) {
            this.charts.bookingTrends.destroy();
        }

        this.charts.bookingTrends = new Chart(bookingTrendsCtx, {
            type: 'line',
            data: {
                labels: this.data.monthlyData.map(d => d.month),
                datasets: [{
                    label: 'Bookings',
                    data: this.data.monthlyData.map(d => d.bookings),
                    borderColor: 'rgb(33, 128, 141)',
                    backgroundColor: 'rgba(33, 128, 141, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });

        // Event Types Chart
        const eventTypesCtx = document.getElementById('eventTypesChart').getContext('2d');
        if (this.charts.eventTypes) {
            this.charts.eventTypes.destroy();
        }

        this.charts.eventTypes = new Chart(eventTypesCtx, {
            type: 'doughnut',
            data: {
                labels: this.data.eventTypeData.map(d => d.type),
                datasets: [{
                    data: this.data.eventTypeData.map(d => d.count),
                    backgroundColor: [
                        'rgba(33, 128, 141, 0.8)',
                        'rgba(245, 158, 11, 0.8)',
                        'rgba(34, 197, 94, 0.8)'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderRecentBookings() {
        const recentBookings = this.data.bookings.slice(-3).reverse();
        const container = document.getElementById('recentBookingsList');

        if (!container) return;

        container.innerHTML = recentBookings.map(booking => `
            <div class="activity-item">
                <div class="activity-info">
                    <h4>${booking.customerName}</h4>
                    <p>${booking.eventName} • ${booking.tickets} tickets</p>
                </div>
                <div class="activity-amount">₹${booking.totalAmount.toLocaleString()}</div>
            </div>
        `).join('');
    }

    renderBookingsTable(filteredBookings = null) {
        const bookings = filteredBookings || this.data.bookings;
        const tbody = document.getElementById('bookingsTableBody');

        if (!tbody) return;

        tbody.innerHTML = bookings.map(booking => `
            <tr>
                <td>${booking.id}</td>
                <td>
                    <div>
                        <strong>${booking.customerName}</strong><br>
                        <small style="color: var(--color-text-secondary)">${booking.email}</small>
                    </div>
                </td>
                <td>${booking.eventName}</td>
                <td>${new Date(booking.bookingDate).toLocaleDateString()}</td>
                <td>${booking.tickets}</td>
                <td>₹${booking.totalAmount.toLocaleString()}</td>
                <td><span class="status-badge status-badge--${booking.status.toLowerCase()}">${booking.status}</span></td>
                <td>
                    <button class="btn btn--outline btn--sm" onclick="dashboard.showBookingDetails('${booking.id}')">
                        View
                    </button>
                </td>
            </tr>
        `).join('');
    }

    renderEvents() {
        const container = document.getElementById('eventsGrid');
        if (!container) return;

        container.innerHTML = this.data.events.map(event => `
            <div class="event-card">
                <div class="event-card-header">
                    <div>
                        <h3>${event.name}</h3>
                        <span class="status-badge status-badge--${event.status.toLowerCase()}">${event.status}</span>
                    </div>
                </div>
                <div class="event-card-info">
                    <div class="event-info-item">
                        <span>🏷️</span>
                        <span>${event.type}</span>
                    </div>
                    <div class="event-info-item">
                        <span>📅</span>
                        <span>${new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div class="event-info-item">
                        <span>📍</span>
                        <span>${event.location}</span>
                    </div>
                    <div class="event-info-item">
                        <span>👥</span>
                        <span>${event.capacity} capacity</span>
                    </div>
                    <div class="event-info-item">
                        <span>💰</span>
                        <span>₹${event.price.toLocaleString()}</span>
                    </div>
                </div>
                <div class="event-card-actions">
                    <button class="btn btn--outline btn--sm">Edit</button>
                    <button class="btn btn--primary btn--sm">View Details</button>
                </div>
            </div>
        `).join('');
    }

    renderAnalytics() {
        // Revenue Trends Chart
        const revenueTrendsCtx = document.getElementById('revenueTrendsChart');
        if (!revenueTrendsCtx) return;

        const ctx = revenueTrendsCtx.getContext('2d');
        if (this.charts.revenueTrends) {
            this.charts.revenueTrends.destroy();
        }

        this.charts.revenueTrends = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.data.monthlyData.map(d => d.month),
                datasets: [{
                    label: 'Revenue',
                    data: this.data.monthlyData.map(d => d.revenue),
                    backgroundColor: 'rgba(33, 128, 141, 0.8)',
                    borderColor: 'rgb(33, 128, 141)',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });

        // Update analytics stats
        const avgBookingValue = this.data.bookings.reduce((sum, booking) => sum + booking.totalAmount, 0) / this.data.bookings.length;
        const popularEventType = this.data.eventTypeData.reduce((prev, current) => (prev.count > current.count) ? prev : current);
        const peakMonth = this.data.monthlyData.reduce((prev, current) => (prev.bookings > current.bookings) ? prev : current);

        document.getElementById('avgBookingValue').textContent = `₹${Math.round(avgBookingValue).toLocaleString()}`;
        document.getElementById('popularEventType').textContent = popularEventType.type;
        document.getElementById('peakMonth').textContent = peakMonth.month;
    }

    showModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    hideModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';

            // Reset form if it exists
            const form = modal.querySelector('form');
            if (form) {
                form.reset();
            }
        }
    }

    handleAddEvent(e) {
        e.preventDefault();

        const formData = new FormData(e.target);
        const eventData = {
            name: formData.get('eventName'),
            type: formData.get('eventType'),
            date: formData.get('eventDate'),
            location: formData.get('eventLocation'),
            capacity: parseInt(formData.get('eventCapacity')),
            price: parseFloat(formData.get('eventPrice'))
        };

        // Basic validation
        if (!eventData.name || !eventData.type || !eventData.date || !eventData.location || !eventData.capacity || !eventData.price) {
            alert('Please fill in all fields');
            return;
        }

        // Add event
        this.data.addEvent(eventData);

        // Update UI
        this.updateMetrics();
        this.renderEvents();
        this.hideModal('addEventModal');

        // Show success message (you can replace with a toast notification)
        alert('Event added successfully!');
    }

    handleSearch(searchTerm) {
        const statusFilter = document.getElementById('statusFilter').value;
        const filteredBookings = this.data.getFilteredBookings(searchTerm, statusFilter);
        this.renderBookingsTable(filteredBookings);
    }

    handleStatusFilter(statusFilter) {
        const searchTerm = document.getElementById('searchBookings').value;
        const filteredBookings = this.data.getFilteredBookings(searchTerm, statusFilter);
        this.renderBookingsTable(filteredBookings);
    }

    showBookingDetails(bookingId) {
        const booking = this.data.bookings.find(b => b.id === bookingId);
        if (!booking) return;

        const content = document.getElementById('bookingDetailsContent');
        content.innerHTML = `
            <div class="detail-grid">
                <div class="detail-group">
                    <h4>Booking Information</h4>
                    <p><strong>Booking ID:</strong> ${booking.id}</p>
                    <p><strong>Date:</strong> ${new Date(booking.bookingDate).toLocaleDateString()}</p>
                    <p><strong>Status:</strong> <span class="status-badge status-badge--${booking.status.toLowerCase()}">${booking.status}</span></p>
                </div>
                <div class="detail-group">
                    <h4>Customer Details</h4>
                    <p><strong>Name:</strong> ${booking.customerName}</p>
                    <p><strong>Email:</strong> ${booking.email}</p>
                    <p><strong>Phone:</strong> ${booking.phone}</p>
                </div>
                <div class="detail-group">
                    <h4>Event Details</h4>
                    <p><strong>Event:</strong> ${booking.eventName}</p>
                    <p><strong>Tickets:</strong> ${booking.tickets}</p>
                    <p><strong>Amount:</strong> ₹${booking.totalAmount.toLocaleString()}</p>
                </div>
                <div class="detail-group">
                    <h4>Payment Information</h4>
                    <p><strong>Method:</strong> ${booking.paymentMethod}</p>
                    <p><strong>Total Amount:</strong> ₹${booking.totalAmount.toLocaleString()}</p>
                </div>
            </div>
        `;

        this.showModal('bookingDetailsModal');
    }

    exportData() {
        const data = {
            bookings: this.data.bookings,
            events: this.data.events,
            statistics: this.data.getStatistics(),
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});

        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `event-dashboard-export-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }
}

// Initialize Dashboard
let dashboard;

document.addEventListener('DOMContentLoaded', () => {
    dashboard = new Dashboard();
});

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Sample function to simulate adding a new booking (for testing)
function addSampleBooking() {
    const newBooking = {
        id: "BK" + String(dashboard.data.bookings.length + 1).padStart(3, '0'),
        eventId: 1,
        eventName: "Tech Conference 2025",
        customerName: "Test Customer",
        email: "test@example.com",
        phone: "+91-9876543200",
        tickets: 1,
        totalAmount: 2500,
        bookingDate: new Date().toISOString().split('T')[0],
        status: "Confirmed",
        paymentMethod: "UPI"
    };

    dashboard.data.bookings.push(newBooking);
    dashboard.updateMetrics();
    dashboard.renderBookingsTable();
    dashboard.renderRecentBookings();
}

