// Pet data
const pets = [
    {
        id: 1,
        name: "Max",
        type: "dog",
        breed: "Golden Retriever",
        age: 2,
        ageUnit: "years",
        location: "San Francisco, CA",
        price: 800,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: true,
        neutered: true,
        description: "Max is a friendly and energetic Golden Retriever who loves to play fetch and go for long walks. He's great with kids and other pets.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop",
        contactEmail: "max.owner@example.com",
        addedDate: "2024-01-15"
    },
    {
        id: 2,
        name: "Luna",
        type: "cat",
        breed: "Persian",
        age: 1,
        ageUnit: "years",
        location: "New York, NY",
        price: 0,
        isForSale: false,
        healthCondition: "Good",
        vaccinated: true,
        neutered: true,
        description: "Luna is a beautiful Persian cat with a calm and gentle personality. She enjoys quiet environments and loves to be brushed.",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",
        contactEmail: "luna.rescue@example.com",
        addedDate: "2024-01-20"
    },
    {
        id: 3,
        name: "Charlie",
        type: "bird",
        breed: "Cockatiel",
        age: 6,
        ageUnit: "months",
        location: "Austin, TX",
        price: 150,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: false,
        neutered: false,
        description: "Charlie is a cheerful cockatiel who loves to whistle and interact with people. He's hand-tamed and enjoys shoulder rides.",
        image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=400&h=300&fit=crop",
        contactEmail: "charlie.breeder@example.com",
        addedDate: "2024-01-10"
    },
    {
        id: 4,
        name: "Bella",
        type: "dog",
        breed: "Labrador",
        age: 3,
        ageUnit: "years",
        location: "Seattle, WA",
        price: 0,
        isForSale: false,
        healthCondition: "Good",
        vaccinated: true,
        neutered: true,
        description: "Bella is a loving Labrador who was rescued from a shelter. She's house-trained, obedient, and perfect for families.",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop",
        contactEmail: "bella.rescue@example.com",
        addedDate: "2024-01-25"
    },
    {
        id: 5,
        name: "Milo",
        type: "cat",
        breed: "Siamese",
        age: 4,
        ageUnit: "years",
        location: "Boston, MA",
        price: 500,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: true,
        neutered: true,
        description: "Milo is a vocal and intelligent Siamese cat who loves attention. He's very social and gets along well with other cats.",
        image: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400&h=300&fit=crop",
        contactEmail: "milo.owner@example.com",
        addedDate: "2024-01-18"
    },
    {
        id: 6,
        name: "Coco",
        type: "bird",
        breed: "Parakeet",
        age: 2,
        ageUnit: "years",
        location: "Miami, FL",
        price: 75,
        isForSale: true,
        healthCondition: "Good",
        vaccinated: false,
        neutered: false,
        description: "Coco is a vibrant parakeet with beautiful green and yellow feathers. She loves to sing and play with toys.",
        image: "https://images.unsplash.com/photo-1585760535219-4d9fbe3c5e8c?w=400&h=300&fit=crop",
        contactEmail: "coco.petshop@example.com",
        addedDate: "2024-01-22"
    },
    {
        id: 7,
        name: "Rocky",
        type: "dog",
        breed: "German Shepherd",
        age: 5,
        ageUnit: "years",
        location: "Denver, CO",
        price: 0,
        isForSale: false,
        healthCondition: "Fair",
        vaccinated: true,
        neutered: true,
        description: "Rocky is a loyal German Shepherd who needs an experienced owner. He's protective and would do best in an active household.",
        image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5f30?w=400&h=300&fit=crop",
        contactEmail: "rocky.rescue@example.com",
        addedDate: "2024-01-12"
    },
    {
        id: 8,
        name: "Whiskers",
        type: "cat",
        breed: "Maine Coon",
        age: 2,
        ageUnit: "years",
        location: "Portland, OR",
        price: 600,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: true,
        neutered: true,
        description: "Whiskers is a gentle giant Maine Coon with a fluffy coat and sweet personality. He's great with children and very affectionate.",
        image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=300&fit=crop",
        contactEmail: "whiskers.breeder@example.com",
        addedDate: "2024-01-28"
    },
    {
        id: 9,
        name: "Sunny",
        type: "bird",
        breed: "Canary",
        age: 1,
        ageUnit: "years",
        location: "Phoenix, AZ",
        price: 100,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: false,
        neutered: false,
        description: "Sunny is a bright yellow canary with a beautiful singing voice. Perfect for someone who enjoys morning melodies.",
        image: "https://images.unsplash.com/photo-1488866022504-f258852e829b?w=400&h=300&fit=crop",
        contactEmail: "sunny.breeder@example.com",
        addedDate: "2024-01-14"
    },
    {
        id: 10,
        name: "Daisy",
        type: "dog",
        breed: "Beagle",
        age: 8,
        ageUnit: "months",
        location: "Chicago, IL",
        price: 450,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: true,
        neutered: false,
        description: "Daisy is an adorable Beagle puppy with lots of energy. She's curious, friendly, and loves to explore her surroundings.",
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop",
        contactEmail: "daisy.breeder@example.com",
        addedDate: "2024-01-30"
    },
    {
        id: 11,
        name: "Shadow",
        type: "cat",
        breed: "British Shorthair",
        age: 3,
        ageUnit: "years",
        location: "Atlanta, GA",
        price: 0,
        isForSale: false,
        healthCondition: "Good",
        vaccinated: true,
        neutered: true,
        description: "Shadow is a calm and independent British Shorthair who enjoys quiet companionship. Perfect for apartment living.",
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop",
        contactEmail: "shadow.rescue@example.com",
        addedDate: "2024-01-16"
    },
    {
        id: 12,
        name: "Kiwi",
        type: "other",
        breed: "Rabbit",
        age: 1,
        ageUnit: "years",
        location: "San Diego, CA",
        price: 50,
        isForSale: true,
        healthCondition: "Excellent",
        vaccinated: false,
        neutered: true,
        description: "Kiwi is an adorable Holland Lop rabbit with soft fur and a playful personality. She's litter-trained and loves fresh vegetables.",
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400&h=300&fit=crop",
        contactEmail: "kiwi.owner@example.com",
        addedDate: "2024-01-24"
    }
];

