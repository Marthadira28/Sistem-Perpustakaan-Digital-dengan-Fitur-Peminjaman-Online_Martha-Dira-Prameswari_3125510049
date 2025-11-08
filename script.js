/* ============================================ */
/* GLOBAL STATE MANAGEMENT */
/* Mengelola data aplikasi (buku, peminjam, notifikasi) */
/* ============================================ */

// Data buku - Array untuk menyimpan semua buku di perpustakaan
let books = [
    { id: '1', title: 'Laskar Pelangi', author: 'Andrea Hirata', category: 'Novel', stock: 5, cover: 'https://images.unsplash.com/photo-1496104679561-38d3af73f9b0?w=400' },
    { id: '2', title: 'Bumi Manusia', author: 'Pramoedya Ananta Toer', category: 'Sejarah', stock: 3, cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400' },
    { id: '3', title: 'Perahu Kertas', author: 'Dee Lestari', category: 'Novel', stock: 4, cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400' },
    { id: '4', title: 'Negeri 5 Menara', author: 'Ahmad Fuadi', category: 'Inspirasi', stock: 6, cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400' },
    { id: '5', title: 'Cantik Itu Luka', author: 'Eka Kurniawan', category: 'Novel', stock: 2, cover: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=400' },
    { id: '6', title: 'Sang Pemimpi', author: 'Andrea Hirata', category: 'Inspirasi', stock: 4, cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400' },
    { id: '7', title: 'Ronggeng Dukuh Paruk', author: 'Ahmad Tohari', category: 'Novel', stock: 3, cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400' },
    { id: '8', title: 'Filosofi Kopi', author: 'Dewi Lestari', category: 'Cerpen', stock: 5, cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400' }
];

// Data peminjam - Array untuk menyimpan semua transaksi peminjaman
let borrowers = [
    { id: '1', userName: 'Martha Dira Prameswari', bookTitle: 'Laskar Pelangi', borrowDate: '2025-10-28', returnDate: '2025-11-11', status: 'pending', returnRequestStatus: 'none' },
    { id: '2', userName: 'Siti Nurhaliza', bookTitle: 'Bumi Manusia', borrowDate: '2025-10-25', returnDate: '2025-11-08', status: 'approved', returnRequestStatus: 'none' },
    { id: '3', userName: 'Ahmad Rifai', bookTitle: 'Perahu Kertas', borrowDate: '2025-10-30', returnDate: '2025-11-13', status: 'pending', returnRequestStatus: 'none' },
    { id: '4', userName: 'Dewi Kusuma', bookTitle: 'Negeri 5 Menara', borrowDate: '2025-10-20', returnDate: '2025-11-03', status: 'returned', returnRequestStatus: 'approved' },
    { id: '5', userName: 'Rudi Hartono', bookTitle: 'Cantik Itu Luka', borrowDate: '2025-10-29', returnDate: '2025-11-12', status: 'rejected', returnRequestStatus: 'none' },
    { id: '6', userName: 'Martha Dira Prameswari', bookTitle: 'Sang Pemimpi', borrowDate: '2025-11-01', returnDate: '2025-11-04', status: 'approved', returnRequestStatus: 'none' },
    { id: '7', userName: 'Martha Dira Prameswari', bookTitle: 'Filosofi Kopi', borrowDate: '2025-10-20', returnDate: '2025-11-03', status: 'approved', returnRequestStatus: 'pending' }
];

// Data notifikasi - Array untuk menyimpan notifikasi user
let notifications = [
    { id: '1', type: 'approved', title: 'Peminjaman Disetujui', message: 'Peminjaman buku "Sang Pemimpi" telah disetujui', bookTitle: 'Sang Pemimpi', date: '2025-11-01', read: false },
    { id: '2', type: 'reminder', title: 'Pengingat Pengembalian', message: 'Buku "Filosofi Kopi" harus dikembalikan besok (2025-11-04)', bookTitle: 'Filosofi Kopi', date: '2025-11-03', read: false },
    { id: '3', type: 'approved', title: 'Peminjaman Disetujui', message: 'Peminjaman buku "Filosofi Kopi" telah disetujui', bookTitle: 'Filosofi Kopi', date: '2025-10-20', read: true }
];

// State untuk user yang sedang login
let currentUser = 'Martha Dira Prameswari';
let currentRole = 'guest'; // 'guest', 'admin', atau 'user'

// State untuk modal dan form
let editingBookId = null;
let selectedBookForBorrow = null;

// State untuk filter
let currentBorrowerFilter = 'all';

/* ============================================ */
/* LOGIN & LOGOUT FUNCTIONS */
/* Fungsi untuk menangani login dan logout */
/* ============================================ */

// Login sebagai Admin - Menampilkan dashboard admin
function loginAsAdmin() {
    currentRole = 'admin';
    showPage('adminDashboard');
    renderAdminDashboard();
    showToast('Berhasil login sebagai Admin', 'success');
}

// Login sebagai User - Menampilkan dashboard user
function loginAsUser() {
    currentRole = 'user';
    currentUser = 'Martha Dira Prameswari';
    document.getElementById('currentUserName').textContent = currentUser;
    showPage('userDashboard');
    renderUserDashboard();
    showToast('Berhasil login sebagai ' + currentUser, 'success');
}

// Logout - Kembali ke halaman login
function logout() {
    currentRole = 'guest';
    currentUser = '';
    showPage('loginPage');
    showToast('Berhasil logout', 'success');
}

// Menampilkan halaman tertentu dan menyembunyikan yang lain
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

/* ============================================ */
/* ADMIN DASHBOARD FUNCTIONS */
/* Fungsi-fungsi untuk mengelola dashboard admin */
/* ============================================ */

// Render seluruh dashboard admin
function renderAdminDashboard() {
    updateAdminStatistics();
    renderAdminBooksTable();
    renderAdminBorrowersTab();
    renderAdminStatistics();
}

// Update statistik di card-card atas
function updateAdminStatistics() {
    const totalBooks = books.length;
    const activeBorrowers = borrowers.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved').length;
    const pendingBorrows = borrowers.filter(b => b.status === 'pending').length;
    const pendingReturns = borrowers.filter(b => b.returnRequestStatus === 'pending').length;
    const totalBorrowings = borrowers.length;

    document.getElementById('adminTotalBooks').textContent = totalBooks;
    document.getElementById('adminActiveBorrowers').textContent = activeBorrowers;
    document.getElementById('adminPendingCount').textContent = pendingBorrows + pendingReturns;
    document.getElementById('adminPendingDetail').textContent = pendingBorrows + ' pinjam, ' + pendingReturns + ' kembali';
    document.getElementById('adminTotalBorrowings').textContent = totalBorrowings;
}

// Switch tab di admin dashboard
function switchAdminTab(tabName) {
    // Update tab buttons
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update tab contents
    const tabContents = document.querySelectorAll('.tab-content');
    tabContents.forEach(content => content.classList.remove('active'));
    
    if (tabName === 'books') {
        document.getElementById('adminBooksTab').classList.add('active');
    } else if (tabName === 'borrowers') {
        document.getElementById('adminBorrowersTab').classList.add('active');
        renderAdminBorrowersTab();
    } else if (tabName === 'statistics') {
        document.getElementById('adminStatisticsTab').classList.add('active');
        renderAdminStatistics();
    }
}

// Render tabel buku admin
function renderAdminBooksTable() {
    const tbody = document.getElementById('adminBooksTable');
    tbody.innerHTML = '';

    if (books.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 48px; color: #6b7280;">Belum ada buku</td></tr>';
        return;
    }

    books.forEach(book => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><img src="${book.cover}" alt="${book.title}" class="book-cover"></td>
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td><span class="badge badge-secondary">${book.category}</span></td>
            <td>${book.stock}</td>
            <td class="text-right">
                <div style="display: flex; gap: 8px; justify-content: flex-end;">
                    <button class="btn btn-sm btn-primary" onclick="showEditBookModal('${book.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                        </svg>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteBook('${book.id}')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Render tab peminjam admin (semua section)
function renderAdminBorrowersTab() {
    renderPendingBorrowSection();
    renderPendingReturnSection();
    renderActiveBorrowersTable();
    renderAllBorrowersTable();
}

// Render section menunggu ACC peminjaman
function renderPendingBorrowSection() {
    const pendingBorrows = borrowers.filter(b => b.status === 'pending');
    const section = document.getElementById('pendingBorrowSection');
    
    if (pendingBorrows.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    document.getElementById('pendingBorrowCount').textContent = pendingBorrows.length;
    
    const list = document.getElementById('pendingBorrowList');
    list.innerHTML = '';

    pendingBorrows.forEach(borrower => {
        const div = document.createElement('div');
        div.className = 'pending-item';
        div.innerHTML = `
            <div class="pending-item-info">
                <p>${borrower.userName}</p>
                <p>${borrower.bookTitle}</p>
                <p>${borrower.borrowDate} - ${borrower.returnDate}</p>
            </div>
            <div class="pending-item-actions">
                <button class="btn btn-sm btn-success" onclick="approveBorrower('${borrower.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    ACC Peminjaman
                </button>
                <button class="btn btn-sm btn-danger" onclick="rejectBorrower('${borrower.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Tolak
                </button>
            </div>
        `;
        list.appendChild(div);
    });
}

// Render section menunggu ACC pengembalian
function renderPendingReturnSection() {
    const pendingReturns = borrowers.filter(b => b.returnRequestStatus === 'pending');
    const section = document.getElementById('pendingReturnSection');
    
    if (pendingReturns.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    document.getElementById('pendingReturnCount').textContent = pendingReturns.length;
    
    const list = document.getElementById('pendingReturnList');
    list.innerHTML = '';

    pendingReturns.forEach(borrower => {
        const div = document.createElement('div');
        div.className = 'pending-item';
        div.innerHTML = `
            <div class="pending-item-info">
                <p>${borrower.userName}</p>
                <p>${borrower.bookTitle}</p>
                <p>Dipinjam: ${borrower.borrowDate} - ${borrower.returnDate}</p>
            </div>
            <div class="pending-item-actions">
                <button class="btn btn-sm btn-success" onclick="approveReturn('${borrower.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    ACC Pengembalian
                </button>
                <button class="btn btn-sm btn-danger" onclick="rejectReturn('${borrower.id}')">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                    Tolak
                </button>
            </div>
        `;
        list.appendChild(div);
    });
}

// Render tabel peminjam aktif
function renderActiveBorrowersTable() {
    const tbody = document.getElementById('activeBorrowersTable');
    const activeBorrowers = borrowers.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved');
    
    tbody.innerHTML = '';

    if (activeBorrowers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 48px; color: #6b7280;">Tidak ada peminjam aktif</td></tr>';
        return;
    }

    activeBorrowers.forEach(borrower => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${borrower.userName}</td>
            <td>${borrower.bookTitle}</td>
            <td>${borrower.borrowDate}</td>
            <td>${borrower.returnDate}</td>
            <td><span class="badge badge-primary">Sedang Dipinjam</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Render tabel riwayat semua peminjam dengan filter
function renderAllBorrowersTable() {
    const tbody = document.getElementById('allBorrowersTable');
    let filteredBorrowers = borrowers;

    // Apply filter
    if (currentBorrowerFilter === 'pending') {
        filteredBorrowers = borrowers.filter(b => b.status === 'pending');
    } else if (currentBorrowerFilter === 'active') {
        filteredBorrowers = borrowers.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved');
    } else if (currentBorrowerFilter === 'returned') {
        filteredBorrowers = borrowers.filter(b => b.status === 'returned');
    }

    tbody.innerHTML = '';

    if (filteredBorrowers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 48px; color: #6b7280;">Tidak ada data peminjam</td></tr>';
        return;
    }

    filteredBorrowers.forEach(borrower => {
        let statusBadge = '';
        let statusInfo = '';

        if (borrower.status === 'pending') {
            statusBadge = '<span class="badge badge-warning">Menunggu</span>';
            statusInfo = 'Menunggu ACC';
        } else if (borrower.status === 'approved') {
            statusBadge = '<span class="badge badge-primary">Disetujui</span>';
            statusInfo = borrower.returnRequestStatus !== 'approved' ? 'Sedang dipinjam' : 'Telah dikembalikan';
        } else if (borrower.status === 'rejected') {
            statusBadge = '<span class="badge badge-danger">Ditolak</span>';
            statusInfo = 'Peminjaman ditolak';
        } else if (borrower.status === 'returned') {
            statusBadge = '<span class="badge badge-secondary">Dikembalikan</span>';
            statusInfo = 'Telah dikembalikan';
        }

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${borrower.userName}</td>
            <td>${borrower.bookTitle}</td>
            <td>${borrower.borrowDate}</td>
            <td>${borrower.returnDate}</td>
            <td>${statusBadge}</td>
            <td class="text-right"><span style="font-size: 0.875rem; color: #6b7280;">${statusInfo}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

// Filter borrowers
function filterBorrowers() {
    currentBorrowerFilter = document.getElementById('borrowerFilter').value;
    renderAllBorrowersTable();
}

// Reset filter borrowers
function resetBorrowerFilter() {
    currentBorrowerFilter = 'all';
    document.getElementById('borrowerFilter').value = 'all';
    renderAllBorrowersTable();
}

// Approve peminjaman
function approveBorrower(borrowerId) {
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (borrower) {
        borrower.status = 'approved';
        
        // Kurangi stok buku
        const book = books.find(b => b.title === borrower.bookTitle);
        if (book && book.stock > 0) {
            book.stock--;
        }

        renderAdminDashboard();
        showToast('Peminjaman berhasil disetujui', 'success');

        // Tambah notifikasi untuk user
        addNotification({
            type: 'approved',
            title: 'Peminjaman Disetujui',
            message: `Peminjaman buku "${borrower.bookTitle}" telah disetujui`,
            bookTitle: borrower.bookTitle,
            date: new Date().toISOString().split('T')[0]
        });
    }
}

// Reject peminjaman
function rejectBorrower(borrowerId) {
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (borrower) {
        borrower.status = 'rejected';
        renderAdminDashboard();
        showToast('Peminjaman ditolak', 'success');

        // Tambah notifikasi untuk user
        addNotification({
            type: 'rejected',
            title: 'Peminjaman Ditolak',
            message: `Peminjaman buku "${borrower.bookTitle}" ditolak oleh admin`,
            bookTitle: borrower.bookTitle,
            date: new Date().toISOString().split('T')[0]
        });
    }
}

// Approve pengembalian
function approveReturn(borrowerId) {
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (borrower) {
        borrower.returnRequestStatus = 'approved';
        borrower.status = 'returned';
        
        // Tambah kembali stok buku
        const book = books.find(b => b.title === borrower.bookTitle);
        if (book) {
            book.stock++;
        }

        renderAdminDashboard();
        showToast('Pengembalian berhasil disetujui', 'success');

        // Tambah notifikasi untuk user
        addNotification({
            type: 'returnApproved',
            title: 'Pengembalian Disetujui',
            message: `Pengembalian buku "${borrower.bookTitle}" telah disetujui`,
            bookTitle: borrower.bookTitle,
            date: new Date().toISOString().split('T')[0]
        });
    }
}

// Reject pengembalian
function rejectReturn(borrowerId) {
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (borrower) {
        borrower.returnRequestStatus = 'rejected';
        renderAdminDashboard();
        showToast('Pengembalian ditolak', 'success');
    }
}

// Render statistik buku populer
function renderAdminStatistics() {
    const chartContainer = document.getElementById('statisticsChart');
    
    // Hitung jumlah peminjaman per buku
    const bookStats = {};
    borrowers.forEach(borrower => {
        if (bookStats[borrower.bookTitle]) {
            bookStats[borrower.bookTitle]++;
        } else {
            bookStats[borrower.bookTitle] = 1;
        }
    });

    // Ubah ke array dan sort
    const sortedStats = Object.entries(bookStats)
        .map(([title, count]) => ({ title, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5); // Top 5

    if (sortedStats.length === 0) {
        chartContainer.innerHTML = '<div class="empty-state"><p>Belum ada data peminjaman</p></div>';
        return;
    }

    const maxCount = sortedStats[0].count;

    chartContainer.innerHTML = '';
    sortedStats.forEach(stat => {
        const percentage = (stat.count / maxCount) * 100;
        const item = document.createElement('div');
        item.className = 'chart-item';
        item.innerHTML = `
            <div class="chart-label">
                <span class="chart-book-title">${stat.title}</span>
                <span class="chart-count">${stat.count} peminjaman</span>
            </div>
            <div class="chart-bar-container">
                <div class="chart-bar" style="width: ${percentage}%">${stat.count}</div>
            </div>
        `;
        chartContainer.appendChild(item);
    });
}

/* ============================================ */
/* BOOK MODAL FUNCTIONS (Admin) */
/* Fungsi untuk modal tambah/edit buku */
/* ============================================ */

// Tampilkan modal tambah buku
function showAddBookModal() {
    editingBookId = null;
    document.getElementById('bookModalTitle').textContent = 'Tambah Buku';
    document.getElementById('bookTitle').value = '';
    document.getElementById('bookAuthor').value = '';
    document.getElementById('bookCategory').value = '';
    document.getElementById('bookStock').value = '';
    document.getElementById('bookCover').value = '';
    document.getElementById('bookModal').classList.add('active');
}

// Tampilkan modal edit buku
function showEditBookModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book) {
        editingBookId = bookId;
        document.getElementById('bookModalTitle').textContent = 'Edit Buku';
        document.getElementById('bookTitle').value = book.title;
        document.getElementById('bookAuthor').value = book.author;
        document.getElementById('bookCategory').value = book.category;
        document.getElementById('bookStock').value = book.stock;
        document.getElementById('bookCover').value = book.cover;
        document.getElementById('bookModal').classList.add('active');
    }
}

// Tutup modal buku
function closeBookModal() {
    document.getElementById('bookModal').classList.remove('active');
    editingBookId = null;
}

// Simpan buku (tambah atau edit)
function saveBook() {
    const title = document.getElementById('bookTitle').value.trim();
    const author = document.getElementById('bookAuthor').value.trim();
    const category = document.getElementById('bookCategory').value.trim();
    const stock = parseInt(document.getElementById('bookStock').value);
    const cover = document.getElementById('bookCover').value.trim();

    if (!title || !author || !category || isNaN(stock) || stock < 0) {
        showToast('Mohon lengkapi semua field dengan benar', 'error');
        return;
    }

    if (editingBookId) {
        // Edit buku existing
        const book = books.find(b => b.id === editingBookId);
        if (book) {
            book.title = title;
            book.author = author;
            book.category = category;
            book.stock = stock;
            book.cover = cover || book.cover;
            showToast('Buku berhasil diperbarui', 'success');
        }
    } else {
        // Tambah buku baru
        const newBook = {
            id: Date.now().toString(),
            title,
            author,
            category,
            stock,
            cover: cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400'
        };
        books.push(newBook);
        showToast('Buku berhasil ditambahkan', 'success');
    }

    closeBookModal();
    renderAdminDashboard();
}

// Hapus buku
function deleteBook(bookId) {
    if (confirm('Yakin ingin menghapus buku ini?')) {
        books = books.filter(b => b.id !== bookId);
        renderAdminDashboard();
        showToast('Buku berhasil dihapus', 'success');
    }
}

/* ============================================ */
/* USER DASHBOARD FUNCTIONS */
/* Fungsi-fungsi untuk dashboard user */
/* ============================================ */

// Render seluruh dashboard user
function renderUserDashboard() {
    updateUserStatistics();
    renderUserBooksGrid();
    renderBorrowedBooksView();
    renderPendingRequestsView();
    updateNotificationBadge();
    renderNotificationPanel();
    checkReminders();
}

// Update statistik user
function updateUserStatistics() {
    const userBorrowings = borrowers.filter(b => b.userName === currentUser);
    const activeBorrowings = userBorrowings.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved');
    const pendingBorrowings = userBorrowings.filter(b => b.status === 'pending' || b.returnRequestStatus === 'pending');

    document.getElementById('userTotalBooks').textContent = books.length;
    document.getElementById('userBorrowedBooks').textContent = activeBorrowings.length;
    document.getElementById('userPendingBooks').textContent = pendingBorrowings.length;
}

// Render grid buku untuk user
function renderUserBooksGrid() {
    const grid = document.getElementById('userBooksGrid');
    const searchQuery = document.getElementById('bookSearch').value.toLowerCase();

    const filteredBooks = books.filter(book => 
        book.title.toLowerCase().includes(searchQuery) ||
        book.author.toLowerCase().includes(searchQuery) ||
        book.category.toLowerCase().includes(searchQuery)
    );

    grid.innerHTML = '';

    if (filteredBooks.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1;"><p>Tidak ada buku ditemukan</p></div>';
        return;
    }

    filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <div class="book-card-image">
                <img src="${book.cover}" alt="${book.title}">
                <div class="book-card-badge">${book.stock} tersedia</div>
            </div>
            <div class="book-card-content">
                <h3 class="book-card-title">${book.title}</h3>
                <p class="book-card-author">${book.author}</p>
                <span class="badge badge-secondary">${book.category}</span>
                <div class="book-card-footer">
                    <button class="btn btn-success" style="width: 100%; margin-top: 16px;" 
                            onclick="showBorrowBookModal('${book.id}')" 
                            ${book.stock === 0 ? 'disabled' : ''}>
                        ${book.stock > 0 ? 'Pinjam Buku' : 'Stok Habis'}
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter buku berdasarkan search
function filterUserBooks() {
    renderUserBooksGrid();
}

// Scroll ke katalog buku
function scrollToCatalog() {
    showMainView();
    document.getElementById('bookSearch').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Tampilkan view utama (katalog)
function showMainView() {
    document.getElementById('userMainView').style.display = 'block';
    document.getElementById('userBorrowedView').style.display = 'none';
    document.getElementById('userPendingView').style.display = 'none';
}

// Tampilkan view buku yang dipinjam
function showBorrowedView() {
    document.getElementById('userMainView').style.display = 'none';
    document.getElementById('userBorrowedView').style.display = 'block';
    document.getElementById('userPendingView').style.display = 'none';
    renderBorrowedBooksView();
}

// Tampilkan view pending requests
function showPendingView() {
    document.getElementById('userMainView').style.display = 'none';
    document.getElementById('userBorrowedView').style.display = 'none';
    document.getElementById('userPendingView').style.display = 'block';
    renderPendingRequestsView();
}

// Render buku yang sedang dipinjam
function renderBorrowedBooksView() {
    const userBorrowings = borrowers.filter(b => b.userName === currentUser);
    const activeBorrowings = userBorrowings.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved');

    // Render grid buku yang sedang dipinjam
    const grid = document.getElementById('borrowedBooksGrid');
    grid.innerHTML = '';

    if (activeBorrowings.length === 0) {
        grid.innerHTML = '<div class="empty-state" style="grid-column: 1 / -1;"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg><p>Tidak ada buku yang sedang dipinjam</p></div>';
    } else {
        activeBorrowings.forEach(borrowing => {
            const book = books.find(b => b.title === borrowing.bookTitle);
            const daysUntilReturn = Math.ceil((new Date(borrowing.returnDate) - new Date()) / (1000 * 60 * 60 * 24));
            const isOverdue = daysUntilReturn < 0;
            const isDueSoon = daysUntilReturn >= 0 && daysUntilReturn <= 1;

            let statusBadge = '';
            let daysClass = '';
            let daysText = '';

            if (isOverdue) {
                statusBadge = '<span class="badge badge-danger">Terlambat!</span>';
                daysClass = 'days-overdue';
                daysText = `Terlambat ${Math.abs(daysUntilReturn)} hari`;
            } else if (isDueSoon) {
                statusBadge = '<span class="badge badge-warning">Jatuh Tempo</span>';
                daysClass = 'days-due-soon';
                daysText = `${daysUntilReturn} hari lagi`;
            } else {
                daysText = `${daysUntilReturn} hari lagi`;
            }

            const card = document.createElement('div');
            card.className = 'book-card';
            card.innerHTML = `
                <div class="book-card-image">
                    <img src="${book?.cover || 'https://images.unsplash.com/photo-1496104679561-38d3af73f9b0?w=400'}" alt="${borrowing.bookTitle}">
                    ${statusBadge ? `<div class="book-card-status">${statusBadge}</div>` : ''}
                </div>
                <div class="book-card-content">
                    <h3 class="book-card-title">${borrowing.bookTitle}</h3>
                    <div class="book-card-info">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Dipinjam: ${borrowing.borrowDate}
                    </div>
                    <div class="book-card-info">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Kembali: ${borrowing.returnDate}
                    </div>
                    <div class="book-card-info">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span class="book-card-days ${daysClass}">${daysText}</span>
                    </div>
                    <div class="book-card-footer">
                        ${borrowing.returnRequestStatus === 'pending' 
                            ? '<span class="badge badge-warning" style="width: 100%; text-align: center; padding: 10px;">Menunggu ACC Pengembalian</span>'
                            : `<button class="btn btn-success" style="width: 100%;" onclick="requestReturn('${borrowing.id}')">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="1 4 1 10 7 10"></polyline>
                                    <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                                </svg>
                                Ajukan Pengembalian
                              </button>`
                        }
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Render riwayat peminjaman
    const historyList = document.getElementById('borrowingHistory');
    historyList.innerHTML = '';

    if (userBorrowings.length === 0) {
        historyList.innerHTML = '<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg><p>Belum ada riwayat peminjaman</p></div>';
    } else {
        userBorrowings.forEach(borrowing => {
            let statusBadge = '';
            let secondaryBadge = '';

            if (borrowing.status === 'pending') {
                statusBadge = '<span class="badge badge-warning">Menunggu Persetujuan</span>';
            } else if (borrowing.status === 'approved') {
                statusBadge = '<span class="badge badge-primary">Disetujui</span>';
            } else if (borrowing.status === 'rejected') {
                statusBadge = '<span class="badge badge-danger">Ditolak</span>';
            } else if (borrowing.status === 'returned') {
                statusBadge = '<span class="badge badge-secondary">Sudah Dikembalikan</span>';
            }

            if (borrowing.returnRequestStatus === 'pending') {
                secondaryBadge = '<span class="badge badge-warning">ACC Kembali Pending</span>';
            }

            const item = document.createElement('div');
            item.className = 'history-item';
            item.innerHTML = `
                <div class="history-item-info">
                    <h3>${borrowing.bookTitle}</h3>
                    <div class="history-item-dates">
                        <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Pinjam: ${borrowing.borrowDate}
                        </span>
                        <span>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            Kembali: ${borrowing.returnDate}
                        </span>
                    </div>
                </div>
                <div class="history-item-badges">
                    ${statusBadge}
                    ${secondaryBadge}
                </div>
            `;
            historyList.appendChild(item);
        });
    }
}

// Render pending requests view
function renderPendingRequestsView() {
    const userBorrowings = borrowers.filter(b => b.userName === currentUser);
    const pendingBorrowings = userBorrowings.filter(b => b.status === 'pending' || b.returnRequestStatus === 'pending');

    const container = document.getElementById('pendingRequestsList');
    container.innerHTML = '';

    if (pendingBorrowings.length === 0) {
        container.innerHTML = '<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg><p>Tidak ada permintaan yang menunggu persetujuan</p></div>';
        return;
    }

    pendingBorrowings.forEach(borrowing => {
        const book = books.find(b => b.title === borrowing.bookTitle);
        const isPendingBorrow = borrowing.status === 'pending';
        const isPendingReturn = borrowing.returnRequestStatus === 'pending';

        const card = document.createElement('div');
        card.className = 'card mb-6';
        card.style.padding = '24px';
        card.innerHTML = `
            <div style="display: flex; gap: 16px; align-items: flex-start;">
                <img src="${book?.cover || 'https://images.unsplash.com/photo-1496104679561-38d3af73f9b0?w=400'}" 
                     alt="${borrowing.bookTitle}" 
                     style="width: 96px; height: 128px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <h3 style="font-size: 1.125rem; margin-bottom: 8px;">${borrowing.bookTitle}</h3>
                    <div class="book-card-info" style="margin-bottom: 4px;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Pinjam: ${borrowing.borrowDate}
                    </div>
                    <div class="book-card-info" style="margin-bottom: 12px;">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Kembali: ${borrowing.returnDate}
                    </div>
                    <div style="display: flex; gap: 8px;">
                        ${isPendingBorrow ? '<span class="badge badge-warning">Menunggu ACC Peminjaman</span>' : ''}
                        ${isPendingReturn ? '<span class="badge badge-warning">Menunggu ACC Pengembalian</span>' : ''}
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Check reminders untuk pengembalian H-1
function checkReminders() {
    const userBorrowings = borrowers.filter(b => b.userName === currentUser);
    const activeBorrowings = userBorrowings.filter(b => b.status === 'approved' && b.returnRequestStatus !== 'approved');

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const reminders = activeBorrowings.filter(borrowing => {
        const returnDate = new Date(borrowing.returnDate);
        return returnDate.toDateString() === tomorrow.toDateString();
    });

    const reminderAlert = document.getElementById('reminderAlert');
    if (reminders.length > 0) {
        reminderAlert.style.display = 'flex';
        const message = document.getElementById('reminderMessage');
        message.innerHTML = `<p style="margin-top: 4px;">Anda memiliki ${reminders.length} buku yang harus dikembalikan besok:</p>
                            <ul style="margin-left: 16px; list-style: disc; margin-top: 8px;">
                                ${reminders.map(r => `<li>${r.bookTitle}</li>`).join('')}
                            </ul>`;
    } else {
        reminderAlert.style.display = 'none';
    }
}

// Request pengembalian buku
function requestReturn(borrowerId) {
    const borrower = borrowers.find(b => b.id === borrowerId);
    if (borrower) {
        borrower.returnRequestStatus = 'pending';
        renderUserDashboard();
        showToast('Permintaan pengembalian telah dikirim!', 'success');
    }
}

/* ============================================ */
/* BORROW MODAL FUNCTIONS (User) */
/* Fungsi untuk modal peminjaman buku */
/* ============================================ */

// Tampilkan modal pinjam buku
function showBorrowBookModal(bookId) {
    const book = books.find(b => b.id === bookId);
    if (book && book.stock > 0) {
        selectedBookForBorrow = book;
        document.getElementById('borrowBookTitle').value = book.title;
        document.getElementById('borrowUserName').value = currentUser;
        document.getElementById('borrowDate').value = '';
        document.getElementById('returnDate').value = '';
        document.getElementById('borrowModal').classList.add('active');
    }
}

// Tutup modal pinjam buku
function closeBorrowModal() {
    document.getElementById('borrowModal').classList.remove('active');
    selectedBookForBorrow = null;
}

// Submit request peminjaman
function submitBorrowRequest() {
    const borrowDate = document.getElementById('borrowDate').value;
    const returnDate = document.getElementById('returnDate').value;

    if (!borrowDate || !returnDate) {
        showToast('Mohon lengkapi semua field', 'error');
        return;
    }

    if (new Date(returnDate) <= new Date(borrowDate)) {
        showToast('Tanggal kembali harus setelah tanggal pinjam', 'error');
        return;
    }

    const newBorrower = {
        id: Date.now().toString(),
        userName: currentUser,
        bookTitle: selectedBookForBorrow.title,
        borrowDate,
        returnDate,
        status: 'pending',
        returnRequestStatus: 'none'
    };

    borrowers.push(newBorrower);
    closeBorrowModal();
    renderUserDashboard();
    showToast('Permohonan peminjaman berhasil dikirim! Menunggu persetujuan admin.', 'success');
}

/* ============================================ */
/* NOTIFICATION FUNCTIONS (User) */
/* Fungsi untuk mengelola notifikasi */
/* ============================================ */

// Toggle notification panel
function toggleNotificationPanel() {
    const panel = document.getElementById('notificationPanel');
    panel.classList.toggle('active');
    if (panel.classList.contains('active')) {
        renderNotificationPanel();
    }
}

// Update notification badge
function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    const badge = document.getElementById('notificationBadge');
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'flex' : 'none';
}

// Render notification panel
function renderNotificationPanel() {
    const unreadNotifications = notifications.filter(n => !n.read);
    const readNotifications = notifications.filter(n => n.read);

    // New notifications
    const newList = document.getElementById('newNotificationsList');
    const newSection = document.getElementById('newNotificationsSection');
    
    if (unreadNotifications.length === 0) {
        newSection.style.display = 'none';
    } else {
        newSection.style.display = 'block';
        newList.innerHTML = '';
        unreadNotifications.forEach(notification => {
            newList.appendChild(createNotificationItem(notification, true));
        });
    }

    // Read notifications
    const readList = document.getElementById('readNotificationsList');
    const readSection = document.getElementById('readNotificationsSection');
    
    if (readNotifications.length === 0) {
        readSection.style.display = 'none';
    } else {
        readSection.style.display = 'block';
        readList.innerHTML = '';
        readNotifications.forEach(notification => {
            readList.appendChild(createNotificationItem(notification, false));
        });
    }

    // Empty state
    const emptyState = document.getElementById('emptyNotifications');
    if (notifications.length === 0) {
        emptyState.style.display = 'block';
        newSection.style.display = 'none';
        readSection.style.display = 'none';
    } else {
        emptyState.style.display = 'none';
    }

    updateNotificationBadge();
}

// Create notification item element
function createNotificationItem(notification, isNew) {
    const div = document.createElement('div');
    div.className = `notification-item ${isNew ? 'notification-item-new' : 'notification-item-read'}`;
    div.onclick = () => markNotificationAsRead(notification.id);

    let iconClass = '';
    let iconSVG = '';

    switch (notification.type) {
        case 'approved':
            iconClass = 'icon-approved';
            iconSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            break;
        case 'rejected':
            iconClass = 'icon-rejected';
            iconSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            break;
        case 'reminder':
            iconClass = 'icon-reminder';
            iconSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
            break;
        case 'returnApproved':
            iconClass = 'icon-return';
            iconSVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>';
            break;
    }

    div.innerHTML = `
        <div class="notification-item-content">
            <div class="notification-icon ${iconClass}">
                ${iconSVG}
            </div>
            <div class="notification-text">
                <div class="notification-title">${notification.title}</div>
                <div class="notification-message">${notification.message}</div>
                <div class="notification-date">${notification.date}</div>
            </div>
        </div>
    `;

    return div;
}

// Mark notification as read
function markNotificationAsRead(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification && !notification.read) {
        notification.read = true;
        renderNotificationPanel();
    }
}

// Mark all notifications as read
function markAllAsRead() {
    notifications.forEach(n => n.read = true);
    renderNotificationPanel();
    showToast('Semua notifikasi ditandai sebagai dibaca', 'success');
}

// Add new notification
function addNotification(notification) {
    const newNotification = {
        id: Date.now().toString(),
        read: false,
        ...notification
    };
    notifications.push(newNotification);
    
    if (currentRole === 'user') {
        updateNotificationBadge();
    }
}

/* ============================================ */
/* TOAST NOTIFICATION FUNCTIONS */
/* Fungsi untuk menampilkan toast notification */
/* ============================================ */

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const iconSVG = type === 'success' 
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>';
    
    toast.innerHTML = `
        <div class="toast-icon">${iconSVG}</div>
        <div class="toast-message">${message}</div>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(400px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* ============================================ */
/* INITIALIZATION */
/* Inisialisasi aplikasi saat halaman dimuat */
/* ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Set initial page
    showPage('loginPage');
    
    // Close modals when clicking outside
    document.getElementById('bookModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeBookModal();
        }
    });
    
    document.getElementById('borrowModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeBorrowModal();
        }
    });

    console.log('Sistem Perpustakaan Online - Siap digunakan!');
});
function switchAdminTab(tabName) {
  // Hilangkan status aktif dari semua tab
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));

  // Aktifkan tab yang dipilih
  const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
  const activeTab = document.getElementById(`admin${tabName.charAt(0).toUpperCase() + tabName.slice(1)}Tab`);

  if (activeBtn && activeTab) {
    activeBtn.classList.add('active');
    activeTab.classList.add('active');

    // Scroll halus ke tab tersebut
    activeTab.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
// ================================
// DASHBOARD USER INTERAKTIF
// ================================

// Fungsi scroll ke katalog buku
function scrollToCatalog() {
  // Pastikan tampilan utama aktif
  showMainView();
  const catalogSection = document.querySelector("#userBooksGrid");
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Tampilkan tampilan utama (Katalog Buku)
function showMainView() {
  document.querySelector("#userMainView").style.display = "block";
  document.querySelector("#userBorrowedView").style.display = "none";
  document.querySelector("#userPendingView").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Tampilkan tampilan buku dipinjam
function showBorrowedView() {
  document.querySelector("#userMainView").style.display = "none";
  document.querySelector("#userBorrowedView").style.display = "block";
  document.querySelector("#userPendingView").style.display = "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Tampilkan tampilan menunggu persetujuan
function showPendingView() {
  document.querySelector("#userMainView").style.display = "none";
  document.querySelector("#userBorrowedView").style.display = "none";
  document.querySelector("#userPendingView").style.display = "block";
  window.scrollTo({ top: 0, behavior: "smooth" });
}
