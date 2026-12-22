// ==========================================================
//  RÉGLAGES FACILES À MODIFIER
// ==========================================================
const WHATSAPP_NUMBER = "212693126531";
const MAX_QTY = 10; // quantité maximale par article dans le panier
const DEFAULT_LANG = "en";   // langue au premier passage du visiteur : "en" ou "fr"
const NEXT_DROP_DATE = "";   // prochain drop, ex. "2027-01-15T18:00:00" (heure locale). Vide = pas de compte à rebours.

// Liste des produits : sert à « Vous aimerez aussi » et au filtre « En stock uniquement ».
// Quand un produit change de stock (ou qu'on en ajoute un), pense à mettre à jour sa ligne ici.
// stock : "in" (en stock) ou "out" (rupture). type : "tshirts" ou "hoodies".
const PRODUCTS = [
    { href: "product-palestine.html", name: "Palestine", price: 150, image: "images/palestine.webp", type: "tshirts", stock: "out" },
    { href: "product-porsche.html", name: "Porsche 911 GT3 RS", price: 150, image: "images/porsche.webp", type: "tshirts", stock: "out" },
    { href: "product-sabr.html", name: "Sabr", price: 150, image: "images/sabr.webp", type: "tshirts", stock: "out" },
    { href: "product-i-don't-care.html", name: "I don't care", price: 150, image: "images/i-don't-care.webp", type: "tshirts", stock: "out" },
    { href: "product-trust-the-process.html", name: "Trust the process", price: 150, image: "images/trust-the-process.webp", type: "tshirts", stock: "out" },
    { href: "product-don't-waste-your-time.html", name: "Don't waste your time", price: 150, image: "images/don't-waste-your-time.webp", type: "tshirts", stock: "out" },
    { href: "product-meet-into-the-dark.html", name: "Meet into the dark", price: 150, image: "images/meet-into-the-dark.webp", type: "tshirts", stock: "out" },
    { href: "product-be-kind-always.html", name: "Be kind always", price: 150, image: "images/be-kind-always.webp", type: "tshirts", stock: "out" },
    { href: "product-born-to-be-rich.html", name: "Born to be rich", price: 150, image: "images/born-to-be-rich.webp", type: "tshirts", stock: "out" },
    { href: "product-move-in-silence.html", name: "Move in silence", price: 150, image: "images/move-in-silence.webp", type: "tshirts", stock: "out" },
    { href: "product-think-different.html", name: "Think Different", price: 150, image: "images/think-different.webp", type: "tshirts", stock: "out" },
    { href: "product-fearless.html", name: "Fearless", price: 200, image: "images/fearless.webp", type: "hoodies", stock: "in" },
    { href: "product-the-world-is-yours.html", name: "The World Is Yours", price: 200, image: "images/the-world-is-yours.webp", type: "hoodies", stock: "in" },
    { href: "product-everyday-good.html", name: "Everyday Good", price: 200, image: "images/everyday-good.webp", type: "hoodies", stock: "in" },
    { href: "product-energy-debt.html", name: "Energy Debt", price: 200, image: "images/energy-debt.webp", type: "hoodies", stock: "in" },
    { href: "product-dima-maghrib.html", name: "Dima Maghrib", price: 200, image: "images/dima-maghrib-back.webp", type: "hoodies", stock: "in" },
    { href: "product-al-maghrib.html", name: "Al Maghrib", price: 200, image: "images/al-maghrib-detail.webp", type: "hoodies", stock: "in" },
];

// Guide des tailles (cm, à plat). Modifie les chiffres ici : ils s'appliquent à toutes les fiches.
// Colonnes : [taille, largeur, longueur]
const SIZE_GUIDE = {
    tshirt: { title: "T-Shirts", rows: [["S", 56, 70], ["M", 58, 72], ["L", 60, 74], ["XL", 62, 76]] },
    hoodie: { title: "Hoodies",  rows: [["S", 60, 68], ["M", 62, 70], ["L", 64, 72], ["XL", 66, 74], ["2XL", 68, 76]] }
};
const SIZE_GUIDE_NOTE = "Measured flat, ±1–2 cm. Our pieces are oversize: if you prefer a regular fit, go one size down.";

let cart = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
let currentSlideIndex = 0;
let slideImages = [];

const CART_ICON = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.7l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.5a1.6 1.6 0 0 0 1.6-1.2L21 8H6"/></svg><span class="cart-count">0</span>';

