document.addEventListener('DOMContentLoaded', () => {
    const gardenerListings = document.getElementById('gardener-listings');

    fetch('/api/gardeners')
        .then(response => response.json())
        .then(gardeners => {
            if (gardeners.length === 0) {
                gardenerListings.innerHTML = '<p>No gardeners available at the moment.</p>';
                return;
            }

            const gardenerCards = gardeners.map(gardener => `
                <div class="gardener-card">
                    <h3>${gardener.name}</h3>
                    <p><strong>Location:</strong> ${gardener.location}</p>
                    <p><strong>Rating:</strong> ${gardener.rating} / 5</p>
                    <p><strong>Skills:</strong> ${gardener.skills.join(', ')}</p>
                </div>
            `).join('');

            gardenerListings.innerHTML = gardenerCards;
        })
        .catch(error => {
            console.error('Error fetching gardeners:', error);
            gardenerListings.innerHTML = '<p>There was an error loading the gardener listings.</p>';
        });
});
