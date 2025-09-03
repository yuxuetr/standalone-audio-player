import React, { useState, useRef, useEffect } from 'react';
import './AudioPlayer.css';

// SVG图标组件
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

const PauseIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
  </svg>
);

const VolumeUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
  </svg>
);

const VolumeMuteIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
  </svg>
);

const VolumeDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
  </svg>
);

export interface AudioPlayerProps {
  /** 音频文件的URL */
  src: string;
  /** 音频标题 */
  title?: string;
  /** 艺术家名称 */
  artist?: string;
  /** 是否自动播放 */
  autoPlay?: boolean;
  /** 是否循环播放 */
  loop?: boolean;
  /** 自定义CSS类名 */
  className?: string;
  /** 播放状态变化回调 */
  onPlayStateChange?: (isPlaying: boolean) => void;
  /** 播放进度变化回调 */
  onProgressChange?: (currentTime: number, duration: number) => void;
  /** 音量变化回调 */
  onVolumeChange?: (volume: number) => void;
  /** 错误处理回调 */
  onError?: (error: string) => void;
  /** 是否显示音量控制 */
  showVolumeControl?: boolean;
  /** 是否显示音频信息 */
  showAudioInfo?: boolean;
  /** 自定义主题色 */
  primaryColor?: string;
  /** 自定义背景色 */
  backgroundColor?: string;
}

interface AudioPlayerState {
  isPlaying: boolean;
  duration: number;
  currentTime: number;
  volume: number;
  isMuted: boolean;
  isLoading: boolean;
  error: string | null;
  isReady: boolean;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({
  src,
  title = "Audio File",
  artist = "Unknown Artist",
  autoPlay = false,
  loop = false,
  className = "",
  onPlayStateChange,
  onProgressChange,
  onVolumeChange,
  onError,
  showVolumeControl = true,
  showAudioInfo = true,
  primaryColor,
  backgroundColor
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const volumeRef = useRef<HTMLDivElement>(null);

  const [state, setState] = useState<AudioPlayerState>({
    isPlaying: false,
    duration: 0,
    currentTime: 0,
    volume: 1,
    isMuted: false,
    isLoading: true,
    error: null,
    isReady: false
  });

  // 格式化时间显示
  const formatTime = (time: number): string => {
    if (!isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // 播放/暂停控制
  const togglePlayPause = async () => {
    if (!audioRef.current || !state.isReady) return;

    try {
      if (state.isPlaying) {
        audioRef.current.pause();
      } else {
        await audioRef.current.play();
      }
    } catch (error) {
      const errorMessage = '播放失败，请检查网络连接或音频文件';
      setState(prev => ({ 
        ...prev, 
        error: errorMessage,
        isLoading: false 
      }));
      onError?.(errorMessage);
    }
  };

  // 进度条点击跳转
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !progressRef.current || !state.isReady) return;

    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    const newTime = percentage * state.duration;

    audioRef.current.currentTime = newTime;
  };

  // 音量控制
  const handleVolumeChange = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !volumeRef.current) return;

    const rect = volumeRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newVolume = Math.max(0, Math.min(1, clickX / width));

    audioRef.current.volume = newVolume;
    setState(prev => ({ 
      ...prev, 
      volume: newVolume, 
      isMuted: newVolume === 0 
    }));
    onVolumeChange?.(newVolume);
  };

  // 静音切换
  const toggleMute = () => {
    if (!audioRef.current) return;

    const newMuted = !state.isMuted;
    audioRef.current.muted = newMuted;
    setState(prev => ({ ...prev, isMuted: newMuted }));
  };

