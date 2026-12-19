# StyleSync 👕✨

### Your Personal AI Wardrobe & Outfit Maker

StyleSync is a modern, open-source wardrobe management and outfit recommendation application. Organize your clothing collection, discover outfit combinations, and make everyday styling easier.

Built using vanilla HTML, CSS, and JavaScript. No backend, frameworks, or API keys required.

## ✨ Features

- **Digital Wardrobe:** Add and manage clothing items.
- **Outfit Generator:** Generate outfit combinations from your collection.
- **Occasion Selection:** Casual, formal, party, and sports occasions.
- **Color Coordination:** Combinations are scored using clothing colours.
- **Style Preferences:** Minimal, bold, balanced, or comfort-first.
- **Search and Filters:** Find clothes by name, colour, and category.
- **Wardrobe Statistics:** View your collection at a glance.
- **Local Storage:** Your wardrobe is saved in your browser.
- **Responsive Design:** Desktop, tablet, and mobile support.
- **Privacy Friendly:** No account or external database required.

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application functionality |
| LocalStorage | Persistent wardrobe storage |
| Google Fonts | Typography |

## 🚀 Getting Started

### Run locally

1. Clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/stylesync.git
   cd stylesync
   ```

2. Open `index.html` in a browser, or use the VS Code Live Server extension.

### Deploy with GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder.
5. Save. GitHub will provide your published site URL.

## 📁 Project Structure

```text
stylesync/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## 🔒 Privacy

Wardrobe information is stored in the browser's LocalStorage. No account or server is used. Clearing browser storage or switching browsers/devices can make the saved wardrobe unavailable, so export/backup functionality is a useful future enhancement.

Images are loaded from the URLs supplied by the user. Those image hosts may receive normal browser requests.

## 🧠 Recommendation Engine

The current outfit generator is a lightweight **rule-based recommendation engine**, not a machine-learning model or external AI service. It considers:

- Clothing categories.
- Occasion compatibility.
- Colour coordination.
- Selected styling preference.
- Available wardrobe items.

It evaluates candidate combinations and selects a high-scoring look.

## 🤝 Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a branch: `git checkout -b feature/your-feature`
3. Make and test your changes.
4. Commit: `git commit -m "Describe your change"`
5. Push: `git push origin feature/your-feature`
6. Open a Pull Request.

## 🗺️ Roadmap

- [ ] Direct clothing image upload.
- [ ] Export and import wardrobe backups.
- [ ] Weather-based outfit suggestions.
- [ ] Outfit calendar and planning.
- [ ] Favourite outfit collections.
- [ ] Drag-and-drop outfit builder.
- [ ] Optional AI-powered recommendations.
- [ ] Progressive Web App support.

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

---

Made with ❤️ for people who love fashion.

**StyleSync — Wear your creativity.**