// ==========================================================
//  Langues : EN / FR / AR  (le choix du visiteur est mémorisé)
//  Les textes fixes des pages sont traduits automatiquement à partir de leur texte anglais.
//  Pour corriger une traduction, modifie la ligne correspondante dans I18N ci-dessous.
// ==========================================================
const I18N = {
    fr: {
    "Home": "Accueil",
    "Shop": "Boutique",
    "About": "À propos",
    "Contact": "Contact",
    "OUR STORY": "NOTRE HISTOIRE",
    "IS MORE THAN JUST A CLOTHING BRAND. IT'S A MINDSET FOR THOSE WHO RISE STRONGER AFTER EVERY CHALLENGE.": "EST PLUS QU'UNE SIMPLE MARQUE DE VÊTEMENTS. C'EST UN ÉTAT D'ESPRIT POUR CEUX QUI SE RELÈVENT PLUS FORTS APRÈS CHAQUE ÉPREUVE.",
    "Born in Morocco with passion, our streetwear collections combine minimalist high-quality prints with deep meanings. Every drop tells a story. Every piece is a new beginning.": "Née au Maroc avec passion, nos collections streetwear allient des impressions minimalistes de haute qualité à des messages profonds. Chaque drop raconte une histoire. Chaque pièce est un nouveau départ.",
    "More Than Clothing. A New Beginning.": "Plus que des vêtements. Un nouveau départ.",
    "© 2026 REBARN. All Rights Reserved.": "© 2026 REBARN. Tous droits réservés.",
    "YOUR CART": "TON PANIER",
    "Order Summary": "Récapitulatif",
    "Total:": "Total :",
    "Shipping Details": "Informations de livraison",
    "PLACE ORDER VIA WHATSAPP": "COMMANDER VIA WHATSAPP",
    "YOUR FAVORITES": "TES FAVORIS",
    "Full Name (Smiya l-kamla)": "Nom complet",
    "Phone Number (Nemra d l-téléphone)": "Numéro de téléphone",
    "City (L-mdina)": "Ville",
    "Full Address (L-unwan)": "Adresse complète",
    "GET IN TOUCH": "CONTACTE-NOUS",
    "HAVE A QUESTION ABOUT YOUR ORDER? WE ARE HERE.": "UNE QUESTION SUR TA COMMANDE ? ON EST LÀ.",
    "🇲🇦 Designed in Morocco - Worldwide Shipping Soon.": "🇲🇦 Conçu au Maroc - Livraison dans le monde entier bientôt.",
    "REBORN IN STYLE": "RENAIS EN STYLE",
    "EVERY ENDING IS A NEW BEGINNING. EVERY CHALLENGE IS A CHANCE TO RISE STRONGER.": "CHAQUE FIN EST UN NOUVEAU DÉPART. CHAQUE ÉPREUVE EST UNE CHANCE DE SE RELEVER PLUS FORT.",
    "EVERY ENDING IS A NEW BEGINNING, EVERY CHALLENGE IS A CHANCE TO RISE STRONGER.": "CHAQUE FIN EST UN NOUVEAU DÉPART, CHAQUE ÉPREUVE EST UNE CHANCE DE SE RELEVER PLUS FORT.",
    "SHOP NOW": "ACHETER",
    "EXPLORE NOW": "DÉCOUVRIR",
    "DISCOVER NOW": "DÉCOUVRIR",
    "Join The REBARN Movement": "Rejoins le mouvement REBARN",
    "REBARN IS MORE THAN A BRAND. IT'S A MINDSET.": "REBARN, C'EST PLUS QU'UNE MARQUE. C'EST UN ÉTAT D'ESPRIT.",
    "Worldwide Shipping Soon": "Livraison dans le monde entier bientôt",
    "Worldwide Shipping Soon.": "Livraison dans le monde entier bientôt.",
    "🇲🇦 Designed With Passion In Morocco": "🇲🇦 Conçu avec passion au Maroc",
    "🇲🇦 Made With Passion In Morocco.": "🇲🇦 Fabriqué avec passion au Maroc.",
    "← Back to shop": "← Retour à la boutique",
    "Out of Stock": "Rupture de stock",
    "In Stock": "En stock",
    "Available Sizes": "Tailles disponibles",
    "ADD TO CART": "AJOUTER AU PANIER",
    "Description": "Description",
    "Product Details": "Détails du produit",
    "Oversize Fit": "Coupe oversize",
    "Premium Cotton": "Coton premium",
    "High Quality Print": "Impression haute qualité",
    "Streetwear Collection": "Collection streetwear",
    "Made With Passion In Morocco": "Fabriqué avec passion au Maroc",
    "NEW DROP": "NOUVEAU DROP",
    "All": "Tous",
    "View Product": "Voir le produit",
    "VIEW PRODUCT": "VOIR LE PRODUIT",
    "Please select a size first! / 3afak khtar l-giyass dyalk.": "Choisis d'abord une taille !",
    "No favorites added yet / Baqi ma khtartish chi haja 3ziza 3lik.": "Aucun favori pour le moment.",
    "{name} removed from favorites": "{name} retiré des favoris",
    "{name} added to favorites ❤️": "{name} ajouté aux favoris ❤️",
    "Maximum {n} per item. Need more? Message us on WhatsApp.": "Maximum {n} par article. Besoin de plus ? Écris-nous sur WhatsApp.",
    "Your cart is empty.": "Ton panier est vide.",
    "Go Shopping": "Découvrir la boutique",
    "Size": "Taille",
    "Size:": "Taille :",
    "Color:": "Couleur :",
    "({price} MAD each)": "({price} MAD l'unité)",
    "Remove": "Retirer",
    "Remove {name} from cart": "Retirer {name} du panier",
    "ADDED TO CART": "AJOUTÉ AU PANIER",
    "Total": "Total",
    "VIEW CART & CHECKOUT": "VOIR LE PANIER ET COMMANDER",
    "CONTINUE SHOPPING": "CONTINUER MES ACHATS",
    "Close cart": "Fermer le panier",
    "SIZE GUIDE · {title}": "GUIDE DES TAILLES · {title}",
    "T-Shirts": "T-Shirts",
    "Hoodies": "Hoodies",
    "Width (cm)": "Largeur (cm)",
    "Length (cm)": "Longueur (cm)",
    "Measured flat, ±1–2 cm. Our pieces are oversize: if you prefer a regular fit, go one size down.": "Mesures à plat, ±1–2 cm. Nos pièces sont oversize : si tu préfères une coupe classique, prends une taille en dessous.",
    "Size guide": "Guide des tailles",
    "Close size guide": "Fermer le guide des tailles",
    "NOTIFY ME WHEN BACK IN STOCK": "ME PRÉVENIR DU RETOUR EN STOCK",
    "Pick your size, then tap: it opens WhatsApp.": "Choisis ta taille, puis clique : WhatsApp s'ouvre.",
    "NOTIFY ME": "ME PRÉVENIR",
    "Chat with us on WhatsApp": "Discute avec nous sur WhatsApp",
    "Quantity": "Quantité",
    "Decrease quantity": "Diminuer la quantité",
    "Increase quantity": "Augmenter la quantité",
    "Search a design…": "Rechercher un design…",
    "Search": "Rechercher",
    "Sort by": "Trier par",
    "Featured": "Sélection",
    "Price: low to high": "Prix : croissant",
    "Price: high to low": "Prix : décroissant",
    "Name: A to Z": "Nom : A à Z",
    "In stock only": "En stock uniquement",
    "No design matches your search.": "Aucun design ne correspond à ta recherche.",
    "Nothing in stock in this category right now.": "Rien en stock dans cette catégorie pour le moment.",
    "YOU MAY ALSO LIKE": "TU AIMERAS AUSSI",
    "Out of stock": "Rupture",
    "Zoom image": "Agrandir l'image",
    "Close": "Fermer",
    "Previous image": "Image précédente",
    "Next image": "Image suivante",
    "MORE THAN CLOTHING": "PLUS QUE DES VÊTEMENTS",
    "A NEW BEGINNING": "UN NOUVEAU DÉPART",
    "NEXT DROP": "PROCHAIN DROP",
    "DAYS": "JOURS",
    "HRS": "H",
    "MIN": "MIN",
    "SEC": "SEC",
    "Be the first to know. Get a WhatsApp message the moment it drops.": "Sois le premier au courant. Reçois un message WhatsApp dès la sortie.",
    "NOTIFY ME ON WHATSAPP": "ME PRÉVENIR SUR WHATSAPP",
    "THANK YOU": "MERCI",
    "Your order number": "Ton numéro de commande",
    "One last step: send the pre-filled message in WhatsApp so we can confirm your order.": "Dernière étape : envoie le message prérempli sur WhatsApp pour que l'on confirme ta commande.",
    "We will reply on WhatsApp within the hour.": "On te répond sur WhatsApp dans l'heure.",
    "Your order": "Ta commande",
    "WhatsApp didn't open?": "WhatsApp ne s'est pas ouvert ?",
    "SEND MY ORDER ON WHATSAPP": "ENVOYER MA COMMANDE SUR WHATSAPP",
    "No recent order found.": "Aucune commande récente.",
    "MOROCCO": "MAROC",
    "MOROCCO EDITION": "ÉDITION MAROC",
    "Hoodies made for those who wear their roots high.": "Des hoodies pour celles et ceux qui portent haut leurs racines.",
    "SHOP THE MOROCCO HOODIES": "VOIR LES HOODIES MAROC",
    "Language": "Langue"
}
};
// Descriptions des fiches produit (le texte français est celui écrit dans chaque page).
const DESCRIPTIONS = {
    "Be kind always": {
        "en": "This design features a white t-shirt with a modern, inspiring streetwear style. On the front, a discreet “BE KIND ALWAYS” sits at the center of the chest, pairing an elegant handwritten font with bold black lettering for a minimalist, polished touch. On the back, the powerful message takes over, layered on a retro star shape in soft pastel purple that contrasts beautifully with the white tee. A short, positive paragraph about kindness runs along the right side, making this piece aesthetic, balanced and full of solidarity and optimism."
    },
    "Born to be rich": {
        "en": "This design features a black t-shirt with a bold, modern streetwear style. On the front, a discreet illustration of a banknote wrapped around a dollar symbol ($) sits on the left of the chest for a minimalist, elegant touch. On the back, the powerful “BORN RICH” message dominates in large white letters, with a stylized “TO BE” woven through the center and realistic banknotes that seem to float dynamically around the text. The contrast reinforces the confident, ambitious identity of the design: an aesthetic, textured piece with a strong message."
    },
    "Don't waste your time": {
        "en": "This design features a white t-shirt with a modern, artistic streetwear style. On the front, a discreet “DON'T WASTE YOUR TIME” sits on the left of the chest for a minimalist, elegant touch. On the back, the same powerful message dominates in a vibrant forest green, alongside a surreal image of a melting watch set off by black-and-white contrasts. Delicate cursive lettering reading “Don't need reason” runs through the artwork and deepens its artistic feel, making this piece aesthetic, symbolic and carrying a strong message about time."
    },
    "Energy Debt": {
        "en": "When energy becomes an attitude and streetwear a true identity. This piece embodies a mindset built on motivation, discipline and self-mastery. The strong contrast between the deep black of the hoodie, the white lettering and touches of red brings a dynamic, urban look. On the front, the “ENERGY DEPT” logo asserts the identity of the piece, while the “DON'T WASTE YOUR ENERGY” message on the back is a reminder to save your energy for what really matters. A bold creation for those who move forward with determination."
    },
    "Everyday Good": {
        "en": "When streetwear becomes a message of optimism and resilience. This piece is a reminder that, beyond the hard times, every day carries something positive. The bold contrast between the intense red of the “EVERY DAY MAY NOT BE GOOD” slogan and the black graphic details gives the white hoodie a strong visual identity. An expressive creation that celebrates positivity, perseverance and the art of finding the good in every day."
    },
    "Fearless": {
        "en": "When boldness meets minimalist streetwear. Designed for those who dare to assert their identity without compromise, this piece embodies strength, confidence and determination. The clean elegance of the white hoodie contrasts with bold black prints: the “FEARLESS” logo on the front and the powerful “BORN TO BREAK SILENCE” message on the back. A piece with real character, a symbol of freedom and self-expression."
    },
    "I don't care": {
        "en": "When graphic restraint meets natural softness. Carrying a strong, inspiring message, this piece revisits wardrobe essentials with a natural distinction. Its clean black-and-white design brings a quiet poetry to a resolutely contemporary look."
    },
    "Meet into the dark": {
        "en": "This design features a black t-shirt with a modern, shadowy streetwear style. On the front, a discreet “MEET INTO THE DARK” sits on the left of the chest in a dripping gothic font for a minimalist, elegant touch. On the back, a powerful, high-contrast visual dominates, showing a stylized black-and-white portrait that seems to melt or fade into the darkness with pronounced graphic drips. This dramatic chiaroscuro reinforces the mysterious, artistic identity of the design: an aesthetic, symbolic piece with a captivating atmosphere."
    },
    "Move in silence": {
        "en": "This design features a white t-shirt with a modern, clean and inspiring streetwear style. On the front, minimal “MOVE IN SILENCE” typography with a discreet red detail sits at the center of the chest, both sober and assertive. On the back, a larger visual shows a dynamic illustration of a swallow in flight, a symbol of freedom and determination, above the “MOVE IN SILENCE” lettering. A red quote at the bottom of the artwork, “NEVER LET THEM KNOW YOUR NEXT MOVE”, reinforces the message of perseverance and focus, creating an aesthetic piece full of attitude and character."
    },
    "Palestine Oversize": {
        "en": "This design features a black t-shirt with a modern, committed streetwear style. On the front, a discreet map of Palestine sits at the center of the chest for a minimalist, elegant touch. On the back, the powerful “WE STAND WITH PALESTINE” message dominates, alongside an image of the Dome of the Rock highlighted with orange accents that contrast with the black and white artwork. The Arabic calligraphy and text reinforce the cultural identity of the design, making this piece aesthetic, symbolic and carrying a message of solidarity."
    },
    "Porsche 911 GT3 RS": {
        "en": "This design pays tribute to the iconic Porsche 911 GT3 RS through an elegant composition inspired by automotive engineering. On the front, the Porsche logo sits discreetly on the chest for a premium, minimalist look. The back reveals an assembly of detailed technical views of the car, with a central illustration of the 911 GT3 RS and graphic elements reminiscent of automotive design blueprints. A descriptive text highlighting the model's performance and heritage completes the whole, offering a sophisticated design that reflects the passion, precision and excellence of the Porsche world."
    },
    "Sabr": {
        "en": "When traditional art meets minimalist streetwear. Designed for those who wear their values with distinction, this piece celebrates the notion of patience. The striking contrast between the sobriety of the black, the finesse of the white calligraphy and the rich tones of the ornamental pattern on the back offers a unique refinement and a remarkable presence."
    },
    "The World Is Yours": {
        "en": "When freedom meets the elegance of streetwear. Inspired by ambition and the will to carve your own path, this piece carries a powerful message: “The World Is Yours”. The sobriety of the white hoodie pairs perfectly with the finesse of the black calligraphy on the front and the artistic illustration of a horse in motion on the back. A subtle balance of refinement, movement and freedom, for a piece that symbolizes limitless ambition."
    },
    "Think Different": {
        "en": "This design features a black t-shirt with a modern, bold and inspiring streetwear style. On the front, the phrase “THINK Different” sits discreetly at the center of the chest, mixing white and red typefaces for a minimalist, dynamic touch. On the back, a strong, motivating message takes the stage: “THEY WILL JUDGE YOU ANYWAY SO KEEP GOING.” in red capital letters and contrasting white calligraphy. A supporting text at the bottom (“DON'T CHASE THEIR APPROVAL... STAY TRUE TO YOUR VISION...”) reinforces the spirit of independence and perseverance, creating an aesthetic, striking and assertive piece."
    },
    "Trust the process": {
        "en": "When urban comfort meets natural softness. This relaxed, minimalist piece with real meaning was designed as an ode to personal journeys. A subtle statement piece to elevate your casual outfits with a natural distinction."
    },
    "Dima Maghrib": {
        "en": "When national pride meets streetwear with character. Designed for those who wear their roots high with panache, this piece embodies power, loyalty and a conquering spirit. The clean sobriety of the white hoodie sets off striking red and green visuals, from the discreet motif on the chest at the front to the imposing crowned lion with the “DIMA MAGHRIB” lettering on the back. A strong, emblematic piece, a symbol of belonging and passion."
    },
    "Al Maghrib": {
        "en": "When the elegance of vibrant calligraphy meets the energy of contemporary streetwear. Designed to show cultural attachment with style and distinction, this piece combines finesse and visual impact. The luminous white of the hoodie sets off the red calligraphy “المغرب” on the chest at the front, while the back reveals the powerful visual of the lion, the crown and the “DIMA MAGHRIB” motif, enhanced by a tricolor touch on the sleeve. A singular creation with strong evocative power, between heritage and modernity."
    }
};