  // 音频事件处理
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setState(prev => ({
        ...prev,
        duration: audio.duration || 0,
        isReady: true,
        isLoading: false,
        error: null
      }));
    };

    const handleTimeUpdate = () => {
      const currentTime = audio.currentTime;
      const duration = audio.duration || 0;
      setState(prev => ({
        ...prev,
        currentTime
      }));
      onProgressChange?.(currentTime, duration);
    };

    const handlePlay = () => {
      setState(prev => ({ ...prev, isPlaying: true }));
      onPlayStateChange?.(true);
    };

    const handlePause = () => {
      setState(prev => ({ ...prev, isPlaying: false }));
      onPlayStateChange?.(false);
    };

    const handleEnded = () => {
      setState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
      onPlayStateChange?.(false);
    };

    const handleError = () => {
      const errorMessage = '音频加载失败，请检查文件是否存在';
      setState(prev => ({
        ...prev,
        error: errorMessage,
        isLoading: false,
        isPlaying: false,
        isReady: false
      }));
      onError?.(errorMessage);
    };

    const handleLoadStart = () => {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
    };

    const handleCanPlay = () => {
      setState(prev => ({ ...prev, isLoading: false, isReady: true }));
    };

    // 添加事件监听器
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('loadstart', handleLoadStart);
    audio.addEventListener('canplay', handleCanPlay);

    // 设置初始属性
    audio.loop = loop;
    audio.volume = state.volume;

    // 自动播放
    if (autoPlay && state.isReady) {
      audio.play().catch(console.error);
    }

    // 清理函数
    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('loadstart', handleLoadStart);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [autoPlay, loop, onPlayStateChange, onProgressChange, onVolumeChange, onError, state.isReady, state.volume]);

  const progressPercentage = state.duration ? (state.currentTime / state.duration) * 100 : 0;
  const volumePercentage = state.isMuted ? 0 : state.volume * 100;

  // 自定义CSS变量
  const customStyle: React.CSSProperties = {
    ...(primaryColor && { '--caf-primary-color': primaryColor }),
    ...(backgroundColor && { '--caf-background-color': backgroundColor })
  } as React.CSSProperties;

  return (
    <div 
      className={`cloudflare-audio-player ${className}`}
      style={customStyle}
    >
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        crossOrigin="anonymous"
      />
      
      {/* 音频信息 */}
      {showAudioInfo && (
        <div className="caf-audio-info">
          <h3 className="caf-audio-title">{title}</h3>
          <p className="caf-audio-artist">{artist}</p>
        </div>
      )}

      {/* 主控制区 */}
      <div className="caf-main-controls">
        <button 
          className="caf-play-pause-btn"
          onClick={togglePlayPause}
          disabled={state.isLoading || !!state.error || !state.isReady}
          aria-label={state.isPlaying ? "暂停" : "播放"}
        >
          {state.isLoading ? (
            <div className="caf-loading-spinner"></div>
          ) : state.isPlaying ? (
            <PauseIcon />
          ) : (
            <PlayIcon />
          )}
        </button>

        {/* 进度控制 */}
        <div className="caf-progress-section">
          <span className="caf-time caf-current-time">
            {formatTime(state.currentTime)}
          </span>
          
          <div 
            className="caf-progress-bar"
            ref={progressRef}
            onClick={handleProgressClick}
          >
            <div className="caf-progress-track"></div>
            <div 
              className="caf-progress-fill"
              style={{ width: `${progressPercentage}%` }}
            ></div>
            <div 
              className="caf-progress-thumb"
              style={{ left: `${progressPercentage}%` }}
            ></div>
          </div>
          
          <span className="caf-time caf-duration">
            {formatTime(state.duration)}
          </span>
        </div>

        {/* 音量控制 */}
        {showVolumeControl && (
          <div className="caf-volume-section">
            <button 
              className="caf-volume-btn"
              onClick={toggleMute}
              aria-label={state.isMuted ? "取消静音" : "静音"}
            >
              {state.isMuted || state.volume === 0 ? (
                <VolumeMuteIcon />
              ) : state.volume < 0.5 ? (
                <VolumeDownIcon />
              ) : (
                <VolumeUpIcon />
              )}
            </button>
            
            <div 
              className="caf-volume-bar"
              ref={volumeRef}
              onClick={handleVolumeChange}
            >
              <div className="caf-volume-track"></div>
              <div 
                className="caf-volume-fill"
                style={{ width: `${volumePercentage}%` }}
              ></div>
              <div 
                className="caf-volume-thumb"
                style={{ left: `${volumePercentage}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* 错误提示 */}
      {state.error && (
        <div className="caf-error-message">
          ❌ {state.error}
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
