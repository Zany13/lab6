const btn = document.getElementById('loadBtn');
const resultsContainer = document.getElementById('results');

btn.addEventListener('click', () => {
    resultsContainer.innerHTML = 'Завантаження...';

    // Отримуємо 5 користувачів
    fetch('https://randomuser.me/api/?results=4')
        .then(response => {
            if (!response.ok) throw new Error('Помилка мережі');
            return response.json();
        })
        .then(data => {
            resultsContainer.innerHTML = '';
            const users = data.results;

            users.forEach(user => {
                const card = document.createElement('div');
                card.className = 'user-card';

                // Формуємо HTML картки з потрібними полями
                card.innerHTML = `
                    <img src="${user.picture.large}" alt="Picture">
                    
                    <div class="info-row">
                        <span>City:</span> ${user.location.city}
                    </div>
                    
                    <div class="info-row">
                        <span>Cell:</span> ${user.cell}
                    </div>

                    <div class="info-row">
                        <span>Email:</span> ${user.email}
                    </div>
                    
                    <div class="info-row">
                        <span>Coordinates:</span> 
                        ${user.location.coordinates.latitude}, 
                        ${user.location.coordinates.longitude}
                    </div>
                `;

                resultsContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            resultsContainer.innerHTML = `<p style="color:red">Помилка: ${error.message}</p>`;
        });
});