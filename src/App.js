import React, { useState } from 'react';
import './App.css';

// Import all challenge components with their exact filenames
import Challenge01 from './challenges/01_MiniRouter';
import Challenge02 from './challenges/02_VirtualizedList';
import Challenge03 from './challenges/03_AdvancedFormHook';
import Challenge04 from './challenges/04_StateMachineUI';
import Challenge05 from './challenges/05_UseDebounceHook';
import Challenge06 from './challenges/06_UseEventListenerHook';
import Challenge07 from './challenges/07_PreventStaleClosure';
import Challenge08 from './challenges/08_SuspenseLoader';
import Challenge09 from './challenges/09_OptimisticUpdates';
import Challenge10 from './challenges/10_ToastSystem';
import Challenge11 from './challenges/11_UndoRedoFeature';
import Challenge12 from './challenges/12_DragDropBoard';
import Challenge13 from './challenges/13_CodeSplitting';
import Challenge14 from './challenges/14_ErrorBoundary';
import Challenge15 from './challenges/15_RenderProps';
import Challenge16 from './challenges/16_HeadlessDropdown';
import Challenge17 from './challenges/17_AccessibleModal';
import Challenge18 from './challenges/18_IntersectionObserverHook';
import Challenge19 from './challenges/19_InfiniteScroll';
import Challenge20 from './challenges/20_ReduxLikeStore';
import Challenge21 from './challenges/21_ComplexMemoization';
import Challenge22 from './challenges/22_QueryCache';
import Challenge23 from './challenges/23_WebSocketChat';
import Challenge24 from './challenges/24_FeatureFlags';
import Challenge25 from './challenges/25_PerformanceProfiling';

const challenges = [
  { id: 1, title: 'Build a Mini Router', component: Challenge01 },
  { id: 2, title: 'Virtualized List', component: Challenge02 },
  { id: 3, title: 'Advanced Form Hook', component: Challenge03 },
  { id: 4, title: 'State Machine UI', component: Challenge04 },
  { id: 5, title: 'Implement useDebounce Hook', component: Challenge05 },
  { id: 6, title: 'Implement useEventListener Hook', component: Challenge06 },
  { id: 7, title: 'Prevent Stale Closure Bug', component: Challenge07 },
  { id: 8, title: 'Suspense-like Loader (Manual)', component: Challenge08 },
  { id: 9, title: 'Optimistic Updates with Rollback', component: Challenge09 },
  { id: 10, title: 'Build a Toast System', component: Challenge10 },
  { id: 11, title: 'Undo / Redo Feature', component: Challenge11 },
  { id: 12, title: 'Complex Drag & Drop Board', component: Challenge12 },
  { id: 13, title: 'Code Splitting with Lazy', component: Challenge13 },
  { id: 14, title: 'Error Boundary', component: Challenge14 },
  { id: 15, title: 'Render Props Pattern', component: Challenge15 },
  { id: 16, title: 'Headless Dropdown Component', component: Challenge16 },
  { id: 17, title: 'Accessible Modal (A11y)', component: Challenge17 },
  { id: 18, title: 'Intersection Observer Hook', component: Challenge18 },
  { id: 19, title: 'Infinite Scroll', component: Challenge19 },
  { id: 20, title: 'Data Layer with Reducer + Middleware', component: Challenge20 },
  { id: 21, title: 'Complex Memoization Strategy', component: Challenge21 },
  { id: 22, title: 'Build a Query Cache', component: Challenge22 },
  { id: 23, title: 'WebSocket Chat', component: Challenge23 },
  { id: 24, title: 'Multi-tenant Feature Flags', component: Challenge24 },
  { id: 25, title: 'Performance Profiling Task', component: Challenge25 },
];

function App() {
  const [currentChallenge, setCurrentChallenge] = useState(1);
  const CurrentComponent = challenges.find(c => c.id === currentChallenge)?.component;

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Advanced Challenges</h1>
        <p>Select a challenge to start</p>
      </header>

      <div className="app-container">
        <aside className="sidebar">
          <nav>
            <ul>
              {challenges.map(challenge => (
                <li key={challenge.id}>
                  <button
                    className={`challenge-btn ${currentChallenge === challenge.id ? 'active' : ''}`}
                    onClick={() => setCurrentChallenge(challenge.id)}
                  >
                    <span className="challenge-number">{challenge.id}</span>
                    <span className="challenge-title">{challenge.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="main-content">
          <div className="challenge-container">
            <div className="challenge-header">
              <h2>Challenge {currentChallenge}: {challenges.find(c => c.id === currentChallenge)?.title}</h2>
            </div>
            <div className="challenge-content">
              {CurrentComponent ? <CurrentComponent /> : <div>Select a challenge from the sidebar</div>}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
