/**
 * Password Tester - Real-time password analysis
 */

document.addEventListener('DOMContentLoaded', () => {
    initPasswordTester();
    initPerspectiveTabs();
});

/**
 * Initialize password tester functionality
 */
function initPasswordTester() {
    const passwordInput = document.getElementById('password-input');
    const toggleVisibility = document.getElementById('toggle-visibility');
    const checkHibpBtn = document.getElementById('check-hibp');

    if (!passwordInput) return;

    // Real-time password analysis
    passwordInput.addEventListener('input', debounce(() => {
        const password = passwordInput.value;
        analyzePassword(password);
    }, 150));

    // Toggle password visibility
    if (toggleVisibility) {
        toggleVisibility.addEventListener('click', () => {
            const type = passwordInput.type === 'password' ? 'text' : 'password';
            passwordInput.type = type;
            toggleVisibility.querySelector('.eye-icon').textContent = type === 'password' ? '👁' : '🙈';
        });
    }

    // HIBP check button
    if (checkHibpBtn) {
        checkHibpBtn.addEventListener('click', async () => {
            const password = passwordInput.value;
            if (password.length > 0) {
                await checkPasswordHIBP(password);
            }
        });
    }
}

/**
 * Analyze password and update UI
 * @param {string} password - Password to analyze
 */
function analyzePassword(password) {
    // Update checklist
    updateChecklist(password);

    // Calculate and display strength
    const analysis = calculatePasswordStrength(password);
    updateStrengthMeter(analysis);

    // Show/hide crack times
    updateCrackTimes(analysis);

    // Update warnings
    updateWarnings(analysis);

    // Update perspective feedback
    updatePerspectiveFeedback(password, analysis);

    // Enable/disable HIBP button
    const hibpBtn = document.getElementById('check-hibp');
    if (hibpBtn) {
        hibpBtn.disabled = password.length === 0;
    }
}

/**
 * Calculate password strength
 * @param {string} password - Password to analyze
 * @returns {Object} Analysis results
 */
function calculatePasswordStrength(password) {
    const analysis = {
        length: password.length,
        hasLowercase: /[a-z]/.test(password),
        hasUppercase: /[A-Z]/.test(password),
        hasNumbers: /[0-9]/.test(password),
        hasSpecial: /[^a-zA-Z0-9]/.test(password),
        isCommon: false,
        hasPatterns: false,
        hasLeetSpeak: false,
        entropy: 0,
        score: 0,
        level: 'none',
        warnings: []
    };

    if (password.length === 0) {
        return analysis;
    }

    // Check if password is in common passwords list
    if (typeof COMMON_PASSWORDS !== 'undefined') {
        analysis.isCommon = COMMON_PASSWORDS.includes(password.toLowerCase());
    }

    // Check for patterns
    analysis.hasPatterns = checkPatterns(password);

    // Check for leet speak
    analysis.hasLeetSpeak = checkLeetSpeak(password);

    // Calculate character set size
    let charsetSize = 0;
    if (analysis.hasLowercase) charsetSize += 26;
    if (analysis.hasUppercase) charsetSize += 26;
    if (analysis.hasNumbers) charsetSize += 10;
    if (analysis.hasSpecial) charsetSize += 32;

    // Calculate entropy
    if (charsetSize > 0 && password.length > 0) {
        analysis.entropy = Math.floor(password.length * Math.log2(charsetSize));
    }

    // Reduce entropy for common passwords
    if (analysis.isCommon) {
        analysis.entropy = Math.min(analysis.entropy, 10);
        analysis.warnings.push('Dieses Passwort gehört zu den häufigsten Passwörtern weltweit.');
    }

    // Reduce entropy for patterns
    if (analysis.hasPatterns) {
        analysis.entropy = Math.floor(analysis.entropy * 0.6);
        analysis.warnings.push('Das Passwort enthält vorhersehbare Muster (Sequenzen, Wiederholungen).');
    }

    // Reduce entropy for leet speak substitution of common words
    if (analysis.hasLeetSpeak) {
        analysis.entropy = Math.floor(analysis.entropy * 0.7);
        analysis.warnings.push('Einfache Leet-Speak-Substitutionen bieten wenig zusätzliche Sicherheit.');
    }

    // Calculate score (0-100)
    analysis.score = calculateScore(analysis);

    // Determine strength level
    if (analysis.entropy < 25) {
        analysis.level = 'very-weak';
    } else if (analysis.entropy < 40) {
        analysis.level = 'weak';
    } else if (analysis.entropy < 60) {
        analysis.level = 'fair';
    } else if (analysis.entropy < 80) {
        analysis.level = 'good';
    } else {
        analysis.level = 'strong';
    }

    // Add length warning
    if (password.length < 8) {
        analysis.warnings.push('Das Passwort ist zu kurz. Mindestens 12 Zeichen empfohlen.');
    } else if (password.length < 12) {
        analysis.warnings.push('Das Passwort könnte länger sein. 12+ Zeichen für bessere Sicherheit.');
    }

    return analysis;
}

