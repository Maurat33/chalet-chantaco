# Chalet Chantaco — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first PWA guest welcome app for Chalet Chantaco with 4 content sections, guest name personalization, weather widget, and a Decap CMS admin panel for the owner to edit all content without touching code.

**Architecture:** React + Vite SPA with React Router. All content stored in JSON files in `src/data/` (imported at build time). Decap CMS at `/admin` commits JSON edits to GitHub, triggering Netlify auto-deploy. Guest name persisted in localStorage.

**Tech Stack:** React 18, React Router v6, Vite, Vitest + @testing-library/react, Decap CMS, Netlify + Netlify Identity + Git Gateway, Open-Meteo API (free, no key)

---

## File Map

| File | Responsibility |
|------|---------------|
| `src/main.jsx` | App entry, import global CSS |
| `src/App.jsx` | React Router routes |
| `src/styles/global.css` | Palette, reset, shared typography |
| `src/hooks/useGuestName.js` | Get/set guest name in localStorage |
| `src/hooks/useWeather.js` | Fetch Open-Meteo for Gujan-Mestras |
| `src/components/GuestNameModal.jsx` | First-visit modal to capture guest name |
| `src/components/WeatherWidget.jsx` | Temp + time display |
| `src/components/NavTile.jsx` | Reusable menu tile (icon + label) |
| `src/components/ServiceCard.jsx` | Service card with WhatsApp button |
| `src/components/AddressCard.jsx` | Address recommendation card |
| `src/components/BackButton.jsx` | Back arrow for sub-pages |
| `src/pages/Home.jsx` | Hero + guest welcome + 2×2 grid |
| `src/pages/Sejour.jsx` | 5 accordion sections (check-in, wifi, équipements, règles, check-out) |
| `src/pages/Adresses.jsx` | 4 category tabs with address cards |
| `src/pages/Services.jsx` | Service cards list |
| `src/pages/Histoire.jsx` | Owner story + contact |
| `src/data/services.json` | Services content (editable via CMS) |
| `src/data/adresses.json` | Address recommendations (editable via CMS) |
| `src/data/sejour.json` | Stay info — wifi, rules, equipment (editable via CMS) |
| `src/data/histoire.json` | Owner story + contact (editable via CMS) |
| `src/data/general.json` | Chalet name, WhatsApp number, hero photo (editable via CMS) |
| `public/admin/index.html` | Decap CMS admin entry point |
| `public/admin/config.yml` | Decap CMS collections config |
| `public/manifest.json` | PWA manifest |
| `netlify.toml` | SPA redirects + build config |

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`

- [ ] **Step 1: Scaffold Vite React project**

```bash
cd /Users/jonathanmaurat/Projects
npm create vite@latest chalet-chantaco -- --template react
cd chalet-chantaco
npm install
```

- [ ] **Step 2: Install dependencies**

```bash
npm install react-router-dom
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 3: Configure Vitest in vite.config.js**

Replace `vite.config.js` with:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
  },
})
```

- [ ] **Step 4: Create test setup file**

Create `src/test-setup.js`:

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 5: Replace src/main.jsx**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 6: Replace src/App.jsx with routing skeleton**

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Sejour from './pages/Sejour.jsx'
import Adresses from './pages/Adresses.jsx'
import Services from './pages/Services.jsx'
import Histoire from './pages/Histoire.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sejour" element={<Sejour />} />
        <Route path="/adresses" element={<Adresses />} />
        <Route path="/services" element={<Services />} />
        <Route path="/histoire" element={<Histoire />} />
      </Routes>
    </BrowserRouter>
  )
}
```

- [ ] **Step 7: Create page stubs**

Create `src/pages/Home.jsx`:
```jsx
export default function Home() { return <div>Home</div> }
```
Create `src/pages/Sejour.jsx`:
```jsx
export default function Sejour() { return <div>Séjour</div> }
```
Create `src/pages/Adresses.jsx`:
```jsx
export default function Adresses() { return <div>Adresses</div> }
```
Create `src/pages/Services.jsx`:
```jsx
export default function Services() { return <div>Services</div> }
```
Create `src/pages/Histoire.jsx`:
```jsx
export default function Histoire() { return <div>Histoire</div> }
```

- [ ] **Step 8: Delete boilerplate files**

```bash
rm -f src/App.css src/assets/react.svg public/vite.svg src/index.css
```

- [ ] **Step 9: Verify dev server starts**

```bash
npm run dev
```

Expected: Server running at http://localhost:5173, page shows "Home"

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: scaffold React + Vite project with routing"
```

---

## Task 2: Global Styles

**Files:**
- Create: `src/styles/global.css`

- [ ] **Step 1: Create global.css**

Create `src/styles/global.css`:

```css
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --color-forest: #2d4a2a;
  --color-terracotta: #c1612a;
  --color-sand: #f5efe8;
  --color-card: #ffffff;
  --color-text: #2d2d2d;
  --color-text-muted: #888888;
  --color-border: #e0d5c8;
  --color-whatsapp: #25D366;
  --font-serif: Georgia, 'Times New Roman', serif;
  --font-sans: system-ui, -apple-system, sans-serif;
  --max-width: 430px;
  --radius-card: 16px;
  --radius-button: 20px;
  --shadow-card: 0 2px 12px rgba(0, 0, 0, 0.08);
}

html, body {
  height: 100%;
  background: var(--color-sand);
  color: var(--color-text);
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}

#root {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.app-shell {
  max-width: var(--max-width);
  margin: 0 auto;
  min-height: 100vh;
  background: var(--color-sand);
  position: relative;
  overflow-x: hidden;
}

button {
  cursor: pointer;
  font-family: var(--font-sans);
  border: none;
  outline: none;
}

a {
  color: inherit;
  text-decoration: none;
}
```

- [ ] **Step 2: Verify styles apply**

```bash
npm run dev
```

Expected: Page background is sand color (#f5efe8)

- [ ] **Step 3: Commit**

```bash
git add src/styles/global.css
git commit -m "feat: add global CSS palette and reset"
```

---

## Task 3: useGuestName Hook

**Files:**
- Create: `src/hooks/useGuestName.js`
- Test: `src/hooks/useGuestName.test.js`

- [ ] **Step 1: Write failing test**

Create `src/hooks/useGuestName.test.js`:

```js
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import useGuestName from './useGuestName'