// Global state
let currentPets = [...pets];
let currentFilters = {
    search: '',
    type: '',
    location: '',
    ageRange: '',
    priceRange: '',
    isForSale: ''
};
let currentSort = 'newest';
let viewMode = 'grid';

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    populateLocationFilter();
    setupEventListeners();
    displayPets(pets.slice(0, 6)); // Show featured pets on homepage
}

function setupEventListeners() {
    // Mobile menu
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);
    
    // Search inputs
    document.getElementById('searchInput').addEventListener('input', handleHeroSearch);
    document.getElementById('browseSearchInput').addEventListener('input', handleBrowseSearch);
    
    // Filters
    document.getElementById('typeFilter').addEventListener('change', applyFilters);
    document.getElementById('locationFilter').addEventListener('change', applyFilters);
    document.getElementById('ageFilter').addEventListener('change', applyFilters);
    document.getElementById('priceFilter').addEventListener('change', applyFilters);
    document.getElementById('saleFilter').addEventListener('change', applyFilters);
    
    // Sort
    document.getElementById('sortSelect').addEventListener('change', handleSort);
    
    // Close modal on background click
    document.getElementById('petModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closePetModal();
        }
    });
}

function populateLocationFilter() {
    const locations = [...new Set(pets.map(pet => pet.location))];
    const locationFilter = document.getElementById('locationFilter');
    
    locations.forEach(location => {
        const option = document.createElement('option');
        option.value = location;
        option.textContent = location;
        locationFilter.appendChild(option);
    });
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
}

function showBrowseSection() {
    document.getElementById('home').classList.add('hidden');
    document.getElementById('browse').classList.remove('hidden');
    applyFilters();
}

function toggleMobileFilters() {
    const sidebar = document.getElementById('filterSidebar');
    sidebar.classList.toggle('hidden');
}

function handleHeroSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm.length > 2) {
        const filtered = pets.filter(pet => 
            pet.name.toLowerCase().includes(searchTerm) ||
            pet.breed.toLowerCase().includes(searchTerm) ||
            pet.location.toLowerCase().includes(searchTerm)
        );
        showBrowseSection();
        displayPets(filtered);
    }
}

function handleBrowseSearch(e) {
    currentFilters.search = e.target.value.toLowerCase();
    applyFilters();
}

function filterByType(type) {
    currentFilters.type = type;
    showBrowseSection();
    document.getElementById('typeFilter').value = type;
    applyFilters();
}

