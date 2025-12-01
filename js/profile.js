const profileImg = document.getElementById('profileImg');
const navbarProfileImg = document.getElementById('navbarProfileImg');
const profileUpload = document.getElementById('profileUpload');
const profileName = document.getElementById('profileName');
const profileEmail = document.getElementById('profileEmail');
const profileUniversity = document.getElementById('profileUniversity');
const profileDepartment = document.getElementById('profileDepartment');
const profileSemester = document.getElementById('profileSemester');
const saveProfileBtn = document.getElementById('saveProfileBtn');

// Load user info
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    profileName.value = user.name || "";
    profileEmail.value = user.email || "";
    profileUniversity.value = user.university || "";
    profileDepartment.value = user.department || "";
    profileSemester.value = user.semester || "";

    if (user.profilePic) {
        profileImg.src = user.profilePic;
        if (navbarProfileImg) navbarProfileImg.src = user.profilePic;
    }
});

// Update localStorage
function updateUserStorage(updatedUser) {
    localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));

    let users = JSON.parse(localStorage.getItem('users')) || [];
    users = users.map(u => u.email === updatedUser.email ? updatedUser : u);
    localStorage.setItem('users', JSON.stringify(users));
}

// Handle profile image upload
profileUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        const base64 = reader.result;

        profileImg.src = base64;
        if (navbarProfileImg) navbarProfileImg.src = base64;

        let user = JSON.parse(localStorage.getItem('loggedInUser'));
        user.profilePic = base64;

        updateUserStorage(user);
    };
    reader.readAsDataURL(file);
});

// Save button
saveProfileBtn.addEventListener('click', () => {
    let user = JSON.parse(localStorage.getItem('loggedInUser'));

    user.name = profileName.value;
    user.university = profileUniversity.value;
    user.department = profileDepartment.value;
    user.semester = profileSemester.value;

    updateUserStorage(user);

    alert('Profile updated successfully!');
});
