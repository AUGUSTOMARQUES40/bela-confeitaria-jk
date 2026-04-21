// Enhanced script.js for Bela Confeitaria JK

// Variables for personality variations
const personalities = [
    { name: 'Cheerful', greeting: 'Hello there! Ready to indulge in some sweet treats?', mood: 'happy' },
    { name: 'Curious', greeting: 'Hi! Let’s explore the fascinating world of sweets!', mood: 'inquisitive' },
    { name: 'Caring', greeting: 'Hi! What sweet delight can I recommend for you today?', mood: 'warm' }
];

// Function to get a random personality
function getRandomPersonality() {
    return personalities[Math.floor(Math.random() * personalities.length)];
}

// Curiosities about sweets
const curiosities = [
    'Did you know that chocolate was once used as currency?',
    'In medieval times, sugar was considered a spice and was very expensive!',
    'The world’s largest cake weighed over 15,000 pounds!',
    'Honey never spoils; it has been found in ancient Egyptian tombs still edible!'
];

// Function to get a random curiosity
function getRandomCuriosity() {
    return curiosities[Math.floor(Math.random() * curiosities.length)];
}

// Memory system for user preferences
let userPreferences = {};

function saveUserPreference(userId, preference) {
    userPreferences[userId] = preference;
}

function getUserPreference(userId) {
    return userPreferences[userId] || null;
}

// Personalized recommendations based on user preferences
function recommendSweetForUser(userId) {
    const preference = getUserPreference(userId);
    if (preference) {
        return `Based on your preference for ${preference}, I recommend trying our special ${preference} dessert!`;
    } else {
        return 'I suggest trying our best-selling sweets for a delightful experience!';
    }
}

// Engaging dialogue functionality
function engageUser(userId) {
    const personality = getRandomPersonality();
    console.log(`${personality.greeting} ${getRandomCuriosity()}`);
    console.log(recommendSweetForUser(userId));
}

// Example usage
engageUser('user123');