/**
 * Check for common patterns in password
 * @param {string} password - Password to check
 * @returns {boolean} True if patterns found
 */
function checkPatterns(password) {
    const lower = password.toLowerCase();

    // Keyboard patterns
    const keyboardPatterns = [
        'qwerty', 'qwertz', 'asdfgh', 'zxcvbn', '123456', '654321',
        'abcdef', 'abc123', 'password', 'passwort', 'letmein'
    ];

    for (const pattern of keyboardPatterns) {
        if (lower.includes(pattern)) return true;
    }

    // Sequential numbers
    if (/012|123|234|345|456|567|678|789|890/.test(password)) return true;
    if (/987|876|765|654|543|432|321|210/.test(password)) return true;

    // Repeated characters (3+ same char)
    if (/(.)\1{2,}/.test(password)) return true;

    // Date patterns (year)
    if (/19[5-9]\d|20[0-2]\d/.test(password)) return true;

    return false;
}

/**
 * Check for leet speak substitutions
 * @param {string} password - Password to check
 * @returns {boolean} True if simple leet speak detected
 */
function checkLeetSpeak(password) {
    // Common leet speak substitutions
    const leetMap = {
        '@': 'a', '4': 'a',
        '3': 'e',
        '1': 'i', '!': 'i',
        '0': 'o',
        '$': 's', '5': 's',
        '7': 't'
    };

    // Convert leet to regular text
    let decoded = password.toLowerCase();
    for (const [leet, char] of Object.entries(leetMap)) {
        decoded = decoded.split(leet).join(char);
    }

    // Check if decoded version is a common word/password
    const commonWords = [
        'password', 'passwort', 'letmein', 'welcome', 'admin', 'login',
        'master', 'dragon', 'monkey', 'shadow', 'sunshine', 'princess',
        'football', 'baseball', 'soccer', 'hockey', 'batman', 'superman'
    ];

    for (const word of commonWords) {
        if (decoded.includes(word)) return true;
    }

    // Also check against common passwords list
    if (typeof COMMON_PASSWORDS !== 'undefined' && COMMON_PASSWORDS.includes(decoded)) {
        return true;
    }

    return false;
}

/**
 * Calculate overall score
 * @param {Object} analysis - Analysis results
 * @returns {number} Score 0-100
 */
function calculateScore(analysis) {
    let score = 0;

    // Length score (up to 30 points)
    score += Math.min(30, analysis.length * 2);

    // Character variety (up to 20 points)
    if (analysis.hasLowercase) score += 5;
    if (analysis.hasUppercase) score += 5;
    if (analysis.hasNumbers) score += 5;
    if (analysis.hasSpecial) score += 5;

    // Entropy bonus (up to 30 points)
    score += Math.min(30, analysis.entropy / 3);

    // Penalties
    if (analysis.isCommon) score -= 50;
    if (analysis.hasPatterns) score -= 20;
    if (analysis.hasLeetSpeak) score -= 10;

    return Math.max(0, Math.min(100, Math.round(score)));
}