const LANGS = ['en', 'fr'];
function getLang() {
    try {
        const saved = localStorage.getItem('rebarn_lang');
        if (LANGS.includes(saved)) return saved;
    } catch (e) { /* stockage indisponible */ }
    return LANGS.includes(DEFAULT_LANG) ? DEFAULT_LANG : 'en';
}
const LANG = getLang();
document.documentElement.lang = LANG;

function t(key, vars) {
    let text = (I18N[LANG] && I18N[LANG][key]) || key;
    if (vars) text = text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return text;
}

function setLang(lang) {
    if (!LANGS.includes(lang) || lang === LANG) return;
    try { localStorage.setItem('rebarn_lang', lang); } catch (e) { /* ignore */ }
    window.location.reload();
}

function injectGlobalStyles() {
    if (document.getElementById('rebarn-global-styles')) return;
    const style = document.createElement('style');
    style.id = 'rebarn-global-styles';
    style.textContent = `
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
        .lang-switch { display: inline-flex; align-items: center; gap: .15rem; border: 1px solid rgba(255,255,255,.35); border-radius: 999px; padding: .15rem; }
        .lang-switch button {
            font: 800 .72rem/1 var(--font, sans-serif); letter-spacing: .06em;
            min-width: 2.1rem; padding: .45rem .5rem; border: 0; border-radius: 999px;
            background: transparent; color: #fff; cursor: pointer; opacity: .75;
            transition: background .2s, color .2s, opacity .2s;
        }
        .lang-switch button:hover { opacity: 1; }
        .lang-switch button[aria-pressed="true"] { background: #fff; color: #000; opacity: 1; }
        /* En-tête : logo | menu | langues (ordinateur) */
        header .logo-container { margin-inline-end: auto; }
        header { justify-content: flex-start; gap: 1.6rem; }
        /* Mobile : logo à gauche, langues en haut à droite, menu centré dessous */
        @media (max-width: 760px) {
            header {
                display: grid; grid-template-columns: 1fr auto;
                grid-template-areas: "logo lang" "nav nav";
                align-items: center; gap: .9rem .8rem;
            }
            header .logo-container { grid-area: logo; margin-inline-end: 0; }
            header .lang-switch { grid-area: lang; justify-self: end; }
            header nav { grid-area: nav; justify-content: center; gap: 1.1rem; }
        }
    `;
    document.head.appendChild(style);
}

function translateStaticText() {
    // 1) Description de la fiche produit
    const details = document.querySelector('.product-details-side');
    const heading = details && details.querySelector('h2');
    const desc = heading && DESCRIPTIONS[heading.textContent.trim()];
    if (desc && desc[LANG]) {
        const h3 = Array.from(details.querySelectorAll('h3')).find(h => h.textContent.trim() === 'Description');
        const p = h3 && h3.nextElementSibling;
        if (p && p.tagName === 'P') p.textContent = desc[LANG];
    }

    const dict = I18N[LANG];
    if (!dict) return; // anglais : rien d'autre à traduire

    // 2) Textes fixes de la page
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const tag = node.parentElement && node.parentElement.tagName;
            return (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
        const raw = node.nodeValue;
        const key = raw.replace(/\s+/g, ' ').trim();
        if (key && dict[key]) {
            node.nodeValue = raw.match(/^\s*/)[0] + dict[key] + raw.match(/\s*$/)[0];
        }
    });

    // 3) Champs de formulaire
    document.querySelectorAll('[placeholder]').forEach(el => {
        const key = el.getAttribute('placeholder').trim();
        if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
}

function initLanguageSwitcher() {
    const header = document.querySelector('header');
    if (!header || header.querySelector('.lang-switch')) return;
    const box = document.createElement('div');
    box.className = 'lang-switch';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', t('Language'));
    [['en', 'EN'], ['fr', 'FR']].forEach(([code, label]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = label;
        b.lang = code;
        b.setAttribute('aria-pressed', code === LANG ? 'true' : 'false');
        b.addEventListener('click', () => setLang(code));
        box.appendChild(b);
    });
    header.appendChild(box);
}

// Menu : retire le coeur des favoris (on y accède depuis le panier)
function cleanNav() {
    document.querySelectorAll('header .favorites-link, nav .favorites-link').forEach(el => el.remove());
    document.querySelectorAll('header a[href$="#your-favorites"], nav a[href$="#your-favorites"]').forEach(el => el.remove());
}

// Menu : icône panier + pastille avec le nombre d'articles (marche sur toutes les pages)
function updateCartIcon() {
    let currentCart = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
    let totalItems = currentCart.reduce((total, item) => total + parseInt(item.quantity || 1), 0);

    document.querySelectorAll('header a, nav a').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (!/(^|\/)cart\.html$/.test(href)) return;

        // Anciennes pages : on remplace "🛒 Cart (0)" par l'icône
        if (!link.querySelector('.cart-count')) {
            link.classList.add('cart-link');
            link.setAttribute('aria-label', 'Cart');
            link.innerHTML = CART_ICON;
        }

        const badge = link.querySelector('.cart-count');
        const previous = parseInt(badge.textContent) || 0;
        badge.textContent = totalItems;
        badge.style.display = totalItems === 0 ? 'none' : '';
        if (totalItems > previous) {
            badge.classList.remove('bump');
            void badge.offsetWidth;
            badge.classList.add('bump');
        }
    });
}

