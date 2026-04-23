
## Sample Usage
![Weather App Demo](screenshots/demo.png)
*(Add screenshot after running)*

**Input:** "London"  
**Output:**  
- Temperature: 15°C  
- Humidity: 78%  
- Wind: 3.5 m/s  
- Description: overcast clouds

## Code Highlights

### API Integration (`script.js`)
```javascript
const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
const data = await response.json();
```

### Responsive CSS
```css
.container {
    max-width: 400px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}
@media (max-width: 480px) { .container { margin: 1rem; } }
```

## API Key Setup
1. Sign up at [openweathermap.org](https://openweathermap.org/api)
2. API Keys → Copy your key
3. Paste in `script.js` line 1
4. **Free tier**: 1,000 calls/day ✓

## Deployment
- **GitHub Pages**: Create repo → Settings → Pages → Deploy from `main`
- **Netlify/Vercel**: Drag folder or connect GitHub
- CORS-free since it's public API

## Troubleshooting
- **"Invalid API key"**: Check key format, wait 10min after signup
- **No Live Server?** Use `npx live-server` or browser "Open File"
- **CORS error**: Use Live Server (localhost proxy)

## Future Enhancements
- Geolocation (navigator.geolocation)
- 5-day forecast
- Weather icons (OpenWeatherMap)
- Dark mode toggle
- Multiple units (C°/F°)

## Lab Result
✅ Successfully integrated API, handled JSON, updated DOM dynamically.

## Conclusion
Demonstrates core web dev skills: **Fetch API → JSON parsing → Real-time UI updates**. Foundation for React/Vue apps!

---
**Built by Uradi Srilekha** | BTech Student | Full-Stack Enthusiast  
**Portfolio:** [GitHub](https://github.com/yourusername) | **Hyderabad, India**

*Last updated: April 2026*