/**
 * Update the checklist UI
 * @param {string} password - Current password
 */
function updateChecklist(password) {
    const checklist = document.getElementById('feedback-checklist');
    if (!checklist) return;

    const checks = {
        length: password.length >= 12,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        numbers: /[0-9]/.test(password),
        special: /[^a-zA-Z0-9]/.test(password),
        common: password.length > 0 && (typeof COMMON_PASSWORDS === 'undefined' || !COMMON_PASSWORDS.includes(password.toLowerCase())),
        patterns: password.length > 0 && !checkPatterns(password),
        leet: password.length > 0 && !checkLeetSpeak(password)
    };

    for (const [key, passed] of Object.entries(checks)) {
        const item = checklist.querySelector(`[data-check="${key}"]`);
        if (item) {
            item.classList.remove('passed', 'failed');
            if (password.length > 0) {
                item.classList.add(passed ? 'passed' : 'failed');
                item.querySelector('.check-icon').textContent = passed ? '✓' : '✗';
            } else {
                item.querySelector('.check-icon').textContent = '○';
            }
        }
    }
}

/**
 * Update strength meter UI
 * @param {Object} analysis - Analysis results
 */
function updateStrengthMeter(analysis) {
    const strengthFill = document.getElementById('strength-fill');
    const strengthText = document.getElementById('strength-text');
    const entropyDisplay = document.getElementById('entropy-display');

    if (!strengthFill || !strengthText) return;

    // Remove all level classes
    strengthFill.className = 'strength-fill';
    strengthText.className = '';

    if (analysis.length === 0) {
        strengthText.textContent = 'Geben Sie ein Passwort ein';
        entropyDisplay.textContent = '';
        return;
    }

    // Add appropriate level class
    strengthFill.classList.add(analysis.level);
    strengthText.classList.add(analysis.level);

    // Update text
    const levelTexts = {
        'very-weak': 'Sehr schwach',
        'weak': 'Schwach',
        'fair': 'Mittelmäßig',
        'good': 'Gut',
        'strong': 'Stark'
    };

    strengthText.textContent = levelTexts[analysis.level] || 'Unbekannt';
    entropyDisplay.textContent = `~${analysis.entropy} Bits Entropie`;
}

/**
 * Update crack time estimates
 * @param {Object} analysis - Analysis results
 */
