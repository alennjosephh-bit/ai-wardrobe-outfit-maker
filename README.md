# StyleSync 👕✨

### Your Personal AI Wardrobe & Outfit Maker

🔗 **Live Demo:** https://alennjosephh-bit.github.io/ai-wardrobe-outfit-maker/

StyleSync is a modern, open-source wardrobe management and outfit recommendation app. Organize your clothing collection, discover outfit combinations, and make everyday styling easier.

Built with vanilla HTML, CSS, and JavaScript. No backend, frameworks, or API keys required.

## ✨ Features

- **Digital Wardrobe:** Add and manage clothing items.
- **Outfit Generator:** Generate outfit combinations from your collection.
- **Occasion Selection:** Casual, formal, party, and sports.
- **Color Coordination:** Combinations are scored using clothing colours.
- **Style Preferences:** Minimal, bold, balanced, or comfort-first.
- **Search and Filters:** Find clothes by name, colour, and category.
- **Wardrobe Statistics:** View your collection at a glance.
- **Local Storage:** Your wardrobe is saved in your browser.
- **Responsive Design:** Works on desktop, tablet, and mobile.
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
   git clone https://github.com/alennjosephh-bit/ai-wardrobe-outfit-maker.git
   cd ai-wardrobe-outfit-maker
   ```

2. Open `index.html` in a browser, or use the VS Code Live Server extension.

### Deploy with GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select the `main` branch and the `/ (root)` folder, then save.
5. GitHub will give you the published site URL.

## 📁 Project Structure

```text
ai-wardrobe-outfit-maker/
├── index.html
├── style.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## 🧠 Recommendation Engine

The outfit generator is a lightweight **rule-based recommendation engine**, not a machine-learning model or an external AI service. It considers:

- Clothing categories
- Occasion compatibility
- Colour coordination
- Selected style preference
- Available wardrobe items

It evaluates candidate combinations and picks a high-scoring look.

## 🔒 Privacy

Wardrobe data is stored in your browser's LocalStorage. No account or server is used. Clearing browser storage or switching browsers or devices makes the saved wardrobe unavailable, so export/backup is a planned feature.

Images are loaded from URLs you provide, so those image hosts may receive normal browser requests.

## 🤝 Contributing

Contributions are welcome!

1. Fork this repository.
2. Create a branch: `git checkout -b feature/your-feature`
3. Make and test your changes.
4. Commit: `git commit -m "Describe your change"`
5. Push: `git push origin feature/your-feature`
6. Open a Pull Request.

## 🗺️ Roadmap

- [ ] Direct clothing image upload
- [ ] Export and import wardrobe backups
- [ ] Weather-based outfit suggestions
- [ ] Outfit calendar and planning
- [ ] Favourite outfit collections
- [ ] Drag-and-drop outfit builder
- [ ] Optional AI-powered recommendations
- [ ] Progressive Web App support

## 🤖 AI Disclosure

Parts of this project were written with AI assistance and reviewed by the author.

## 📄 License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## 👤 Author

**Alen Joseph**
GitHub: [@alennjosephh-bit](https://github.com/alennjosephh-bit)

---

**StyleSync: Wear your creativity.**
