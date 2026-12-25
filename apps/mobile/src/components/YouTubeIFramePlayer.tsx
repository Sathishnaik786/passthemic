import React, { useCallback, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/tokens';
import type { YouTubeFormat } from '../utils/youtube-player.utils';

interface YouTubeIFramePlayerProps {
  videoId: string;
  originalUrl?: string | null;
  format?: YouTubeFormat;
  title?: string;
}

const YOUTUBE_ERROR_MESSAGES: Record<number, string> = {
  2: 'Invalid video parameter.',
  5: 'HTML5 player error.',
  100: 'Video not found or removed.',
  101: 'Embedding disabled by video owner.',
  150: 'Embedding disabled by video owner.',
  152: 'Video cannot be embedded here (Error 152).',
  153: 'Video player configuration error (Error 153).',
};

export function YouTubeIFramePlayer({
  videoId,
  originalUrl,
  format = 'standard',
  title,
}: YouTubeIFramePlayerProps) {
  const webViewRef = useRef<WebView>(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [errorCode, setErrorCode] = useState<number | null>(null);

  const aspectRatio = format === 'short' ? 9 / 16 : 16 / 9;

  const htmlContent = useMemo(
    () => `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; background: #000; overflow: hidden; }
    #player { width: 100%; height: 100%; }
  </style>
</head>
<body>
  <div id="player"></div>
  <script src="https://www.youtube.com/iframe_api"></script>
  <script>
    var player;
    function postMsg(type, payload) {
      if (window.ReactNativeWebView) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: type, payload: payload }));
      }
    }
    function onYouTubeIframeAPIReady() {
      player = new YT.Player('player', {
        videoId: '${videoId}',
        playerVars: {
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          controls: 1,
          enablejsapi: 1,
          origin: 'https://passthemic.in'
        },
        events: {
          onReady: function() {
            postMsg('ready', { videoId: '${videoId}' });
          },
          onStateChange: function(event) {
            postMsg('stateChange', { state: event.data });
          },
          onError: function(event) {
            postMsg('error', { code: event.data });
          }
        }
      });
    }
  </script>
</body>
</html>`,
    [videoId]
  );

  const handleMessage = useCallback(
    (event: WebViewMessageEvent) => {
      try {
        const data = JSON.parse(event.nativeEvent.data);
        if (__DEV__) {
          console.log('[MEDIA DEBUG] YouTubeIFramePlayer event:', data);
        }
        if (data.type === 'ready') {
          setIsReady(true);
        } else if (data.type === 'stateChange') {
          const state = data.payload?.state;
          // YT.PlayerState.PLAYING === 1, BUFFERING === 3
          setIsPlaying(state === 1);
          setIsBuffering(state === 3);
        } else if (data.type === 'error') {
          setErrorCode(data.payload?.code ?? -1);
          setIsPlaying(false);
          setIsBuffering(false);
        }
      } catch {
        // Ignore non-JSON messages
      }
    },
    []
  );

  const handlePlayPress = useCallback(() => {
    if (__DEV__) {
      console.log('[MEDIA DEBUG] Triggering playVideo for:', videoId);
    }
    webViewRef.current?.injectJavaScript('if (window.player && player.playVideo) { player.playVideo(); } true;');
  }, [videoId]);

  const handleOpenInYouTube = useCallback(() => {
    const targetUrl = originalUrl || `https://www.youtube.com/watch?v=${videoId}`;
    Linking.openURL(targetUrl).catch((err) => {
      if (__DEV__) {
        console.warn('[MEDIA DEBUG] Failed to open YouTube URL:', err);
      }
    });
  }, [originalUrl, videoId]);

  return (
    <View style={[styles.container, { aspectRatio }]}>
      {errorCode === null && (
        <WebView
          ref={webViewRef}
          source={{ html: htmlContent, baseUrl: 'https://passthemic.in' }}
          style={styles.webview}
          javaScriptEnabled
          domStorageEnabled
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          allowsFullscreenVideo
          setSupportMultipleWindows={false}
          mixedContentMode="compatibility"
          originWhitelist={['*']}
          onMessage={handleMessage}
          onError={() => setErrorCode(-1)}
          accessibilityLabel={title ? `Video player for ${title}` : 'YouTube video player'}
        />
      )}

      {!isReady && errorCode === null && (
        <View style={styles.overlay}>
          <ActivityIndicator size="large" color={COLORS.magenta} />
          <Text style={styles.overlayText}>Loading player...</Text>
        </View>
      )}

      {isReady && isBuffering && errorCode === null && (
        <View style={styles.bufferingOverlay} pointerEvents="none">
          <ActivityIndicator size="small" color={COLORS.magenta} />
        </View>
      )}

      {isReady && !isPlaying && !isBuffering && errorCode === null && (
        <TouchableOpacity
          style={styles.playOverlay}
          onPress={handlePlayPress}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Play video"
        >
          <View style={styles.playButton}>
            <Ionicons name="play" size={28} color={COLORS.white} />
          </View>
        </TouchableOpacity>
      )}

      {errorCode !== null && (
        <View style={styles.overlay}>
          <Ionicons name="alert-circle-outline" size={32} color={COLORS.magenta} />
          <Text style={styles.overlayText}>
            {YOUTUBE_ERROR_MESSAGES[errorCode] ?? `Playback unavailable (Error ${errorCode}).`}
          </Text>
          <TouchableOpacity
            style={styles.fallbackButton}
            onPress={handleOpenInYouTube}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel="Open in YouTube"
          >
            <Ionicons name="logo-youtube" size={16} color={COLORS.white} />
            <Text style={styles.fallbackButtonText}>Open in YouTube</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    backgroundColor: '#000',
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: '#000',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.75)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  overlayText: {
    color: COLORS.white,
    fontSize: 13,
    textAlign: 'center',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  bufferingOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.magenta,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 4,
  },
  fallbackButton: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.magenta,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  fallbackButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '600',
  },
});
