# Smart Campus Dashboard

## Features
- Light and dark themes using CSS variables and data-theme
- :has() highlighting for new, opened and checked cards
- Container queries for card layout
- Hover effects and entrance animation
- Reduced-motion support, skip link and visible focus

## Performance Optimization Note
- Movement and entrance animations use only transform and opacity, which avoids layout recalculation.
- Theme colour transitions cause repainting, so they are short (0.3s) and limited to specific properties.
- Box shadows are not animated.
- No frameworks or image files are used, keeping the page lightweight.
- The script is deferred; only a tiny inline script runs early to prevent a theme flash.

## Note
Event and service details are sample data. Checkbox selections reset on reload.
