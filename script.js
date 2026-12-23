
// Toggle mobile menu
function toggleMenu() {
    document.getElementById("navbar").classList.toggle("active");
}

// Open login modal
function showLogin() {
    document.getElementById("modalTitle").innerText = "Welcome Back - Login";
    document.getElementById("userName").style.display = "none";
    document.getElementById("modal").style.display = "flex";
}

// Open register modal
function showRegister() {
    document.getElementById("modalTitle").innerText = "Create Your Account";
    document.getElementById("userName").style.display = "block";
    document.getElementById("modal").style.display = "flex";
}

// Close modal
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// Submit form (demo only)
function submitForm() {
    alert("This is a demo. Connect a backend to create your account.");
    closeModal();
}

// View profile
function viewProfile(name) {
    alert("You are viewing " + name + "'s profile!");
}

// Search profiles
function searchProfiles() {
    const gender = document.getElementById("gender").value;
    const age = document.getElementById("age").value;
    const religion = document.getElementById("religion").value;

    const profiles = document.querySelectorAll(".profile-card");

    let found = 0;

    profiles.forEach(profile => {
        const pGender = profile.dataset.gender;
        const pAge = Number(profile.dataset.age);
        const pReligion = profile.dataset.religion;

        let ageMatch = true;

        if (age) {
            const [min, max] = age.split("-").map(Number);
            ageMatch = pAge >= min && pAge <= max;
        }

        const genderMatch = !gender || gender === pGender;
        const religionMatch = !religion || religion === pReligion;

        if (genderMatch && ageMatch && religionMatch) {
            profile.style.display = "block";
            found++;
        } else {
            profile.style.display = "none";
        }
    });

    if (found === 0) {
        alert("No matching profiles found!");
    }

    document.getElementById("profiles").scrollIntoView({
        behavior: "smooth"
    });
}

