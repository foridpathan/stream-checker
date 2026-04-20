import { createSignal, onCleanup, onMount } from 'solid-js'
import '../styles/StreamPlayer.css'

interface Header {
  key: string
  value: string
}

interface StreamPlayerProps {
  url: string
  headers: Header[]
  onLog?: (level: 'info' | 'warn' | 'error' | 'debug', message: string) => void
}

export function StreamPlayer(props: StreamPlayerProps) {
  let videoElement!: HTMLVideoElement
  const [playerStatus, setPlayerStatus] = createSignal<string>('Initializing...')
  const [isBuffering, setIsBuffering] = createSignal(false)

  onMount(() => {
    initializePlayer()
  })

  onCleanup(() => {
    cleanupPlayer()
  })

  const cleanupPlayer = async () => {
    if (window.shaka && window.shaka.Player && videoElement) {
      try {
        const player = window.shaka.Player.proxyPropertyMethods(videoElement)
        if (player) {
          await player.destroy()
        }
      } catch (e) {
        console.log('Player cleanup:', e)
      }
    }
  }

  const initializePlayer = async () => {
    try {
      // Check if Shaka Player is loaded
      if (!window.shaka) {
        setPlayerStatus('Loading Shaka Player...')
        // Dynamically load Shaka Player
        await loadShakaPlayer()
      }

      if (!videoElement) {
        setPlayerStatus('Video element not ready')
        return
      }

      // Initialize Shaka Player
      const player = new window.shaka.Player(videoElement)
      setPlayerStatus('Player initialized')

      // Configure player with custom headers
      const headersObj: Record<string, string> = {}
      props.headers.forEach(({ key, value }) => {
        if (key && value) {
          headersObj[key] = value
        }
      })

      // Set up network interceptor for custom headers
      player.getNetworkingEngine().registerRequestFilter((_type: any, request: any) => {
        // Add custom headers to all requests
        Object.entries(headersObj).forEach(([key, value]) => {
          request.headers[key] = value
        })
      })

      // Listen to events
      player.addEventListener('error', (error: any) => {
        const msg = error.detail
          ? `Error (${error.detail.code}): ${error.detail.message}`
          : 'Unknown error'
        setPlayerStatus(`Error: ${msg}`)
        console.error('Player error:', msg, error)
      })

      player.addEventListener('buffering', (event: any) => {
        setIsBuffering(event.buffering)
        if (event.buffering) {
          setPlayerStatus('Buffering...')
        }
      })

      player.addEventListener('streamswitch', () => {
        setPlayerStatus('Stream switched')
      })

      player.addEventListener('adaptation', () => {
        setPlayerStatus('Quality adapted')
      })

      // Try to load the manifest
      setPlayerStatus('Loading manifest...')
      await player.load(props.url)
      setPlayerStatus('Manifest loaded successfully')
      
      // Auto play
      videoElement.play().catch((err) => {
        console.log('Autoplay prevented:', err)
        setPlayerStatus('Ready to play (click to start)')
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      setPlayerStatus(`Initialization error: ${message}`)
      console.error('Player initialization failed:', error)
    }
  }

  const loadShakaPlayer = (): Promise<void> => {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://shaka-player-demo.appspot.com/dist/shaka-player.ui.js'
      script.onload = () => {
        // Also load the CSS
        const link = document.createElement('link')
        link.rel = 'stylesheet'
        link.href = 'https://shaka-player-demo.appspot.com/dist/controls.css'
        document.head.appendChild(link)
        resolve()
      }
      script.onerror = () => {
        reject(new Error('Failed to load Shaka Player'))
      }
      document.head.appendChild(script)
    })
  }

  return (
    <div class="stream-player">
      <div class="player-wrapper">
        <video
          ref={videoElement}
          class="video-player"
          controls
        />
      </div>
      <div class="player-info">
        <div class="player-status">
          <span class={isBuffering() ? 'buffering' : ''}>{playerStatus()}</span>
        </div>
      </div>
    </div>
  )
}

// Extend Window interface to include shaka
declare global {
  interface Window {
    shaka: any
  }
}
