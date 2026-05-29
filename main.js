/**
 * KTP's Piece - Main Application Script
 * Handles affirmation generation, saving, and UI interactions
 */

const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const AFFIRMATIONS_STORAGE_KEY = 'ktps_saved_affirmations';

// Sample affirmations while ChatGPT integration is being set up
const sampleAffirmations = [
    "Don't be down when the sky is up",
    "Make this strong coffee work for you, you're too sweet",
    "Know that God Loves you and will wipe away all your tears",
    "Your strength is not in your circumstances, but in your spirit",
    "Every challenge you face is an opportunity to rise higher",
    "You are worthy of all the good things coming your way",
    "Your potential is limitless, and your future is bright",
    "Be gentle with yourself, you're doing the best you can",
    "Your voice matters, and your story inspires others",
    "Today, choose to believe in yourself as I believe in you"
];

// DOM Elements
const generateBtn = document.getElementById('generate-btn');
const saveBtn = document.getElementById('save-btn');
const affirmationText = document.getElementById('affirmation-text');
const savedList = document.getElementById('saved-list');

let currentAffirmation = '';

/**
 * Generate a new affirmation
 */
async function generateAffirmation() {
    generateBtn.classList.add('loading');
    generateBtn.textContent = '⏳ Loading...';

    try {
        // TODO: Replace with ChatGPT API call when ready
        // For now, using sample affirmations
        currentAffirmation = getRandomAffirmation();
        affirmationText.textContent = currentAffirmation;
        saveBtn.disabled = false;
    } catch (error) {
        console.error('Error generating affirmation:', error);
        affirmationText.textContent = "You are stronger than you think. Try again!";
    } finally {
        generateBtn.classList.remove('loading');
        generateBtn.textContent = '✨ Get Affirmation';
    }
}

/**
 * Get random affirmation from array
 */
function getRandomAffirmation() {
    return sampleAffirmations[Math.floor(Math.random() * sampleAffirmations.length)];
}

/**
 * Save current affirmation
 */
function saveAffirmation() {
    if (!currentAffirmation) {
        alert('Generate an affirmation first!');
        return;
    }

    let saved = JSON.parse(localStorage.getItem(AFFIRMATIONS_STORAGE_KEY)) || [];

    // Check if already saved
    if (saved.includes(currentAffirmation)) {
        alert('This affirmation is already saved!');
        return;
    }

    saved.push(currentAffirmation);
    localStorage.setItem(AFFIRMATIONS_STORAGE_KEY, JSON.stringify(saved));

    saveBtn.textContent = '❤️ Saved!';
    saveBtn.style.background = 'var(--success-color)';

    setTimeout(() => {
        saveBtn.textContent = '❤️ Save';
        saveBtn.style.background = '';
    }, 1500);

    renderSavedAffirmations();
}

/**
 * Delete saved affirmation
 */
function deleteAffirmation(affirmation) {
    let saved = JSON.parse(localStorage.getItem(AFFIRMATIONS_STORAGE_KEY)) || [];
    saved = saved.filter(a => a !== affirmation);
    localStorage.setItem(AFFIRMATIONS_STORAGE_KEY, JSON.stringify(saved));
    renderSavedAffirmations();
}

/**
 * Render saved affirmations list
 */
function renderSavedAffirmations() {
    const saved = JSON.parse(localStorage.getItem(AFFIRMATIONS_STORAGE_KEY)) || [];

    if (saved.length === 0) {
        savedList.innerHTML = '<p class="empty-state">No saved affirmations yet. Start saving your favorites!</p>';
        return;
    }

    savedList.innerHTML = saved
        .map(
            (affirmation) => `
        <div class="saved-item">
            <p class="saved-item-text">"${affirmation}"</p>
            <button class="delete-btn" onclick="deleteAffirmation('${affirmation.replace(/'/g, "\\'")}')"> 
                🗑️ Delete
            </button>
        </div>
    `
        )
        .join('');
}

/**
 * Initialize ChatGPT API call (for future implementation)
 */
async function callChatGPT(prompt) {
    if (!OPENAI_API_KEY) {
        console.warn('OpenAI API key not configured. Using sample affirmations.');
        return null;
    }

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${OPENAI_API_KEY}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content:
                            'You are an empowering life coach who creates powerful, uplifting affirmations focused on empowerment, self-worth, faith, and hope.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 150
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('ChatGPT API error:', error);
        return null;
    }
}

/**
 * Event listeners
 */
generateBt
n.addEventListener('click', generateAffirmation);
saveBtn.addEventListener('click', saveAffirmation);

/**
 * Initialize app on load
 */
document.addEventListener('DOMContentLoaded', () => {
    renderSavedAffirmations();
});

// Export for testing
export { generateAffirmation, saveAffirmation, deleteAffirmation, callChatGPT };