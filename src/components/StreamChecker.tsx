import { createSignal } from 'solid-js'
import '../styles/StreamChecker.css'
import { DevConsole } from './DevConsole'
import { HeaderManager } from './HeaderManager'
import { StreamPlayer } from './StreamPlayer'

interface Header {
  key: string
  value: string
}

interface LogEntry {
  timestamp: string
  level: 'info' | 'warn' | 'error' | 'debug'
  message: string
}

export function StreamChecker() {
  const [url, setUrl] = createSignal('')
  const [headers, setHeaders] = createSignal<Header[]>([])
  const [isLoading, setIsLoading] = createSignal(false)
  const [error, setError] = createSignal('')
  const [isPlaying, setIsPlaying] = createSignal(false)
  const [logs, setLogs] = createSignal<LogEntry[]>([])

  const addLog = (level: 'info' | 'warn' | 'error' | 'debug', message: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    })
    setLogs([...logs(), { timestamp, level, message }])
    console.log(`[${level.toUpperCase()}] ${message}`)
  }

  const addHeader = () => {
    setHeaders([...headers(), { key: '', value: '' }])
  }

  const removeHeader = (index: number) => {
    setHeaders(headers().filter((_, i) => i !== index))
  }

  const updateHeader = (index: number, field: 'key' | 'value', value: string) => {
    const newHeaders = [...headers()]
    newHeaders[index] = { ...newHeaders[index], [field]: value }
    setHeaders(newHeaders)
  }

  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !isLoading()) {
      checkStream()
    }
  }

  const checkStream = async () => {
    setError('')
    setIsLoading(true)
    setLogs([])
    addLog('info', `Checking stream: ${url()}`)

    try {
      if (!url()) {
        throw new Error('Please enter a stream URL')
      }

      addLog('info', 'Validating URL format...')
      // Validate URL format
      try {
        new URL(url())
      } catch {
        throw new Error('Invalid URL format')
      }
      addLog('info', 'URL format is valid')

      // Build headers object
      const headersObj: Record<string, string> = {}
      headers().forEach(({ key, value }) => {
        if (key && value) {
          headersObj[key] = value
        }
      })

      if (Object.keys(headersObj).length > 0) {
        addLog('info', `Custom headers: ${Object.keys(headersObj).join(', ')}`)
      }

      // Check if the URL is HLS or DASH
      const urlLower = url().toLowerCase()
      if (!urlLower.includes('.m3u8') && !urlLower.includes('.mpd')) {
        throw new Error('URL does not appear to be HLS (.m3u8) or DASH (.mpd) stream')
      }
      addLog('info', urlLower.includes('.m3u8') ? 'Detected HLS stream' : 'Detected DASH stream')

      // Attempt to load the manifest
      addLog('info', 'Fetching manifest...')
      const response = await fetch(url(), {
        method: 'GET',
        headers: headersObj,
      })

      addLog('info', `HTTP Response: ${response.status} ${response.statusText}`)

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`)
      }

      const contentType = response.headers.get('content-type')
      addLog('info', `Content-Type: ${contentType || 'not specified'}`)

      if (!contentType || (!contentType.includes('application/vnd.apple.mpegurl') &&
          !contentType.includes('application/dash+xml') &&
          !contentType.includes('text/plain') &&
          !contentType.includes('application/json'))) {
        addLog('warn', `Unexpected content type: ${contentType}`)
      }

      addLog('info', 'Manifest loaded successfully. Initializing player...')
      setIsPlaying(true)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred while checking the stream'
      addLog('error', message)
      setError(message)
      setIsPlaying(false)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div class="stream-checker">
      <header class="checker-header">
        <h1>🎬 Stream Checker</h1>
        <p>Test HLS & DASH streams with custom headers</p>
      </header>

      <main class="checker-main">
        <div class="main-container">
          <div class="player-section">
            {isPlaying() ? (
              <>
                <StreamPlayer 
                  url={url()} 
                  headers={headers()} 
                  onLog={addLog}
                />
              </>
            ) : (
              <div class="player-placeholder">
                <div class="placeholder-content">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="40" cy="40" r="35" />
                    <polygon points="32,28 32,52 56,40" fill="currentColor" />
                  </svg>
                  <p>Enter a stream URL and click "Check Stream" to start</p>
                </div>
              </div>
            )}

            {error() && !isPlaying() && (
              <div class="error-message">
                <span class="error-icon">⚠️</span>
                <p>{error()}</p>
              </div>
            )}

            {logs().length > 0 && (
              <DevConsole logs={logs()} onClearLogs={() => setLogs([])} />
            )}
          </div>

          <aside class="config-sidebar">
            <div class="sidebar-header">
              <h2>Configuration</h2>
            </div>
            <div class="sidebar-content">
              <div class="url-input-group">
                <label for="stream-url">Stream URL</label>
                <div class="input-wrapper">
                  <input
                    id="stream-url"
                    type="text"
                    placeholder="https://example.com/stream.m3u8"
                    value={url()}
                    onInput={(e) => setUrl(e.currentTarget.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isLoading()}
                    class="url-input"
                  />
                  <small>HLS (.m3u8) or DASH (.mpd)</small>
                </div>
              </div>

              <HeaderManager
                headers={headers()}
                onAddHeader={addHeader}
                onRemoveHeader={removeHeader}
                onUpdateHeader={updateHeader}
              />

              <div class="action-buttons">
                <button
                  class="btn btn-primary"
                  onClick={checkStream}
                  disabled={isLoading()}
                >
                  <span class="btn-icon">▶</span>
                  {isLoading() ? 'Checking...' : 'Check Stream'}
                </button>
                <button
                  class="btn btn-secondary"
                  onClick={() => {
                    setUrl('')
                    setHeaders([])
                    setError('')
                    setIsPlaying(false)
                    setLogs([])
                  }}
                  disabled={isLoading()}
                >
                  <span class="btn-icon">↻</span>
                  Reset
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

