document.addEventListener('DOMContentLoaded', () => {
    console.log("Lost & Found App Loaded");

    // ===============================
    // LocalStorage: Users & Posts
    // ===============================
    let lf_users = JSON.parse(localStorage.getItem('lf_users')) || [];
    let lf_currentUser = JSON.parse(localStorage.getItem('lf_currentUser')) || null;
    let allPosts = JSON.parse(localStorage.getItem('allPosts')) || [];

    // ===============================
    // Dummy Data Check & Initialization
    // ===============================
    if (allPosts.length === 0) {
        allPosts = [
            { id: 1, type: "lost", title: "Lost Wallet", desc: "Black leather wallet lost near bus stop with my ID.", img: "hhttps://craftandglohttps://craftandglory.in/cdn/shop/products/DSC07927_1.jpg?v=1660802328&width=1946ry.in/cdn/shop/products/DSC07927_1.jpg?v=1660802328&width=1946ttps://images.unsplash.com/photo-1599381665492-3e284a7e7225?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Wallet", contact: "01712345678", author: "johndoe@example.com" },
            { id: 2, type: "found", title: "Found Wallet", desc: "Found a black leather wallet near the bus stop. No ID inside.", img: "https://images.unsplash.com/photo-1582234031737-25e22792b0f4?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Wallet", contact: "01812345678", author: "johndoe@example.com" },
            { id: 3, type: "lost", title: "Lost Phone", desc: "My Samsung Galaxy S21 was lost in the university campus, inside a black case.", img: "https://images.unsplash.com/photo-1580974864197-e85df6463990?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Mobile", contact: "01912345678", author: "janedoe@example.com" },
            { id: 4, type: "found", title: "Found Keys", desc: "A set of car keys found in the park, on a bench near the playground.", img: "https://images.unsplash.com/photo-1584918739985-2b4f9d27a1c8?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", category: "Keys", contact: "01612345678", author: "janedoe@example.com" },
        ];
        localStorage.setItem('allPosts', JSON.stringify(allPosts));
    }

    // ===============================
    // DOM Elements & URLs
    // ===============================
    const path = window.location.pathname;
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const container = document.getElementById('postsContainer');
    const authButtons = document.getElementById('authButtons');
    const heroActions = document.getElementById('heroActions');
    const latestPostsHeading = document.querySelector('h3.fw-bold');
    
    // ===============================
    // Navbar / Hero Buttons (Dynamic)
    // ===============================
    function updateUI() {
        if (lf_currentUser) {
            authButtons.innerHTML = `
                <button class="btn btn-outline-primary me-2" id="dashboardBtn">Dashboard</button>
                <button class="btn btn-primary" id="logoutBtn">Logout</button>
            `;
            heroActions.innerHTML = `
                <a href="posts/post_lost.html" class="btn btn-light btn-lg me-2">Post Lost Item</a>
                <a href="posts/post_found.html" class="btn btn-outline-light btn-lg">Post Found Item</a>
            `;
            document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);
            document.getElementById('dashboardBtn')?.addEventListener('click', handleDashboardClick);
            document.getElementById('nav-post-lost').href = 'posts/post_lost.html';
            document.getElementById('nav-post-found').href = 'posts/post_found.html';
        } else {
            authButtons.innerHTML = `
                <button class="btn btn-outline-secondary me-2" id="loginBtnNavbar">Login</button>
                <button class="btn btn-primary" id="signupBtnNavbar">Sign Up</button>
            `;
            heroActions.innerHTML = `
                <a href="accounts/signup.html" class="btn btn-light btn-lg me-2">Post Lost Item</a>
                <a href="accounts/signup.html" class="btn btn-outline-light btn-lg">Post Found Item</a>
            `;
            document.getElementById('loginBtnNavbar')?.addEventListener('click', () => window.location.href = 'accounts/login.html');
            document.getElementById('signupBtnNavbar')?.addEventListener('click', () => window.location.href = 'accounts/signup.html');
            document.getElementById('nav-post-lost').href = 'accounts/signup.html';
            document.getElementById('nav-post-found').href = 'accounts/signup.html';
        }
    }

    // ===============================
    // Authentication Handlers
    // ===============================
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.target).entries());
            if (data.password !== data.confirmPassword) {
                alert("Passwords do not match!");
                return;
            }
            if (lf_users.some(user => user.email === data.email)) {
                alert("An account with this email already exists.");
                return;
            }
            lf_users.push({
                name: data.name,
                email: data.email,
                phone: data.phone,
                password: data.password
            });
            localStorage.setItem('lf_users', JSON.stringify(lf_users));
            alert("Sign up successful! Please log in.");
            window.location.href = 'login.html';
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(e.target).entries());
            const user = lf_users.find(u => u.email === data.email && u.password === data.password);
            if (user) {
                localStorage.setItem('lf_currentUser', JSON.stringify(user));
                alert("Login successful!");
                window.location.href = '../home.html';
            } else {
                alert("Invalid email or password.");
            }
        });
    }

    function handleLogout() {
        localStorage.removeItem('lf_currentUser');
        alert("Logged out successfully.");
        window.location.href = 'home.html';
    }

    // ===============================
    // Post Management
    // ===============================
    const postLostForm = document.getElementById('postLostForm');
    const postFoundForm = document.getElementById('postFoundForm');

    if (postLostForm) {
        postLostForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!lf_currentUser) {
                alert("You must be logged in to post an item!");
                return;
            }
            const data = Object.fromEntries(new FormData(e.target).entries());
            const newPost = {
                id: Date.now(),
                type: 'lost',
                title: data.title,
                desc: data.desc,
                img: data.img,
                category: data.category,
                contact: data.contact,
                author: lf_currentUser.email // Link the post to the current user
            };
            allPosts.unshift(newPost);
            localStorage.setItem('allPosts', JSON.stringify(allPosts));
            alert("Lost item posted successfully!");
            window.location.href = '../home.html';
        });
    }

    if (postFoundForm) {
        postFoundForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!lf_currentUser) {
                alert("You must be logged in to post an item!");
                return;
            }
            const data = Object.fromEntries(new FormData(e.target).entries());
            const newPost = {
                id: Date.now(),
                type: 'found',
                title: data.title,
                desc: data.desc,
                img: data.img,
                category: data.category,
                contact: data.contact,
                author: lf_currentUser.email // Link the post to the current user
            };
            allPosts.unshift(newPost);
            localStorage.setItem('allPosts', JSON.stringify(allPosts));
            alert("Found item posted successfully!");
            window.location.href = '../home.html';
        });
    }
    
    // ===============================
    // Render Posts Function (FIXED!)
    // ===============================
 // ===============================
