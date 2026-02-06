---
name: Vault-Tec Terminal Architecture
overview: Complete technical architecture for a Fallout-themed terminal emulator built with Vite, React, TypeScript, and Tailwind CSS featuring hybrid CLI/GUI interface, CRT effects, and modular command system.
todos:
  - id: phase1-setup
    content: Initialize Vite project with React, TypeScript, Tailwind CSS, and all dependencies
    status: pending
  - id: phase1-design
    content: Set up design system with CSS variables, Tailwind config, and CRT effects
    status: pending
  - id: phase1-layout
    content: Create TerminalLayout component with frame, scanlines, and glow effects
    status: pending
  - id: phase1-types
    content: Define TypeScript interfaces for User, Vault, Dweller, Command, and CommandOutput
    status: pending
  - id: phase2-registry
    content: Build command registry system with Command interface and registration pattern
    status: pending
  - id: phase2-input
    content: Implement CommandLine component with input handling and prompt
    status: pending
  - id: phase2-output
    content: Create OutputDisplay component with typing effect and history rendering
    status: pending
  - id: phase2-commands
    content: "Implement basic commands: help, clear, vault-list, whoami"
    status: pending
  - id: phase3-mockdata
    content: Create mock JSON files for users, vaults, dwellers, and logs
    status: pending
  - id: phase3-api
    content: Build API client with fetch wrapper and error handling
    status: pending
  - id: phase3-reactquery
    content: Set up React Query with hooks for vaults, dwellers, and logs
    status: pending
  - id: phase3-datacommands
    content: "Implement data commands: vault-status, vault-residents, dweller-search"
    status: pending
  - id: phase4-vaulttable
    content: Build VaultTable component with Fallout-themed styling
    status: pending
  - id: phase4-dwellercard
    content: Create DwellerCard component with SPECIAL stats display
    status: pending
  - id: phase4-charts
    content: Add data visualizations for vault statistics
    status: pending
  - id: phase5-auth
    content: Build login screen with fake authentication
    status: pending
  - id: phase5-boot
    content: Create boot sequence with Please Stand By screen
    status: pending
  - id: phase5-sound
    content: Implement sound manager and add audio effects
    status: pending
  - id: phase5-shortcuts
    content: "Add keyboard shortcuts: command history, autocomplete, CTRL+C/L"
    status: pending
  - id: phase5-polish
    content: "Final polish: responsive design, performance optimization, README"
    status: pending
isProject: false
---

# Vault-Tec Terminal - Complete Architecture

## Project Overview

A Fallout-themed terminal emulator that combines CLI aesthetics with modern UI components. Built as a portfolio piece to demonstrate frontend architecture, state management, and visual design skills.

**Tech Stack:** Vite + React 18 + TypeScript + Tailwind CSS + Redux Toolkit + React Query

---

## Design System

### Color Palette (CSS Variables)

```css
:root {
  /* Base colors */
  --color-crt-bg: #0d1117;
  --color-crt-screen: #001500;

  /* Terminal phosphor green */
  --color-terminal-main: #1aff80;
  --color-terminal-dim: #008f11;
  --color-terminal-bright: #ccffcc;

  /* States */
  --color-alert: #ff3333;
  --color-warning: #ffcc00;
  --color-success: #1aff80;

  /* Typography */
  --font-terminal: "VT323", monospace;
  --font-mono: "Courier New", monospace;
}
```

### Visual Effects

**Text Glow:**

```css
.text-glow {
  text-shadow:
    0 0 5px var(--color-terminal-dim),
    0 0 10px var(--color-terminal-dim);
}
```

**Scanlines (CRT effect):**

```css
.scanlines {
  background: linear-gradient(
    to bottom,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0) 50%,
    rgba(0, 0, 0, 0.2) 50%,
    rgba(0, 0, 0, 0.2)
  );
  background-size: 100% 4px;
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 50;
}
```

**CRT Flicker:**

```css
@keyframes flicker {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.97;
  }
}

.crt-flicker {
  animation: flicker 0.15s infinite;
}
```

