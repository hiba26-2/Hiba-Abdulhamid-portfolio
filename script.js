const menuIcon = document.getElementById('menu-icon');
const navLinks = document.getElementById('navLinks');
const editProfileForm = document.getElementById('editProfileForm');
const nameInput = document.getElementById('nameInput');
const careerInput = document.getElementById('careerInput');
const descriptionInput = document.getElementById('descriptionInput');
const profileName = document.getElementById('profileName');
const profileCareer = document.getElementById('profileCareer');
const profileDescription = document.getElementById('profileDescription');
const editProfileToggle = document.getElementById('editProfileToggle');
const editProfileSection = document.getElementById('Editprofile');
const closeEditorBtn = document.getElementById('closeEditorBtn');
const adminLoginForm = document.getElementById('adminLoginForm');
const adminEmail = document.getElementById('adminEmail');
const adminPassword = document.getElementById('adminPassword');
const adminMessage = document.getElementById('adminMessage');
const editorPanel = document.getElementById('editorPanel');
const authGate = document.getElementById('authGate');

const defaultProfile = {
    name: 'Hiba',
    career: 'Front-End Web Developer',
    description: 'Information Systems student at Addis Ababa University (AAU) | UI/UX Engineer. Passionate about building clean, user-friendly web interfaces and digital solutions.'
};

function toggleEditSection(forceOpen = null) {
    if (!editProfileSection) {
        return;
    }

    const shouldOpen = forceOpen ?? !editProfileSection.classList.contains('active');
    editProfileSection.classList.toggle('active', shouldOpen);
    editProfileSection.classList.toggle('hidden', !shouldOpen);

    if (editProfileToggle) {
        editProfileToggle.textContent = shouldOpen ? 'Close Editor' : 'Edit Profile';
    }

    if (shouldOpen) {
        editProfileSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function isAdminAuthenticated() {
    return sessionStorage.getItem('portfolioAdminAuth') === 'true';
}

function setAdminAuthenticated(value) {
    if (value) {
        sessionStorage.setItem('portfolioAdminAuth', 'true');
    } else {
        sessionStorage.removeItem('portfolioAdminAuth');
    }
}

function showAdminMessage(message, isError = false) {
    if (!adminMessage) {
        return;
    }

    adminMessage.textContent = message;
    adminMessage.style.color = isError ? '#ff6b6b' : '#00d9ff';
}

function setAdminEditorVisible(isVisible) {
    if (editorPanel) {
        editorPanel.classList.toggle('hidden', !isVisible);
    }

    if (authGate) {
        authGate.classList.toggle('hidden', isVisible);
    }
}

function syncAdminUi() {
    const authenticated = isAdminAuthenticated();
    setAdminEditorVisible(authenticated);

    if (!authenticated) {
        showAdminMessage('Enter the email and password to unlock editing.', false);
    }
}

if (menuIcon && navLinks) {
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuIcon.classList.toggle('bx-menu-alt-right');
        menuIcon.classList.toggle('bx-x');
    });

    document.querySelectorAll('.links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.add('bx-menu-alt-right');
            menuIcon.classList.remove('bx-x');
        });
    });
}

if (editProfileToggle && editProfileSection) {
    editProfileToggle.addEventListener('click', (event) => {
        event.preventDefault();
        toggleEditSection(true);
        history.replaceState(null, '', '#Editprofile');
    });
}

window.addEventListener('hashchange', () => {
    if (location.hash === '#Editprofile') {
        toggleEditSection(true);
    } else {
        toggleEditSection(false);
    }
});

if (closeEditorBtn && editProfileSection) {
    closeEditorBtn.addEventListener('click', () => {
        toggleEditSection(false);
    });
}

function showStatus(message, isError = false) {
    let statusBox = document.getElementById('statusMessage');

    if (!statusBox) {
        statusBox = document.createElement('p');
        statusBox.id = 'statusMessage';
        statusBox.style.marginTop = '1rem';
        statusBox.style.fontWeight = '600';
        editProfileForm?.appendChild(statusBox);
    }

    statusBox.textContent = message;
    statusBox.style.color = isError ? '#ff6b6b' : '#00d9ff';
    statusBox.style.display = 'block';
}

function renderProfile(profile) {
    if (profileName) {
        profileName.textContent = profile.name || 'Hiba';
    }

    if (profileCareer) {
        profileCareer.textContent = profile.career || 'Front-End Web Developer';
    }

    if (profileDescription) {
        profileDescription.textContent = profile.description || 'Passionate about creating beautiful and functional web experiences.';
    }

    if (nameInput) {
        nameInput.value = profile.name || '';
    }

    if (careerInput) {
        careerInput.value = profile.career || '';
    }

    if (descriptionInput) {
        descriptionInput.value = profile.description || '';
    }
}

async function loadProfile() {
    if (!isAdminAuthenticated()) {
        renderProfile(defaultProfile);
        return;
    }

    try {
        const response = await fetch('/api/profile');
        if (!response.ok) {
            throw new Error('Failed to load profile');
        }

        const profile = await response.json();
        renderProfile(profile);
    } catch (error) {
        console.error(error);
        showStatus('Unable to load profile right now.', true);
    }
}

if (adminLoginForm) {
    adminLoginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const enteredEmail = adminEmail?.value.trim().toLowerCase();
        const enteredPassword = adminPassword?.value.trim();

        if (enteredEmail === 'hibaabdulhamid41@gmail.com' && enteredPassword === '1234') {
            setAdminAuthenticated(true);
            syncAdminUi();
            showAdminMessage('Access granted. You can edit the profile.', false);
            loadProfile();
        } else {
            setAdminAuthenticated(false);
            syncAdminUi();
            showAdminMessage('Wrong password or email. Please try again.', true);
        }
    });
}

if (editProfileForm) {
    editProfileForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!isAdminAuthenticated()) {
            showStatus('Please unlock the editor first.', true);
            return;
        }

        const updatedProfile = {
            name: nameInput?.value?.trim() || '',
            career: careerInput?.value?.trim() || '',
            description: descriptionInput?.value?.trim() || ''
        };

        try {
            const response = await fetch('/api/profile', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedProfile)
            });

            const result = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(result.message || 'Failed to save profile');
            }

            renderProfile(result);
            showStatus('Profile updated successfully!');
        } catch (error) {
            console.error(error);
            showStatus('Profile could not be saved.', true);
        }
    });
}

syncAdminUi();
loadProfile();