function applyFilters() {
    let filtered = [...pets];
    
    // Search filter
    if (currentFilters.search) {
        filtered = filtered.filter(pet => 
            pet.name.toLowerCase().includes(currentFilters.search) ||
            pet.breed.toLowerCase().includes(currentFilters.search) ||
            pet.location.toLowerCase().includes(currentFilters.search)
        );
    }
    
    // Type filter
    if (currentFilters.type) {
        filtered = filtered.filter(pet => pet.type === currentFilters.type);
    }
    
    // Location filter
    if (currentFilters.location) {
        filtered = filtered.filter(pet => pet.location === currentFilters.location);
    }
    
    // Age range filter
    if (currentFilters.ageRange) {
        filtered = filtered.filter(pet => {
            const ageInYears = pet.ageUnit === 'months' ? pet.age / 12 : pet.age;
            switch (currentFilters.ageRange) {
                case '0-1': return ageInYears <= 1;
                case '1-3': return ageInYears >= 1 && ageInYears <= 3;
                case '3-5': return ageInYears >= 3 && ageInYears <= 5;
                case '5+': return ageInYears >= 5;
                default: return true;
            }
        });
    }
    
    // Price range filter
    if (currentFilters.priceRange) {
        filtered = filtered.filter(pet => {
            switch (currentFilters.priceRange) {
                case 'free': return pet.price === 0;
                case '0-100': return pet.price >= 0 && pet.price <= 100;
                case '100-500': return pet.price >= 100 && pet.price <= 500;
                case '500+': return pet.price >= 500;
                default: return true;
            }
        });
    }
    
    // For sale/adoption filter
    if (currentFilters.isForSale) {
        const isForSaleBool = currentFilters.isForSale === 'true';
        filtered = filtered.filter(pet => pet.isForSale === isForSaleBool);
    }
    
    currentPets = filtered;
    sortPets();
    displayPets(currentPets);
    updateFilterIndicators();
}

function handleSort(e) {
    currentSort = e.target.value;
    sortPets();
    displayPets(currentPets);
}

function sortPets() {
    currentPets.sort((a, b) => {
        switch (currentSort) {
            case 'newest':
                return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime();
            case 'name-asc':
                return a.name.localeCompare(b.name);
            case 'name-desc':
                return b.name.localeCompare(a.name);
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            default:
                return 0;
        }
    });
}

function setViewMode(mode) {
    viewMode = mode;
    const gridBtn = document.getElementById('gridViewBtn');
    const listBtn = document.getElementById('listViewBtn');
    
    if (mode === 'grid') {
        gridBtn.classList.add('bg-red-600', 'text-white');
        gridBtn.classList.remove('text-gray-600', 'hover:bg-gray-100');
        listBtn.classList.remove('bg-red-600', 'text-white');
        listBtn.classList.add('text-gray-600', 'hover:bg-gray-100');
    } else {
        listBtn.classList.add('bg-red-600', 'text-white');
        listBtn.classList.remove('text-gray-600', 'hover:bg-gray-100');
        gridBtn.classList.remove('bg-red-600', 'text-white');
        gridBtn.classList.add('text-gray-600', 'hover:bg-gray-100');
    }
    
    displayPets(currentPets);
}

function displayPets(petsToShow) {
    const grid = document.getElementById('petGrid');
    const emptyState = document.getElementById('emptyState');
    const petCount = document.getElementById('petCount');
    const petPlural = document.getElementById('petPlural');
    
    // Update count
    petCount.textContent = petsToShow.length;
    petPlural.textContent = petsToShow.length !== 1 ? 's' : '';
    
    if (petsToShow.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }
    
    grid.classList.remove('hidden');
    emptyState.classList.add('hidden');
    
    grid.className = viewMode === 'grid' 
        ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
        : 'space-y-4';
    
    grid.innerHTML = petsToShow.map(pet => createPetCard(pet)).join('');
}