### Tailwind Configuration

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      colors: {
        crt: {
          bg: "#0d1117",
          screen: "#001500",
        },
        terminal: {
          main: "#1aff80",
          dim: "#008f11",
          bright: "#ccffcc",
        },
        alert: "#ff3333",
        warning: "#ffcc00",
      },
      fontFamily: {
        terminal: ["VT323", "monospace"],
        mono: ["Courier New", "monospace"],
      },
    },
  },
};
```

---

## Project Structure

```
vault-tec-terminal/
├── public/
│   ├── data/                          # Mock database (JSON files)
│   │   ├── users.json                 # Fake auth users
│   │   ├── vaults.json                # Vault registry
│   │   ├── dwellers.json              # Vault residents
│   │   └── logs.json                  # Overseer logs
│   ├── sounds/                        # Audio effects
│   │   ├── keypress.mp3
│   │   ├── boot.mp3
│   │   └── error.mp3
│   └── fonts/                         # Custom fonts (if needed)
│
├── src/
│   ├── app/                           # Application core
│   │   ├── store.ts                   # Redux store configuration
│   │   ├── router.tsx                 # React Router setup (optional)
│   │   └── slices/                    # Redux slices
│   │       ├── authSlice.ts           # Authentication state
│   │       ├── terminalSlice.ts       # Terminal state (history, output)
│   │       ├── vaultSlice.ts          # Vault data cache
│   │       └── uiSlice.ts             # UI state (loading, modals)
│   │
│   ├── assets/                        # Static assets
│   │   ├── logo.svg
│   │   └── vault-boy.svg
│   │
│   ├── features/                      # Feature modules
│   │   │
│   │   ├── auth/                      # Authentication
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   └── types.ts
│   │   │
│   │   ├── os-loader/                 # Boot sequence
│   │   │   ├── LoaderScreen.tsx       # "Please Stand By"
│   │   │   ├── BootSequence.tsx       # System initialization
│   │   │   └── animations.ts
│   │   │
│   │   ├── terminal/                  # Core terminal system
│   │   │   ├── TerminalLayout.tsx     # Main container + CRT effects
│   │   │   ├── CommandLine.tsx        # Input field with prompt
│   │   │   ├── OutputDisplay.tsx      # Command output renderer
│   │   │   ├── TerminalHeader.tsx     # Status bar
│   │   │   │
│   │   │   ├── commands/              # Command system
│   │   │   │   ├── registry.ts        # Command registry pattern
│   │   │   │   ├── types.ts           # Command interfaces
│   │   │   │   ├── vault/             # Vault commands
│   │   │   │   │   ├── list.ts        # vault-list
│   │   │   │   │   ├── status.ts      # vault-status <id>
│   │   │   │   │   └── residents.ts   # vault-residents <id>
│   │   │   │   ├── system/            # System commands
│   │   │   │   │   ├── help.ts        # help
│   │   │   │   │   ├── clear.ts       # clear
│   │   │   │   │   ├── exit.ts        # exit
│   │   │   │   │   └── whoami.ts      # whoami
│   │   │   │   └── dweller/           # Dweller commands
│   │   │   │       ├── search.ts      # dweller-search <name>
│   │   │   │       └── stats.ts       # dweller-stats <id>
│   │   │   │
│   │   │   ├── hooks/                 # Terminal hooks
│   │   │   │   ├── useCommandParser.ts
│   │   │   │   ├── useCommandHistory.ts
│   │   │   │   ├── useAutocomplete.ts
│   │   │   │   └── useKeyboardShortcuts.ts
│   │   │   │
│   │   │   └── utils/
│   │   │       ├── parser.ts          # Command parsing logic
│   │   │       └── formatter.ts       # Output formatting
│   │   │
│   │   └── data-view/                 # Hybrid UI components
│   │       ├── VaultTable.tsx         # Table view for vaults
│   │       ├── VaultCard.tsx          # Card view for vault details
│   │       ├── DwellerCard.tsx        # Dweller profile card
│   │       ├── StatsChart.tsx         # Charts (Chart.js or Recharts)
│   │       └── LogViewer.tsx          # Overseer log display
│   │
│   ├── shared/                        # Shared utilities
│   │   │
│   │   ├── api/                       # Data layer
│   │   │   ├── client.ts              # Fetch wrapper with error handling
│   │   │   ├── endpoints.ts           # API endpoint constants
│   │   │   ├── types.ts               # Data type definitions
│   │   │   └── hooks/                 # React Query hooks
│   │   │       ├── useVaults.ts
│   │   │       ├── useDwellers.ts
│   │   │       └── useLogs.ts
│   │   │
│   │   ├── ui/                        # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Frame.tsx              # Terminal frame/border
│   │   │   ├── TypingText.tsx         # Typewriter effect
│   │   │   ├── LoadingSpinner.tsx
│   │   │   └── Modal.tsx
│   │   │
│   │   └── utils/                     # Utility functions
│   │       ├── formatters.ts          # Date, number formatting
│   │       ├── sound.ts               # Sound effect manager
│   │       ├── storage.ts             # LocalStorage wrapper
│   │       └── constants.ts           # App constants
│   │
│   ├── styles/                        # Global styles
│   │   ├── index.css                  # Main stylesheet
│   │   ├── effects.css                # CRT effects
│   │   └── animations.css             # Keyframe animations
│   │
│   ├── App.tsx                        # Root component
│   ├── main.tsx                       # Entry point
│   └── vite-env.d.ts                  # Vite types
│
├── .env.example                       # Environment variables template
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

