# DSA Mastery 🚀

A modern, fully responsive frontend-only web application for learning Data Structures and Algorithms with clarity and simplicity.

![DSA Mastery](https://img.shields.io/badge/React-18.2.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3.6-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **📚 Comprehensive Learning**: Detailed explanations of essential DSA topics
- **💡 Intuitive Understanding**: Clear explanations of the "why" behind concepts
- **🌍 Real-World Context**: Practical analogies and applications
- **⚡ Performance Metrics**: Time and space complexity for each topic
- **💻 97 Practice Questions**: Curated must-do LeetCode problems for each topic
- **🎯 Interview Ready**: Questions sufficient to crack any technical interview
- **🎨 Beautiful UI**: Modern, clean design with smooth animations
- **📱 Fully Responsive**: Optimized for mobile, tablet, and desktop
- **🚀 Fast & Lightweight**: Built with Vite for optimal performance

## 🎯 Topics Covered

Each topic includes theory + practice questions:

1. **Arrays** - 10 must-do problems
2. **Linked Lists** - 10 must-do problems
3. **Binary Trees** - 10 must-do problems
4. **Sorting Algorithms** - 8 must-do problems
5. **Stacks** - 8 must-do problems
6. **Queues** - 7 must-do problems
7. **Hash Tables** - 9 must-do problems
8. **Graphs** - 10 must-do problems
9. **Recursion** - 10 must-do problems
10. **Dynamic Programming** - 12 must-do problems

**Total: 97 curated LeetCode problems** 🎯

## 🛠️ Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Framer Motion** - Smooth animations

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dsa-mastery
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready to deploy.

## 🌐 Deployment

This app can be easily deployed to:

- **Netlify**: Connect your repository and deploy automatically
- **Vercel**: Perfect for React applications
- **GitHub Pages**: Simple static hosting
- **Any static hosting service**

### Quick Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

## 📁 Project Structure

```
dsa-mastery/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── TopicCard.jsx
│   │   └── Visualization.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Topics.jsx
│   │   └── TopicDetail.jsx
│   ├── data/
│   │   └── topics.js           # 10 topics + 97 practice questions
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── README.md
└── PRACTICE_QUESTIONS.md       # Complete question guide
```

## 🎨 Customization

### Adding New Topics

Edit `src/data/topics.js` and add your topic object:

```javascript
{
  id: 11,
  name: 'Your Topic',
  description: 'Short description',
  content: 'Detailed explanation...',
  time_complexity: 'O(n)',
  space_complexity: 'O(1)',
  intuition: 'Intuitive explanation...',
  real_world_example: 'Real-world analogy...',
  questions: [
    {
      title: "Problem Name",
      difficulty: "Easy|Medium|Hard",
      link: "https://leetcode.com/problems/...",
      description: "Brief description and key technique"
    }
  ]
}
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors
      }
    }
  }
}
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Add new topics
- Improve explanations
- Enhance the UI
- Fix bugs
- Add features

## 📄 License

MIT License - feel free to use this project for learning and development.

## 🙏 Acknowledgments

- Built with React and Tailwind CSS
- Animations powered by Framer Motion
- Icons and emojis for visual appeal

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Happy Learning! 🚀**

Master Data Structures and Algorithms with clarity and confidence.

