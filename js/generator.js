/**
 * Password Generator - Cryptographically secure password generation
 */

document.addEventListener('DOMContentLoaded', () => {
    initGenerator();
});

/**
 * Initialize password generator
 */
function initGenerator() {
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-password');
    const genTabBtns = document.querySelectorAll('.gen-tab-btn');
    const genTabContents = document.querySelectorAll('.gen-tab-content');

    // Tab switching
    genTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.genType;

            genTabBtns.forEach(b => b.classList.remove('active'));
            genTabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`gen-${type}`)?.classList.add('active');
        });
    });

    // Generate button
    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            const activeTab = document.querySelector('.gen-tab-btn.active');
            const type = activeTab?.dataset.genType || 'random';

            if (type === 'random') {
                generateRandomPassword();
            } else {
                generatePassphrase();
            }
        });
    }

    // Copy button
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            copyGeneratedPassword();
        });
    }

    // Slider value updates
    const randomLength = document.getElementById('random-length');
    const randomLengthValue = document.getElementById('random-length-value');
    if (randomLength && randomLengthValue) {
        randomLength.addEventListener('input', () => {
            randomLengthValue.textContent = randomLength.value;
        });
    }

    const wordCount = document.getElementById('word-count');
    const wordCountValue = document.getElementById('word-count-value');
    if (wordCount && wordCountValue) {
        wordCount.addEventListener('input', () => {
            wordCountValue.textContent = wordCount.value;
        });
    }

    // Generate initial password
    generateRandomPassword();
}

/**
 * Generate cryptographically secure random integer
 * @param {number} max - Maximum value (exclusive)
 * @returns {number} Random integer from 0 to max-1
 */
function getSecureRandomInt(max) {
    const randomBuffer = new Uint32Array(1);
    crypto.getRandomValues(randomBuffer);
    return randomBuffer[0] % max;
}

/**
 * Generate random password
 */
function generateRandomPassword() {
    const lengthInput = document.getElementById('random-length');
    const includeUppercase = document.getElementById('include-uppercase')?.checked ?? true;
    const includeLowercase = document.getElementById('include-lowercase')?.checked ?? true;
    const includeNumbers = document.getElementById('include-numbers')?.checked ?? true;
    const includeSpecial = document.getElementById('include-special')?.checked ?? true;

    const length = lengthInput ? parseInt(lengthInput.value, 10) : 16;

    // Build character set
    let charset = '';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (includeLowercase) charset += lowercase;
    if (includeUppercase) charset += uppercase;
    if (includeNumbers) charset += numbers;
    if (includeSpecial) charset += special;

    // Fallback if nothing selected
    if (charset.length === 0) {
        charset = lowercase + uppercase + numbers;
    }

    // Generate password
    let password = '';
    const charsetArray = charset.split('');

    // Ensure at least one character from each selected type
    const required = [];
    if (includeLowercase) required.push(lowercase[getSecureRandomInt(lowercase.length)]);
    if (includeUppercase) required.push(uppercase[getSecureRandomInt(uppercase.length)]);
    if (includeNumbers) required.push(numbers[getSecureRandomInt(numbers.length)]);
    if (includeSpecial) required.push(special[getSecureRandomInt(special.length)]);

    // Fill remaining length with random characters
    const remainingLength = length - required.length;
    for (let i = 0; i < remainingLength; i++) {
        password += charsetArray[getSecureRandomInt(charsetArray.length)];
    }

    // Insert required characters at random positions
    for (const char of required) {
        const position = getSecureRandomInt(password.length + 1);
        password = password.slice(0, position) + char + password.slice(position);
    }

    // Display password
    displayGeneratedPassword(password);
}

/**
 * Generate passphrase
 */
function generatePassphrase() {
    const wordCountInput = document.getElementById('word-count');
    const separatorSelect = document.getElementById('separator');
    const capitalizeWords = document.getElementById('capitalize-words')?.checked ?? false;
    const addNumber = document.getElementById('add-number')?.checked ?? false;

    const wordCount = wordCountInput ? parseInt(wordCountInput.value, 10) : 4;
    const separator = separatorSelect?.value ?? '-';

    // Check if wordlist is available
    if (typeof WORDLIST === 'undefined' || WORDLIST.length === 0) {
        displayGeneratedPassword('Wortliste nicht verfügbar');
        return;
    }

    // Generate random words
    const words = [];
    for (let i = 0; i < wordCount; i++) {
        let word = WORDLIST[getSecureRandomInt(WORDLIST.length)];
        if (capitalizeWords) {
            word = word.charAt(0).toUpperCase() + word.slice(1);
        }
        words.push(word);
    }

    let passphrase = words.join(separator);

    // Add random number if requested
    if (addNumber) {
        const randomNum = getSecureRandomInt(1000);
        passphrase += separator + randomNum;
    }

    displayGeneratedPassword(passphrase);
}

/**
 * Display generated password in UI
 * @param {string} password - Generated password
 */
function displayGeneratedPassword(password) {
    const passwordField = document.getElementById('generated-password');
    if (passwordField) {
        passwordField.value = password;
    }

    // Clear copy feedback
    const feedback = document.getElementById('copy-feedback');
    if (feedback) {
        feedback.textContent = '';
    }
}

/**
 * Copy generated password to clipboard
 */
async function copyGeneratedPassword() {
    const passwordField = document.getElementById('generated-password');
    const copyBtn = document.getElementById('copy-password');
    const feedback = document.getElementById('copy-feedback');

    if (!passwordField || !passwordField.value) return;

    try {
        await navigator.clipboard.writeText(passwordField.value);

        // Visual feedback
        if (copyBtn) {
            copyBtn.classList.add('copied');
            copyBtn.querySelector('span').textContent = '✓';
        }

        if (feedback) {
            feedback.textContent = 'Passwort kopiert!';
        }

        // Reset after 2 seconds
        setTimeout(() => {
            if (copyBtn) {
                copyBtn.classList.remove('copied');
                copyBtn.querySelector('span').textContent = '📋';
            }
            if (feedback) {
                feedback.textContent = '';
            }
        }, 2000);
    } catch (err) {
        console.error('Failed to copy:', err);
        if (feedback) {
            feedback.textContent = 'Kopieren fehlgeschlagen';
            feedback.style.color = 'var(--accent-danger)';
        }
    }
}
