// --- CONFIGURATION SYSTÈME ---
const SECRET_KEY = 7; 
const CHARS = " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?~";

/**
 * Exécute la transformation des données (Chiffrement/Déchiffrement)
 * @param {string} mode - 'encrypt' ou 'decrypt'
 */
function transform(mode) {
    const isEncrypt = mode === 'encrypt';
    const inputId = isEncrypt ? 'input-encrypt' : 'input-decrypt';
    const outputId = isEncrypt ? 'result-encrypt' : 'result-decrypt';
    
    const text = document.getElementById(inputId).value;
    let result = "";
    const universeLength = CHARS.length;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const index = CHARS.indexOf(char);

        // Si le caractère n'est pas dans l'alphabet (ex: émojis), on l'ignore
        if (index === -1) {
            result += char;
            continue;
        }

        // Algorithme de décalage dynamique basé sur la position 'i'
        let dynamicShift = SECRET_KEY + i;
        let newIndex;

        if (isEncrypt) {
            newIndex = (index + dynamicShift) % universeLength;
        } else {
            newIndex = (index - dynamicShift) % universeLength;
            // Correction pour les index négatifs en JS
            if (newIndex < 0) {
                newIndex += universeLength;
            }
        }

        result += CHARS[newIndex];
    }

    document.getElementById(outputId).value = result;
}

/**
 * Copie le résultat dans le presse-papier avec feedback visuel
 * @param {string} elementId - ID du textarea à copier
 */
function copyText(elementId) {
    const textarea = document.getElementById(elementId);
    textarea.select();
    textarea.setSelectionRange(0, 99999); 

    navigator.clipboard.writeText(textarea.value).then(() => {
        const btn = document.querySelector(`button[onclick="copyText('${elementId}')"]`);
        const originalText = btn.innerText;
        
        // Feedback visuel "Hacker Style"
        btn.innerText = "DATA_COPIED";
        btn.style.background = "#00ff41";
        btn.style.color = "#000";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
            btn.style.color = "";
        }, 1500);
    });
}
