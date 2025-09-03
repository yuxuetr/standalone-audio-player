import React, { useState } from 'react';
import { AudioPlayer } from './src';

// 基础使用示例
export const BasicExample = () => {
  return (
    <AudioPlayer
      src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
      title="大模型'手脚'延伸：深入解析AI工具调用与智能体进化之路"
      artist="Cloudflare音频存储"
    />
  );
};

// 自定义样式示例
export const CustomStyleExample = () => {
  return (
    <AudioPlayer
      src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
      title="自定义主题播放器"
      artist="Custom Theme"
      primaryColor="#ff6b6b"
      backgroundColor="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      className="custom-player"
    />
  );
};

// 回调函数示例
export const CallbackExample = () => {
  const [playState, setPlayState] = useState(false);
  const [progress, setProgress] = useState({ currentTime: 0, duration: 0 });
  const [volume, setVolume] = useState(1);

  return (
    <div>
      <AudioPlayer
        src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
        title="带回调的播放器"
        artist="Callback Demo"
        onPlayStateChange={(isPlaying) => {
          setPlayState(isPlaying);
          console.log('播放状态:', isPlaying);
        }}
        onProgressChange={(currentTime, duration) => {
          setProgress({ currentTime, duration });
          console.log('播放进度:', currentTime, '/', duration);
        }}
        onVolumeChange={(newVolume) => {
          setVolume(newVolume);
          console.log('音量变化:', newVolume);
        }}
        onError={(error) => {
          console.error('播放错误:', error);
          alert(error);
        }}
      />
      
      <div style={{ marginTop: '20px', padding: '16px', background: '#f5f5f5', borderRadius: '8px' }}>
        <h4>播放器状态:</h4>
        <p>播放状态: {playState ? '播放中' : '已暂停'}</p>
        <p>当前时间: {Math.floor(progress.currentTime)}秒</p>
        <p>总时长: {Math.floor(progress.duration)}秒</p>
        <p>音量: {Math.round(volume * 100)}%</p>
      </div>
    </div>
  );
};

// 简化版本示例
export const MinimalExample = () => {
  return (
    <AudioPlayer
      src="https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a"
      title="简化版播放器"
      showVolumeControl={false}
      showAudioInfo={false}
    />
  );
};

// 多个播放器示例
export const MultiplePlayersExample = () => {
  const audioFiles = [
    {
      src: "https://audio-storage-service.jinpeng-ti.workers.dev/audio/1756916831543-llm-function-tool.m4a",
      title: "AI工具调用与智能体进化",
      artist: "技术分享"
    },
    // 可以添加更多音频文件...
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {audioFiles.map((audio, index) => (
        <AudioPlayer
          key={index}
          src={audio.src}
          title={audio.title}
          artist={audio.artist}
        />
      ))}
    </div>
  );
};

// 完整演示应用
export const DemoApp = () => {
  const [currentExample, setCurrentExample] = useState('basic');

  const examples = {
    basic: { component: <BasicExample />, title: '基础使用' },
    custom: { component: <CustomStyleExample />, title: '自定义样式' },
    callbacks: { component: <CallbackExample />, title: '回调函数' },
    minimal: { component: <MinimalExample />, title: '简化版本' },
    multiple: { component: <MultiplePlayersExample />, title: '多个播放器' },
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🎵 Cloudflare Audio Player 示例</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <label>选择示例: </label>
        <select 
          value={currentExample} 
          onChange={(e) => setCurrentExample(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
        >
          {Object.entries(examples).map(([key, { title }]) => (
            <option key={key} value={key}>{title}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h2>{examples[currentExample as keyof typeof examples].title}</h2>
      </div>

      {examples[currentExample as keyof typeof examples].component}

      <div style={{ marginTop: '40px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
        <h3>使用说明:</h3>
        <ul>
          <li>点击播放按钮开始/暂停播放</li>
          <li>点击进度条跳转到指定时间</li>
          <li>调节音量控制条或点击音量图标静音</li>
          <li>在移动端上所有控制都会自动适配</li>
        </ul>
      </div>
    </div>
  );
};

export default DemoApp;
