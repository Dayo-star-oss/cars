const DOGS_TO_LOAD = 500;
const DOGS_PER_BATCH = 50;
let loadedCount = 0;
const container = document.getElementById('dogs-container');
const loadingEl = document.getElementById('loading');
const loadMoreBtn = document.getElementById('load-more');

const dogBreeds = [
    'Labrador Retriever', 'German Shepherd', 'Golden Retriever', 'French Bulldog',
    'Bulldog', 'Beagle', 'Poodle', 'Rottweiler', 'German Shorthaired Pointer',
    'Yorkshire Terrier', 'Boxer', 'Dachshund', 'Siberian Husky', 'Great Dane',
    'Doberman Pinscher', 'Australian Shepherd', 'Miniature Schnauzer', 'Cavalier King Charles Spaniel',
    'Shih Tzu', 'Boston Terrier', 'Bernese Mountain Dog', 'Pomeranian', 'Havanese',
    'English Springer Spaniel', 'Shetland Sheepdog', 'Belgian Malinois', 'Cane Corso',
    'Vizsla', 'Weimaraner', 'Brittany', 'Pembroke Welsh Corgi', 'Australian Cattle Dog',
    'Cocker Spaniel', 'Border Collie', 'Papillon', 'Maltese', 'Italian Greyhound',
    'Basset Hound', 'Rhodesian Ridgeback', 'West Highland White Terrier', 'Newfoundland',
    'Collie', 'Akita', 'Samoyed', 'Dalmatian', 'Chihuahua', 'Pug', 'Mastiff'
];

const dogNames = [
    'Buddy', 'Max', 'Charlie', 'Milo', 'Rocky', 'Bear', 'Tucker', 'Duke', 'Cooper',
    'Bailey', 'Teddy', 'Lucy', 'Daisy', 'Luna', 'Sadie', 'Molly', 'Maggie', 'Sophie',
    'Bella', 'Chloe', 'Lily', 'Emma', 'Roxy', 'Gracie', 'Penny', 'Stella', 'Coco',
    'Zeus', 'Thor', 'Apollo', 'Loki', 'Odin', 'Rex', 'Shadow', 'Ghost', 'Storm',
    'Blaze', 'Hunter', 'Scout', 'Ranger', 'Chief', 'Bandit', 'Diesel', 'Gunther',
    'Koda', 'Jasper', 'Finn', 'Otto', 'Gus', 'Winston', 'Oliver', 'Leo', 'Jack'
];

function getRandomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomAge() {
    const years = Math.floor(Math.random() * 15);
    const months = Math.floor(Math.random() * 12);
    if (years === 0) {
        return `${months} months old`;
    }
    return `${years} year${years > 1 ? 's' : ''}, ${months} months`;
}

function createDogCard(imageUrl, index) {
    const breed = getRandomItem(dogBreeds);
    const name = getRandomItem(dogNames);
    const age = getRandomAge();
    const weight = Math.floor(Math.random() * 100) + 5;

    const card = document.createElement('div');
    card.className = 'dog-card';
    card.style.animationDelay = `${(index % DOGS_PER_BATCH) * 0.02}s`;
    
    card.innerHTML = `
        <img src="${imageUrl}" alt="${breed} - ${name}" loading="lazy" onerror="this.src='https://placedog.net/400/400?random&${Date.now()}'">
        <div class="dog-info">
            <h3>${name}</h3>
            <p>${breed}</p>
            <p>${age} • ${weight} lbs</p>
        </div>
    `;
    
    return card;
}

async function fetchDogImages(count) {
    const images = [];
    const apiUrl = `https://dog.ceo/api/breeds/image/random/${count}`;
    
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        if (data.status === 'success') {
            return data.message;
        }
    } catch (error) {
        console.error('Error fetching from Dog CEO API:', error);
    }
    
    // Fallback: generate placeholder URLs
    for (let i = 0; i < count; i++) {
        images.push(`https://placedog.net/400/400?random=${Date.now() + i}`);
    }
    
    return images;
}

async function loadDogs(count) {
    const fragment = document.createDocumentFragment();
    const imageUrls = await fetchDogImages(count);
    
    imageUrls.forEach((url, index) => {
        const card = createDogCard(url, loadedCount + index);
        fragment.appendChild(card);
    });
    
    container.appendChild(fragment);
    loadedCount += count;
    
    // Update UI
    if (loadedCount >= DOGS_TO_LOAD) {
        loadingEl.style.display = 'none';
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.textContent = `Load More Dogs (${loadedCount}/${DOGS_TO_LOAD})`;
    }
}

async function loadInitialDogs() {
    loadingEl.style.display = 'block';
    await loadDogs(DOGS_PER_BATCH);
    loadingEl.style.display = 'none';
}

// Load more button event
loadMoreBtn.addEventListener('click', async () => {
    const remaining = DOGS_TO_LOAD - loadedCount;
    const toLoad = Math.min(DOGS_PER_BATCH, remaining);
    
    if (toLoad > 0) {
        loadMoreBtn.style.display = 'none';
        loadingEl.style.display = 'block';
        loadingEl.querySelector('p').textContent = `Loading dogs ${loadedCount + 1}-${loadedCount + toLoad}...`;
        
        await loadDogs(toLoad);
        
        loadingEl.style.display = 'none';
    }
});

// Infinite scroll
window.addEventListener('scroll', () => {
    if (loadedCount >= DOGS_TO_LOAD) return;
    
    const scrollPosition = window.innerHeight + window.scrollY;
    const threshold = document.body.offsetHeight - 500;
    
    if (scrollPosition >= threshold && loadMoreBtn.style.display !== 'none') {
        loadMoreBtn.click();
    }
});

// Initialize
loadInitialDogs();