---

## Architecture Layers

### 1. Presentation Layer

**Components:**

- `TerminalLayout.tsx` - Main container with CRT effects
- `CommandLine.tsx` - Input handling
- `OutputDisplay.tsx` - Output rendering
- `DataViews/*` - Hybrid UI components

**Responsibilities:**

- Render UI
- Handle user interactions
- Display data from state
- Apply visual effects

---

### 2. Business Logic Layer

**Command System:**

```typescript
// src/features/terminal/commands/types.ts
export interface Command {
  name: string;
  description: string;
  usage: string;
  aliases?: string[];
  execute: (args: string[], context: CommandContext) => Promise<CommandOutput>;
}

export interface CommandContext {
  user: User | null;
  dispatch: AppDispatch;
  queryClient: QueryClient;
}

export interface CommandOutput {
  type: "text" | "component" | "error";
  content: string | React.ReactNode;
  timestamp: Date;
}
```

**Command Registry Pattern:**

```typescript
// src/features/terminal/commands/registry.ts
class CommandRegistry {
  private commands: Map<string, Command> = new Map();

  register(command: Command): void {
    this.commands.set(command.name, command);
    command.aliases?.forEach((alias) => {
      this.commands.set(alias, command);
    });
  }

  get(name: string): Command | undefined {
    return this.commands.get(name);
  }

  getAll(): Command[] {
    return Array.from(new Set(this.commands.values()));
  }
}

export const commandRegistry = new CommandRegistry();
```

**State Management (Redux Toolkit):**

```typescript
// src/app/slices/terminalSlice.ts
interface TerminalState {
  history: CommandOutput[];
  commandHistory: string[];
  currentInput: string;
  isProcessing: boolean;
}

// src/app/slices/authSlice.ts
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  sessionStart: Date | null;
}

// src/app/slices/vaultSlice.ts
interface VaultState {
  selectedVault: Vault | null;
  vaults: Vault[];
  dwellers: Dweller[];
}
```

---

### 3. Data Layer

**API Client:**

```typescript
// src/shared/api/client.ts
export class ApiClient {
  private baseUrl = "/data";

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseUrl}/${endpoint}`);
    if (!response.ok) throw new Error(`API Error: ${response.status}`);
    return response.json();
  }
}

