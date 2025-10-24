// Market Chart
const ctx = document.getElementById('marketChart');
if (ctx) {
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Shrimp Price (₹/kg)',
                data: [400, 420, 390, 450, 470, 460],
                borderColor: 'rgba(59, 130, 246, 1)',
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: true } }
        }
    });
}

// Back to top button functionality
const topBtn = document.getElementById('backToTop');
window.onscroll = () => {
  if (!topBtn) return;
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    topBtn.style.display = 'block';
  } else {
    topBtn.style.display = 'none';
  }
};
if (topBtn) topBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

// Contact form handler (demo)
function handleContact(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const msgDiv = document.getElementById('contactMsg');
  if (!name || !email || !message) {
    msgDiv.innerHTML = '<p class="text-red-600">Please fill all fields.</p>';
    return;
  }
  msgDiv.innerHTML = '<p class="text-green-600">Thank you! Your message has been received (demo).</p>';
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
}

// 🌦️ Live Weather Function with loading spinner
async function getWeather() {
  const cityInput = document.getElementById('cityInput');
  const city = cityInput ? cityInput.value.trim() : '';
  const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY'; // <-- Replace with your OpenWeatherMap API key
  const result = document.getElementById('weatherResult');

  if (!city) {
    result.innerHTML = "<p class='text-red-600'>Please enter a city name.</p>";
    return;
  }

  result.innerHTML = `
    <div class="flex justify-center items-center space-x-3 text-blue-700">
      <div class="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-blue-600"></div>
      <p>Fetching weather data...</p>
    </div>
  `;

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );
    const data = await response.json();

    if (data.cod === 200) {
      result.innerHTML = `
        <div class="bg-white p-6 rounded-xl shadow-lg animate-fadeIn">
          <h2 class="text-2xl font-bold text-blue-700 mb-2">${data.name}</h2>
          <p>🌡️ Temperature: ${data.main.temp} °C</p>
          <p>💧 Humidity: ${data.main.humidity}%</p>
          <p>☁️ Condition: ${data.weather[0].description}</p>
        </div>
      `;
    } else {
      result.innerHTML = `<p class='text-red-600'>City not found!</p>`;
    }
  } catch (error) {
    result.innerHTML = `<p class='text-red-600'>Error fetching data. Please try again.</p>`;
  }
}
