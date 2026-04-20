import { createSignal } from 'solid-js'
import '../styles/DevConsole.css'

interface LogEntry {
  timestamp: string
  level: 'info' | 'warn' | 'error' | 'debug'
  message: string
}

interface DevConsoleProps {
  logs: LogEntry[]
  onClearLogs: () => void
}

export function DevConsole(props: DevConsoleProps) {
  const [isExpanded, setIsExpanded] = createSignal(true)
  const [filterLevel, setFilterLevel] = createSignal<string | null>(null)

  const filteredLogs = () => {
    if (!filterLevel()) return props.logs
    return props.logs.filter(log => log.level === filterLevel())
  }

  const logStats = () => {
    const stats = {
      info: props.logs.filter(l => l.level === 'info').length,
      warn: props.logs.filter(l => l.level === 'warn').length,
      error: props.logs.filter(l => l.level === 'error').length,
      debug: props.logs.filter(l => l.level === 'debug').length,
    }
    return stats
  }

  return (
    <div class={`dev-console ${isExpanded() ? 'expanded' : 'collapsed'}`}>
      <div class="console-header">
        <div class="console-title">
          <button 
            class="console-toggle" 
            onClick={() => setIsExpanded(!isExpanded())}
          >
            {isExpanded() ? '▼' : '▶'}
          </button>
          <h3>Developer Console</h3>
        </div>
        <div class="console-stats">
          <span class="stat info" title="Info messages">{logStats().info}</span>
          <span class="stat warn" title="Warnings">{logStats().warn}</span>
          <span class="stat error" title="Errors">{logStats().error}</span>
          <span class="stat debug" title="Debug messages">{logStats().debug}</span>
        </div>
        <div class="console-controls">
          <select 
            class="filter-select" 
            onChange={(e) => setFilterLevel(e.currentTarget.value || null)}
          >
            <option value="">All</option>
            <option value="info">Info</option>
            <option value="warn">Warn</option>
            <option value="error">Error</option>
            <option value="debug">Debug</option>
          </select>
          <button class="console-clear-btn" onClick={props.onClearLogs}>
            Clear
          </button>
        </div>
      </div>
      {isExpanded() && (
        <div class="console-logs">
          {filteredLogs().length === 0 ? (
            <div class="console-empty">No logs to display</div>
          ) : (
            filteredLogs().map((log) => (
              <div class={`log-entry log-${log.level}`}>
                <span class="log-timestamp">{log.timestamp}</span>
                <span class="log-level">{log.level.toUpperCase()}</span>
                <span class="log-message">{log.message}</span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
