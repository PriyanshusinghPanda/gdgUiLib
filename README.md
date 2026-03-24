# GDG UI Library 🚀

A premium React UI library for zero-CSS development in GDG workshop sessions.

## 🛠 Features
- **Zero Configuration**: Just import and use.
- **Modern Aesthetic**: Glassmorphism, deep dark mode, and vibrant glows.
- **Responsive**: All components are built for mobile and desktop.

## 📦 Workshop Cheat Sheet (Copy-Paste Guide)

### 1. Hero Section
```jsx
import { Hero, Button } from 'gdg-ui';

<Hero 
  title="Learn React Fast" 
  subtitle="Build real-world apps with Google Developer Groups."
>
  <Button>Get Started →</Button>
</Hero>
```

### 2. Interaction Controls (Button & Input)
```jsx
import { Button, Input } from 'gdg-ui';

<Input 
  label="Your Name" 
  placeholder="Enter something..." 
  value={name} 
  onChange={(e) => setName(e.target.value)} 
/>

<Button onClick={() => alert('Clicked!')}>
  Submit
</Button>
```

### 3. Layout (Container & Grid)
```jsx
import { Container, Grid, Card } from 'gdg-ui';

<Container>
  <Grid>
    <Card title="Feature 1" emoji="🚀">Details here...</Card>
    <Card title="Feature 2" emoji="📚">Details here...</Card>
    <Card title="Feature 3" emoji="🤝">Details here...</Card>
  </Grid>
</Container>
```

### 4. Navigation & Badges
```jsx
import { Navbar, Badge } from 'gdg-ui';

<Navbar brand="MY_APP">
  <a href="/">Home</a>
  <a href="/about">About <Badge>New</Badge></a>
</Navbar>
```

## 🚀 How to Distribute on GitHub

1. **Initialize Git**:
   ```bash
   cd gdg-ui
   git init
   git add .
   git commit -m "Initial release: Full Component Suite"
   ```

2. **Push to GitHub**:
   - Create a repository named `gdg-ui` on GitHub.
   - `git remote add origin https://github.com/YOUR_USERNAME/gdg-ui.git`
   - `git branch -M main`
   - `git push -u origin main`

3. **Install in StudyPortal**:
   ```bash
   cd studyportal
   npm install github:YOUR_USERNAME/gdg-ui
   ```

## ⚠️ Important Setup
Don't forget to import the CSS in your `main.jsx` or `App.jsx` after installing:
```javascript
import 'gdg-ui/src/styles.css';
```
