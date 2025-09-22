document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Prototype Simulation Logic ---
    const congestionStatus = document.getElementById('congestion-status');
    const vehiclesNS = document.getElementById('vehicles-ns');
    const vehiclesEW = document.getElementById('vehicles-ew');
    const trafficLightStatus = document.getElementById('traffic-light-status');
    const prototypeVideo = document.getElementById('prototype-video');

    let currentLight = 'N-S';
    let lightTimer = 20; // seconds

    function updatePrototypeData() {
        // Simulate traffic changes
        const randomNS = Math.floor(Math.random() * 100) + 20; // 20-119
        const randomEW = Math.floor(Math.random() * 100) + 20; // 20-119

        vehiclesNS.textContent = randomNS;
        vehiclesEW.textContent = randomEW;

        // Simple congestion logic
        if (randomNS > 80 || randomEW > 80) {
            congestionStatus.textContent = 'High';
            congestionStatus.style.color = 'red';
        } else if (randomNS > 50 || randomEW > 50) {
            congestionStatus.textContent = 'Moderate';
            congestionStatus.style.color = 'orange';
        } else {
            congestionStatus.textContent = 'Low';
            congestionStatus.style.color = 'green';
        }

        // Simulate traffic light changes based on detected traffic
        // This would be more complex with real AI, but for demo:
        if (randomNS > randomEW && currentLight === 'E-W') {
            currentLight = 'N-S';
            lightTimer = 30; // Extend green for heavier traffic
        } else if (randomEW > randomNS && currentLight === 'N-S') {
            currentLight = 'E-W';
            lightTimer = 30; // Extend green for heavier traffic
        } else {
            lightTimer = 20; // Default
        }

        trafficLightStatus.textContent = `${currentLight} Green (${lightTimer}s)`;

        // Optional: you could dynamically swap a video source or image here
        // based on the simulated scenario.
    }

    // Initial data load for prototype
    updatePrototypeData();
    setInterval(updatePrototypeData, 5000); // Update every 5 seconds for demo
});