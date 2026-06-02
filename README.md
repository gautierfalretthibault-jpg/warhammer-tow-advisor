# ⚔ Arbitre du Vieux Monde
### Warhammer: The Old World — Conseiller de règles avec IA

Application React standalone qui permet de :
- 📷 Prendre une photo d'une situation de jeu
- 🛡 Sélectionner une faction et chercher des figurines (données Old World Builder)
- 📜 Poser une question en langage naturel
- ⚔ Obtenir une réponse précise basée sur les règles + errata 1.5.1

---

## 🚀 Installation rapide sur Bolt.new

1. Importez ce projet dans [Bolt.new](https://bolt.new)
2. Copiez `.env.example` → `.env`
3. Remplacez `sk-ant-VOTRE_CLE_ICI` par votre clé Anthropic (https://console.anthropic.com)
4. Cliquez sur **Run**

---

## 💻 Installation locale

```bash
npm install
cp .env.example .env
# Éditez .env avec votre clé API
npm run dev
```

---

## 📁 Structure

```
src/
  data/
    rules.js      # Errata & FAQ WToW v1.5.1 complets
    owb.js        # Fetcher données Old World Builder (GitHub)
  components/
    UnitSearch.jsx  # Recherche et sélection d'unités
    ImageUpload.jsx # Upload photo
    Answer.jsx      # Affichage de la réponse IA
  App.jsx           # Composant principal
```

---

## 🔑 Clé API

La clé API est utilisée côté client (préfixe `VITE_`).  
Pour un usage personnel c'est acceptable. Pour une version publique,
créez une route serveur (Next.js API route ou Netlify function) pour protéger la clé.

---

## 📚 Sources

- Règles : Livre de règles Warhammer: The Old World
- Errata & FAQ : Version 1.5.1 (Games Workshop)
- Données figurines : [Old World Builder](https://github.com/nthiebes/old-world-builder) (CC BY 4.0)
- Non affilié à Games Workshop Limited
