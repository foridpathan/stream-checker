import '../styles/PlayerStats.css'

interface PlayerStatsProps {
  stats: any
}

export function PlayerStats(props: PlayerStatsProps) {
  return (
    <div class="player-stats">
      <div class="stats-header">
        <h3>Player Stats</h3>
      </div>
      <div class="stats-grid">
        {!props.stats ? (
          <p class="no-stats">Waiting for playback...</p>
        ) : (
          <>
            <div class="stat-item">
              <span class="stat-label">Status</span>
              <span class="stat-value">{props.stats.status || '—'}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Duration</span>
              <span class="stat-value">{formatTime(props.stats.duration) || '—'}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Current Time</span>
              <span class="stat-value">{formatTime(props.stats.currentTime) || '—'}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">Volume</span>
              <span class="stat-value">{props.stats.volume ? Math.round(props.stats.volume * 100) : '0'}%</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function formatTime(seconds: number): string {
  if (!seconds || isNaN(seconds)) return '—'
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`
}
