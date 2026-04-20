import '../styles/HeaderManager.css'

interface Header {
  key: string
  value: string
}

interface HeaderManagerProps {
  headers: Header[]
  onAddHeader: () => void
  onRemoveHeader: (index: number) => void
  onUpdateHeader: (index: number, field: 'key' | 'value', value: string) => void
}

export function HeaderManager(props: HeaderManagerProps) {
  return (
    <div class="header-manager">
      <div class="headers-header">
        <h3>Custom Headers</h3>
        <button class="btn btn-small btn-add" onClick={props.onAddHeader}>
          + Add Header
        </button>
      </div>

      <div class="headers-list">
        {props.headers.length === 0 ? (
          <p class="no-headers">No custom headers added yet</p>
        ) : (
          props.headers.map((header, index) => (
            <div class="header-input-group">
              <input
                type="text"
                placeholder="Header key (e.g., Authorization)"
                value={header.key}
                onInput={(e) => props.onUpdateHeader(index, 'key', e.currentTarget.value)}
                class="header-key"
              />
              <input
                type="text"
                placeholder="Header value"
                value={header.value}
                onInput={(e) => props.onUpdateHeader(index, 'value', e.currentTarget.value)}
                class="header-value"
              />
              <button
                class="btn btn-small btn-remove"
                onClick={() => props.onRemoveHeader(index)}
                title="Remove header"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