function removeItem(index) {
    let currentCart = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
    currentCart.splice(index, 1);
    localStorage.setItem('rebarn_cart', JSON.stringify(currentCart));
    cart = currentCart;
    updateCartIcon();
    renderCartPage();
}

// Boutons + / − de quantité (page panier et mini-panier)
function qtyStepperHTML(item, index) {
    const qty = parseInt(item.quantity) || 1;
    return `<div class="qty-stepper" role="group" aria-label="${t('Quantity')}">
        <button type="button" class="qty-btn" data-qty-action="dec" data-qty-index="${index}" aria-label="${t('Decrease quantity')}"${qty <= 1 ? ' disabled' : ''}>&minus;</button>
        <span class="qty-value" aria-live="polite">${qty}</span>
        <button type="button" class="qty-btn" data-qty-action="inc" data-qty-index="${index}" aria-label="${t('Increase quantity')}"${qty >= MAX_QTY ? ' disabled' : ''}>+</button>
    </div>`;
}

function changeQty(index, delta) {
    const current = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
    const item = current[index];
    if (!item) return;
    const next = (parseInt(item.quantity) || 1) + delta;
    if (next < 1) return;
    if (next > MAX_QTY) {
        showToast(t('Maximum {n} per item. Need more? Message us on WhatsApp.', { n: MAX_QTY }));
        return;
    }
    item.quantity = next;
    localStorage.setItem('rebarn_cart', JSON.stringify(current));
    cart = current;
    updateCartIcon();
    renderCartPage();
    renderMiniCart();

    // Le bouton cliqué a été recréé : on lui redonne le focus (clavier)
    const miniOpen = document.getElementById('mini-cart')?.classList.contains('open');
    const root = miniOpen ? document.getElementById('mini-cart') : document;
    const again = root.querySelector(`[data-qty-index="${index}"][data-qty-action="${delta > 0 ? 'inc' : 'dec'}"]`);
    if (again && !again.disabled) again.focus();
}

