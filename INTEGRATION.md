# 🔧 集成指南

这个文档将帮你快速将 Cloudflare Audio Player 集成到现有项目中。

## 📦 方式一：NPM包安装（推荐）

### 1. 安装包

```bash
npm install cloudflare-audio-player
```

### 2. 在项目中使用

```tsx
import React from 'react';
import { AudioPlayer } from 'cloudflare-audio-player';

function MyApp() {
  return (
    <div>
      <h1>我的音频应用</h1>
      <AudioPlayer
        src="https://your-audio-url.com/audio.mp3"
        title="音频标题"
        artist="艺术家"
      />
    </div>
  );
}

export default MyApp;
```

## 📁 方式二：复制文件

如果你不想安装NPM包，可以直接复制文件到你的项目中。

### 1. 复制文件

将以下文件复制到你的项目中：

```
src/
├── components/
│   ├── AudioPlayer.tsx
│   └── AudioPlayer.css
```

### 2. 导入和使用

```tsx
import React from 'react';
import AudioPlayer from './components/AudioPlayer';
import './components/AudioPlayer.css';

function MyApp() {
  return (
    <AudioPlayer
      src="your-audio-file.mp3"
      title="My Audio"
      artist="Artist Name"
    />
  );
}
```

## 🎨 样式自定义

### 方法一：通过Props

```tsx
<AudioPlayer
  src="audio.mp3"
  primaryColor="#ff6b6b"
  backgroundColor="linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)"
/>
```

### 方法二：CSS变量覆盖

```css
/* 在你的全局CSS文件中 */
.my-custom-player {
  --caf-primary-color: #ff6b6b;
  --caf-secondary-color: #ee5a52;
  --caf-border-radius: 24px;
  --caf-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
}
```

```tsx
<AudioPlayer
  src="audio.mp3"
  className="my-custom-player"
/>
```

### 方法三：完全自定义样式

```css
/* 覆盖所有样式 */
.cloudflare-audio-player {
  background: #f8f9fa !important;
  color: #333 !important;
  border: 2px solid #dee2e6 !important;
}

.caf-play-pause-btn {
  background: #007bff !important;
  color: white !important;
}
```

## 🔗 与现有状态管理集成

### Redux

```tsx
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentTrack, setIsPlaying } from './audioSlice';

function AudioPlayerContainer() {
  const dispatch = useDispatch();
  const { currentTrack, isPlaying } = useSelector(state => state.audio);

  return (
    <AudioPlayer
      src={currentTrack.src}
      title={currentTrack.title}
      artist={currentTrack.artist}
      onPlayStateChange={(playing) => {
        dispatch(setIsPlaying(playing));
      }}
    />
  );
}
```

### Context API

```tsx
import { useAudioContext } from './AudioContext';

function AudioPlayerWrapper() {
  const { currentTrack, updatePlayState } = useAudioContext();

  return (
    <AudioPlayer
      {...currentTrack}
      onPlayStateChange={updatePlayState}
    />
  );
}
```

## 📱 响应式设计

组件已经内置响应式设计，但你可以进一步自定义：

```css
/* 自定义移动端样式 */
@media (max-width: 768px) {
  .cloudflare-audio-player {
    padding: 16px;
    margin: 0 10px;
  }
  
  .caf-audio-title {
    font-size: 18px;
  }
}
```

## 🎵 播放列表功能

```tsx
import React, { useState } from 'react';

function Playlist() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const tracks = [
    { src: 'audio1.mp3', title: 'Track 1', artist: 'Artist 1' },
    { src: 'audio2.mp3', title: 'Track 2', artist: 'Artist 2' },
    // 更多音轨...
  ];

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => prev > 0 ? prev - 1 : tracks.length - 1);
  };

  return (
    <div>
      <AudioPlayer
        key={currentTrack} // 重要：切换时重新渲染
        {...tracks[currentTrack]}
        onProgressChange={(current, duration) => {
          // 自动播放下一首
          if (current >= duration) {
            nextTrack();
          }
        }}
      />
      
      <div className="playlist-controls">
        <button onClick={prevTrack}>上一首</button>
        <button onClick={nextTrack}>下一首</button>
      </div>
    </div>
  );
}
```