// Render Posts Function (UPDATED!)
// ===============================
function renderPosts(posts) {
    if (!container) {
        console.warn("Posts container not found. Skipping render.");
        return;
    }
    container.innerHTML = '';
    if (posts.length === 0) {
        container.innerHTML = '<p class="text-center fw-bold">No posts found!</p>';
        return;
    }
    posts.forEach(p => {
        const card = document.createElement('div');
        card.className = 'col-md-4 mb-3 fade-in';
        card.innerHTML = `
            <div class="card h-100 shadow-lg border-0">
                <img src="${p.img}" class="card-img-top rounded-top" alt="${p.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title fw-bold">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}: ${p.title}</h5>
                    <p class="card-text text-truncate">${p.desc}</p>
                    <small class="text-muted mt-auto mb-2">Category: ${p.category}</small>
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <span class="badge ${p.type === 'lost' ? 'bg-danger' : 'bg-success'}">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}</span>
                        </div>
                        <div>
                            <button class="btn btn-sm btn-outline-primary view-details-btn" data-id="${p.id}">View</button>
                            <button class="btn btn-sm btn-success contact-btn-post" data-id="${p.id}">Contact</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Trigger the fade-in animation
    setTimeout(() => {
        const faders = document.querySelectorAll('.fade-in');
        faders.forEach(fader => fader.classList.add('show'));
    }, 100);

    // Attach event listeners after cards are rendered
    document.querySelectorAll('.view-details-btn').forEach(button => {
        button.addEventListener('click', (e) => showPostDetails(e.target.dataset.id));
    });

    document.querySelectorAll('.contact-btn-post').forEach(button => {
        button.addEventListener('click', () => {
            const contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
            contactModal.show();
        });
    });
}

// Function to show post details in a modal
function showPostDetails(postId) {
    const post = allPosts.find(p => p.id == postId);
    if (!post) return;

    // Populate the details modal with post data
    document.getElementById('detailsImage').src = post.img;
    document.getElementById('detailsCategory').textContent = `Category: ${post.category}`;
    document.getElementById('detailsTitle').textContent = post.title;
    document.getElementById('detailsDesc').textContent = post.desc;
    document.getElementById('detailsContactInfo').innerHTML = `<strong>📞 Contact:</strong> ${post.contact}`;

    // Show the modal
    const detailsModal = new bootstrap.Modal(document.getElementById('detailsModal'));
    detailsModal.show();
}
   



// ===============================
    // Dashboard & User Posts (NEW FUNCTION)
    // ===============================
    function renderUserPosts() {
        if (!lf_currentUser || !container) {
            return;
        }
        
        latestPostsHeading.textContent = `Hello, ${lf_currentUser.name}! 👋`;
        latestPostsHeading.nextElementSibling.innerHTML = `Your Posts <a href="#" id="viewAllBtn">(View All)</a>`;

        document.getElementById('viewAllBtn').addEventListener('click', () => {
            latestPostsHeading.textContent = `🆕 Latest Posts`;
            latestPostsHeading.nextElementSibling.innerHTML = `View All Posts — Lost & Found`;
            renderPosts(allPosts);
        });

        const userPosts = allPosts.filter(p => p.author === lf_currentUser.email);
        container.innerHTML = '';
        if (userPosts.length === 0) {
            container.innerHTML = '<p class="text-center fw-bold">You haven\'t posted any items yet.</p>';
            return;
        }

        userPosts.forEach(p => {
            const card = document.createElement('div');
            card.className = 'col-md-4 mb-3 fade-in';
            card.innerHTML = `
                <div class="card h-100 shadow-lg border-0">
                    <img src="${p.img}" class="card-img-top rounded-top" alt="${p.title}" onerror="this.src='https://via.placeholder.com/300x200?text=Image+Not+Found'">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title fw-bold">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}: ${p.title}</h5>
                        <p class="card-text text-truncate">${p.desc}</p>
                        <small class="text-muted mt-auto mb-2">Category: ${p.category}</small>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <div>
                                <button class="btn btn-sm btn-warning edit-btn" data-id="${p.id}">Edit</button>
                                <button class="btn btn-sm btn-danger delete-btn" data-id="${p.id}">Delete</button>
                            </div>
                            <div>
                                <span class="badge ${p.type === 'lost' ? 'bg-danger' : 'bg-success'}">${p.type.charAt(0).toUpperCase() + p.type.slice(1)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });

        // Add event listeners for new buttons
        document.querySelectorAll('.edit-btn').forEach(btn => btn.addEventListener('click', handleEdit));
        document.querySelectorAll('.delete-btn').forEach(btn => btn.addEventListener('click', handleDelete));

        setTimeout(() => {
            const faders = document.querySelectorAll('.fade-in');
            faders.forEach(fader => fader.classList.add('show'));
        }, 100);
    }

    // ===============================
    // Button Handlers
    // ===============================
    function handleDashboardClick() {
        renderUserPosts();
    }

    function handleEdit(e) {
        const postId = e.target.dataset.id;
        const postIndex = allPosts.findIndex(p => p.id == postId);
        if (postIndex === -1) return;

        const newTitle = prompt("Enter new title:", allPosts[postIndex].title);
        if (newTitle === null) return; // User cancelled

        allPosts[postIndex].title = newTitle;
        localStorage.setItem('allPosts', JSON.stringify(allPosts));
        renderUserPosts();
        alert("Post updated successfully!");
    }

    function handleDelete(e) {
        const postId = e.target.dataset.id;
        if (!confirm("Are you sure you want to delete this post?")) return;
        
        allPosts = allPosts.filter(p => p.id != postId);
        localStorage.setItem('allPosts', JSON.stringify(allPosts));
        renderUserPosts();
        alert("Post deleted successfully!");
    }

    // ===============================
    // Initial Render & Filter Logic
    // ===============================
    function filterPosts(query = '') {
        let filtered = allPosts.filter(p => {
            const matchesSearch = p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
            return matchesSearch;
        });
        renderPosts(filtered);
    }

    if (path.includes('home.html') || path === '/' || path.includes('index.html')) {
        updateUI();
        filterPosts();
    } else if (path.includes('post_lost.html')) {
        // No rendering needed on post creation pages
    } else if (path.includes('post_found.html')) {
        // No rendering needed on post creation pages
    }

    // ===============================
    // Search Functionality
    // ===============================
    const topSearchBtn = document.getElementById('topSearchBtn');
    if (topSearchBtn) {
        topSearchBtn.addEventListener('click', () => {
            const query = document.getElementById('topSearch').value.toLowerCase();
            filterPosts(query);
        });
    }

    const topSearch = document.getElementById('topSearch');
    if (topSearch) {
        topSearch.addEventListener('keypress', e => {
            if (e.key === 'Enter') {
                e.preventDefault();
                const query = topSearch.value.toLowerCase();
                filterPosts(query);
            }
        });
    }
});





