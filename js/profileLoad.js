document.addEventListener('DOMContentLoaded', () => {
    const navbarProfileImg = document.getElementById('navbarProfileImg');
    const welcomeText = document.getElementById('welcomeText');

    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!user) return;

    // Update navbar profile image
    if (navbarProfileImg && user.profilePic) {
        navbarProfileImg.src = user.profilePic;
    }

    // Update welcome text
    if (welcomeText && user.name) {
        welcomeText.textContent = `Welcome, ${user.name}!`;
    }
});
