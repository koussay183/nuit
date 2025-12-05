# Little Coders - Epic Storytelling Website

An interactive storytelling experience built with React and GSAP, chronicling the epic tale of Little Coders versus the Big Tech Empire.

## 🎬 Story Structure

The website consists of 7 immersive scenes:

1. **Countdown Scene** - Dramatic 3-2-1 countdown to set the stage
2. **Intro Video** - Opening cinematic video
3. **Little Coders Village** - Introduction to our heroes
4. **Big Tech Empire** - The imposing antagonist revealed
5. **The Conflict** - The struggle for independence
6. **Tools Arsenal** - Interactive clickable tools/weapons
7. **Victory Scene** - The triumphant conclusion

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.

## 🎨 Customization Guide

### Adding Your Content

#### 1. Videos and Images

Replace the placeholders in `App.js`:

**Intro Video** (Scene 2):
```jsx
<div className="intro-video-container">
  <video autoPlay muted loop>
    <source src="/videos/intro.mp4" type="video/mp4" />
  </video>
</div>
```

**Village Images** (Scene 3):
```jsx
<div className="village-image-container">
  <img src="/images/village.png" alt="Little Coders Village" />
</div>
```

**Character Slots** (Scene 3):
```jsx
<div className="character-slot">
  <img src="/images/character1.png" alt="Character 1" />
</div>
```

#### 2. Tools Arsenal

Edit the `tools` array in `App.js`:

```javascript
const tools = [
  { name: 'Your Tool', url: 'https://example.com/', description: 'Tool Description' },
  // Add more tools...
];
```

#### 3. Styling

All styles are in `src/App.css`. Key sections:
- Scene backgrounds: Search for `.scene-name`
- Colors: Modify gradient values
- Animations: Adjust GSAP timelines in `App.js`

### Animation Customization

GSAP ScrollTrigger animations are in the `useEffect` hook. Adjust:
- `duration`: Animation speed
- `stagger`: Delay between multiple elements
- `start`/`end`: When animation triggers
- `scrub`: Tie animation to scroll position

## 📁 Project Structure

```
src/
├── App.js          # Main component with all scenes and GSAP logic
├── App.css         # Complete styling for all scenes
├── index.js        # React entry point
public/
├── index.html      # HTML template
├── videos/         # (Create) Add your video files
├── images/         # (Create) Add your image files
```

## 🎯 Features

- **Smooth Scroll Animations**: GSAP ScrollTrigger for cinematic effects
- **Scene Pinning**: Each scene stays in view during its animation
- **Interactive Tools**: Clickable arsenal items that open external links
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Customizable**: Easy to replace placeholders with your content

## 🎮 Interactive Elements

The **Tools Arsenal** scene features clickable items that:
- Scale and glow on hover
- Rotate with smooth transitions
- Open external URLs in new tabs
- Display custom descriptions

## 🌟 Recommended Assets

Create these folders in `public/`:
- `/videos/` - For intro and scene videos
- `/images/` - For characters, villages, and backgrounds
- `/audio/` - Optional background music

## 📝 Content Tips

1. **Videos**: Use MP4 format, optimize for web (< 10MB recommended)
2. **Images**: PNG with transparency for characters, JPG for backgrounds
3. **Text**: Edit scene descriptions in `App.js` for your narrative
4. **Tools**: Add as many or as few as needed in the `tools` array

## 🎨 Color Scheme

Current theme:
- **Little Coders**: Blue/Purple gradient (#667eea, #764ba2)
- **Big Tech**: Red/Dark (#ff0000, #330000)
- **Conflict**: Orange/Red (#ff6b00, #8b0000)
- **Victory**: Gold/Yellow (#ffd700, #ffed4e)

## 🔧 Technologies

- React 19
- GSAP 3 with ScrollTrigger
- CSS3 Animations
- Google Fonts (Cinzel, Inter)

## 📱 Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers

## 🚀 Deployment

```bash
# Build for production
npm run build

# Deploy the `build/` folder to your hosting service
```

---

**Ready to tell your story!** Replace the placeholders, add your media, and customize the narrative to create your epic tale. 🎬✨

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
