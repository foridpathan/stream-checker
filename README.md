# Stream Checker

A modern web application for testing and validating HLS and DASH video streams with support for custom headers. Built with Solid.js, Vite, and Shaka Player.

## Features

- **Stream Validation**: Check HLS (.m3u8) and DASH (.mpd) stream URLs
- **Custom Headers**: Add dynamic headers for authentication and other requirements
- **Shaka Player Integration**: Latest Shaka Player for robust stream playback
- **Real-time Status**: Live feedback on stream loading, buffering, and errors
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Header Management**: Easy-to-use interface for managing multiple custom headers

## Technology Stack

- **Frontend Framework**: [Solid.js](https://solidjs.com/) - Reactive UI library
- **Build Tool**: [Vite](https://vite.dev/) - Next generation frontend tooling
- **Stream Player**: [Shaka Player](https://shaka-player-demo.appspot.com/) - DASH/HLS player
- **Language**: TypeScript for type safety
- **Styling**: CSS with responsive design patterns

## Project Structure

```
src/
├── App.tsx                 # Main application component
├── App.css                 # Global styles
├── components/
│   ├── StreamChecker.tsx   # Main stream checker component
│   ├── StreamPlayer.tsx    # Shaka Player integration
│   └── HeaderManager.tsx   # Custom headers management
├── styles/
│   ├── StreamChecker.css   # Stream checker styles
│   ├── HeaderManager.css   # Header manager styles
│   └── StreamPlayer.css    # Player styles
└── index.tsx               # Entry point
```

## Installation

1. **Clone or navigate to the project directory**:
```bash
cd stream-checker
```

2. **Install dependencies**:
```bash
pnpm install
```

## Development

Start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:5174/` (or the next available port if 5174 is in use).

## Building for Production

Create an optimized production build:

```bash
pnpm build
```

The built files will be in the `dist/` directory.

## Preview Production Build

Preview the production build locally:

```bash
pnpm preview
```

## Usage

### Basic Stream Check

1. **Enter Stream URL**: Paste your HLS (.m3u8) or DASH (.mpd) stream URL
2. **Add Headers** (Optional): Click "Add Header" to include custom headers like:
   - `Authorization`: Bearer tokens or API keys
   - `User-Agent`: Custom user agent
   - `Referer`: Referrer information
   - Any other required headers
3. **Check Stream**: Click "Check Stream" to validate and load the stream
4. **View Stream**: Once loaded, the player will display and you can monitor:
   - Buffering status
   - Quality adaptation
   - Stream switches
   - Any errors

### Custom Headers

Custom headers are useful for:
- **Authentication**: Authorization: Bearer token
- **Licensing**: Custom API keys and tokens
- **Geo-blocking**: Referrer headers
- **User identification**: Custom user agents
- **CORS handling**: Custom headers for cross-origin requests

## Key Components

### StreamChecker
Main component that manages:
- Stream URL input
- Stream validation (checks for .m3u8 or .mpd extensions)
- Header management
- Loading and error states
- Integration of all sub-components

### HeaderManager
Handles custom header management:
- Add/remove headers dynamically
- Validate header key-value pairs
- Display headers in an organized manner

### StreamPlayer
Integrates Shaka Player with:
- Dynamic header injection via request filter
- Real-time player status updates
- Error handling and reporting
- Automatic manifest loading
- Responsive video player

## How Shaka Player Integration Works

The `StreamPlayer` component:

1. **Lazy Loads** Shaka Player from CDN on demand
2. **Injects Headers** using the networking engine's request filter
3. **Handles Events** including:
   - `error`: Stream loading or playback errors
   - `buffering`: Buffer status changes
   - `streamswitch`: Quality or stream changes
   - `adaptation`: Automatic quality adaptation
4. **Manages Lifecycle**: Proper initialization and cleanup

## Error Handling

The application provides detailed error messages for:
- Invalid URL formats
- Missing or incorrect headers
- HTTP errors (401, 403, 404, 500, etc.)
- Manifest parsing errors
- Stream loading failures

## API Endpoints Testing

You can test various stream types:

### HLS Streams
- `https://example.com/video.m3u8`
- Typically used for HTTP Live Streaming

### DASH Streams
- `https://example.com/manifest.mpd`
- Used for Dynamic Adaptive Streaming over HTTP

## Features in Detail

### Stream Validation
- Checks URL format validity
- Verifies file extension (.m3u8 or .mpd)
- Confirms HTTP response status
- Validates content-type headers

### Header Injection
- Custom headers are applied to all network requests
- Supports any HTTP header
- Multiple headers can be added
- Real-time validation

### Player Status Monitoring
- Shows current state (Loading, Buffering, Playing, Error)
- Real-time status updates
- Stream quality information
- Playback controls

## Browser Support

- Chrome/Chromium 54+
- Firefox 55+
- Safari 12+
- Edge 79+

## Dependencies

- `solid-js@^1.9.12`: Core framework
- `shaka-player@^4.10.0`: Video player library
- `vite@^8.0.9`: Build tool
- `typescript@~6.0.2`: Type system
- `vite-plugin-solid@^2.11.12`: Solid.js plugin for Vite

## Performance Considerations

- **Lazy Loading**: Shaka Player loads only when needed
- **Efficient Rendering**: Solid.js fine-grained reactivity
- **Optimized Build**: Vite provides optimized production bundles
- **No External Assets**: Minimal initial load

## Known Limitations

- Shaka Player loads from CDN (requires internet connection)
- CORS restrictions may apply to some streams
- Some DRM-protected streams may require additional configuration
- Browser autoplay policies may restrict automatic playback

## Troubleshooting

### Stream Won't Load
1. Check the URL is correct and accessible
2. Verify required headers are included
3. Check browser console for detailed errors
4. Ensure CORS is properly configured

### Headers Not Working
1. Verify header names are correct (case-sensitive)
2. Check if server accepts the headers
3. Monitor Network tab in browser dev tools
4. Ensure values are properly formatted

### Buffering Issues
1. Check network connection speed
2. Verify stream manifest is accessible
3. Try reducing video quality if available
4. Check server logs for errors

## Development Tips

- **TypeScript**: Full type safety for custom development
- **Hot Module Replacement**: Instant updates in dev mode
- **Dev Tools**: Browser dev tools support for debugging
- **Console Logs**: Check browser console for stream diagnostics

## Contributing

When extending this application:
1. Keep components modular and reusable
2. Maintain TypeScript type safety
3. Follow the existing CSS naming conventions
4. Document new features in the README
5. Test with various stream types

## License

This project is open source and available for educational and commercial use.

## Resources

- [Solid.js Documentation](https://docs.solidjs.com/)
- [Vite Documentation](https://vite.dev/)
- [Shaka Player Documentation](https://shaka-player-demo.appspot.com/docs/api/tutorial-welcome.html)
- [HLS Specification](https://tools.ietf.org/html/rfc8216)
- [DASH Specification](https://dashif.org/)

## Support

For issues or feature requests, please create an issue in the repository or contact the development team.
