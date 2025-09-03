# 🚀 快速开始

## 📋 复制到现有项目

如果你想要快速集成到现有项目中，只需复制以下两个文件：

### 1. 复制文件

```bash
# 在你的React项目中创建组件目录
mkdir -p src/components/AudioPlayer

# 复制组件文件
cp src/AudioPlayer.tsx your-project/src/components/AudioPlayer/
cp src/AudioPlayer.css your-project/src/components/AudioPlayer/
```

### 2. 在项目中使用

```tsx
// 在你的组件中导入
import AudioPlayer from './components/AudioPlayer/AudioPlayer';
import './components/AudioPlayer/AudioPlayer.css';

// 使用组件
function MyApp() {
  return (
    <div>
      <AudioPlayer
        src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
        title="llm-function-tool"
        artist="Cloudflare音频存储"
      />
    </div>
  );
}
```

## 📦 复制文件列表

你只需要复制这两个文件：

1. **`src/AudioPlayer.tsx`** - 主组件文件（约400行）
2. **`src/AudioPlayer.css`** - 样式文件（约400行）

## 🎯 最小示例

最简单的使用方式：

```tsx
<AudioPlayer src="your-audio-url.mp3" />
```

## 🎨 自定义样式

```tsx
<AudioPlayer
  src="your-audio-url.mp3"
  title="Your Audio Title"
  artist="Your Artist"
  primaryColor="#ff6b6b"
  className="my-custom-player"
/>
```

## 📱 响应式

组件已经完全响应式，无需额外配置：

- ✅ 桌面端完美显示
- ✅ 平板适配
- ✅ 手机端优化
- ✅ 触摸操作支持

## 🔧 Props说明

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `src` | string | **必填** | 音频文件URL |
| `title` | string | "Audio File" | 音频标题 |
| `artist` | string | "Unknown Artist" | 艺术家 |
| `primaryColor` | string | "#667eea" | 主题色 |
| `showVolumeControl` | boolean | true | 显示音量控制 |
| `showAudioInfo` | boolean | true | 显示标题和艺术家 |
| `onPlayStateChange` | function | - | 播放状态回调 |
| `onError` | function | - | 错误处理回调 |

## 🎵 完整示例

```tsx
import React from 'react';
import AudioPlayer from './components/AudioPlayer/AudioPlayer';
import './components/AudioPlayer/AudioPlayer.css';

function App() {
  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>我的音频播放器</h1>
      
      <AudioPlayer
        src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
        title="大模型'手脚'延伸：深入解析AI工具调用与智能体进化之路"
        artist="技术分享"
        onPlayStateChange={(isPlaying) => {
          console.log('播放状态:', isPlaying ? '播放中' : '已暂停');
        }}
        onError={(error) => {
          console.error('播放错误:', error);
        }}
      />
    </div>
  );
}

export default App;
```

## 🎉 就是这么简单！

复制两个文件，导入组件，添加src属性，你就拥有了一个专业的音频播放器！