function createPetCard(pet) {
    const typeIcon = getTypeIcon(pet.type);
    const priceText = pet.isForSale ? (pet.price === 0 ? 'Free' : `$${pet.price}`) : 'Adoption';
    const statusBadge = pet.isForSale 
        ? '<span class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">For Sale</span>'
        : '<span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">For Adoption</span>';
    
    const healthColor = pet.healthCondition === 'Excellent' 
        ? 'bg-green-50 text-green-700'
        : pet.healthCondition === 'Good'
        ? 'bg-yellow-50 text-yellow-700'
        : 'bg-orange-50 text-orange-700';
    
    return `
        <div class="card overflow-hidden hover:scale-[1.02] transition-transform duration-200 fade-in cursor-pointer" onclick="showPetDetails(${pet.id})">
            <!-- Pet Image -->
            <div class="relative h-48 w-full overflow-hidden bg-gray-100">
                <img
                    src="${pet.image}"
                    alt="${pet.name}, ${pet.breed}"
                    class="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    onerror="this.src='https://picsum.photos/seed/${pet.id}/400/300.jpg'"
                >
                
                <!-- Status Badge -->
                <div class="absolute top-3 left-3">
                    ${statusBadge}
                </div>

                <!-- Favorite Button -->
                <button 
                    onclick="event.stopPropagation(); toggleFavorite(${pet.id})"
                    class="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
                >
                    <i class="far fa-heart text-gray-400 hover:text-red-500 transition-colors"></i>
                </button>

                <!-- Type Icon -->
                <div class="absolute bottom-3 left-3 text-2xl">
                    ${typeIcon}
                </div>
            </div>

            <!-- Pet Information -->
            <div class="p-4">
                <div class="flex justify-between items-start mb-2">
                    <div>
                        <h3 class="text-lg font-semibold text-gray-900 hover:text-red-600 transition-colors">
                            ${pet.name}
                        </h3>
                        <p class="text-sm text-gray-600">${pet.breed}</p>
                    </div>
                    <div class="text-right">
                        <p class="text-lg font-bold text-red-600">
                            ${priceText}
                        </p>
                    </div>
                </div>

                <!-- Pet Details -->
                <div class="space-y-2 text-sm text-gray-600">
                    <div class="flex items-center gap-2">
                        <i class="fas fa-calendar w-4"></i>
                        <span>${pet.age} ${pet.ageUnit}${pet.age !== 1 ? 's' : ''} old</span>
                    </div>
                    <div class="flex items-center gap-2">
                        <i class="fas fa-map-marker-alt w-4"></i>
                        <span>${pet.location}</span>
                    </div>
                </div>

                <!-- Health Status -->
                <div class="mt-3 flex gap-2">
                    ${pet.vaccinated ? '<span class="px-2 py-1 bg-green-50 text-green-700 text-xs rounded-full">Vaccinated</span>' : ''}
                    <span class="px-2 py-1 text-xs rounded-full ${healthColor}">
                        ${pet.healthCondition}
                    </span>
                </div>
            </div>
        </div>
    `;
}

function getTypeIcon(type) {
    switch (type) {
        case 'dog': return '🐕';
        case 'cat': return '🐈';
        case 'bird': return '🦜';
        default: return '🐾';
    }
}

