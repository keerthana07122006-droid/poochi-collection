document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('insect-grid');
    const modal = document.getElementById('insect-modal');
    const fab = document.getElementById('add-insect-btn');
    const closeBtn = document.querySelector('.close-modal');
    const form = document.getElementById('add-insect-form');

    // --- Modal Logic ---
    fab.addEventListener('click', () => {
        modal.style.display = 'block';
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

    // --- Rarity Helper ---
    function getRarityClass(rarity) {
        const lower = rarity.toLowerCase();
        if (lower.includes('ultra')) return 'rarity-ultra-rare';
        if (lower.includes('legendary')) return 'rarity-legendary';
        if (lower.includes('epic')) return 'rarity-epic';
        if (lower.includes('rare')) return 'rarity-rare';
        if (lower.includes('uncommon')) return 'rarity-uncommon';
        return 'rarity-common';
    }

    // --- Card Creation ---
    function createInsectCard(insect) {
        const card = document.createElement('div');
        card.className = 'insect-card';
        // Default placeholder if image is empty
        const imageSrc = insect.image && insect.image.trim() !== ''
            ? insect.image
            : 'https://via.placeholder.com/300x250/000000/38bdf8?text=No+Image';

        card.innerHTML = `
            <div class="insect-image-container">
                <img src="${imageSrc}" alt="${insect.name}" class="insect-image" onerror="this.src='https://via.placeholder.com/300x250/000000/38bdf8?text=Image+Not+Found'">
                <div class="card-actions">
                    <button class="edit-btn" title="Edit" data-id="${insect.id}">✎</button>
                    <button class="delete-btn" title="Delete" data-id="${insect.id}">🗑️</button>
                </div>
            </div>
            <div class="insect-info">
                <div class="insect-header">
                    <h2 class="insect-name">${insect.name}</h2>
                </div>
                <span class="insect-scientific">${insect.scientificName}</span>
                <p class="insect-description">${insect.description}</p>
                <div class="insect-rarity ${getRarityClass(insect.rarity)}">
                    ${insect.rarity}
                </div>
            </div>
        `;

        // Attach edit listener directly to the button
        // Attach edit listener
        const editBtn = card.querySelector('.edit-btn');
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent other clicks
            openEditModal(insect);
        });

        // Attach delete listener
        const deleteBtn = card.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(`Are you sure you want to delete "${insect.name}"?`)) {
                deleteInsect(insect.id);
            }
        });

        return card;
    }

    function openEditModal(insect) {
        document.getElementById('insect-id').value = insect.id;
        document.getElementById('name').value = insect.name;
        document.getElementById('scientificName').value = insect.scientificName;
        document.getElementById('description').value = insect.description;
        document.getElementById('image').value = insect.image;
        document.getElementById('rarity').value = insect.rarity;

        modal.querySelector('h2').textContent = 'Edit Poochi';
        modal.querySelector('button[type="submit"]').textContent = 'Save Changes';
        modal.style.display = 'block';
    }

    // --- Data Loading (JSON + LocalStorage Merge) ---
    async function loadInsects() {
        let allInsects = [];

        // 1. Fetch "System" Insects (JSON)
        // 1. "System" Insects (Hardcoded for local use without server)
        const systemInsects = [
            {
                "id": 1,
                "name": "Maatu E",
                "scientificName": "Bos Musca",
                "description": "A rare fly that is often found around cattle but has a unique iridescent sheen.",
                "image": "./images/maatu_e.jpeg",
                "rarity": "Common"
            },
            {
                "id": 2,
                "name": "Palli Vaal Kulavi",
                "scientificName": "Lacerta Vespa",
                "description": "A wasp with a tail resembling that of a lizard. It is known for its agility.",
                "image": "./images/palli_vaal_kulavi.jpeg",
                "rarity": "Rare"
            },
            {
                "id": 3,
                "name": "Arabian Kundu Kosu",
                "scientificName": "Arabicus Mosquito",
                "description": "A large, round mosquito native to arid regions. It glows faintly in the dark.",
                "image": "./images/arabian_kundu_kosu.jpeg",
                "rarity": "Legendary"
            },
            {
                "id": 4,
                "name": "Aamai Kai Theni",
                "scientificName": "Testudo Apis",
                "description": "A bee with a hard, shell-like back pattern resembling a turtle.",
                "image": "./images/aamai_kai_theni.jpeg",
                "rarity": "Ultra Rare"
            },
            {
                "id": 5,
                "name": "Nandu Kan Pullai Poochi",
                "scientificName": "Cancer Oculis",
                "description": "An insect with eyes on stalks, similar to a crab. It has excellent panoramic vision.",
                "image": "./images/nandu_kan_pullai_poochi.jpeg",
                "rarity": "Epic"
            },
            {
                "id": 6,
                "name": "Karuppu Cockroach",
                "scientificName": "Periplaneta Nigra",
                "description": "A completely jet-black cockroach that is faster and more elusive than common varieties.",
                "image": "./images/karuppu_cockroach.jpeg",
                "rarity": "Uncommon"
            },
            {
                "id": 7,
                "name": "Sivantha Kaal Thumbi",
                "scientificName": "Rubrum Odonata",
                "description": "A dragonfly with striking red legs and transparent wings.",
                "image": "./images/sivantha_kaal_thumbi.jpeg",
                "rarity": "Rare"
            }
        ];

        // Filter out deleted system insects
        const deletedSystemInsects = JSON.parse(localStorage.getItem('deletedSystemInsects') || '[]');
        const activeSystemInsects = systemInsects.filter(i => !deletedSystemInsects.includes(i.id));

        // Check for Overrides
        const modifiedInsects = JSON.parse(localStorage.getItem('modifiedInsects') || '{}');

        // Map system insects, applying overrides if they exist
        allInsects = activeSystemInsects.map(insect => {
            if (modifiedInsects[insect.id]) {
                return modifiedInsects[insect.id];
            }
            return insect;
        });

        // 2. Fetch "User" Insects (LocalStorage)
        const myInsects = JSON.parse(localStorage.getItem('myInsects') || '[]');

        // Combine: User insects first, then System insects
        // Note: We need to ensure we don't have ID collisions if needed, but Date.now() is safe against 1-7.
        const finalInsects = [...myInsects, ...allInsects];

        renderGrid(finalInsects);
    }

    function renderGrid(insects) {
        grid.innerHTML = '';
        if (insects.length === 0) {
            grid.innerHTML = '<div class="loading">No insects found in collection.</div>';
            return;
        }

        insects.forEach((insect, index) => {
            const card = createInsectCard(insect);
            card.style.animationDelay = `${index * 100}ms`;
            grid.appendChild(card);
        });
    }

    // --- Form Submission ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const idInput = document.getElementById('insect-id').value;
        const isEditing = idInput !== '';

        const insectData = {
            id: isEditing ? parseInt(idInput) : Date.now(), // Keep ID if editing, else new
            name: document.getElementById('name').value,
            scientificName: document.getElementById('scientificName').value,
            description: document.getElementById('description').value,
            image: document.getElementById('image').value,
            rarity: document.getElementById('rarity').value
        };

        if (isEditing) {
            // Check if it's a System ID (1-7) or Local ID (Large Number)
            // Hardcoded check for system range usually, or check existence in myInsects

            const myInsects = JSON.parse(localStorage.getItem('myInsects') || '[]');
            const localIndex = myInsects.findIndex(i => i.id === insectData.id);

            if (localIndex > -1) {
                // It's a User Insect -> Update in myInsects
                myInsects[localIndex] = insectData;
                localStorage.setItem('myInsects', JSON.stringify(myInsects));
            } else {
                // It's a System Insect -> Save to Overrides
                const modifiedInsects = JSON.parse(localStorage.getItem('modifiedInsects') || '{}');
                modifiedInsects[insectData.id] = insectData;
                localStorage.setItem('modifiedInsects', JSON.stringify(modifiedInsects));
            }

        } else {
            // Adding New
            const myInsects = JSON.parse(localStorage.getItem('myInsects') || '[]');
            myInsects.unshift(insectData);
            localStorage.setItem('myInsects', JSON.stringify(myInsects));
        }

        // Close modal and reset form
        modal.style.display = 'none';
        form.reset();
        document.getElementById('insect-id').value = ''; // Clear hidden ID
        modal.querySelector('h2').textContent = 'Add New Poochi'; // Reset Title
        modal.querySelector('button[type="submit"]').textContent = 'Add to Collection'; // Reset Button

        // Reload grid
        loadInsects();
    });

    // --- Delete Logic ---
    function deleteInsect(id) {
        // Check if it's a system insect (ID 1-7)
        if (id <= 7) {
            const deletedSystemInsects = JSON.parse(localStorage.getItem('deletedSystemInsects') || '[]');
            if (!deletedSystemInsects.includes(id)) {
                deletedSystemInsects.push(id);
                localStorage.setItem('deletedSystemInsects', JSON.stringify(deletedSystemInsects));
            }
        } else {
            // User insect
            let myInsects = JSON.parse(localStorage.getItem('myInsects') || '[]');
            myInsects = myInsects.filter(i => i.id !== id);
            localStorage.setItem('myInsects', JSON.stringify(myInsects));
        }
        loadInsects(); // Refresh grid
    }

    // --- Initial Load ---
    loadInsects();

});
