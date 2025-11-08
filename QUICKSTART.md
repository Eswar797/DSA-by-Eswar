# 🚀 Quick Start Guide

## Get DSA Mastery Running in 3 Steps

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 3️⃣ Build for Production
```bash
npm run build
```

---

## 📱 Features You'll See

### Home Page (`/`)
- Beautiful hero section with gradient background
- "Start Learning" CTA button
- Feature cards highlighting the platform benefits
- Fully animated with Framer Motion

### Topics Page (`/topics`)
- Grid layout of all DSA topics (10 topics included)
- Hover effects on topic cards
- Each card shows topic name, description, and "View Topic" button
- Responsive design for mobile, tablet, and desktop

### Topic Detail Page (`/topic/:id`)
- Comprehensive explanation of each topic
- Time & Space complexity in highlighted boxes
- "Intuition Behind the Concept" section
- "Real-World Analogy" section with practical examples
- **Must-Do Practice Questions** with LeetCode links
- Difficulty badges (Easy/Medium/Hard)
- Question statistics by difficulty level
- Placeholder for future visualizations
- Navigation to previous/next topics

---

## 🎨 Customization Tips

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#your-color',
    600: '#your-darker-color',
  }
}
```

### Add More Topics
Edit `src/data/topics.js` and add new topic objects with:
- id, name, description
- content (detailed explanation)
- time_complexity, space_complexity
- intuition, real_world_example

### Modify Animations
Edit any component and adjust Framer Motion props:
```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

---

## 🌐 Deployment

### Netlify
1. Push to GitHub
2. Connect repository in Netlify
3. Deploy settings: Build command = `npm run build`, Publish directory = `dist`
4. Deploy! (or just drag & drop the `dist` folder)

### Vercel
1. Push to GitHub
2. Import project in Vercel
3. Auto-detected settings work perfectly
4. Deploy!

---

## 🎯 What's Included

### Topics Covered (10) + 97 Practice Questions
✅ Arrays (10 problems)  
✅ Linked Lists (10 problems)  
✅ Binary Trees (10 problems)  
✅ Sorting Algorithms (8 problems)  
✅ Stacks (8 problems)  
✅ Queues (7 problems)  
✅ Hash Tables (9 problems)  
✅ Graphs (10 problems)  
✅ Recursion (10 problems)  
✅ Dynamic Programming (12 problems)

**Total: 97 curated must-do LeetCode problems!** 🎯

### Components
- `Navbar` - Sticky navigation with active link highlighting
- `Footer` - Simple copyright footer
- `TopicCard` - Reusable card for topic listings
- `Visualization` - Placeholder for future algorithm animations

### Pages
- `Home` - Landing page with hero and features
- `Topics` - Browse all topics in grid layout
- `TopicDetail` - Deep dive into each topic

---

## 💡 Tips for Success

1. **Responsive Design**: The app looks great on all screen sizes
2. **Smooth Animations**: Framer Motion provides delightful transitions
3. **Clean Code**: Well-organized folder structure for easy maintenance
4. **No Backend Needed**: Pure frontend app, easy to deploy anywhere
5. **Extensible**: Easy to add more topics, components, or features

---

## 🐛 Troubleshooting

**Port already in use?**
```bash
# Vite will automatically try the next available port
# Or specify a custom port:
npm run dev -- --port 3000
```

**Module not found errors?**
```bash
# Clear node_modules and reinstall:
rm -rf node_modules package-lock.json
npm install
```

**Build issues?**
```bash
# Check Node.js version (should be 16+):
node --version

# Update dependencies:
npm update
```

---

## 📞 Need Help?

- Check the main `README.md` for detailed documentation
- Review the code comments in each component
- All components are well-structured and easy to understand

---

**Happy Coding! 🎉**

You now have a beautiful, modern DSA learning platform ready to go!

