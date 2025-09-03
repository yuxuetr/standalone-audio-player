# 🎵 Cloudflare Audio Player

A beautiful, modern audio player component for React with Cloudflare R2 integration. Perfect for creating professional audio experiences in your web applications.

![Audio Player Preview](https://your-preview-image-url.png)

## ✨ Features

- 🎧 **Professional Audio Controls** - Play, pause, seek, volume control
- 🎨 **Beautiful UI** - Modern gradient design with glassmorphism effects
- 📱 **Responsive Design** - Perfect on desktop and mobile devices
- ⚡ **Lightweight** - Minimal bundle size with zero dependencies
- 🎯 **TypeScript Support** - Full type safety and IntelliSense
- 🎨 **Customizable** - Custom colors, themes, and layouts
- ♿ **Accessible** - Keyboard navigation and screen reader support
- 🌐 **Cross-browser** - Works on all modern browsers

## 📦 Installation

```bash
npm install cloudflare-audio-player
# or
yarn add cloudflare-audio-player
# or
pnpm add cloudflare-audio-player
```

## 🚀 Quick Start

```tsx
import React from 'react';
import { AudioPlayer } from 'cloudflare-audio-player';

function App() {
  return (
    <AudioPlayer
      src="https://your-audio-url.com/audio.mp3"
      title="Your Audio Title"
      artist="Artist Name"
      onPlayStateChange={(isPlaying) => console.log('Playing:', isPlaying)}
    />
  );
}
```

## 📖 API Reference

### AudioPlayerProps

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `src` | `string` | **Required** | URL of the audio file |
| `title` | `string` | `"Audio File"` | Title of the audio track |
| `artist` | `string` | `"Unknown Artist"` | Artist name |
| `autoPlay` | `boolean` | `false` | Whether to start playing automatically |
| `loop` | `boolean` | `false` | Whether to loop the audio |
| `className` | `string` | `""` | Additional CSS class names |
| `showVolumeControl` | `boolean` | `true` | Show/hide volume control |
| `showAudioInfo` | `boolean` | `true` | Show/hide audio title and artist |
| `primaryColor` | `string` | `"#667eea"` | Custom primary color |
| `backgroundColor` | `string` | `undefined` | Custom background |
| `onPlayStateChange` | `(isPlaying: boolean) => void` | `undefined` | Callback when play state changes |
| `onProgressChange` | `(currentTime: number, duration: number) => void` | `undefined` | Callback when progress changes |
| `onVolumeChange` | `(volume: number) => void` | `undefined` | Callback when volume changes |
| `onError` | `(error: string) => void` | `undefined` | Callback when an error occurs |

## 🎨 Customization

### Custom Colors

```tsx
<AudioPlayer
  src="your-audio.mp3"
  primaryColor="#ff6b6b"
  backgroundColor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
/>
```

### Custom Styling

```css
/* Override default styles */
.my-custom-player {
  --caf-primary-color: #ff6b6b;
  --caf-secondary-color: #ee5a52;
  --caf-border-radius: 24px;
  --caf-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}
```

```tsx
<AudioPlayer
  src="your-audio.mp3"
  className="my-custom-player"
/>
```

### Hide Controls

```tsx
<AudioPlayer
  src="your-audio.mp3"
  showVolumeControl={false}
  showAudioInfo={false}
/>
```

## 🔗 Integration Examples

### With Cloudflare R2

```tsx
import { AudioPlayer } from 'cloudflare-audio-player';

function MyAudioApp() {
  const audioUrl = "https://your-worker.your-subdomain.workers.dev/audio/file.mp3";
  
  return (
    <AudioPlayer
      src={audioUrl}
      title="My Audio File"
      artist="Cloudflare R2"
      onError={(error) => {
        console.error('Audio error:', error);
      }}
    />
  );
}
```

### With State Management

```tsx
import React, { useState } from 'react';
import { AudioPlayer } from 'cloudflare-audio-player';

function PlaylistApp() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const tracks = [
    { src: "audio1.mp3", title: "Track 1", artist: "Artist 1" },
    { src: "audio2.mp3", title: "Track 2", artist: "Artist 2" },
  ];

  return (
    <div>
      <AudioPlayer
        {...tracks[currentTrack]}
        onPlayStateChange={setIsPlaying}
        onProgressChange={(currentTime, duration) => {
          // Handle progress updates
          if (currentTime >= duration) {
            // Auto-advance to next track
            setCurrentTrack((prev) => (prev + 1) % tracks.length);
          }
        }}
      />
      
      <div className="playlist-controls">
        <button 
          onClick={() => setCurrentTrack(prev => 
            prev > 0 ? prev - 1 : tracks.length - 1
          )}
        >
          Previous
        </button>
        <button 
          onClick={() => setCurrentTrack(prev => 
            (prev + 1) % tracks.length
          )}
        >
          Next
        </button>
      </div>
    </div>
  );
}
```

### Multiple Players

```tsx
function MultiPlayerApp() {
  return (
    <div className="audio-grid">
      {audioFiles.map((audio, index) => (
        <AudioPlayer
          key={index}
          src={audio.src}
          title={audio.title}
          artist={audio.artist}
          className="grid-player"
        />
      ))}
    </div>
  );
}
```

## 🎯 Use Cases

- **Podcast Players** - Perfect for podcast applications
- **Music Streaming** - Create beautiful music player interfaces
- **E-learning Platforms** - Audio lessons and lectures
- **Audio Blogs** - Voice content and audio articles
- **Portfolio Sites** - Showcase audio work and demos
- **Corporate Sites** - Audio testimonials and presentations

## 🌍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📱 Mobile Support

The component is fully responsive and works great on:
- iOS Safari
- Chrome Mobile
- Samsung Internet
- Firefox Mobile

## 🛠️ Development

### Building from Source

```bash
git clone https://github.com/your-username/cloudflare-audio-player.git
cd cloudflare-audio-player
npm install
npm run build
```

### Development Server

```bash
npm run dev
```

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [Documentation](https://your-docs-url.com)
- 🐛 [Issue Tracker](https://github.com/your-username/cloudflare-audio-player/issues)
- 💬 [Discussions](https://github.com/your-username/cloudflare-audio-player/discussions)

## 🙏 Acknowledgments

- Built with React and TypeScript
- Inspired by modern audio player designs
- Icons from Material Design Icons

---

**Made with ❤️ for the React community**