// ==========================================================
//  Page panier (affichage des articles + total)
// ==========================================================
function renderCartPage() {
    const cartItemsList = document.getElementById('cart-items-list');
    if (!cartItemsList) return;
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutForm = document.getElementById('checkout-form');
    const items = JSON.parse(localStorage.getItem('rebarn_cart')) || [];

    if (items.length === 0) {
        cartItemsList.innerHTML = `<p style="font-size: 18px; color: #a8a8a8;">${t('Your cart is empty.')} <a href="shop.html" style="color: white; text-decoration: underline;">${t('Go Shopping')}</a></p>`;
        if (checkoutForm) checkoutForm.style.display = 'none';
        if (cartTotalPrice) cartTotalPrice.innerText = '0 MAD';
        return;
    }

    if (checkoutForm) checkoutForm.style.display = '';
    let total = 0;
    cartItemsList.innerHTML = items.map((item, index) => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p style="font-size:14px; color:#aaa;">${t('Size:')} ${item.size} ${item.color ? '| ' + t('Color:') + ' ' + item.color : ''}</p>
                        <p style="font-weight:600;">${item.price * item.quantity} MAD${item.quantity > 1 ? ` <span style="font-weight:400; color:#aaa;">${t('({price} MAD each)', { price: item.price })}</span>` : ''}</p>
                        ${qtyStepperHTML(item, index)}
                    </div>
                </div>
                <button class="remove-btn" onclick="removeItem(${index})">${t('Remove')}</button>
            </div>
        `;
    }).join('');
    if (cartTotalPrice) cartTotalPrice.innerText = `${total} MAD`;
}

function updateSliderView() {
    const mainImg = document.getElementById('main-product-img');
    const thumbs = document.querySelectorAll('.thumb-img');
    
    if (mainImg && slideImages[currentSlideIndex]) {
        mainImg.src = slideImages[currentSlideIndex];
    }

    thumbs.forEach((thumb, idx) => {
        if (idx === currentSlideIndex) {
            thumb.classList.add('active');
        } else {
            thumb.classList.remove('active');
        }
    });
}

function moveSlide(direction) {
    if (slideImages.length === 0) return;
    currentSlideIndex += direction;
    if (currentSlideIndex >= slideImages.length) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = slideImages.length - 1;
    
    updateSliderView();
}

function setSlide(index) {
    currentSlideIndex = index;
    updateSliderView();
}

function initProductPage() {
    const sizeButtons = document.querySelectorAll('.size-buttons button');
    let selectedSize = null;

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => {
                b.style.background = 'transparent';
                b.style.color = 'white';
                b.classList.remove('selected-size');
            });
            
            btn.classList.add('selected-size');
            btn.style.background = 'white';
            btn.style.color = 'black';
            selectedSize = btn.innerText;
        });
    });

    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.replaceWith(addToCartBtn.cloneNode(true));
        const newAddToCartBtn = document.querySelector('.add-to-cart-btn');

        newAddToCartBtn.addEventListener('click', () => {
            if (!selectedSize) {
                showToast(t('Please select a size first! / 3afak khtar l-giyass dyalk.'));
                return;
            }

            const productNameElement = document.querySelector('.product-details-side h2');
            const productPriceElement = document.querySelector('.amount');
            const productImageElement = document.querySelector('.product-image-side img');

            if (!productNameElement || !productPriceElement || !productImageElement) {
                alert("Error: Some product HTML classes are missing!");
                return;
            }

            const productName = productNameElement.innerText;
            const productPrice = productPriceElement.innerText;
            const productImage = productImageElement.getAttribute('src');
            const activeColorBtn = document.querySelector('.color-btn.active');
            const selectedColor = activeColorBtn ? activeColorBtn.getAttribute('data-color') : null;

            const productItem = {
                name: productName,
                price: parseFloat(productPrice),
                image: productImage,
                size: selectedSize,
                color: selectedColor,
                quantity: 1
            };

            const existingItem = cart.find(item => item.name === productItem.name && item.size === productItem.size && item.color === productItem.color);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push(productItem);
            }

            localStorage.setItem('rebarn_cart', JSON.stringify(cart));
            updateCartIcon();
            openMiniCart(productItem);
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    cleanNav();
    updateCartIcon();
    initProductPage();
    initSizeGuide();
    initNotifyButton();
    initStickyBar();
    initZoom();
    initRelatedProducts();
    initShopTools();
    initCountdown();
    initMoroccoSection();
    initThankYou();

    const thumbs = document.querySelectorAll('.thumb-img');
    if (thumbs.length > 0) {
        slideImages = Array.from(thumbs).map(thumb => thumb.src);
    }

    renderCartPage();
    initWhatsAppFloat();

    // Clic sur un bouton + / − (marche pour la page panier et le mini-panier)
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-qty-action]');
        if (!btn || btn.disabled) return;
        changeQty(parseInt(btn.dataset.qtyIndex), btn.dataset.qtyAction === 'inc' ? 1 : -1);
    });

    const checkoutForm = document.getElementById('checkout-form');

    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const whatsappNumber = "212693126531"; 

            const name = document.getElementById('client-name').value;
            const phone = document.getElementById('client-phone').value;
            const city = document.getElementById('client-city').value;
            const address = document.getElementById('client-address').value;

            const orderNumber = makeOrderNumber();
            let message = `*--- NEW ORDER (REBARN) ---*\n*Order:* ${orderNumber}\n\n`;
            message += `*Client Details:*\n- Name: ${name}\n- Phone: ${phone}\n- City: ${city}\n- Address: ${address}\n\n*Products:*\n`;

            let totalOrder = 0;
            cart.forEach(item => {
                message += `- ${item.name} (${item.size}${item.color ? ', ' + item.color : ''}) x${item.quantity} - ${item.price * item.quantity} MAD\n`;
                totalOrder += item.price * item.quantity;
            });

            message += `\n*TOTAL:* ${totalOrder} MAD\n`;
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

            // On garde le récapitulatif pour la page de confirmation (le temps de la visite seulement)
            try {
                sessionStorage.setItem('rebarn_last_order', JSON.stringify({
                    number: orderNumber,
                    total: totalOrder,
                    url: whatsappUrl,
                    items: cart.map(i => ({ name: i.name, size: i.size, color: i.color || '', quantity: i.quantity, price: i.price }))
                }));
            } catch (err) { /* stockage indisponible : la page de confirmation sera vide */ }

            localStorage.removeItem('rebarn_cart');
            updateCartIcon();
            window.open(whatsappUrl, '_blank');
            setTimeout(() => { window.location.href = 'thank-you.html'; }, 300);
        });
    }

    const favItemsList = document.getElementById('fav-items-list');
    if (favItemsList) {
        let favorites = JSON.parse(localStorage.getItem('rebarn_fav_v2')) || [];

        if (favorites.length === 0) {
            favItemsList.innerHTML = `<p style="font-size: 16px; color: #a8a8a8; grid-column: 1/-1;">${t('No favorites added yet / Baqi ma khtartish chi haja 3ziza 3lik.')}</p>`;
        } else {
            favItemsList.innerHTML = '';
            favorites.forEach(item => {
                const imgPath = item.image || 'images/default.png';
                const pagePath = item.link || '#';
                const priceVal = item.price || '150';

                favItemsList.innerHTML += `
                    <div class="product-card">
                        <img src="${imgPath}" alt="${item.name}">
                        <h3>${item.name}</h3>
                        <p class="price"><span class="amount">${priceVal}</span> <span class="currency">MAD</span></p>
                        <a href="${pagePath}">
                            <button style="margin: 20px; padding: 10px 20px;">${t('VIEW PRODUCT')}</button>
                        </a>
                    </div>
                `;
            });
        }
    }

    const favBtn = document.getElementById('fav-btn');
    if (favBtn) {
        let favorites = JSON.parse(localStorage.getItem('rebarn_fav_v2')) || [];
        const productName = document.querySelector('.product-details-side h2')?.innerText.trim();
        
        const isAlreadyFav = favorites.some(item => item.name === productName);
        if (isAlreadyFav) {
            favBtn.innerText = '♥';
            favBtn.style.color = 'red';
            favBtn.style.background = 'white';
        } else {
            favBtn.innerText = '♡';
            favBtn.style.color = 'white';
            favBtn.style.background = '#1a1a1a';
        }

        favBtn.addEventListener('click', () => {
            favorites = JSON.parse(localStorage.getItem('rebarn_fav_v2')) || [];
            
            const name = document.querySelector('.product-details-side h2')?.innerText.trim();
            const price = document.querySelector('.product-details-side .amount')?.innerText.trim();
            const image = document.getElementById('main-product-img')?.getAttribute('src');
            const pageLink = window.location.pathname.split("/").pop();

            if (!name || !price || !image) return;

            const itemIndex = favorites.findIndex(item => item.name === name);

            if (itemIndex > -1) {
                favorites.splice(itemIndex, 1);
                favBtn.innerText = '♡';
                favBtn.style.color = 'white';
                favBtn.style.background = '#1a1a1a';
                showToast(t('{name} removed from favorites', { name }));
            } else {
                favorites.push({
                    name: name,
                    price: price,
                    image: image,
                    link: pageLink
                });
                favBtn.innerText = '♥';
                favBtn.style.color = 'red';
                favBtn.style.background = 'white';
                showToast(t('{name} added to favorites ❤️', { name }));
            }

            localStorage.setItem('rebarn_fav_v2', JSON.stringify(favorites));
        });
    }
});

// Filtre de la boutique : fonctionne avec les boutons .filter-btn (data-filter ou texte)
function filterProducts(category) {
    category = (category || 'all').toLowerCase().replace(/[^a-z]/g, '');
    shopState.category = category;

    document.querySelectorAll('.filter-btn').forEach(btn => {
        const key = (btn.dataset.filter || btn.textContent).toLowerCase().replace(/[^a-z]/g, '');
        const isActive = key === category;
        btn.classList.toggle('active', isActive);
        // Anciennes pages avec styles inline
        if (btn.hasAttribute('style')) {
            btn.style.background = isActive ? 'white' : 'transparent';
            btn.style.color = isActive ? 'black' : 'white';
        }
    });

    applyShopView();
}

// ==========================================================
//  Boutique : recherche, tri, « en stock uniquement » (+ filtre de catégorie)
// ==========================================================
const shopState = { category: 'all' };

const normText = (str) => String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0600-\u06ff]/g, '');
const normSlug = (str) => { try { str = decodeURIComponent(str || ''); } catch (e) { /* garde tel quel */ } return str.toLowerCase().replace(/[^a-z0-9]/g, ''); };
const findProduct = (href) => PRODUCTS.find(p => normSlug(p.href) === normSlug((href || '').split('/').pop()));

// Stock réel : on lit « In Stock / Out of Stock » dans chaque fiche produit (mis en mémoire 5 minutes).
// La liste PRODUCTS ne sert que de secours si une fiche ne répond pas.
let liveStockPromise = null;
function loadLiveStock() {
    if (liveStockPromise) return liveStockPromise;
    const cards = Array.from(document.querySelectorAll('.product-card a[href]'));
    let cached = null;
    try { cached = JSON.parse(sessionStorage.getItem('rebarn_stock')); } catch (e) { /* ignore */ }
    if (cached && Date.now() - cached.t < 5 * 60 * 1000) {
        liveStockPromise = Promise.resolve(cached.map);
        return liveStockPromise;
    }
    liveStockPromise = Promise.all(cards.map(a => {
        const href = a.getAttribute('href');
        return fetch(href, { cache: 'no-cache' })
            .then(r => (r.ok ? r.text() : ''))
            .then(html => {
                const doc = new DOMParser().parseFromString(html, 'text/html');
                const state = doc.querySelector('.availability .cross') ? 'out'
                    : doc.querySelector('.availability .check') ? 'in' : null;
                return [normSlug(href), state];
            })
            .catch(() => [normSlug(href), null]);
    })).then(pairs => {
        const map = {};
        pairs.forEach(([key, state]) => { if (state) map[key] = state; });
        try { sessionStorage.setItem('rebarn_stock', JSON.stringify({ t: Date.now(), map })); } catch (e) { /* ignore */ }
        return map;
    });
    return liveStockPromise;
}

function applyShopView() {
    const grid = document.querySelector('.product-grid');
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll('.product-card[data-category]'));
    const searchEl = document.getElementById('shop-search');
    const sortEl = document.getElementById('shop-sort');
    const stockEl = document.getElementById('shop-instock');

    cards.forEach((card, i) => {
        if (card._info) return;
        const link = card.querySelector('a');
        const product = link ? findProduct(link.getAttribute('href')) : null;
        const name = (card.querySelector('h3') || {}).textContent || '';
        const category = card.getAttribute('data-category');
        card._info = {
            order: i,
            name: name.trim(),
            price: parseFloat((card.querySelector('.price') || {}).textContent) || 0,
            out: !!product && product.stock === 'out',
            key: link ? normSlug(link.getAttribute('href')) : '',
            cats: category.split(/\s+/),
            hay: normText(name + ' ' + category + (category.includes('tshirts') ? ' tshirt tee' : ' hoodie sweat') + (category.includes('maroc') ? ' morocco maroc' : ''))
        };
    });

    const tokens = (searchEl ? searchEl.value : '').split(/\s+/).map(normText).filter(Boolean);
    const stockOnly = !!(stockEl && stockEl.checked);
    let visible = 0;

    cards.forEach(card => {
        const info = card._info;
        const show = (shopState.category === 'all' || info.cats.includes(shopState.category))
            && tokens.every(tok => info.hay.includes(tok))
            && !(stockOnly && info.out);
        card.classList.toggle('is-hidden', !show);
        card.style.display = show ? '' : 'none';
        if (show) visible++;
    });

    const mode = sortEl ? sortEl.value : 'default';
    const sorted = cards.slice().sort((a, b) => {
        if (mode === 'price-asc') return a._info.price - b._info.price || a._info.order - b._info.order;
        if (mode === 'price-desc') return b._info.price - a._info.price || a._info.order - b._info.order;
        if (mode === 'name') return a._info.name.localeCompare(b._info.name, undefined, { sensitivity: 'base' });
        return a._info.order - b._info.order;
    });
    sorted.forEach(card => grid.appendChild(card));

    const empty = document.getElementById('shop-empty');
    if (empty) {
        empty.hidden = visible > 0;
        empty.textContent = (stockOnly && !tokens.length)
            ? t('Nothing in stock in this category right now.')
            : t('No design matches your search.');
    }

    // Relance les animations de la boutique
    window.dispatchEvent(new Event('resize'));
}

function initShopTools() {
    ['shop-search', 'shop-sort', 'shop-instock'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.addEventListener(id === 'shop-search' ? 'input' : 'change', applyShopView);
    });
    const stockBox = document.getElementById('shop-instock');
    if (stockBox) {
        stockBox.addEventListener('change', () => {
            if (!stockBox.checked) return;
            loadLiveStock().then(map => {
                document.querySelectorAll('.product-card').forEach(card => {
                    if (card._info && map[card._info.key]) card._info.out = map[card._info.key] === 'out';
                });
                applyShopView();
            });
        });
    }
}

// Clic sur un bouton de filtre
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn[data-filter]');
    if (btn) filterProducts(btn.dataset.filter);
});

// Arrivée depuis l'accueil : shop.html?category=tshirts ou hoodies
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('category');
    if (catParam) {
        filterProducts(catParam);
    }
});

// Page produit : l'image s'illumine et s'incline quand le curseur s'approche
document.addEventListener('DOMContentLoaded', () => {
    const box = document.querySelector('.slider-container');
    if (!box) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    let mx = null, my = null, running = false;
    const s = { near: 0, px: 50, py: 50, rx: 0, ry: 0 };

    window.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; start(); }, { passive: true });
    document.addEventListener('pointerleave', () => { mx = my = null; start(); });
    window.addEventListener('scroll', start, { passive: true });

    function start() { if (!running) { running = true; requestAnimationFrame(frame); } }

    function frame() {
        const r = box.getBoundingClientRect();
        let tNear = 0, tPx = 50, tPy = 50, tRx = 0, tRy = 0;

        if (mx !== null) {
            const dx = mx - (r.left + r.width / 2);
            const dy = my - (r.top + r.height / 2);
            const radius = Math.max(r.width, r.height) * 1.1;
            tNear = clamp(1 - Math.hypot(dx, dy) / radius, 0, 1);
            tNear = tNear * tNear * (3 - 2 * tNear);
            const inside = mx > r.left && mx < r.right && my > r.top && my < r.bottom;
            tPx = clamp((mx - r.left) / r.width, 0, 1) * 100;
            tPy = clamp((my - r.top) / r.height, 0, 1) * 100;
            if (inside) { tRy = (tPx - 50) / 50 * 7; tRx = -(tPy - 50) / 50 * 7; }
        }

        s.near += (tNear - s.near) * 0.12;
        s.px += (tPx - s.px) * 0.2;
        s.py += (tPy - s.py) * 0.2;
        s.rx += (tRx - s.rx) * 0.12;
        s.ry += (tRy - s.ry) * 0.12;

        box.style.setProperty('--near', s.near.toFixed(3));
        box.style.setProperty('--px', s.px.toFixed(1) + '%');
        box.style.setProperty('--py', s.py.toFixed(1) + '%');
        box.style.setProperty('--rx', s.rx.toFixed(2) + 'deg');
        box.style.setProperty('--ry', s.ry.toFixed(2) + 'deg');

        const moving = Math.abs(tNear - s.near) > 0.002 || Math.abs(tRx - s.rx) > 0.02 || Math.abs(tRy - s.ry) > 0.02;
        if (moving) requestAnimationFrame(frame); else running = false;
    }
});

// ==========================================================
//  Petit message en bas de l'écran (remplace les alert())
// ==========================================================
let toastTimer;
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    void toast.offsetWidth;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ==========================================================
//  Mini-panier : glisse sur le côté quand on ajoute un article
// ==========================================================
let miniCartLastFocus = null;

function ensureMiniCart() {
    let panel = document.getElementById('mini-cart');
    if (panel) return panel;

    const overlay = document.createElement('div');
    overlay.id = 'mini-cart-overlay';
    overlay.className = 'mini-cart-overlay';

    panel = document.createElement('aside');
    panel.id = 'mini-cart';
    panel.className = 'mini-cart';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'mini-cart-title');
    panel.setAttribute('aria-hidden', 'true');
    panel.inert = true;
    panel.innerHTML = `
        <div class="mini-cart-head">
            <h3 id="mini-cart-title">${t('YOUR CART')}</h3>
            <button type="button" class="mini-cart-close" aria-label="${t('Close cart')}">&times;</button>
        </div>
        <div class="mini-cart-items" id="mini-cart-items"></div>
        <div class="mini-cart-foot">
            <div class="mini-cart-total"><span>${t('Total')}</span><span id="mini-cart-total">0 MAD</span></div>
            <a class="mini-cart-checkout" href="cart.html">${t('VIEW CART & CHECKOUT')}</a>
            <button type="button" class="mini-cart-continue">${t('CONTINUE SHOPPING')}</button>
        </div>`;
    document.body.append(overlay, panel);

    overlay.addEventListener('click', closeMiniCart);
    panel.querySelector('.mini-cart-close').addEventListener('click', closeMiniCart);
    panel.querySelector('.mini-cart-continue').addEventListener('click', closeMiniCart);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && panel.classList.contains('open')) closeMiniCart();
    });
    return panel;
}

function renderMiniCart(addedItem) {
    const list = document.getElementById('mini-cart-items');
    const totalEl = document.getElementById('mini-cart-total');
    if (!list || !totalEl) return;

    const items = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
    list.innerHTML = '';
    let total = 0;

    if (items.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'mini-cart-empty';
        empty.textContent = t('Your cart is empty.');
        list.appendChild(empty);
    }

    items.forEach((item, index) => {
        total += item.price * item.quantity;

        const row = document.createElement('div');
        row.className = 'mini-cart-item';
        if (addedItem && item.name === addedItem.name && item.size === addedItem.size && item.color === addedItem.color) {
            row.classList.add('just-added');
        }

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;

        const info = document.createElement('div');
        info.className = 'mini-cart-info';
        const name = document.createElement('strong');
        name.textContent = item.name;
        const meta = document.createElement('span');
        meta.textContent = `${t('Size')} ${item.size}${item.color ? ' · ' + item.color : ''}`;
        const price = document.createElement('span');
        price.className = 'mini-cart-price';
        price.textContent = `${item.price * item.quantity} MAD`;
        info.append(name, meta, price);
        info.insertAdjacentHTML('beforeend', qtyStepperHTML(item, index));

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'mini-cart-remove';
        remove.textContent = t('Remove');
        remove.setAttribute('aria-label', t('Remove {name} from cart', { name: item.name }));
        remove.addEventListener('click', () => {
            const current = JSON.parse(localStorage.getItem('rebarn_cart')) || [];
            current.splice(index, 1);
            localStorage.setItem('rebarn_cart', JSON.stringify(current));
            cart = current;
            updateCartIcon();
            renderMiniCart();
        });

        row.append(img, info, remove);
        list.appendChild(row);
    });

    totalEl.textContent = `${total} MAD`;
    const checkout = document.querySelector('.mini-cart-checkout');
    if (checkout) checkout.style.display = items.length ? '' : 'none';
}

function openMiniCart(addedItem) {
    const panel = ensureMiniCart();
    renderMiniCart(addedItem);
    miniCartLastFocus = document.activeElement;
    panel.inert = false;
    panel.setAttribute('aria-hidden', 'false');
    document.getElementById('mini-cart-title').textContent = addedItem ? t('ADDED TO CART') : t('YOUR CART');
    document.getElementById('mini-cart-overlay').classList.add('open');
    panel.classList.add('open');
    document.body.style.overflow = 'hidden';
    panel.querySelector('.mini-cart-close').focus();
}

function closeMiniCart() {
    const panel = document.getElementById('mini-cart');
    if (!panel) return;
    panel.classList.remove('open');
    document.getElementById('mini-cart-overlay').classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    panel.inert = true;
    document.body.style.overflow = '';
    if (miniCartLastFocus && typeof miniCartLastFocus.focus === 'function') miniCartLastFocus.focus();
}

// ==========================================================
//  Guide des tailles (fenêtre ouverte depuis la fiche produit)
//  T-shirt ou hoodie détecté automatiquement. Pour forcer :
//  <div class="product-details-side" data-product-type="hoodie">
// ==========================================================
function initSizeGuide() {
    const sizeBox = document.querySelector('.size-buttons');
    if (!sizeBox) return;

    const details = document.querySelector('.product-details-side');
    const forced = details && details.getAttribute('data-product-type');
    const type = forced && SIZE_GUIDE[forced] ? forced : (/hoodie/i.test(details ? details.textContent : '') ? 'hoodie' : 'tshirt');
    const guide = SIZE_GUIDE[type];

    // On n'affiche que les tailles réellement proposées sur cette fiche (ex. 2XL seulement quand elle existe)
    const offered = new Set(Array.from(sizeBox.querySelectorAll('.size-btn')).map(b => b.textContent.trim()));
    const shown = guide.rows.filter(r => offered.has(r[0]));
    const rows = (shown.length ? shown : guide.rows).map(r => `<tr data-size="${r[0]}"><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
    const dlg = document.createElement('dialog');
    dlg.className = 'size-guide';
    dlg.setAttribute('aria-labelledby', 'size-guide-title');
    dlg.innerHTML = `
        <div class="size-guide-head">
            <h3 id="size-guide-title">${t('SIZE GUIDE · {title}', { title: t(guide.title) })}</h3>
            <button type="button" class="size-guide-close" aria-label="${t('Close size guide')}">&times;</button>
        </div>
        <table class="size-table">
            <thead><tr><th scope="col">${t('Size')}</th><th scope="col">${t('Width (cm)')}</th><th scope="col">${t('Length (cm)')}</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
        <p class="size-guide-note">${t(SIZE_GUIDE_NOTE)}</p>`;
    document.body.appendChild(dlg);

    const link = document.createElement('button');
    link.type = 'button';
    link.className = 'size-guide-link';
    link.textContent = t('Size guide');
    const heading = sizeBox.previousElementSibling;
    if (heading && heading.tagName === 'H3') {
        heading.classList.add('sizes-heading');
        heading.appendChild(link);
    } else {
        sizeBox.before(link);
    }

    link.addEventListener('click', () => {
        const picked = document.querySelector('.size-buttons .selected-size');
        const pickedSize = picked ? picked.textContent.trim() : null;
        dlg.querySelectorAll('tbody tr').forEach(tr => tr.classList.toggle('is-selected', tr.dataset.size === pickedSize));
        if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    });
    dlg.querySelector('.size-guide-close').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

// ==========================================================
//  Bouton « Notify me » sur les articles en rupture (ouvre WhatsApp)
// ==========================================================
function initNotifyButton() {
    const outOfStock = document.querySelector('.availability .cross');
    const addBtn = document.querySelector('.add-to-cart-btn');
    if (!outOfStock || !addBtn) return;

    const productName = document.querySelector('.product-details-side h2')?.textContent.trim() || 'this item';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'notify-btn';
    btn.textContent = t('NOTIFY ME WHEN BACK IN STOCK');

    const hint = document.createElement('p');
    hint.className = 'notify-hint';
    hint.textContent = t('Pick your size, then tap: it opens WhatsApp.');

    addBtn.after(btn, hint);

    btn.addEventListener('click', () => {
        const picked = document.querySelector('.size-buttons .selected-size');
        const size = picked ? picked.textContent.trim() : '';
        const message = `Hello REBARN! Please notify me when "${productName}"${size ? ` (size ${size})` : ''} is back in stock.`;
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
    });
}

// ==========================================================
//  Bouton WhatsApp flottant (toutes les pages)
//  Son style est injecté ici pour fonctionner même sur les pages
//  qui n'utilisent pas style.css (accueil, boutique, à propos, contact).
// ==========================================================
function initWhatsAppFloat() {
    if (document.querySelector('.wa-float')) return;

    const style = document.createElement('style');
    style.textContent = `
        .wa-float {
            position: fixed; right: 1.2rem; bottom: 1.2rem; z-index: 90;
            width: 58px; height: 58px; border-radius: 50%;
            display: grid; place-items: center;
            background: #25d366; color: #fff; text-decoration: none;
            box-shadow: 0 8px 28px rgba(0,0,0,.45);
            transition: transform .2s, box-shadow .2s;
        }
        .wa-float:hover { transform: scale(1.08); box-shadow: 0 10px 34px rgba(37,211,102,.45); }
        .wa-float:focus-visible { outline: 3px solid #fff; outline-offset: 4px; }
        .wa-float svg { width: 30px; height: 30px; fill: currentColor; }
        @media (max-width: 760px) {
            .wa-float { width: 52px; height: 52px; right: 1rem; bottom: 1rem; transition: transform .2s, box-shadow .2s, bottom .3s; }
            body.sticky-on .wa-float { bottom: 5.4rem; }
        }
        @media (prefers-reduced-motion: reduce) { .wa-float { transition: none; } }
    `;
    document.head.appendChild(style);

    const productName = document.querySelector('.product-details-side h2')?.textContent.trim();
    const message = productName
        ? `Hello REBARN! I have a question about "${productName}".`
        : 'Hello REBARN! I have a question.';

    const link = document.createElement('a');
    link.className = 'wa-float';
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', t('Chat with us on WhatsApp'));
    link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.38 4 15.01c0 2.12.55 4.19 1.6 6.01L4 29l8.17-1.57a12.02 12.02 0 0 0 3.87.63h.01C22.7 28.06 28 22.67 28 16.04 28 9.4 22.68 3 16.04 3Zm0 22.03h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-3.78.73.77-3.68-.24-.38a9.96 9.96 0 0 1-1.53-5.3c0-5.5 4.5-9.97 10.03-9.97 5.52 0 10.02 4.47 10.02 9.98 0 5.5-4.5 10.24-9.79 10.24Zm5.5-7.46c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.18-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.25-.58-.5-.5-.68-.5h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.1 4.5.7.3 1.27.5 1.7.62.72.23 1.37.2 1.88.12.58-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"/></svg>';
    document.body.appendChild(link);
}

// ==========================================================
//  Effet d'approche réutilisable (cartes « Vous aimerez aussi »)
// ==========================================================
function attachApproachEffect(cards) {
    if (!cards.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(hover: none)').matches;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const state = cards.map(() => ({ near: 0, px: 50, py: 50, rx: 0, ry: 0 }));
    let mx = null, my = null, running = false;

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.style.transitionDelay = (cards.indexOf(e.target) % 3) * 0.1 + 's';
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.1 });
        cards.forEach(c => io.observe(c));
    } else {
        cards.forEach(c => c.classList.add('in'));
    }
    if (reduce) return;

    window.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch') return;
        mx = e.clientX; my = e.clientY; start();
    }, { passive: true });
    document.addEventListener('pointerleave', () => { mx = my = null; start(); });
    window.addEventListener('scroll', start, { passive: true });
    window.addEventListener('resize', start);

    function start() { if (!running) { running = true; requestAnimationFrame(frame); } }
    function frame() {
        let moving = false;
        cards.forEach((el, i) => {
            const r = el.getBoundingClientRect();
            if (r.width === 0) return;
            const st = state[i];
            let tNear = 0, tPx = 50, tPy = 50, tRx = 0, tRy = 0;
            if (mx !== null) {
                const dx = mx - (r.left + r.width / 2);
                const dy = my - (r.top + r.height / 2);
                const radius = Math.max(r.width, r.height) * 1.1;
                tNear = clamp(1 - Math.hypot(dx, dy) / radius, 0, 1);
                tNear = tNear * tNear * (3 - 2 * tNear);
                const inside = mx > r.left && mx < r.right && my > r.top && my < r.bottom;
                tPx = clamp((mx - r.left) / r.width, 0, 1) * 100;
                tPy = clamp((my - r.top) / r.height, 0, 1) * 100;
                if (inside) { tRy = (tPx - 50) / 50 * 8; tRx = -(tPy - 50) / 50 * 8; }
            } else if (touch) {
                const d = Math.abs(r.top + r.height / 2 - window.innerHeight / 2);
                tNear = clamp(1 - d / (window.innerHeight * 0.45), 0, 1);
            }
            st.near += (tNear - st.near) * 0.12;
            st.px += (tPx - st.px) * 0.2;
            st.py += (tPy - st.py) * 0.2;
            st.rx += (tRx - st.rx) * 0.12;
            st.ry += (tRy - st.ry) * 0.12;
            if (Math.abs(tNear - st.near) > 0.002 || Math.abs(tRx - st.rx) > 0.02 || Math.abs(tRy - st.ry) > 0.02) moving = true;
            el.style.setProperty('--near', st.near.toFixed(3));
            el.style.setProperty('--px', st.px.toFixed(1) + '%');
            el.style.setProperty('--py', st.py.toFixed(1) + '%');
            el.style.setProperty('--rx', st.rx.toFixed(2) + 'deg');
            el.style.setProperty('--ry', st.ry.toFixed(2) + 'deg');
        });
        if (moving) requestAnimationFrame(frame); else running = false;
    }
    start();
}

