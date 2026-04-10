// ============================================
// DATA BUKU DINAMIS - 12 BUKU PREMIUM
// ============================================
let books = [
    {
        id: 1,
        title: "Bila Cinta di Khianati Keluarga",
        price: 85000,
        image: "img/7.jpg"
    },
    {
        id: 2,
        title: "Cantik Itu Luka",
        price: 95000,
        image: "img/8.jpg"
    },
    {
        id: 2,
        title: "Seporsi Mie Ayam Sebelum Mati",
        price: 180000,
        image: "img/9.jpg"
    },
];

// ============================================
// FUNGSI RENDER BUKU DINAMIS
// ============================================
function renderBooks() {
    const container = document.getElementById('dynamicBooksContainer');
    container.innerHTML = '';

    books.forEach(book => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${book.image}" alt="${book.title}">
            </div>
            <h3 class="product-title">${book.title}</h3>
            <div class="product-price">Rp ${book.price.toLocaleString('id-ID')}</div>
            <button class="btn" onclick="removeBook(${book.id})" style="background: #ff6b6b;">Hapus Buku</button>
        `;
        container.appendChild(card);
    });
}

// ============================================
// TAMBAH BUKU BARU
// ============================================
function addBook() {
    const titleInput = document.getElementById('bookTitle');
    const priceInput = document.getElementById('bookPrice');
    
    const title = titleInput.value.trim();
    const price = parseInt(priceInput.value);

    if (title && price > 0) {
        const newBook = {
            id: Date.now(), // ID unik berdasarkan timestamp
            title: title,
            price: price,
            image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop" // Default image
        };
        
        books.unshift(newBook); // Tambah di awal array
        renderBooks();
        
        // Reset form
        titleInput.value = '';
        priceInput.value = '';
        
        // Notifikasi sukses
        showNotification('Buku berhasil ditambahkan!', 'success');
    } else {
        showNotification('Judul dan harga harus diisi dengan benar!', 'error');
    }
}

// ============================================
// HAPUS BUKU
// ============================================
function removeBook(id) {
    books = books.filter(book => book.id !== id);
    renderBooks();
    showNotification('Buku berhasil dihapus!', 'success');
}

// ============================================
// HAPUS SEMUA BUKU
// ============================================
function clearBooks() {
    if (books.length > 0 && confirm('Yakin ingin menghapus semua buku?')) {
        books = [];
        renderBooks();
        showNotification('Semua buku dihapus!', 'success');
    }
}

// ============================================
// NOTIFIKASI
// ============================================
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 120px;
        right: 20px;
        background: ${type === 'success' ? '#4ecdc4' : '#ff6b6b'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 10000;
        font-weight: 500;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ============================================
// VALIDASI FORM PEMESANAN
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Render buku awal
    renderBooks();

    // Validasi Form
    const form = document.getElementById('orderForm');
    const fields = ['customerName', 'email', 'phone', 'bookSelect', 'address'];

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // Reset error messages
        document.querySelectorAll('.error-message').forEach(msg => msg.style.display = 'none');
        
        // Validasi nama
        const name = document.getElementById('customerName').value.trim();
        if (!name) {
            showFieldError('nameError', 'Nama lengkap tidak boleh kosong');
            isValid = false;
        }
        
        // Validasi email
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFieldError('emailError', 'Format email tidak valid');
            isValid = false;
        }
        
        // Validasi telepon (angka positif)
        const phone = document.getElementById('phone').value.trim();
        const phoneNum = parseInt(phone);
        if (!phone || isNaN(phoneNum) || phoneNum <= 0 || phone.length < 10) {
            showFieldError('phoneError', 'No. telepon harus angka positif minimal 10 digit');
            isValid = false;
        }
        
        // Validasi pilihan buku
        const bookSelect = document.getElementById('bookSelect').value;
        if (!bookSelect) {
            showFieldError('bookError', 'Silakan pilih buku');
            isValid = false;
        }
        
        // Validasi pembayaran
        const payment = document.querySelector('input[name="payment"]:checked');
        if (!payment) {
            showFieldError('paymentError', 'Pilih metode pembayaran');
            isValid = false;
        }
        
        // Validasi pengiriman
        const delivery = document.querySelector('input[name="delivery"]:checked');
        if (!delivery) {
            showFieldError('deliveryError', 'Pilih minimal satu opsi pengiriman');
            isValid = false;
        }
        
        // Validasi alamat
        const address = document.getElementById('address').value.trim();
        if (!address) {
            showFieldError('addressError', 'Alamat pengiriman tidak boleh kosong');
            isValid = false;
        }
        
        if (isValid) {
            showNotification('Pemesanan berhasil dikirim! Terima kasih.', 'success');
            form.reset();
        }
    });
    
    // Real-time validation
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', function() {
                validateField(fieldId);
            });
        }
    });
    
    // Validasi radio dan checkbox
    document.querySelectorAll('input[name="payment"], input[name="delivery"]').forEach(input => {
        input.addEventListener('change', function() {
            const name = this.name;
            const checked = document.querySelector(`input[name="${name}"]:checked`);
            const errorId = name === 'payment' ? 'paymentError' : 'deliveryError';
            if (checked) {
                document.getElementById(errorId).style.display = 'none';
            }
        });
    });
});

function showFieldError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    
    switch(fieldId) {
        case 'customerName':
            if (!value) {
                showFieldError('nameError', 'Nama tidak boleh kosong');
            } else {
                document.getElementById('nameError').style.display = 'none';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                showFieldError('emailError', 'Format email tidak valid');
            } else {
                document.getElementById('emailError').style.display = 'none';
            }
            break;
        case 'phone':
            const phoneNum = parseInt(value);
            if (!value || isNaN(phoneNum) || phoneNum <= 0 || value.length < 10) {
                showFieldError('phoneError', 'No. telepon harus angka positif minimal 10 digit');
            } else {
                document.getElementById('phoneError').style.display = 'none';
            }
            break;
        case 'bookSelect':
            if (!value) {
                showFieldError('bookError', 'Silakan pilih buku');
            } else {
                document.getElementById('bookError').style.display = 'none';
            }
            break;
        case 'address':
            if (!value) {
                showFieldError('addressError', 'Alamat tidak boleh kosong');
            } else {
                document.getElementById('addressError').style.display = 'none';
            }
            break;
    }
}

// ============================================
// SMOOTH SCROLL UNTUK NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ANIMASI CSS UNTUK NOTIFICATION
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// HAMBURGER MENU MOBILE
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    const body = document.body;

    hamburgerBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        body.classList.toggle('menu-open');
        
        // Ganti icon
        const icon = hamburgerBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.className = 'fas fa-times'; // X tutup
        } else {
            icon.className = 'fas fa-bars'; // Hamburger
        }
    });

    // Tutup menu saat klik link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            body.classList.remove('menu-open');
            hamburgerBtn.querySelector('i').className = 'fas fa-bars';
        });
    });

    // Tutup menu saat resize ke desktop
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            navLinks.classList.remove('active');
            body.classList.remove('menu-open');
            hamburgerBtn.querySelector('i').className = 'fas fa-bars';
        }
    });
});