export const apiClient = new ApiClient();
```

**React Query Hooks:**

```typescript
// src/shared/api/hooks/useVaults.ts
export const useVaults = () => {
  return useQuery({
    queryKey: ["vaults"],
    queryFn: () => apiClient.get<Vault[]>("vaults.json"),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
```

**Data Types:**

```typescript
// src/shared/api/types.ts
export interface User {
  id: string;
  username: string;
  role: "overseer" | "admin" | "viewer";
  clearanceLevel: number;
}

export interface Vault {
  id: string;
  number: number;
  name: string;
  location: string;
  status: "operational" | "sealed" | "compromised";
  population: number;
  experiment: string;
  overseer: string;
}

export interface Dweller {
  id: string;
  vaultId: string;
  name: string;
  age: number;
  role: string;
  special: {
    strength: number;
    perception: number;
    endurance: number;
    charisma: number;
    intelligence: number;
    agility: number;
    luck: number;
  };
  health: number;
  happiness: number;
}

export interface Log {
  id: string;
  vaultId: string;
  timestamp: Date;
  author: string;
  content: string;
  classification: "public" | "restricted" | "classified";
}
```

---

## Key Features & Implementation

### 1. Command System

**Example Command Implementation:**

```typescript
// src/features/terminal/commands/vault/list.ts
export const vaultListCommand: Command = {
  name: 'vault-list',
  description: 'List all registered Vault-Tec facilities',
  usage: 'vault-list [--status <status>]',
  aliases: ['vaults', 'ls-vaults'],

  async execute(args, context) {
    const { queryClient } = context;
    const vaults = await queryClient.fetchQuery({
      queryKey: ['vaults'],
      queryFn: () => apiClient.get<Vault[]>('vaults.json'),
    });

    // Return hybrid component
    return {
      type: 'component',
      content: <VaultTable vaults={vaults} />,
      timestamp: new Date(),
    };
  },
};
```

### 2. Input Handling

**Features:**

- Command history (UP/DOWN arrows)
- Autocomplete (TAB key)
- Keyboard shortcuts (CTRL+C, CTRL+L)
- Multi-line support (for future scripting)

```typescript
// src/features/terminal/hooks/useCommandHistory.ts
export const useCommandHistory = () => {
  const [historyIndex, setHistoryIndex] = useState(-1);
  const history = useAppSelector((state) => state.terminal.commandHistory);

  const navigateHistory = (direction: "up" | "down") => {
    // Implementation
  };

  return { navigateHistory, currentCommand: history[historyIndex] };
};
```

### 3. Output Rendering

**Output Types:**

- Plain text (with typing effect)
- Styled text (colors, formatting)
- React components (tables, cards, charts)
- Error messages (red, with sound)

```typescript
// src/features/terminal/OutputDisplay.tsx
export const OutputDisplay: React.FC = () => {
  const history = useAppSelector(state => state.terminal.history);

  return (
    <div className="output-container">
      {history.map((output, idx) => (
        <OutputBlock key={idx} output={output} />
      ))}
    </div>
  );
};
```

### 4. Hybrid UI Components

**VaultTable Example:**

```typescript
// src/features/data-view/VaultTable.tsx
export const VaultTable: React.FC<{ vaults: Vault[] }> = ({ vaults }) => {
  return (
    <div className="vault-table border-2 border-terminal-dim p-4 my-2">
      <table className="w-full font-terminal text-terminal-main">
        <thead>
          <tr className="border-b border-terminal-dim">
            <th>ID</th>
            <th>Name</th>
            <th>Status</th>
            <th>Population</th>
          </tr>
        </thead>
        <tbody>
          {vaults.map(vault => (
            <tr key={vault.id} className="hover:bg-terminal-dim/10">
              <td>{vault.number}</td>
              <td>{vault.name}</td>
              <td className={getStatusColor(vault.status)}>
                {vault.status.toUpperCase()}
              </td>
              <td>{vault.population}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

### 5. Sound System

```typescript
// src/shared/utils/sound.ts
class SoundManager {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private enabled = true;

  preload(name: string, path: string) {
    const audio = new Audio(path);
    this.sounds.set(name, audio);
  }

  play(name: string) {
    if (!this.enabled) return;
    const sound = this.sounds.get(name);
    if (sound) {
      sound.currentTime = 0;
      sound.play().catch(() => {});
    }
  }

  toggle() {
    this.enabled = !this.enabled;
  }
}

export const soundManager = new SoundManager();
```

---

## Data Flow Architecture

```mermaid
graph TB
    subgraph UI [Presentation Layer]
        A[CommandLine]
        B[OutputDisplay]
        C[DataViews]
    end

    subgraph Logic [Business Logic]
        D[CommandParser]
        E[CommandRegistry]
        F[ReduxStore]
    end

    subgraph Data [Data Layer]
        G[ReactQuery]
        H[APIClient]
        I[JSONFiles]
    end

    A -->|user input| D
    D -->|parse| E
    E -->|execute| F
    F -->|dispatch| B
    F -->|query| G
    G -->|fetch| H
    H -->|read| I
    B --> C

    style UI fill:#1aff80,stroke:#008f11,color:#000
    style Logic fill:#008f11,stroke:#1aff80,color:#fff
    style Data fill:#0d1117,stroke:#1aff80,color:#1aff80
```

---

## Command Flow Sequence

```mermaid
sequenceDiagram
    participant User
    participant CommandLine
    participant Parser
    participant Registry
    participant Command
    participant API
    participant Store
    participant Display

    User->>CommandLine: types "vault-list"
    CommandLine->>Parser: parse input
    Parser->>Registry: lookup command
    Registry->>Command: execute()
    Command->>API: fetch vaults
    API-->>Command: vault data
    Command->>Store: dispatch output
    Store->>Display: update history
    Display->>User: render VaultTable
```

---

## State Management Structure

```mermaid
graph LR
    subgraph Store [Redux Store]
        A[authSlice]
        B[terminalSlice]
        C[vaultSlice]
        D[uiSlice]
    end

    subgraph Components
        E[LoginScreen]
        F[TerminalLayout]
        G[VaultTable]
        H[Modal]
    end

    E -->|useAuth| A
    F -->|useTerminal| B
    G -->|useVault| C
    H -->|useUI| D

    A -.->|persist| I[LocalStorage]
    B -.->|persist| I
```

---

## Performance Optimizations

1. **React Query Caching:** 5-minute stale time for vault data
2. **Virtualization:** For large command history (react-window)
3. **Lazy Loading:** Code-split features with React.lazy
4. **Memoization:** useMemo for expensive computations
5. **Debouncing:** Autocomplete suggestions

---

## Testing Strategy

```
src/features/terminal/commands/__tests__/
├── vault.test.ts
├── system.test.ts
└── dweller.test.ts

src/shared/utils/__tests__/
├── parser.test.ts
└── formatter.test.ts
```

**Test Coverage Goals:**

- Command parsing: 100%
- Command execution: 80%
- UI components: 60%

---

## Development Phases

### Phase 1: Foundation (Days 1-2)

- Initialize Vite project
- Set up Tailwind + design system
- Create base TerminalLayout with CRT effects
- Define TypeScript interfaces

### Phase 2: Core Terminal (Days 3-4)

- Build command registry system
- Implement CommandLine with input handling
- Create OutputDisplay with typing effect
- Add 4-5 basic commands (help, clear, vault-list, etc.)

### Phase 3: Data Integration (Days 5-6)

- Create mock JSON files
- Build API client with error handling
- Set up React Query
- Implement vault data commands

### Phase 4: Hybrid UI (Days 7-8)

- Build VaultTable component
- Create DwellerCard component
- Add charts/visualizations
- Implement LogViewer

### Phase 5: Polish (Days 9-10)

- Add login screen
- Create boot sequence
- Implement sound effects
- Add keyboard shortcuts
- Responsive design
- Performance optimization

---

## Environment Configuration

```bash
# .env.example
VITE_APP_TITLE="RobCo Industries Unified Operating System"
VITE_APP_VERSION="1.0.0"
VITE_DATA_PATH="/data"
VITE_ENABLE_SOUNDS="true"
VITE_ENABLE_CRT_EFFECTS="true"
```

---

## Package Dependencies

```json
{
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.22.0",
    "@reduxjs/toolkit": "^2.2.0",
    "react-redux": "^9.1.0",
    "@tanstack/react-query": "^5.28.0",
    "clsx": "^2.1.0",
    "date-fns": "^3.3.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.2.0",
    "typescript": "^5.4.0",
    "vite": "^5.2.0",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "vitest": "^1.4.0",
    "@testing-library/react": "^14.2.0"
  }
}
```

---

## Deployment

**Recommended Platform:** Vercel or Netlify (free tier)

**Build Command:**

```bash
npm run build
```

**Output:** `dist/` folder (static files)

**Environment:** SPA with client-side routing

---

## Portfolio Highlights

This project demonstrates:

✅ **Modern React Architecture** - Hooks, context, composition
✅ **State Management** - Redux Toolkit best practices
✅ **TypeScript** - Full type safety, interfaces, generics
✅ **Design System** - CSS variables, Tailwind, custom effects
✅ **Data Fetching** - React Query, async handling
✅ **Command Pattern** - Extensible, testable architecture
✅ **UI/UX Design** - Thematic consistency, accessibility
✅ **Performance** - Code splitting, memoization, caching
✅ **Clean Code** - SOLID principles, separation of concerns

---

## Next Steps

1. Initialize Vite project with all configs
2. Set up design system (Tailwind + CSS variables)
3. Create terminal layout shell with CRT effects
4. Define TypeScript interfaces for all data models
5. Build command registry system
6. Implement first working command (help)

Ready to start building? 🚀