function updateCrackTimes(analysis) {
    const section = document.getElementById('crack-time-section');
    if (!section) return;

    if (analysis.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';

    // Calculate crack times based on entropy
    // Assuming different attack scenarios
    const combinations = Math.pow(2, analysis.entropy);

    // Online attack: 1000 attempts/second (rate limited)
    const onlineSeconds = combinations / 1000 / 2;

    // Offline slow hash (bcrypt): 10,000 attempts/second
    const offlineSlowSeconds = combinations / 10000 / 2;

    // Offline fast hash (MD5): 10 billion attempts/second
    const offlineFastSeconds = combinations / 10000000000 / 2;

    document.getElementById('online-crack-time').textContent = formatTime(onlineSeconds);
    document.getElementById('offline-slow-crack-time').textContent = formatTime(offlineSlowSeconds);
    document.getElementById('offline-fast-crack-time').textContent = formatTime(offlineFastSeconds);
}

/**
 * Format seconds into human-readable time
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string
 */
function formatTime(seconds) {
    if (seconds < 1) return 'Sofort';
    if (seconds < 60) return `${Math.round(seconds)} Sekunden`;
    if (seconds < 3600) return `${Math.round(seconds / 60)} Minuten`;
    if (seconds < 86400) return `${Math.round(seconds / 3600)} Stunden`;
    if (seconds < 2592000) return `${Math.round(seconds / 86400)} Tage`;
    if (seconds < 31536000) return `${Math.round(seconds / 2592000)} Monate`;

    const years = seconds / 31536000;
    if (years < 1000) return `${Math.round(years)} Jahre`;
    if (years < 1000000) return `${Math.round(years / 1000)} Tausend Jahre`;
    if (years < 1000000000) return `${Math.round(years / 1000000)} Millionen Jahre`;
    if (years < 1000000000000) return `${Math.round(years / 1000000000)} Milliarden Jahre`;

    return 'Praktisch unknackbar';
}

/**
 * Update warnings display
 * @param {Object} analysis - Analysis results
 */
function updateWarnings(analysis) {
    const section = document.getElementById('warnings-section');
    const list = document.getElementById('warnings-list');

    if (!section || !list) return;

    if (analysis.warnings.length === 0) {
        section.style.display = 'none';
        return;
    }

    section.style.display = 'block';
    list.innerHTML = analysis.warnings.map(w => `<li>${w}</li>`).join('');
}

/**
 * Update perspective feedback
 * @param {string} password - Current password
 * @param {Object} analysis - Analysis results
 */
function updatePerspectiveFeedback(password, analysis) {
    const scientificFeedback = document.getElementById('scientific-feedback');
    const criminalFeedback = document.getElementById('criminal-feedback');

    if (!scientificFeedback || !criminalFeedback) return;

    if (password.length === 0) {
        scientificFeedback.innerHTML = '<p class="empty-state">Geben Sie ein Passwort ein, um eine wissenschaftliche Analyse zu erhalten.</p>';
        criminalFeedback.innerHTML = '<p class="empty-state">Geben Sie ein Passwort ein, um eine Analyse aus Angreifer-Perspektive zu erhalten.</p>';
        return;
    }

    // Scientific perspective
    scientificFeedback.innerHTML = generateScientificFeedback(password, analysis);

    // Criminal perspective
    criminalFeedback.innerHTML = generateCriminalFeedback(password, analysis);
}

/**
 * Generate scientific perspective feedback
 * @param {string} password - Current password
 * @param {Object} analysis - Analysis results
 * @returns {string} HTML feedback
 */
function generateScientificFeedback(password, analysis) {
    let feedback = [];

    // Entropy analysis
    feedback.push(`<p><strong>Entropie-Analyse:</strong> Ihr Passwort hat eine geschätzte Entropie von ${analysis.entropy} Bits. `);

    if (analysis.entropy < 40) {
        feedback.push(`Nach NIST SP 800-63B gelten Passwörter unter 40 Bits als leicht zu erraten. Die Empfehlung liegt bei mindestens 60+ Bits für normale Anwendungen.</p>`);
    } else if (analysis.entropy < 60) {
        feedback.push(`Dies bietet moderaten Schutz gegen automatisierte Angriffe, aber moderne GPU-Cluster können solche Passwörter in überschaubarer Zeit knacken.</p>`);
    } else if (analysis.entropy < 80) {
        feedback.push(`Dies bietet guten Schutz. Die Forschung zeigt, dass Passwörter in diesem Bereich für die meisten Anwendungen ausreichend sind.</p>`);
    } else {
        feedback.push(`Dies ist exzellent. Solche Entropie-Werte bieten Schutz auch gegen gut ausgestattete Angreifer.</p>`);
    }

    // Length vs complexity
    if (analysis.length < 12 && (analysis.hasSpecial || analysis.hasNumbers)) {
        feedback.push(`<p><strong>Länge vs. Komplexität:</strong> Studien (Shay et al., 2016) zeigen, dass längere Passwörter ohne erzwungene Komplexität oft sicherer sind als kurze komplexe. Erwägen Sie, die Länge zu erhöhen statt Sonderzeichen hinzuzufügen.</p>`);
    }

    // Common password check
    if (analysis.isCommon) {
        feedback.push(`<p><strong>Wörterbuch-Check:</strong> Dieses Passwort befindet sich in bekannten Passwort-Listen. Bonneau (2012) zeigte, dass die Top-1000 Passwörter etwa 14% aller Konten abdecken — diese werden bei Angriffen zuerst getestet.</p>`);
    }

    // Pattern analysis
    if (analysis.hasPatterns) {
        feedback.push(`<p><strong>Muster-Erkennung:</strong> Das Passwort enthält erkennbare Muster. Die Forschung zeigt, dass Menschen vorhersehbare Muster wählen (Keyboard-Walks, Sequenzen), die Angreifer gezielt ausnutzen.</p>`);
    }

    return feedback.join('');
}

/**
 * Generate criminal perspective feedback
 * @param {string} password - Current password
 * @param {Object} analysis - Analysis results
 * @returns {string} HTML feedback
 */
function generateCriminalFeedback(password, analysis) {
    let feedback = [];

    // Attack vectors
    feedback.push(`<p><strong>Angriffsvektor-Analyse:</strong> `);

    if (analysis.isCommon) {
        feedback.push(`Dieses Passwort würde bei einem Dictionary-Angriff innerhalb der ersten Sekunden gefunden werden. Tools wie Hashcat testen häufige Passwörter zuerst — Ihr Passwort ist in der Top-Liste.</p>`);
    } else if (analysis.hasPatterns) {
        feedback.push(`Die erkannten Muster sind typische Kandidaten für regelbasierte Angriffe. Hashcat-Regeln wie "best64" oder "d3ad0ne" transformieren Wörter automatisch mit diesen Mustern.</p>`);
    } else if (analysis.hasLeetSpeak) {
        feedback.push(`Leet-Speak-Substitutionen (@ für a, 3 für e) bieten kaum Schutz. Cracking-Tools haben eingebaute Regeln für alle gängigen Substitutionen. <code>p@ssw0rd</code> ist genauso unsicher wie <code>password</code>.</p>`);
    } else if (analysis.entropy < 50) {
        feedback.push(`Mit moderner Hardware (z.B. RTX 4090 GPU) und schwachen Hashes (MD5/SHA1) könnte dieses Passwort in ${formatTime(Math.pow(2, analysis.entropy) / 10000000000 / 2)} per Brute-Force geknackt werden.</p>`);
    } else {
        feedback.push(`Dieses Passwort bietet guten Widerstand gegen automatisierte Angriffe. Ein Angreifer müsste auf andere Methoden ausweichen (Phishing, Social Engineering, Malware).</p>`);
    }

    // Specific vulnerabilities
    if (analysis.length >= 8 && analysis.length <= 10 && analysis.hasUppercase && analysis.hasNumbers && analysis.hasSpecial) {
        feedback.push(`<p><strong>Komplexitäts-Falle:</strong> Ihr Passwort folgt dem typischen Muster "Wort + Sonderzeichen + Zahl". Angreifer kennen dieses Muster und priorisieren es: Großbuchstabe am Anfang, Zahl am Ende, Sonderzeichen ganz am Ende. Diese Kombination ist in Cracking-Wörterbüchern überrepräsentiert.</p>`);
    }

    // Social engineering angle
    if (analysis.length > 0 && analysis.entropy > 30) {
        feedback.push(`<p><strong>Alternative Angriffe:</strong> Bei stärkeren Passwörtern wechseln Angreifer oft zu Social Engineering, Phishing oder Credential Stuffing (Testen von Passwörtern aus anderen Leaks). Ein Passwort-Manager mit einzigartigen Passwörtern pro Dienst ist die beste Verteidigung.</p>`);
    }

    return feedback.join('');
}

/**
 * Initialize perspective tabs
 */
function initPerspectiveTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`tab-${tab}`)?.classList.add('active');
        });
    });
}
