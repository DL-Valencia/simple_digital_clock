let currentRemoteTimezone = 'Asia/Manila';

function updateClock() {
    const now = new Date();

    // Get time in selected timezone
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: currentRemoteTimezone,
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        hour12: true,
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const parts = formatter.formatToParts(now);
    const timeParts = {};
    parts.forEach(({ type, value }) => {
        timeParts[type] = value;
    });

    // Time components
    let hours = timeParts.hour;
    let minutes = timeParts.minute;
    let seconds = timeParts.second;
    const ampm = timeParts.dayPeriod;

    // Pad with leading zeros
    hours = hours.padStart(2, '0');
    minutes = minutes.padStart(2, '0');
    seconds = seconds.padStart(2, '0');

    // Update DOM
    document.getElementById('hours').textContent = hours;
    document.getElementById('minutes').textContent = minutes;
    document.getElementById('seconds').textContent = seconds;
    document.getElementById('ampm').textContent = ampm;

    // Update Date
    const dateStr = `${timeParts.weekday}, ${timeParts.month} ${timeParts.day}, ${timeParts.year}`;
    document.getElementById('date').textContent = dateStr;
}

// Handle City Selection
document.querySelectorAll('.city').forEach(city => {
    city.addEventListener('click', () => {
        // Update active class
        document.querySelectorAll('.city').forEach(c => c.classList.remove('active'));
        city.classList.add('active');

        // Update timezone
        currentRemoteTimezone = city.getAttribute('data-timezone');

        // Immediate update
        updateClock();
    });
});

// Initial call
updateClock();

// Update every second
setInterval(updateClock, 1000);