// ==========================================================
//  « Vous aimerez aussi » : 3 autres designs sous la fiche produit
//  Priorité : articles en stock, puis même type, puis rotation pour varier d'une fiche à l'autre.
// ==========================================================
function initRelatedProducts() {
    const container = document.querySelector('.product-single-container');
    if (!container || document.querySelector('.related')) return;

    const here = normSlug(window.location.pathname.split('/').pop());
    const idx = PRODUCTS.findIndex(p => normSlug(p.href) === here);
    if (idx < 0) return;
    const me = PRODUCTS[idx];
    const n = PRODUCTS.length;

    const picks = PRODUCTS.map((p, i) => ({ p, i })).filter(o => o.i !== idx)
        .sort((a, b) => {
            const sa = (a.p.stock === 'in' ? 0 : 2) + (a.p.type === me.type ? 0 : 1);
            const sb = (b.p.stock === 'in' ? 0 : 2) + (b.p.type === me.type ? 0 : 1);
            if (sa !== sb) return sa - sb;
            return ((a.i - idx + n) % n) - ((b.i - idx + n) % n);
        })
        .slice(0, 3).map(o => o.p);
    if (!picks.length) return;

    const section = document.createElement('section');
    section.className = 'related';
    const title = document.createElement('h2');
    title.className = 'related-title';
    title.textContent = t('YOU MAY ALSO LIKE');
    const grid = document.createElement('div');
    grid.className = 'related-grid';

    const cards = picks.map(p => {
        const a = document.createElement('a');
        a.className = 'related-card';
        a.href = p.href;

        const tile = document.createElement('div');
        tile.className = 'tile';
        const img = document.createElement('img');
        img.src = p.image;
        img.alt = p.name;
        img.loading = 'lazy';
        tile.appendChild(img);
        if (p.stock === 'out') {
            const badge = document.createElement('span');
            badge.className = 'related-badge';
            badge.textContent = t('Out of stock');
            tile.appendChild(badge);
        }

        const name = document.createElement('h3');
        name.textContent = p.name;
        const price = document.createElement('p');
        price.className = 'related-price';
        price.textContent = `${p.price} MAD`;

        a.append(tile, name, price);
        grid.appendChild(a);
        return a;
    });

    section.append(title, grid);
    container.after(section);
    attachApproachEffect(cards);
}

