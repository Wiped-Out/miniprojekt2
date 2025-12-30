/**
 * Have I Been Pwned API Integration
 * Uses k-anonymity to protect password privacy
 */

/**
 * Calculate SHA-1 hash of a string
 * @param {string} message - String to hash
 * @returns {Promise<string>} Uppercase hex string of SHA-1 hash
 */
async function sha1(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-1', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/**
 * Check password against Have I Been Pwned database
 * Uses k-anonymity: only first 5 characters of hash are sent
 * @param {string} password - Password to check
 * @returns {Promise<Object>} Result with breached status and count
 */
async function checkHIBP(password) {
    try {
        const hash = await sha1(password);
        const prefix = hash.substring(0, 5);
        const suffix = hash.substring(5);

        const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`, {
            headers: {
                'Add-Padding': 'true' // Adds fake responses to prevent timing attacks
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.text();
        const lines = data.split('\n');

        for (const line of lines) {
            const [hashSuffix, count] = line.split(':');
            if (hashSuffix.trim() === suffix) {
                return {
                    breached: true,
                    count: parseInt(count.trim(), 10)
                };
            }
        }

        return {
            breached: false,
            count: 0
        };
    } catch (error) {
        console.error('HIBP check failed:', error);
        return {
            error: true,
            message: error.message
        };
    }
}

/**
 * Check password and update UI
 * @param {string} password - Password to check
 */
async function checkPasswordHIBP(password) {
    const resultDiv = document.getElementById('hibp-result');
    const checkBtn = document.getElementById('check-hibp');

    if (!resultDiv || !checkBtn) return;

    // Show loading state
    checkBtn.disabled = true;
    checkBtn.innerHTML = '<span class="btn-icon">⏳</span> Wird geprüft...';

    const result = await checkHIBP(password);

    // Update UI based on result
    resultDiv.classList.remove('safe', 'breached', 'error');
    resultDiv.classList.add('show');

    if (result.error) {
        resultDiv.classList.add('error');
        resultDiv.innerHTML = `
            <span class="result-icon">⚠️</span>
            <strong>Fehler bei der Prüfung:</strong> ${result.message}.
            Bitte versuchen Sie es später erneut.
        `;
    } else if (result.breached) {
        resultDiv.classList.add('breached');
        resultDiv.innerHTML = `
            <span class="result-icon">🚨</span>
            <strong>Warnung!</strong> Dieses Passwort wurde in <strong>${formatNumber(result.count)}</strong> Datenlecks gefunden.
            Es sollte <strong>nicht verwendet werden</strong>.
        `;
    } else {
        resultDiv.classList.add('safe');
        resultDiv.innerHTML = `
            <span class="result-icon">✅</span>
            <strong>Gute Nachricht!</strong> Dieses Passwort wurde in keinem bekannten Datenleck gefunden.
        `;
    }

    // Restore button
    checkBtn.disabled = false;
    checkBtn.innerHTML = '<span class="btn-icon">🔍</span> Auf Datenlecks prüfen';
}
