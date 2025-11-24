# Portfolio Personnel

Un portfolio moderne et responsive créé en **HTML, CSS et JavaScript vanilla** - prêt à être publié sur GitHub Pages!

## 🚀 Caractéristiques

- ✨ Design moderne et épuré
- 🌓 Mode sombre/clair
- 📱 Responsive et mobile-friendly
- ⚡ Performance optimisée
- ♿ Accessibilité web
- 🎨 Animations fluides
- 📧 Formulaire de contact
- 🔗 Liens sociaux

## 📁 Structure du projet

\`\`\`
portfolio/
├── index.html       # Page principale
├── styles.css       # Feuilles de style
├── script.js        # Logique JavaScript
├── README.md        # Ce fichier
└── package.json     # Métadonnées du projet
\`\`\`

## 🛠️ Installation locale

1. **Cloner le projet**
   \`\`\`bash
   git clone https://github.com/votre-username/portfolio.git
   cd portfolio
   \`\`\`

2. **Lancer un serveur local**
   \`\`\`bash
   # Avec Python 3
   python -m http.server 8000
   
   # Ou avec Node.js (si vous avez http-server)
   npx http-server
   \`\`\`

3. **Ouvrir dans le navigateur**
   \`\`\`
   http://localhost:8000
   \`\`\`

## 📤 Déployer sur GitHub Pages

1. **Créer un dépôt GitHub** (ex: `portfolio`)

2. **Pousser votre code**
   \`\`\`bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/votre-username/portfolio.git
   git push -u origin main
   \`\`\`

3. **Activer GitHub Pages**
   - Allez dans Settings → Pages
   - Source: `main` branch
   - Votre portfolio est accessible à: `https://votre-username.github.io/portfolio`

## 🎨 Personnalisation

### Modifier les couleurs
Éditer les variables CSS dans `styles.css`:

\`\`\`css
:root {
    --primary: #0f0f0f;
    --accent: #3b82f6;
    /* ... autres couleurs */
}
\`\`\`

### Ajouter vos projets
Dupliquer une `.project-card` dans `index.html` et modifier le contenu.

### Formulaire de contact
Pour activer l'envoi d'emails, utilisez un service comme:
- **Formspree** (gratuit)
- **EmailJS** (gratuit)
- **Netlify Forms** (avec déploiement sur Netlify)

## 📋 Sections

- **Accueil**: Hero section avec call-to-action
- **Projets**: Galerie de projets
- **Compétences**: Liste des compétences avec barres de progression
- **Contact**: Formulaire + liens sociaux

## 🔗 Intégrations possibles

- Formulaire de contact: Formspree, EmailJS
- Analytics: Google Analytics
- Déploiement: GitHub Pages, Netlify, Vercel

## 📝 Licence

MIT - Libre d'utilisation

## 💡 Conseils

- Personnalisez le contenu avec vos vraies informations
- Testez sur différents navigateurs et appareils
- Optimisez vos images
- Vérifiez l'accessibilité avec des outils comme Lighthouse
- Maintenez un bon SEO

---

**Créé avec ❤️ en vanilla web technologies**
