// --- CONFIGURATION ---
// Tu peux changer ce nombre. C'est votre "mot de passe" mathématique.
const SECRET_KEY = 7; 

// Notre "Alphabet" autorisé (Lettres, Chiffres, Symboles Hacker, Espace)
// J'ai mis l'espace en premier pour qu'il soit chiffré aussi (plus mystérieux)
const CHARS = " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?~";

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

        // Si le caractère n'est pas dans notre liste (ex: un émoji ou un retour à la ligne)
        // On le laisse tel quel pour ne pas casser le message.
        if (index === -1) {
            result += char;
            continue;
        }

        // --- LA MAGIE COMPLEXE ---
        // On ajoute 'i' (la position de la lettre) au décalage.
        // Ça veut dire que le décalage change pour chaque lettre !
        // La 1ère lettre bouge un peu, la 10ème bouge beaucoup.
        let dynamicShift = SECRET_KEY + i;
        
        let newIndex;

        if (isEncrypt) {
            // Chiffrement
            newIndex = (index + dynamicShift) % universeLength;
        } else {
            // Déchiffrement
            newIndex = (index - dynamicShift) % universeLength;
            
            // Correction mathématique pour les nombres négatifs en JS
            if (newIndex < 0) {
                newIndex += universeLength;
            }
        }

        result += CHARS[newIndex];
    }

    document.getElementById(outputId).value = result;
}

// Fonction Copier-Coller (inchangée)
function copyText(elementId) {
    const textarea = document.getElementById(elementId);
    textarea.select();
    textarea.setSelectionRange(0, 99999); 

    navigator.clipboard.writeText(textarea.value).then(() => {
        const btn = document.querySelector(`button[onclick="copyText('${elementId}')"]`);
        const originalText = btn.innerText;
        btn.innerText = "Copié !";
        btn.style.background = "#2ed573";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = "";
        }, 1500);
    });
}