// ==========================================================
//  Barre « Ajouter au panier » collée en bas (mobile) :
//  elle apparaît quand le vrai bouton n'est plus visible à l'écran.
// ==========================================================
function initStickyBar() {
    const details = document.querySelector('.product-details-side');
    if (!details || !document.querySelector('.add-to-cart-btn')) return;

    const name = (details.querySelector('h2') || {}).textContent || '';
    const price = (details.querySelector('.amount') || {}).textContent || '';
    const outOfStock = !!document.querySelector('.availability .cross');

    const bar = document.createElement('div');
    bar.className = 'sticky-bar';
    bar.inert = true;
    const info = document.createElement('div');
    info.className = 'sticky-info';
    const strong = document.createElement('strong');
    strong.textContent = name.trim();
    const span = document.createElement('span');
    span.textContent = `${price.trim()} MAD`;
    info.append(strong, span);

    const cta = document.createElement('button');
    cta.type = 'button';
    cta.className = 'sticky-cta';
    cta.textContent = outOfStock ? t('NOTIFY ME') : t('ADD TO CART');
    bar.append(info, cta);
    document.body.appendChild(bar);
    document.body.classList.add('has-sticky');

    cta.addEventListener('click', () => {
        if (outOfStock) {
            const notify = document.querySelector('.notify-btn');
            if (notify) notify.click();
            return;
        }
        if (!document.querySelector('.size-buttons .selected-size')) {
            // Pas de taille choisie : on remonte vers les tailles
            const sizes = document.querySelector('.size-buttons');
            if (sizes) sizes.scrollIntoView({ behavior: 'smooth', block: 'center' });
            showToast(t('Please select a size first! / 3afak khtar l-giyass dyalk.'));
            return;
        }
        document.querySelector('.add-to-cart-btn').click();
    });

    const target = (outOfStock && document.querySelector('.notify-btn')) || document.querySelector('.add-to-cart-btn');
    const setVisible = (show) => {
        bar.classList.toggle('show', show);
        bar.inert = !show;
        document.body.classList.toggle('sticky-on', show);
    };
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => setVisible(!entries[0].isIntersecting)).observe(target);
    }
}