## 🔊 音频可视化（高级）

```tsx
import React, { useRef, useEffect } from 'react';

function AudioVisualizerPlayer({ src }) {
  const canvasRef = useRef();
  const audioContextRef = useRef();
  const analyserRef = useRef();

  const setupAudioContext = (audioElement) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const source = audioContext.createMediaElementSource(audioElement);
    const analyser = audioContext.createAnalyser();
    
    source.connect(analyser);
    analyser.connect(audioContext.destination);
    
    audioContextRef.current = audioContext;
    analyserRef.current = analyser;
  };

  return (
    <div>
      <canvas ref={canvasRef} width={300} height={100} />
      <AudioPlayer
        src={src}
        onPlayStateChange={(playing) => {
          if (playing && !audioContextRef.current) {
            // 设置音频上下文
            const audioEl = document.querySelector('audio');
            setupAudioContext(audioEl);
          }
        }}
      />
    </div>
  );
}
```

## 🌐 国际化

```tsx
const translations = {
  zh: {
    audioFile: '音频文件',
    unknownArtist: '未知艺术家',
    playError: '播放失败，请检查网络连接'
  },
  en: {
    audioFile: 'Audio File',
    unknownArtist: 'Unknown Artist',
    playError: 'Playback failed, please check your connection'
  }
};

function LocalizedAudioPlayer({ lang = 'zh', ...props }) {
  const t = translations[lang];
  
  return (
    <AudioPlayer
      title={props.title || t.audioFile}
      artist={props.artist || t.unknownArtist}
      onError={(error) => alert(t.playError)}
      {...props}
    />
  );
}
```

## 🔒 错误处理

```tsx
function RobustAudioPlayer({ src, fallbackSrc }) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [errorCount, setErrorCount] = useState(0);

  const handleError = (error) => {
    console.error('Audio error:', error);
    
    if (errorCount < 3 && fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      setErrorCount(prev => prev + 1);
    } else {
      // 显示错误信息
      alert('音频加载失败，请稍后重试');
    }
  };

  return (
    <AudioPlayer
      src={currentSrc}
      onError={handleError}
    />
  );
}
```

## 📊 使用分析

```tsx
function AnalyticsAudioPlayer({ trackId, ...props }) {
  const handlePlayStateChange = (isPlaying) => {
    // 发送分析数据
    if (isPlaying) {
      gtag('event', 'audio_play', {
        track_id: trackId,
        event_category: 'audio'
      });
    }
  };

  const handleProgressChange = (currentTime, duration) => {
    // 记录播放进度
    const progress = (currentTime / duration) * 100;
    if (progress > 50) {
      gtag('event', 'audio_half_played', {
        track_id: trackId,
        progress: Math.round(progress)
      });
    }
  };

  return (
    <AudioPlayer
      onPlayStateChange={handlePlayStateChange}
      onProgressChange={handleProgressChange}
      {...props}
    />
  );
}
```

## 🎯 性能优化

### 延迟加载

```tsx
import { lazy, Suspense } from 'react';

const AudioPlayer = lazy(() => import('cloudflare-audio-player'));

function LazyAudioPlayer(props) {
  return (
    <Suspense fallback={<div>加载播放器中...</div>}>
      <AudioPlayer {...props} />
    </Suspense>
  );
}
```

### 预加载音频

```tsx
function PreloadedAudioPlayer({ src, ...props }) {
  useEffect(() => {
    // 预加载音频
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = src;
  }, [src]);

  return <AudioPlayer src={src} {...props} />;
}
```

这样你就可以轻松地将音频播放器集成到任何React项目中了！