describe('useGuestName', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('returns null when no name stored', () => {
    const { result } = renderHook(() => useGuestName())
    expect(result.current.guestName).toBeNull()
  })

  it('returns stored name from localStorage', () => {
    localStorage.setItem('guestName', 'Sophie')
    const { result } = renderHook(() => useGuestName())
    expect(result.current.guestName).toBe('Sophie')
  })

  it('setGuestName saves to localStorage and updates state', () => {
    const { result } = renderHook(() => useGuestName())
    act(() => {
      result.current.setGuestName('Marie')
    })
    expect(result.current.guestName).toBe('Marie')
    expect(localStorage.getItem('guestName')).toBe('Marie')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/hooks/useGuestName.test.js
```

Expected: FAIL — "Cannot find module './useGuestName'"

- [ ] **Step 3: Implement hook**

Create `src/hooks/useGuestName.js`:

```js
import { useState } from 'react'

const STORAGE_KEY = 'guestName'

export default function useGuestName() {
  const [guestName, setGuestNameState] = useState(
    () => localStorage.getItem(STORAGE_KEY)
  )

  function setGuestName(name) {
    localStorage.setItem(STORAGE_KEY, name)
    setGuestNameState(name)
  }

  return { guestName, setGuestName }
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npx vitest run src/hooks/useGuestName.test.js
```

Expected: 3 tests PASS

- [ ] **Step 5: Commit**

```bash
git add src/hooks/useGuestName.js src/hooks/useGuestName.test.js
git commit -m "feat: add useGuestName hook with localStorage persistence"
```

---

## Task 4: GuestNameModal Component

**Files:**
- Create: `src/components/GuestNameModal.jsx`
- Create: `src/components/GuestNameModal.css`
- Test: `src/components/GuestNameModal.test.jsx`

- [ ] **Step 1: Write failing test**

Create `src/components/GuestNameModal.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import GuestNameModal from './GuestNameModal'

describe('GuestNameModal', () => {
  it('renders the welcome prompt', () => {
    render(<GuestNameModal onSave={vi.fn()} />)
    expect(screen.getByText(/quel est votre prénom/i)).toBeInTheDocument()
  })

  it('calls onSave with trimmed name on submit', async () => {
    const onSave = vi.fn()
    render(<GuestNameModal onSave={onSave} />)
    await userEvent.type(screen.getByRole('textbox'), '  Sophie  ')
    await userEvent.click(screen.getByRole('button', { name: /confirmer/i }))
    expect(onSave).toHaveBeenCalledWith('Sophie')
  })

  it('does not call onSave when name is empty', async () => {
    const onSave = vi.fn()
    render(<GuestNameModal onSave={onSave} />)
    await userEvent.click(screen.getByRole('button', { name: /confirmer/i }))
    expect(onSave).not.toHaveBeenCalled()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/components/GuestNameModal.test.jsx
```

Expected: FAIL — "Cannot find module './GuestNameModal'"

- [ ] **Step 3: Implement component**

Create `src/components/GuestNameModal.jsx`:

```jsx
import { useState } from 'react'
import './GuestNameModal.css'

export default function GuestNameModal({ onSave }) {
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSave(trimmed)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-emoji">👋</div>
        <h2 className="modal-title">Bienvenue !</h2>
        <p className="modal-subtitle">Quel est votre prénom ?</p>
        <form onSubmit={handleSubmit}>
          <input
            className="modal-input"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Votre prénom..."
            autoFocus
          />
          <button type="submit" className="modal-button">
            Confirmer
          </button>
        </form>
      </div>
    </div>
  )
}
```

Create `src/components/GuestNameModal.css`:

```css
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 24px;
}

.modal-box {
  background: white;
  border-radius: 24px;
  padding: 32px 24px;
  width: 100%;
  max-width: 320px;
  text-align: center;
}

.modal-emoji {
  font-size: 40px;
  margin-bottom: 12px;
}

.modal-title {
  font-family: var(--font-serif);
  font-size: 24px;
  color: var(--color-terracotta);
  margin-bottom: 8px;
}

.modal-subtitle {
  font-size: 14px;
  color: var(--color-text-muted);
  margin-bottom: 24px;
}

.modal-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid var(--color-border);
  border-radius: var(--radius-button);
  font-size: 16px;
  font-family: var(--font-sans);
  margin-bottom: 12px;
  outline: none;
  text-align: center;
}

.modal-input:focus {
  border-color: var(--color-terracotta);
}

.modal-button {
  width: 100%;
  padding: 14px;
  background: var(--color-terracotta);
  color: white;
  border-radius: var(--radius-button);
  font-size: 15px;
  font-weight: 600;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npx vitest run src/components/GuestNameModal.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/GuestNameModal.jsx src/components/GuestNameModal.css src/components/GuestNameModal.test.jsx
git commit -m "feat: add GuestNameModal component"
```

---

## Task 5: useWeather Hook + WeatherWidget

**Files:**
- Create: `src/hooks/useWeather.js`
- Create: `src/components/WeatherWidget.jsx`
- Create: `src/components/WeatherWidget.css`
- Test: `src/hooks/useWeather.test.js`

- [ ] **Step 1: Write failing test**

Create `src/hooks/useWeather.test.js`:

```js
import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import useWeather from './useWeather'

describe('useWeather', () => {
  beforeEach(() => {
    global.fetch = vi.fn()
  })

  it('returns temperature from Open-Meteo', async () => {
    global.fetch.mockResolvedValue({
      json: () => Promise.resolve({
        current: { temperature_2m: 24.5 }
      })
    })
    const { result } = renderHook(() => useWeather())
    await waitFor(() => expect(result.current.temp).toBe(25))
  })

  it('returns null when fetch fails', async () => {
    global.fetch.mockRejectedValue(new Error('network error'))
    const { result } = renderHook(() => useWeather())
    await waitFor(() => expect(result.current.temp).toBeNull())
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/hooks/useWeather.test.js
```

Expected: FAIL — "Cannot find module './useWeather'"

- [ ] **Step 3: Implement hook**

Create `src/hooks/useWeather.js`:

```js
import { useState, useEffect } from 'react'

const URL = 'https://api.open-meteo.com/v1/forecast?latitude=44.6369&longitude=-1.0666&current=temperature_2m'

export default function useWeather() {
  const [temp, setTemp] = useState(null)

  useEffect(() => {
    fetch(URL)
      .then(r => r.json())
      .then(data => setTemp(Math.round(data.current.temperature_2m)))
      .catch(() => setTemp(null))
  }, [])

  return { temp }
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npx vitest run src/hooks/useWeather.test.js
```

Expected: 2 tests PASS

- [ ] **Step 5: Implement WeatherWidget**

Create `src/components/WeatherWidget.jsx`:

```jsx
import useWeather from '../hooks/useWeather'
import './WeatherWidget.css'

function useTime() {
  const now = new Date()
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
}

export default function WeatherWidget() {
  const { temp } = useWeather()
  const time = useTime()

  return (
    <div className="weather-widget">
      {temp !== null && <span className="weather-temp">{temp}°</span>}
      <span className="weather-time">{time}</span>
    </div>
  )
}
```

Create `src/components/WeatherWidget.css`:

```css
.weather-widget {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  color: white;
  text-shadow: 0 1px 3px rgba(0,0,0,0.4);
}

.weather-temp {
  font-size: 14px;
  font-weight: 600;
}

.weather-time {
  font-size: 11px;
  opacity: 0.85;
}
```

- [ ] **Step 6: Commit**

```bash
git add src/hooks/useWeather.js src/hooks/useWeather.test.js src/components/WeatherWidget.jsx src/components/WeatherWidget.css
git commit -m "feat: add weather hook and widget (Open-Meteo, Gujan-Mestras)"
```

---

## Task 6: NavTile + BackButton Components

**Files:**
- Create: `src/components/NavTile.jsx`
- Create: `src/components/NavTile.css`
- Create: `src/components/BackButton.jsx`
- Create: `src/components/BackButton.css`

- [ ] **Step 1: Implement NavTile**

Create `src/components/NavTile.jsx`:

```jsx
import { useNavigate } from 'react-router-dom'
import './NavTile.css'

export default function NavTile({ icon, label, to }) {
  const navigate = useNavigate()
  return (
    <button className="nav-tile" onClick={() => navigate(to)}>
      <span className="nav-tile-icon">{icon}</span>
      <span className="nav-tile-label">{label}</span>
    </button>
  )
}
```

Create `src/components/NavTile.css`:

```css
.nav-tile {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 20px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-card);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
  width: 100%;
}

.nav-tile:active {
  transform: scale(0.97);
  box-shadow: 0 1px 6px rgba(0,0,0,0.08);
}

.nav-tile-icon {
  font-size: 32px;
}

.nav-tile-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text);
  text-align: center;
  line-height: 1.3;
}
```

- [ ] **Step 2: Implement BackButton**

Create `src/components/BackButton.jsx`:

```jsx
import { useNavigate } from 'react-router-dom'
import './BackButton.css'

export default function BackButton() {
  const navigate = useNavigate()
  return (
    <button className="back-button" onClick={() => navigate('/')}>
      ←
    </button>
  )
}
```

Create `src/components/BackButton.css`:

```css
.back-button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  box-shadow: var(--shadow-card);
  font-size: 18px;
  color: var(--color-text);
  display: flex;
  align-items: center;
  justify-content: center;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/NavTile.jsx src/components/NavTile.css src/components/BackButton.jsx src/components/BackButton.css
git commit -m "feat: add NavTile and BackButton components"
```

---

## Task 7: JSON Data Files

**Files:**
- Create: `src/data/services.json`
- Create: `src/data/adresses.json`
- Create: `src/data/sejour.json`
- Create: `src/data/histoire.json`
- Create: `src/data/general.json`

- [ ] **Step 1: Create general.json**

Create `src/data/general.json`:

```json
{
  "chalet_name": "Chalet Chantaco",
  "address": "22 Allée des Fragons, Lot 232 Khelus, 33470 Gujan-Mestras",
  "whatsapp_number": "33628915314",
  "hero_image": "/images/hero.jpg"
}
```

- [ ] **Step 2: Create services.json**

Create `src/data/services.json`:

```json
[
  {
    "id": "huitres",
    "name": "Plateau d'huîtres",
    "description": "Huîtres fraîches du Bassin d'Arcachon, livrées directement au chalet. Accompagnées de pain et beurre.",
    "price": "À partir de 25€",
    "delivery": "Livraison matin",
    "persons": "2–6 pers.",
    "badge": "LE PRÉFÉRÉ",
    "emoji": "🦪",
    "image": null
  },
  {
    "id": "charcuterie",
    "name": "Plateau charcuterie & fromages",
    "description": "Sélection de charcuteries et fromages locaux, avec cornichons, pain artisanal et confiture.",
    "price": "35€",
    "delivery": "Livraison matin",
    "persons": "2–4 pers.",
    "badge": null,
    "emoji": "🧀",
    "image": null
  }
]
```

- [ ] **Step 3: Create adresses.json**

Create `src/data/adresses.json`:

```json
{
  "restaurants": [
    {
      "id": "escalumade",
      "name": "Escalumade",
      "address": "8 Bd Pierre Dignac, Gujan-Mestras",
      "distance": "7 km",
      "phone": null,
      "website": "escalumade.com",
      "delivery": false
    },
    {
      "id": "bistro50",
      "name": "Bistro'50",
      "address": "50 Av. de la Plage, Gujan-Mestras",
      "distance": "4 km",
      "phone": null,
      "website": "bistro50.fr",
      "delivery": false
    },
    {
      "id": "pizzasmama",
      "name": "Les Pizzas de Mama",
      "address": "Gujan-Mestras",
      "distance": null,
      "phone": "05 56 66 63 28",
      "website": null,
      "delivery": true
    },
    {
      "id": "kaiji",
      "name": "Kaiji Sushi",
      "address": "Gujan-Mestras",
      "distance": null,
      "phone": "05 56 83 91 47",
      "website": null,
      "delivery": true
    }
  ],
  "drink_chill": [
    {
      "id": "coorniche",
      "name": "Co(o)rniche",
      "address": "46 Av. Louis Gaume, La Teste-de-Buch",
      "distance": "13 km",
      "phone": "05 56 22 72 11",
      "website": "lacoorniche.com",
      "delivery": false
    },
    {
      "id": "bidart",
      "name": "Chez Bidart — Huîtres",
      "address": "Port de Meyran centre, Gujan-Mestras",
      "distance": "5 km",
      "phone": "06 49 79 64 22",
      "website": null,
      "delivery": false
    },
    {
      "id": "limon",
      "name": "Limon",
      "address": "62 Av. de la Plage, La Hume",
      "distance": "4 km",
      "phone": "06 23 26 21 73",
      "website": "limonrestaurant.fr",
      "delivery": false
    },
    {
      "id": "patisserie",
      "name": "La Patisserie de Ma Fille",
      "address": "Pl. des Marquises, Arcachon",
      "distance": "10 km",
      "phone": "05 54 31 01 02",
      "website": null,
      "delivery": false
    }
  ],
  "shopping": [
    {
      "id": "papilles",
      "name": "Les Papilles qui Frétillent",
      "address": "42 Cr de la République, Gujan-Mestras",
      "distance": "7 km",
      "hours": "Mar–Sam 9h30–12h30 et 14h30–20h",
      "phone": null
    },
    {
      "id": "leclerc",
      "name": "Centre Commercial Leclerc",
      "address": "1060 Av. de l'Europe, La Teste-de-Buch",
      "distance": "3 km",
      "hours": "Lun–Sam 9h–20h",
      "phone": null
    },
    {
      "id": "hyperu",
      "name": "Hyper U",
      "address": "Av. de Césarée, Gujan-Mestras",
      "distance": "5 km",
      "hours": "Tous les jours",
      "phone": null
    },
    {
      "id": "marche",
      "name": "Marché local",
      "address": "Rue des Halles, La Teste-de-Buch",
      "distance": "7 km",
      "hours": "Jeu, Sam, Dim 7h–13h",
      "phone": null
    }
  ],
  "activites": [
    {
      "id": "pilat",
      "name": "Dune du Pilat",
      "description": "Plus haute dune d'Europe (103,6 m), vue imprenable sur l'Atlantique et le Bassin d'Arcachon.",
      "distance": "20 min en voiture",
      "address": "Route de Biscarrosse, 33115 Pyla-sur-mer",
      "emoji": "🏜️"
    },
    {
      "id": "tchanquees",
      "name": "Cabanes Tchanquées",
      "description": "Deux cabanes sur pilotis sur l'Île aux Oiseaux, emblèmes du Bassin. Navette payante depuis Arcachon.",
      "distance": "25 min",
      "address": "Île aux Oiseaux, Arcachon",
      "emoji": "🛖"
    },
    {
      "id": "velo",
      "name": "Location de vélo",
      "description": "Rejoignez les plages océanes, la Dune du Pilat et le centre commercial à vélo.",
      "distance": "Sur place",
      "address": "Village de vacances Khelus",
      "emoji": "🚴"
    },
    {
      "id": "navigation",
      "name": "Navigation & Bateau",
      "description": "Excursions en bateau autour du Bassin d'Arcachon.",
      "distance": "7 km",
      "address": "68 Av. du Général Leclerc, La Teste-de-Buch",
      "emoji": "⛵"
    }
  ]
}
```

- [ ] **Step 4: Create sejour.json**

Create `src/data/sejour.json`:

```json
{
  "checkin": {
    "heure": "À partir de 15h",
    "acces": "Trouvez les clés dans une boîte à clés située à côté de la porte d'entrée. Le code vous sera envoyé par SMS la veille de votre arrivée.",
    "cle_info": "Utilisez la clé pour ouvrir la serrure. Utilisez le pass pour ouvrir le portail et la barrière.",
    "parking": "Stationnement disponible devant la maison (1–2 voitures). Parking supplémentaire à l'entrée du village."
  },
  "wifi": {
    "reseau": "Bbox-45PO85",
    "mdp": "oliviaairbnb"
  },
  "equipements": [
    { "categorie": "Couchage", "items": ["2× Lit simple 90×200 cm (draps non fournis)", "2× Lit double 140×200 cm (draps non fournis)", "Clic-clac 2 places (draps non fournis)", "Lit bébé 60×120 cm (sur demande)"] },
    { "categorie": "Cuisine", "items": ["Four & plaques", "Réfrigérateur + congélateur", "Micro-onde", "Lave-vaisselle", "Cafetière Dolce Gusto", "Couverts complets", "Table à dîner 6 personnes"] },
    { "categorie": "Électroménager", "items": ["Machine à laver", "Télévision", "WiFi"] }
  ],
  "regles": [
    "Pas de tabac à l'intérieur, ni d'animaux sans autorisation préalable.",
    "Respectez la propreté — gardez les espaces communs propres et rangez après vous.",
    "Minimisez le bruit et respectez la tranquillité des voisins.",
    "Pas d'invités supplémentaires sans autorisation (+15€/invité/nuit).",
    "N'utilisez pas d'appareils électriques dangereux ou non autorisés.",
    "Signalez immédiatement tout problème ou dommage survenu pendant votre séjour."
  ],
  "checkout": {
    "heure": "Avant 11h",
    "checklist": [
      "Rassemblez toutes vos affaires",
      "Éteignez lumières et appareils électriques",
      "Videz les poubelles (containers à l'entrée du village)",
      "Fermez toutes les portes et fenêtres",
      "Déposez les clés dans la boîte sécurisée",
      "Disposez le linge utilisé sur le sol"
    ]
  },
  "transports": {
    "velo": "Location disponible dans le village Khelus",
    "bus": "Lignes 2 et 6 — arrêt Parcs de loisirs (10 min à pied)",
    "gare": "Gare de La Hume — 15 min à pied (longer le village Khelus par le parc de la Chaineraie)",
    "aeroport": "Aéroport Bordeaux-Mérignac — 40 min en voiture (A63 direction Bordeaux)"
  },
  "urgences": {
    "samu": "15",
    "police": "17",
    "pompiers": "18",
    "gendarmerie": "05 57 52 74 30",
    "hopital": "05 57 52 90 00",
    "pharmacie": "05 56 66 15 23",
    "taxi": "AGM Taxi — 06 65 78 60 14"
  }
}
```

- [ ] **Step 5: Create histoire.json**

Create `src/data/histoire.json`:

```json
{
  "prenom": "Jonathan",
  "texte": "Cher(e) voyageur(se), je suis Jonathan. Je suis ravi de vous accueillir dans mon chalet au cœur du village de Khelus, à deux pas du Bassin d'Arcachon. Ce chalet est un lieu qui me tient à cœur, et je souhaite que votre séjour soit aussi agréable et mémorable que possible. N'hésitez pas à me contacter pour toute question.",
  "photo": "/images/jonathan.jpg",
  "telephone": "06 28 91 53 14",
  "email": "jmaurat33@gmail.com",
  "instagram": "@villa_chantaco_bassin_arcachon"
}
```

- [ ] **Step 6: Commit**

```bash
git add src/data/
git commit -m "feat: add all JSON content data files"
```

---

## Task 8: Home Page

**Files:**
- Modify: `src/pages/Home.jsx`
- Create: `src/pages/Home.css`

- [ ] **Step 1: Add placeholder hero image**

```bash
mkdir -p public/images
# Place a hero photo at public/images/hero.jpg
# For now, create a colored placeholder:
curl -o public/images/hero.jpg "https://picsum.photos/430/300?random=chalet" 2>/dev/null || echo "Add hero.jpg manually to public/images/"
```

Note: Replace `public/images/hero.jpg` with your actual chalet photo before deploying.

- [ ] **Step 2: Implement Home page**

Replace `src/pages/Home.jsx`:

```jsx
import { useState } from 'react'
import useGuestName from '../hooks/useGuestName'
import GuestNameModal from '../components/GuestNameModal'
import WeatherWidget from '../components/WeatherWidget'
import NavTile from '../components/NavTile'
import general from '../data/general.json'
import './Home.css'

const TILES = [
  { icon: '🏠', label: 'Votre séjour', to: '/sejour' },
  { icon: '📍', label: 'Nos adresses', to: '/adresses' },
  { icon: '⭐', label: 'Services à la carte', to: '/services' },
  { icon: '❤️', label: 'Notre histoire', to: '/histoire' },
]

export default function Home() {
  const { guestName, setGuestName } = useGuestName()
  const [showModal, setShowModal] = useState(!guestName)

  function handleSave(name) {
    setGuestName(name)
    setShowModal(false)
  }

  return (
    <div className="app-shell">
      {showModal && <GuestNameModal onSave={handleSave} />}

      <div className="home-hero" style={{ backgroundImage: `url(${general.hero_image})` }}>
        <div className="home-hero-overlay" />

        <div className="home-hero-top">
          <div className="home-lang-toggle">
            <span className="lang-active">FR</span>
            <span className="lang-inactive">EN</span>
          </div>
          <WeatherWidget />
        </div>

        <div className="home-hero-bottom">
          <p className="home-subtitle">BIENVENUE AU {general.chalet_name.toUpperCase()}</p>
          {guestName && <h1 className="home-guest-name">{guestName.toUpperCase()}</h1>}
        </div>
      </div>

      <div className="home-tiles">
        {TILES.map(tile => (
          <NavTile key={tile.to} icon={tile.icon} label={tile.label} to={tile.to} />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Create Home.css**

Create `src/pages/Home.css`:

```css
.home-hero {
  position: relative;
  height: 52vw;
  max-height: 240px;
  min-height: 180px;
  background-size: cover;
  background-position: center;
  background-color: var(--color-forest);
}

.home-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%);
}

.home-hero-top {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  z-index: 1;
}

.home-lang-toggle {
  display: flex;
  background: rgba(255,255,255,0.25);
  border-radius: 20px;
  padding: 3px;
  backdrop-filter: blur(4px);
  gap: 2px;
}

.lang-active {
  padding: 4px 12px;
  border-radius: 16px;
  background: white;
  color: var(--color-forest);
  font-size: 11px;
  font-weight: 700;
}

.lang-inactive {
  padding: 4px 12px;
  color: white;
  font-size: 11px;
  opacity: 0.85;
}

.home-hero-bottom {
  position: absolute;
  bottom: 18px;
  left: 0;
  right: 0;
  text-align: center;
  color: white;
  z-index: 1;
}

.home-subtitle {
  font-size: 9px;
  letter-spacing: 3px;
  opacity: 0.85;
  margin-bottom: 4px;
  font-weight: 400;
}

.home-guest-name {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 4px;
  font-family: var(--font-sans);
  text-shadow: 0 2px 6px rgba(0,0,0,0.3);
}

.home-tiles {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  padding: 16px;
}
```

- [ ] **Step 4: Verify in browser**

```bash
npm run dev
```

Expected: Hero image, FR/EN toggle, weather, guest name (modal on first load), 4 tiles

- [ ] **Step 5: Commit**

```bash
git add src/pages/Home.jsx src/pages/Home.css public/images/
git commit -m "feat: implement Home page with hero, guest name, weather, nav tiles"
```

---

## Task 9: ServiceCard + Services Page

**Files:**
- Create: `src/components/ServiceCard.jsx`
- Create: `src/components/ServiceCard.css`
- Modify: `src/pages/Services.jsx`
- Create: `src/pages/Services.css`
- Test: `src/components/ServiceCard.test.jsx`

- [ ] **Step 1: Write failing test**

Create `src/components/ServiceCard.test.jsx`:

```jsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import ServiceCard from './ServiceCard'

const service = {
  id: 'test',
  name: 'Plateau test',
  description: 'Description test',
  price: '30€',
  delivery: 'Livraison matin',
  persons: '2 pers.',
  badge: null,
  emoji: '🦪',
  image: null,
}

describe('ServiceCard', () => {
  it('renders service name and price', () => {
    render(<ServiceCard service={service} guestName="Sophie" whatsappNumber="33600000000" />)
    expect(screen.getByText('Plateau test')).toBeInTheDocument()
    expect(screen.getByText('30€')).toBeInTheDocument()
  })

  it('WhatsApp link contains guest name and service name', () => {
    render(<ServiceCard service={service} guestName="Sophie" whatsappNumber="33600000000" />)
    const link = screen.getByRole('link')
    expect(link.href).toContain('wa.me/33600000000')
    expect(link.href).toContain('Sophie')
    expect(link.href).toContain('Plateau%20test')
  })

  it('shows badge when provided', () => {
    render(<ServiceCard service={{ ...service, badge: 'LE PRÉFÉRÉ' }} guestName="Sophie" whatsappNumber="33600000000" />)
    expect(screen.getByText('LE PRÉFÉRÉ')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npx vitest run src/components/ServiceCard.test.jsx
```

Expected: FAIL — "Cannot find module './ServiceCard'"

- [ ] **Step 3: Implement ServiceCard**

Create `src/components/ServiceCard.jsx`:

```jsx
import './ServiceCard.css'

export default function ServiceCard({ service, guestName, whatsappNumber }) {
  const message = encodeURIComponent(
    `Bonjour Jonathan, je suis ${guestName} au Chalet Chantaco. Je souhaite commander : ${service.name}`
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`

  return (
    <div className="service-card">
      <div className="service-card-image">
        {service.image
          ? <img src={service.image} alt={service.name} />
          : <span className="service-card-emoji">{service.emoji}</span>
        }
        {service.badge && <span className="service-card-badge">{service.badge}</span>}
      </div>
      <div className="service-card-body">
        <h3 className="service-card-name">{service.name}</h3>
        <p className="service-card-desc">{service.description}</p>
        <div className="service-card-meta">
          {service.delivery && <span>⏱ {service.delivery}</span>}
          {service.persons && <span>👥 {service.persons}</span>}
        </div>
        <div className="service-card-footer">
          <span className="service-card-price">{service.price}</span>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="service-card-button"
          >
            💬 Demander
          </a>
        </div>
      </div>
    </div>
  )
}
```

Create `src/components/ServiceCard.css`:

```css
.service-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  margin-bottom: 16px;
}

.service-card-image {
  height: 160px;
  background: linear-gradient(135deg, var(--color-forest) 0%, #4a7a45 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.service-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.service-card-emoji {
  font-size: 60px;
}

.service-card-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--color-terracotta);
  color: white;
  font-size: 9px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 10px;
  letter-spacing: 0.5px;
}

.service-card-body {
  padding: 16px;
}

.service-card-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 6px;
}

.service-card-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin-bottom: 10px;
}

.service-card-meta {
  display: flex;
  gap: 12px;
  font-size: 11px;
  color: var(--color-text-muted);
  margin-bottom: 14px;
}

.service-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.service-card-price {
  font-size: 20px;
  font-weight: 700;
  color: var(--color-terracotta);
}

.service-card-button {
  display: inline-block;
  background: var(--color-whatsapp);
  color: white;
  padding: 10px 18px;
  border-radius: var(--radius-button);
  font-size: 13px;
  font-weight: 600;
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npx vitest run src/components/ServiceCard.test.jsx
```

Expected: 3 tests PASS

- [ ] **Step 5: Implement Services page**

Replace `src/pages/Services.jsx`:

```jsx
import BackButton from '../components/BackButton'
import ServiceCard from '../components/ServiceCard'
import useGuestName from '../hooks/useGuestName'
import services from '../data/services.json'
import general from '../data/general.json'
import './Services.css'

export default function Services() {
  const { guestName } = useGuestName()

  return (
    <div className="app-shell">
      <div className="page-hero services-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Services à la carte</h1>
        </div>
      </div>
      <div className="services-list">
        {services.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            guestName={guestName || 'Invité'}
            whatsappNumber={general.whatsapp_number}
          />
        ))}
      </div>
    </div>
  )
}
```

Create `src/pages/Services.css`:

```css
.services-hero {
  background-color: var(--color-terracotta);
}

.services-list {
  padding: 16px;
}
```

- [ ] **Step 6: Add shared page styles to global.css**

Append to `src/styles/global.css`:

```css
.page-hero {
  position: relative;
  height: 140px;
  background-size: cover;
  background-position: center;
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.35);
}

.page-hero-top {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1;
}

.page-hero-bottom {
  position: absolute;
  bottom: 16px;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 1;
}

.page-title {
  font-family: var(--font-serif);
  font-size: 22px;
  color: white;
  font-weight: bold;
}
```

- [ ] **Step 7: Commit**

```bash
git add src/components/ServiceCard.jsx src/components/ServiceCard.css src/components/ServiceCard.test.jsx src/pages/Services.jsx src/pages/Services.css src/styles/global.css
git commit -m "feat: add ServiceCard component and Services page with WhatsApp links"
```

---

## Task 10: AddressCard + Adresses Page

**Files:**
- Create: `src/components/AddressCard.jsx`
- Create: `src/components/AddressCard.css`
- Modify: `src/pages/Adresses.jsx`
- Create: `src/pages/Adresses.css`

- [ ] **Step 1: Implement AddressCard**

Create `src/components/AddressCard.jsx`:

```jsx
import './AddressCard.css'

export default function AddressCard({ item }) {
  return (
    <div className="address-card">
      {item.emoji && <span className="address-card-emoji">{item.emoji}</span>}
      <div className="address-card-content">
        <h3 className="address-card-name">{item.name}</h3>
        {item.address && <p className="address-card-address">📍 {item.address}</p>}
        {item.distance && <p className="address-card-distance">🗺️ {item.distance}</p>}
        {item.hours && <p className="address-card-hours">🕐 {item.hours}</p>}
        {item.description && <p className="address-card-desc">{item.description}</p>}
        <div className="address-card-actions">
          {item.phone && (
            <a href={`tel:${item.phone.replace(/\s/g, '')}`} className="address-card-link">
              📞 {item.phone}
            </a>
          )}
          {item.website && (
            <a href={`https://${item.website}`} target="_blank" rel="noopener noreferrer" className="address-card-link">
              🌐 {item.website}
            </a>
          )}
          {item.delivery && <span className="address-card-tag">🛵 Livraison</span>}
        </div>
      </div>
    </div>
  )
}
```

Create `src/components/AddressCard.css`:

```css
.address-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 14px;
  box-shadow: var(--shadow-card);
  margin-bottom: 10px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
}

.address-card-emoji {
  font-size: 28px;
  flex-shrink: 0;
}

.address-card-content {
  flex: 1;
}

.address-card-name {
  font-size: 15px;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 4px;
}

.address-card-address,
.address-card-distance,
.address-card-hours,
.address-card-desc {
  font-size: 12px;
  color: var(--color-text-muted);
  margin-bottom: 3px;
  line-height: 1.4;
}

.address-card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.address-card-link {
  font-size: 11px;
  color: var(--color-terracotta);
  font-weight: 600;
}

.address-card-tag {
  font-size: 11px;
  background: #e8f5e9;
  color: #2e7d32;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 600;
}
```

- [ ] **Step 2: Implement Adresses page**

Replace `src/pages/Adresses.jsx`:

```jsx
import { useState } from 'react'
import BackButton from '../components/BackButton'
import AddressCard from '../components/AddressCard'
import adresses from '../data/adresses.json'
import './Adresses.css'

const CATEGORIES = [
  { key: 'restaurants', label: '🍽️ Restaurants' },
  { key: 'drink_chill', label: '🥂 Drink & Chill' },
  { key: 'shopping', label: '🛒 Shopping' },
  { key: 'activites', label: '🏖️ Activités' },
]

export default function Adresses() {
  const [activeTab, setActiveTab] = useState('restaurants')

  return (
    <div className="app-shell">
      <div className="page-hero adresses-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Nos adresses</h1>
        </div>
      </div>

      <div className="adresses-tabs">
        {CATEGORIES.map(cat => (
          <button
            key={cat.key}
            className={`adresses-tab ${activeTab === cat.key ? 'active' : ''}`}
            onClick={() => setActiveTab(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="adresses-list">
        {adresses[activeTab].map(item => (
          <AddressCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  )
}
```

Create `src/pages/Adresses.css`:

```css
.adresses-hero {
  background-color: var(--color-forest);
}

.adresses-tabs {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.adresses-tabs::-webkit-scrollbar {
  display: none;
}

.adresses-tab {
  flex-shrink: 0;
  padding: 8px 14px;
  border-radius: var(--radius-button);
  font-size: 12px;
  font-weight: 600;
  background: white;
  color: var(--color-text-muted);
  box-shadow: var(--shadow-card);
  white-space: nowrap;
}

.adresses-tab.active {
  background: var(--color-terracotta);
  color: white;
}

.adresses-list {
  padding: 8px 16px 24px;
}
```

- [ ] **Step 3: Commit**

```bash
git add src/components/AddressCard.jsx src/components/AddressCard.css src/pages/Adresses.jsx src/pages/Adresses.css
git commit -m "feat: add AddressCard component and Adresses page with category tabs"
```

---

## Task 11: Sejour Page

**Files:**
- Modify: `src/pages/Sejour.jsx`
- Create: `src/pages/Sejour.css`

- [ ] **Step 1: Implement Sejour page**

Replace `src/pages/Sejour.jsx`:

```jsx
import { useState } from 'react'
import BackButton from '../components/BackButton'
import sejour from '../data/sejour.json'
import './Sejour.css'

function Accordion({ title, icon, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`accordion ${open ? 'open' : ''}`}>
      <button className="accordion-header" onClick={() => setOpen(!open)}>
        <span>{icon} {title}</span>
        <span className="accordion-chevron">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  )
}

export default function Sejour() {
  return (
    <div className="app-shell">
      <div className="page-hero sejour-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Votre séjour</h1>
        </div>
      </div>

      <div className="sejour-content">

        <Accordion title="Check-in" icon="🔑">
          <p className="sejour-text"><strong>Arrivée :</strong> {sejour.checkin.heure}</p>
          <p className="sejour-text">{sejour.checkin.acces}</p>
          <p className="sejour-text">{sejour.checkin.cle_info}</p>
          <p className="sejour-text">🚗 {sejour.checkin.parking}</p>
        </Accordion>

        <Accordion title="WiFi" icon="📶">
          <div className="wifi-box">
            <div className="wifi-row">
              <span className="wifi-label">Réseau</span>
              <span className="wifi-value">{sejour.wifi.reseau}</span>
            </div>
            <div className="wifi-row">
              <span className="wifi-label">Mot de passe</span>
              <span className="wifi-value wifi-password">{sejour.wifi.mdp}</span>
            </div>
          </div>
        </Accordion>

        <Accordion title="Équipements" icon="🛋️">
          {sejour.equipements.map(cat => (
            <div key={cat.categorie} className="equip-category">
              <h4 className="equip-category-title">{cat.categorie}</h4>
              <ul className="equip-list">
                {cat.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </Accordion>

        <Accordion title="Règles" icon="📋">
          <ol className="rules-list">
            {sejour.regles.map((rule, i) => (
              <li key={i}>{rule}</li>
            ))}
          </ol>
        </Accordion>

        <Accordion title="Check-out" icon="🚪">
          <p className="sejour-text"><strong>Départ :</strong> {sejour.checkout.heure}</p>
          <ul className="checkout-list">
            {sejour.checkout.checklist.map((item, i) => (
              <li key={i}>☐ {item}</li>
            ))}
          </ul>
        </Accordion>

        <Accordion title="Transports" icon="🚌">
          <p className="sejour-text">🚴 {sejour.transports.velo}</p>
          <p className="sejour-text">🚌 {sejour.transports.bus}</p>
          <p className="sejour-text">🚆 {sejour.transports.gare}</p>
          <p className="sejour-text">✈️ {sejour.transports.aeroport}</p>
        </Accordion>

        <Accordion title="Urgences" icon="🚨">
          <div className="urgences-grid">
            <div className="urgence-item"><span className="urgence-num">15</span><span>SAMU</span></div>
            <div className="urgence-item"><span className="urgence-num">17</span><span>Police</span></div>
            <div className="urgence-item"><span className="urgence-num">18</span><span>Pompiers</span></div>
          </div>
          <p className="sejour-text">🏥 Hôpital : {sejour.urgences.hopital}</p>
          <p className="sejour-text">💊 Pharmacie : {sejour.urgences.pharmacie}</p>
          <p className="sejour-text">🚖 {sejour.urgences.taxi}</p>
        </Accordion>

      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create Sejour.css**

Create `src/pages/Sejour.css`:

```css
.sejour-hero {
  background-color: #4a6741;
}

.sejour-content {
  padding: 12px 16px 32px;
}

.accordion {
  background: var(--color-card);
  border-radius: var(--radius-card);
  margin-bottom: 10px;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

.accordion-header {
  width: 100%;
  padding: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text);
  background: none;
  text-align: left;
}

.accordion-chevron {
  font-size: 10px;
  color: var(--color-text-muted);
}

.accordion-body {
  padding: 0 16px 16px;
  border-top: 1px solid var(--color-border);
}

.sejour-text {
  font-size: 13px;
  color: var(--color-text);
  line-height: 1.6;
  margin-top: 10px;
}

.wifi-box {
  margin-top: 10px;
  background: var(--color-sand);
  border-radius: 12px;
  padding: 12px;
}

.wifi-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 4px 0;
}

.wifi-label {
  font-size: 12px;
  color: var(--color-text-muted);
}

.wifi-value {
  font-size: 14px;
  font-weight: 600;
}

.wifi-password {
  font-family: monospace;
  color: var(--color-terracotta);
}

.equip-category {
  margin-top: 12px;
}

.equip-category-title {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-text-muted);
  margin-bottom: 6px;
}

.equip-list {
  list-style: none;
}

.equip-list li {
  font-size: 13px;
  color: var(--color-text);
  padding: 3px 0;
  padding-left: 12px;
  position: relative;
}

.equip-list li::before {
  content: '–';
  position: absolute;
  left: 0;
  color: var(--color-text-muted);
}

.rules-list {
  margin-top: 10px;
  padding-left: 18px;
}

.rules-list li {
  font-size: 13px;
  color: var(--color-text);
  line-height: 1.5;
  margin-bottom: 6px;
}

.checkout-list {
  list-style: none;
  margin-top: 10px;
}

.checkout-list li {
  font-size: 13px;
  color: var(--color-text);
  padding: 5px 0;
  border-bottom: 1px solid var(--color-border);
}

.urgences-grid {
  display: flex;
  gap: 12px;
  margin-top: 12px;
  margin-bottom: 12px;
}

.urgence-item {
  flex: 1;
  background: #fff3f0;
  border-radius: 12px;
  padding: 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.urgence-num {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-terracotta);
}

.urgence-item span:last-child {
  font-size: 11px;
  color: var(--color-text-muted);
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Sejour.jsx src/pages/Sejour.css
git commit -m "feat: implement Sejour page with accordion sections"
```

---

## Task 12: Histoire Page

**Files:**
- Modify: `src/pages/Histoire.jsx`
- Create: `src/pages/Histoire.css`

- [ ] **Step 1: Implement Histoire page**

Replace `src/pages/Histoire.jsx`:

```jsx
import BackButton from '../components/BackButton'
import histoire from '../data/histoire.json'
import './Histoire.css'

export default function Histoire() {
  return (
    <div className="app-shell">
      <div className="page-hero histoire-hero">
        <div className="page-hero-overlay" />
        <div className="page-hero-top">
          <BackButton />
        </div>
        <div className="page-hero-bottom">
          <h1 className="page-title">Notre histoire</h1>
        </div>
      </div>

      <div className="histoire-content">
        <div className="histoire-photo-wrapper">
          <img
            src={histoire.photo}
            alt={histoire.prenom}
            className="histoire-photo"
            onError={e => { e.target.style.display = 'none' }}
          />
        </div>

        <h2 className="histoire-name">{histoire.prenom}</h2>
        <p className="histoire-text">{histoire.texte}</p>

        <div className="histoire-contact">
          <a href={`tel:${histoire.telephone.replace(/\s/g, '')}`} className="histoire-contact-item">
            📞 {histoire.telephone}
          </a>
          <a href={`mailto:${histoire.email}`} className="histoire-contact-item">
            ✉️ {histoire.email}
          </a>
          <span className="histoire-contact-item">
            📸 {histoire.instagram}
          </span>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Create Histoire.css**

Create `src/pages/Histoire.css`:

```css
.histoire-hero {
  background-color: #5a3a1a;
}

.histoire-content {
  padding: 24px 16px 40px;
  text-align: center;
}

.histoire-photo-wrapper {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 16px;
  border: 3px solid var(--color-terracotta);
  background: var(--color-border);
}

.histoire-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.histoire-name {
  font-family: var(--font-serif);
  font-size: 24px;
  color: var(--color-terracotta);
  margin-bottom: 16px;
}

.histoire-text {
  font-size: 14px;
  color: var(--color-text);
  line-height: 1.7;
  margin-bottom: 28px;
  text-align: left;
}

.histoire-contact {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: var(--color-card);
  border-radius: var(--radius-card);
  padding: 16px;
  box-shadow: var(--shadow-card);
  text-align: left;
}

.histoire-contact-item {
  font-size: 14px;
  color: var(--color-text);
  display: block;
}

.histoire-contact-item:is(a) {
  color: var(--color-terracotta);
}
```

- [ ] **Step 3: Commit**

```bash
git add src/pages/Histoire.jsx src/pages/Histoire.css
git commit -m "feat: implement Histoire page with contact info"
```

---

## Task 13: Decap CMS Admin

**Files:**
- Create: `public/admin/index.html`
- Create: `public/admin/config.yml`

- [ ] **Step 1: Create admin entry point**

Create `public/admin/index.html`:

```html
<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Admin — Chalet Chantaco</title>
</head>
<body>
  <script src="https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js"></script>
</body>
</html>
```

- [ ] **Step 2: Create CMS config**

Create `public/admin/config.yml`:

```yaml
backend:
  name: git-gateway
  branch: main

media_folder: public/images
public_folder: /images

locale: fr

collections:
  - name: general
    label: Général
    files:
      - name: general
        label: Infos générales
        file: src/data/general.json
        format: json
        fields:
          - { label: Nom du chalet, name: chalet_name, widget: string }
          - { label: Adresse, name: address, widget: string }
          - { label: Numéro WhatsApp (sans +, ex 33628915314), name: whatsapp_number, widget: string }
          - { label: Photo principale (hero), name: hero_image, widget: image }

  - name: histoire
    label: Notre histoire
    files:
      - name: histoire
        label: Notre histoire
        file: src/data/histoire.json
        format: json
        fields:
          - { label: Prénom, name: prenom, widget: string }
          - { label: Votre texte, name: texte, widget: text }
          - { label: Photo, name: photo, widget: image }
          - { label: Téléphone, name: telephone, widget: string }
          - { label: Email, name: email, widget: string }
          - { label: Instagram, name: instagram, widget: string }

  - name: services
    label: Services à la carte
    folder: src/data/services
    format: json
    create: true
    slug: "{{slug}}"
    label_singular: Service
    fields:
      - { label: ID (sans espaces, ex huitres), name: id, widget: string }
      - { label: Nom du service, name: name, widget: string }
      - { label: Description, name: description, widget: text }
      - { label: Prix (ex 35€), name: price, widget: string }
      - { label: Délai livraison (ex Livraison matin), name: delivery, widget: string, required: false }
      - { label: Nombre de personnes (ex 2-4 pers.), name: persons, widget: string, required: false }
      - { label: Badge (ex LE PRÉFÉRÉ, laisser vide si aucun), name: badge, widget: string, required: false }
      - { label: Émoji (si pas de photo), name: emoji, widget: string }
      - { label: Photo, name: image, widget: image, required: false }

  - name: sejour
    label: Votre séjour
    files:
      - name: sejour
        label: Infos séjour
        file: src/data/sejour.json
        format: json
        fields:
          - label: Check-in
            name: checkin
            widget: object
            fields:
              - { label: Heure d'arrivée, name: heure, widget: string }
              - { label: Accès (boîte à clés), name: acces, widget: text }
              - { label: Info clé/pass, name: cle_info, widget: string }
              - { label: Parking, name: parking, widget: string }
          - label: WiFi
            name: wifi
            widget: object
            fields:
              - { label: Nom du réseau, name: reseau, widget: string }
              - { label: Mot de passe, name: mdp, widget: string }
          - label: Règles
            name: regles
            widget: list
            field: { label: Règle, name: rule, widget: string }
          - label: Check-out
            name: checkout
            widget: object
            fields:
              - { label: Heure de départ, name: heure, widget: string }
              - label: Checklist départ
                name: checklist
                widget: list
                field: { label: Étape, name: item, widget: string }
```

Note: For the `sejour.json` rules list, update `Sejour.jsx` to read `sejour.regles` as an array of strings (current) OR as an array of objects `{ rule: "..." }` depending on CMS output. Current implementation assumes array of strings — keep as-is.

- [ ] **Step 3: Commit**

```bash
git add public/admin/
git commit -m "feat: add Decap CMS admin panel config"
```

---

## Task 14: PWA Manifest + Netlify Config

**Files:**
- Create: `public/manifest.json`
- Modify: `index.html`
- Create: `netlify.toml`

- [ ] **Step 1: Create PWA manifest**

Create `public/manifest.json`:

```json
{
  "name": "Chalet Chantaco",
  "short_name": "Chantaco",
  "description": "Guide d'accueil — Chalet Chantaco, Gujan-Mestras",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#f5efe8",
  "theme_color": "#2d4a2a",
  "icons": [
    {
      "src": "/images/icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/images/icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

- [ ] **Step 2: Update index.html**

Replace `index.html`:

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#2d4a2a" />
    <meta name="description" content="Guide d'accueil — Chalet Chantaco, Gujan-Mestras" />
    <link rel="manifest" href="/manifest.json" />
    <link rel="apple-touch-icon" href="/images/icon-192.png" />
    <title>Chalet Chantaco</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 3: Create netlify.toml**

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

- [ ] **Step 4: Commit**

```bash
git add public/manifest.json index.html netlify.toml
git commit -m "feat: add PWA manifest and Netlify config"
```

---

## Task 15: Run All Tests + Final Check

- [ ] **Step 1: Run full test suite**

```bash
npx vitest run
```

Expected: All tests PASS (useGuestName: 3, GuestNameModal: 3, useWeather: 2, ServiceCard: 3 = 11 tests)

- [ ] **Step 2: Build for production**

```bash
npm run build
```

Expected: `dist/` folder created, no errors

- [ ] **Step 3: Preview production build**

```bash
npm run preview
```

Open http://localhost:4173 — verify all pages work, tiles navigate correctly, accordion opens/closes

- [ ] **Step 4: Add placeholder PWA icons**

```bash
# Create simple placeholder icons (replace with real ones later)
cp public/images/hero.jpg public/images/icon-192.png 2>/dev/null || echo "Add icon-192.png and icon-512.png to public/images/"
```

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: complete Chalet Chantaco guest app v1"
```

---

## Task 16: Deploy to Netlify

- [ ] **Step 1: Create GitHub repository**

Go to https://github.com/new  
Name: `chalet-chantaco`  
Visibility: Private  
Click "Create repository"

- [ ] **Step 2: Push to GitHub**

```bash
git remote add origin https://github.com/jmaurat33/chalet-chantaco.git
git branch -M main
git push -u origin main
```

- [ ] **Step 3: Connect Netlify**

1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Choose GitHub → select `chalet-chantaco`
4. Build settings auto-detected from `netlify.toml`
5. Click "Deploy site"

Expected: Site deploys at `https://random-name.netlify.app`

- [ ] **Step 4: Rename site**

In Netlify dashboard → Site configuration → Change site name → `chalet-chantaco`  
New URL: `https://chalet-chantaco.netlify.app`

- [ ] **Step 5: Activate Netlify Identity**

In Netlify dashboard → Identity → Enable Identity  
Set registration: Invite only

- [ ] **Step 6: Activate Git Gateway**

In Netlify dashboard → Identity → Services → Enable Git Gateway

- [ ] **Step 7: Invite yourself as admin**

In Netlify → Identity → Invite users → enter your email  
Click the invite link in your email → set your password

- [ ] **Step 8: Test admin panel**

Navigate to `https://chalet-chantaco.netlify.app/admin`  
Log in with your email/password  
Edit a service → save → verify Netlify triggers a new deploy (2-3 min)

---

## Task 17: Add Your Real Photos

- [ ] **Step 1: Replace hero image**

Copy your chalet photo to `public/images/hero.jpg`  
```bash
# Example: copy from Downloads
cp ~/Downloads/photo-chalet.jpg /Users/jonathanmaurat/Projects/chalet-chantaco/public/images/hero.jpg
```

- [ ] **Step 2: Add your photo**

```bash
cp ~/Downloads/photo-jonathan.jpg /Users/jonathanmaurat/Projects/chalet-chantaco/public/images/jonathan.jpg
```

- [ ] **Step 3: Update histoire.json**

Edit `src/data/histoire.json` — set `"photo": "/images/jonathan.jpg"`

- [ ] **Step 4: Push and verify**

```bash
git add public/images/ src/data/histoire.json
git commit -m "feat: add real photos"
git push
```

Wait 2-3 min for Netlify to deploy, then check the live URL.

---

## Post-deployment

**Share with guests:** Send the URL `https://chalet-chantaco.netlify.app` via WhatsApp/SMS before their arrival.

**To update content:** Go to `https://chalet-chantaco.netlify.app/admin`, log in, edit anything. Changes go live in ~2 min.

**To add EN version later:** Add `i18next` + `react-i18next`, duplicate all JSON files with `-en` suffix, wire the FR/EN toggle on Home page.