function showPetDetails(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;
    
    const modal = document.getElementById('petModal');
    const modalContent = document.getElementById('modalContent');
    
    const typeIcon = getTypeIcon(pet.type);
    const priceText = pet.isForSale ? (pet.price === 0 ? 'Free' : `$${pet.price}`) : 'Available for Adoption';
    const statusBadge = pet.isForSale 
        ? '<span class="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-800">For Sale</span>'
        : '<span class="px-4 py-2 rounded-full text-sm font-medium bg-blue-100 text-blue-800">For Adoption</span>';
    
    const healthColor = pet.healthCondition === 'Excellent' 
        ? 'bg-green-100 text-green-800'
        : pet.healthCondition === 'Good'
        ? 'bg-yellow-100 text-yellow-800'
        : 'bg-orange-100 text-orange-800';
    
    modalContent.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Pet Images -->
            <div class="space-y-4">
                <div class="relative aspect-square rounded-xl overflow-hidden bg-gray-100">
                    <img
                        src="${pet.image}"
                        alt="${pet.name}, ${pet.breed}"
                        class="w-full h-full object-cover"
                        onerror="this.src='https://picsum.photos/seed/${pet.id}/600/600.jpg'"
                    >
                    
                    <!-- Status Badge -->
                    <div class="absolute top-4 left-4">
                        ${statusBadge}
                    </div>

                    <!-- Action Buttons -->
                    <div class="absolute top-4 right-4 flex gap-2">
                        <button onclick="toggleFavorite(${pet.id})" class="p-2 bg-white rounded-full shadow-md hover:shadow-lg">
                            <i class="far fa-heart text-gray-400 hover:text-red-500"></i>
                        </button>
                        <button onclick="sharePet(${pet.id})" class="p-2 bg-white rounded-full shadow-md hover:shadow-lg">
                            <i class="fas fa-share-alt text-gray-400 hover:text-red-600"></i>
                        </button>
                    </div>
                </div>

                <!-- Type Icon -->
                <div class="text-center text-6xl">
                    ${typeIcon}
                </div>
            </div>

            <!-- Pet Information -->
            <div class="space-y-6">
                <!-- Header -->
                <div>
                    <div class="flex items-start justify-between mb-2">
                        <div>
                            <h1 class="text-3xl font-bold text-gray-900 mb-2">${pet.name}</h1>
                            <p class="text-xl text-gray-600">${pet.breed}</p>
                        </div>
                        <div class="text-right">
                            <p class="text-2xl font-bold text-red-600">
                                ${priceText}
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Quick Info -->
                <div class="grid grid-cols-2 gap-4">
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <i class="fas fa-calendar text-gray-600"></i>
                        <div>
                            <p class="text-sm text-gray-500">Age</p>
                            <p class="font-medium">${pet.age} ${pet.ageUnit}${pet.age !== 1 ? 's' : ''}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <i class="fas fa-map-marker-alt text-gray-600"></i>
                        <div>
                            <p class="text-sm text-gray-500">Location</p>
                            <p class="font-medium">${pet.location}</p>
                        </div>
                    </div>
                </div>

                <!-- Health Status -->
                <div class="space-y-3">
                    <h3 class="text-lg font-semibold text-gray-900">Health Information</h3>
                    <div class="flex flex-wrap gap-2">
                        <span class="px-3 py-1 rounded-full text-sm font-medium ${healthColor}">
                            ${pet.healthCondition} Health
                        </span>
                        ${pet.vaccinated ? '<span class="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"><i class="fas fa-syringe mr-1"></i>Vaccinated</span>' : ''}
                        ${pet.neutered ? '<span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"><i class="fas fa-shield-alt mr-1"></i>Neutered/Spayed</span>' : ''}
                    </div>
                </div>

                <!-- Description -->
                <div class="space-y-3">
                    <h3 class="text-lg font-semibold text-gray-900">About ${pet.name}</h3>
                    <p class="text-gray-600 leading-relaxed">${pet.description}</p>
                </div>

                <!-- Contact Information -->
                <div class="bg-red-50 rounded-xl p-6">
                    <h3 class="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                    <div class="space-y-3">
                        <a 
                            href="mailto:${pet.contactEmail}"
                            class="flex items-center gap-3 text-red-600 hover:text-red-700 font-medium"
                        >
                            <i class="fas fa-envelope"></i>
                            ${pet.contactEmail}
                        </a>
                        <div class="flex items-center gap-3 text-gray-600">
                            <i class="fas fa-clock"></i>
                            <span>Usually responds within 24 hours</span>
                        </div>
                    </div>
                    
                    <div class="mt-6 flex gap-3">
                        <a 
                            href="mailto:${pet.contactEmail}?subject=Inquiry about ${pet.name}&body=Hi, I'm interested in ${pet.name} (${pet.breed}). Could you please provide more information?"
                            class="btn-primary flex-1 text-center"
                        >
                            Contact Owner
                        </a>
                        <button class="btn-secondary flex-1">
                            Schedule Visit
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.remove('hidden');
}

function closePetModal() {
    document.getElementById('petModal').classList.add('hidden');
}

function clearAllFilters() {
    currentFilters = {
        search: '',
        type: '',
        location: '',
        ageRange: '',
        priceRange: '',
        isForSale: ''
    };
    
    document.getElementById('browseSearchInput').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('ageFilter').value = '';
    document.getElementById('priceFilter').value = '';
    document.getElementById('saleFilter').value = '';
    
    applyFilters();
}

function updateFilterIndicators() {
    const hasActiveFilters = Object.values(currentFilters).some(value => value !== '');
    const activeIndicator = document.getElementById('activeFilterIndicator');
    const activeBadge = document.getElementById('filterActiveBadge');
    
    if (hasActiveFilters) {
        activeIndicator.classList.remove('hidden');
        activeBadge.classList.remove('hidden');
    } else {
        activeIndicator.classList.add('hidden');
        activeBadge.classList.add('hidden');
    }
}

function toggleFavorite(petId) {
    // This would typically save to localStorage or backend
    console.log('Toggle favorite for pet:', petId);
    // For demo, just show a notification
    alert('Favorite feature would save this pet to your favorites list!');
}

function sharePet(petId) {
    const pet = pets.find(p => p.id === petId);
    if (pet && navigator.share) {
        navigator.share({
            title: `${pet.name} - ${pet.breed}`,
            text: pet.description,
            url: window.location.href + '#pet-' + pet.id
        });
    } else {
        // Fallback: copy to clipboard
        const url = window.location.href + '#pet-' + petId;
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
    }
}
