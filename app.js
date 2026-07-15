// HTML elements ko select karna
const loadBtn = document.getElementById('loadBtn');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const internsContainer = document.getElementById('internsContainer');

// Click event listener lagana
loadBtn.addEventListener('click', loadInterns);

// Async function create karna
async function loadInterns() {
    // Pichli bar ka data aur error clear karna
    internsContainer.innerHTML = '';
    errorMessage.textContent = '';
    
    // Loading spinner show karna (UI representation)
    loadingSpinner.style.display = 'block';

    try {
        // Backend API ko request bhejna (CORS check bypass karne ke liye backend chalna zaroori hai)
        const response = await fetch('http://localhost:5000/api/interns');

        // Response status check karna (Standard diagnostic check)
        if (!response.ok) {
            throw new Error(`HTTP Error! Status: ${response.status}`);
        }

        // JSON data parse karna (Deserialization)
        const interns = await response.json();

        // Agar array empty hai to message dena
        if (interns.length === 0) {
            internsContainer.textContent = "No interns found.";
            return;
        }

        // DOM dynamic rendering (Loop chala kar UI render karna safely)
        interns.forEach(intern => {
            const card = document.createElement('div');
            card.className = 'intern-card';
            
            // Safe Text Injection (preventing XSS)
            card.textContent = `${intern.name} - Role: ${intern.role}`;
            
            internsContainer.appendChild(card);
        });

    } catch (error) {
        // Error containment aur safe feedback
        console.error("Fetch failed:", error);
        errorMessage.textContent = "Server se data nahi mil saka. Please check karein ke backend running hai.";
    } finally {
        // Hamesha loader band karna chahye request success ho ya fail
        loadingSpinner.style.display = 'none';
    }
}