// ==========================================================
//  Zoom sur les photos produit (clic sur l'image principale)
// ==========================================================
function initZoom() {
    const img = document.getElementById('main-product-img');
    const box = img && img.closest('.slider-container');
    if (!img || !box || document.querySelector('.lightbox')) return;

    const sources = () => {
        const thumbs = Array.from(document.querySelectorAll('.thumb-img'));
        return thumbs.length ? thumbs.map(el => el.src) : [img.src];
    };
    let list = [], idx = 0;

    const dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', img.alt || '');
    dlg.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="${t('Close')}">&times;</button>
        <button type="button" class="lightbox-nav lightbox-prev" aria-label="${t('Previous image')}">&#10094;</button>
        <div class="lightbox-stage"><img alt=""></div>
        <button type="button" class="lightbox-nav lightbox-next" aria-label="${t('Next image')}">&#10095;</button>`;
    document.body.appendChild(dlg);

    const stage = dlg.querySelector('.lightbox-stage');
    const big = stage.querySelector('img');
    const show = (i) => {
        idx = (i + list.length) % list.length;
        big.src = list[idx];
        big.alt = img.alt || '';
        stage.classList.remove('zoomed');
        stage.scrollTo(0, 0);
    };
    const open = () => {
        list = sources();
        const current = list.indexOf(img.src);
        dlg.classList.toggle('single', list.length < 2);
        show(current >= 0 ? current : 0);
        if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
        dlg.querySelector('.lightbox-close').focus();
    };

    big.addEventListener('click', (e) => {
        const zoomed = stage.classList.toggle('zoomed');
        if (!zoomed) return;
        const r = big.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        requestAnimationFrame(() => {
            stage.scrollLeft = fx * stage.scrollWidth - stage.clientWidth / 2;
            stage.scrollTop = fy * stage.scrollHeight - stage.clientHeight / 2;
        });
    });
    stage.addEventListener('click', (e) => { if (e.target === stage) dlg.close(); });
    dlg.querySelector('.lightbox-close').addEventListener('click', () => dlg.close());
    dlg.querySelector('.lightbox-prev').addEventListener('click', () => show(idx - 1));
    dlg.querySelector('.lightbox-next').addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') show(idx - 1);
        if (e.key === 'ArrowRight') show(idx + 1);
    });

    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `${img.alt} – ${t('Zoom image')}`);
    img.addEventListener('click', open);
    img.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });

    const hint = document.createElement('span');
    hint.className = 'zoom-hint';
    hint.setAttribute('aria-hidden', 'true');
    hint.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/></svg>';
    box.appendChild(hint);
}

// ==========================================================
//  Accueil : compte à rebours « NEXT DROP » (date réglée en haut du fichier)
// ==========================================================
function initMoroccoSection() {
    const cards = Array.from(document.querySelectorAll('.morocco-card'));
    if (cards.length) attachApproachEffect(cards);
}

function initCountdown() {
    const section = document.getElementById('next-drop');
    if (!section || !NEXT_DROP_DATE) return;
    const target = new Date(NEXT_DROP_DATE).getTime();
    if (isNaN(target) || target <= Date.now()) return;

    const units = {};
    section.querySelectorAll('[data-u]').forEach(el => { units[el.dataset.u] = el; });
    const link = document.getElementById('drop-notify');
    if (link) {
        const msg = 'Hello REBARN! Please notify me when the next drop is live.';
        link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }

    const pad = (n) => String(n).padStart(2, '0');
    let timer;
    const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) { section.hidden = true; clearInterval(timer); return; }
        const sec = Math.floor(diff / 1000);
        if (units.d) units.d.textContent = pad(Math.floor(sec / 86400));
        if (units.h) units.h.textContent = pad(Math.floor(sec % 86400 / 3600));
        if (units.m) units.m.textContent = pad(Math.floor(sec % 3600 / 60));
        if (units.s) units.s.textContent = pad(sec % 60);
    };
    tick();
    section.hidden = false;
    timer = setInterval(tick, 1000);
}

// ==========================================================
//  Numéro de commande : REB-JJMM-XXXX (date + 4 caractères au hasard, sans 0/O/1/I)
//  Il n'y a pas de serveur, donc pas de compteur 0001, 0002… : ce format reste unique sans base de données.
// ==========================================================
function makeOrderNumber() {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let rand = '';
    for (let i = 0; i < 4; i++) rand += chars[Math.floor(Math.random() * chars.length)];
    return `REB-${pad(now.getDate())}${pad(now.getMonth() + 1)}-${rand}`;
}

// ==========================================================
//  Page de confirmation (thank-you.html)
// ==========================================================
function initThankYou() {
    const box = document.getElementById('thanks-order');
    const empty = document.getElementById('thanks-empty');
    if (!box || !empty) return;

    let order = null;
    try { order = JSON.parse(sessionStorage.getItem('rebarn_last_order')); } catch (e) { /* ignore */ }
    if (!order || !order.number) { empty.hidden = false; return; }

    document.getElementById('order-number').textContent = order.number;
    const list = document.getElementById('thanks-items');
    list.innerHTML = '';
    (order.items || []).forEach(item => {
        const li = document.createElement('li');
        const label = document.createElement('span');
        label.textContent = `${item.name} (${item.size}${item.color ? ', ' + item.color : ''}) ×${item.quantity}`;
        const price = document.createElement('span');
        price.textContent = `${item.price * item.quantity} MAD`;
        li.append(label, price);
        list.appendChild(li);
    });
    document.getElementById('thanks-total').textContent = `${order.total} MAD`;
    const wa = document.getElementById('thanks-wa');
    if (wa && order.url) wa.href = order.url;
    box.hidden = false;
}

// ==========================================================
//  Images : chargement différé (sauf logo, photo principale et intro)
// ==========================================================
function optimizeImages() {
    document.querySelectorAll('img').forEach(img => {
        if (img.hasAttribute('loading') || img.id === 'main-product-img' || img.closest('.logo-container, .intro')) return;
        img.loading = 'lazy';
        img.decoding = 'async';
    });
}

// ==========================================================
//  Démarrage : langue, styles globaux, sélecteur de langue
// ==========================================================
function bootLanguage() {
    injectGlobalStyles();
    translateStaticText();
    initLanguageSwitcher();
    optimizeImages();
}
if (document.body) bootLanguage(); else document.addEventListener('DOMContentLoaded', bootLanguage);
