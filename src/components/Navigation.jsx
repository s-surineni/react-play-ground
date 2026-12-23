import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navigation.css';

const NAV_ACCENTS = [
  '#e11d48',
  '#ea580c',
  '#16a34a',
  '#0d9488',
  '#0284c7',
  '#4f46e5',
  '#7c3aed',
  '#c026d3',
  '#db2777',
  '#0891b2',
];

const Navigation = () => {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({});
  const [isNavOpen, setIsNavOpen] = useState(false);

  const toggleMenu = (menuKey) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuKey]: !prev[menuKey]
    }));
  };

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const navItems = [
    { path: "/", label: "Home", description: "Main landing page" },
    {
      path: "/redux-toolkit",
      label: "Redux Toolkit Tutorial",
      description: "RTK store, slice, hooks",
    },
    {
      path: "/reselect-example",
      label: "Reselect Example",
      description: "Memoized selectors with reselect",
    },
    {
      path: "/counter-hooks",
      label: "Counter with Hooks",
      description: "Hooks example",
    },
    {
      path: "/counter-render-props",
      label: "Render Props Examples",
      description: "Multiple render props examples",
    },
    {
      path: "/simple-render-props",
      label: "Simple Render Props",
      description: "Basic render props explanation",
    },
    {
      path: "/render-props-demo",
      label: "Render Props Demo",
      description: "Advanced render props demonstration",
    },
    {
      path: "/performance-monitor",
      label: "Performance Monitor",
      description: "Performance monitoring example",
    },
    {
      path: "/index-key-demo",
      label: "Index Key Demo",
      description: "Why not to use an array index as a key",
    },
    {
      path: "/subtree-isolation",
      label: "Subtree Isolation",
      description: "Subtree isolation demonstration",
    },
    {
      label: "Basic Examples",
      description: "Basic component examples",
      submenu: [
        {
          path: "/hello-world",
          label: "Hello World",
          description: "Simple hello world component",
        },
        {
          path: "/basic-input-text",
          label: "Basic Input Text",
          description: "Basic input text example",
        },
        {
          path: "/basic-use-effect",
          label: "Basic Use Effect",
          description: "Basic use effect example",
        },
        {
          path: "/basic-use-effect-console",
          label: "Basic Use Effect Console",
          description: "useEffect with console.log example",
        },
        {
          path: "/use-effect-with-issue",
          label: "Use Effect With Issue",
          description: "useEffect with issue example",
        },
        {
          path: "/joke-api-use-effect",
          label: "Joke API useEffect",
          description: "Loading, errors, abort, and early returns",
        },
        {
          path: "/use-reducer-cart",
          label: "useReducer Cart",
          description: "Cart with useReducer",
        },
        {
          path: "/use-counter",
          label: "useCounter Hook",
          description: "Simple custom hook with independent state",
        },
        {
          path: "/use-debounce",
          label: "useDebounce Hook",
          description: "Custom debounce hook",
        },
        {
          path: "/error-boundary-demo",
          label: "Error Boundary",
          description: "Class component error boundary",
        },
        {
          path: "/use-state-functional-update",
          label: "useState Functional Update",
          description: "Why setState(prev => prev + 1) is required",
        },
        {
          path: "/import-example",
          label: "Import example",
          description: "useEffect with issue example",
        },
      ],
    },
    {
      path: "/search-input",
      label: "Search Input",
      description: "Search input example",
    },
    {
      path: "/use-callback",
      label: "useCallback Example",
      description: "useCallback hook demonstration",
    },
    {
      path: "/use-memo",
      label: "useMemo Example",
      description: "useMemo hook demonstration",
    },
    {
      path: "/shared-state-factory",
      label: "Shared State Factory",
      description: "Factory pattern vs Context comparison",
    },
    {
      path: "/selectable-table",
      label: "Selectable Table",
      description: "Table with selectable rows",
    },
    {
      path: "/api-polling",
      label: "API Polling",
      description: "Calls an API every 5 seconds",
    },
    {
      path: "/progress-bar",
      label: "Progress Bar",
      description: "Reusable progress bar with variants",
    },
    {
      path: "/progress-bar-2",
      label: "Progress Bar 2",
      description: "Alternative progress bar implementation",
    },
    {
      path: "/comment-section",
      label: "Comment Section",
      description: "Blog comments with click-to-edit",
    },
    {
      path: "/holy-grail",
      label: "Holy Grail",
      description: "Holy Grail layout demonstration",
    },
    {
      path: "/tweets",
      label: "Tweet List",
      description: "Multiple tweets with parent component",
    },
    {
      path: "/file-explorer",
      label: "File Explorer",
      description: "Recursive file explorer with expandable folders",
    },
    {
      path: "/file-explorer-normalized",
      label: "File Explorer Normalized",
      description: "Normalized file explorer with navigation",
    },
        {
      path: "/poll-app",
      label: "Poll App",
      description: "Polling app",
    },
        {
      path: "/chat-app",
      label: "Chat App",
      description: "Chat App",
    },
    {
      path: "/connect4",
      label: "Connect4",
      description: "Connect4 game",
    },
    {
      path: "/connect42",
      label: "Connect4 2",
      description: "Connect4 game version 2",
    },
    {
      path: "/c-shape",
      label: "C-Shape Box",
      description: "Machine coding: Grid box selection logic",
    },
    {
      path: "/file-explorer-gf",
      label: "file explorere gf",
      description: "something"
    },{
      path: "/accordion",
      label: "Accordion",
      description: "Compound component pattern",
    },
    {
      path: "/lazy-suspense",
      label: "Lazy Suspense",
      description: "React.lazy + Suspense code splitting",
    },
    {
      path: "/layout-effect-demo",
      label: "Layout Effect",
      description: "useLayoutEffect vs useEffect",
    },
        {
      path: "/data-table",
      label: "Data table",
      description: "useLayoutEffect vs useEffect",
    },
    {
      path: "/data-table-2",
      label: "Data table 2",
      description: "Sortable users table (TableRows)",
    },
    {
      path: "/todo",
      label: "To-Do List",
      description: "Accessible task list with live announcements",
    },
    {
      path: "/temp-playground",
      label: "Temp Playground",
      description: "Temporary playground component",
    },
    {
      path: "/closure-demo",
      label: "Closure demo",
      description: "Stale closure vs functional setState",
    },
  ];

  return (
    <nav className="nav">
      <div className="nav__inner">
        <div className="nav__header">
          <h1 className="nav__title">Examples Navigation</h1>
          <button
            className={`nav__hamburger ${isNavOpen ? 'nav__hamburger--open' : ''}`}
            onClick={toggleNav}
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {isNavOpen && (<div className="nav__grid">
          {navItems.map((item, index) => {
            const menuKey = `menu-${index}`;
            const isExpanded = expandedMenus[menuKey];
            const hasSubmenu = item.submenu && item.submenu.length > 0;
            const isActive = item.path && location.pathname === item.path;
            const hasActiveChild = hasSubmenu && item.submenu.some(subItem => location.pathname === subItem.path);
            const accentStyle = {
              '--nav-accent': NAV_ACCENTS[index % NAV_ACCENTS.length],
            };

            if (hasSubmenu) {
              return (
                <div key={menuKey} className="nav__item" style={accentStyle}>
                  <div
                    onClick={() => toggleMenu(menuKey)}
                    className={`nav__card ${hasActiveChild ? 'nav__card--active-child' : ''} ${isExpanded ? 'nav__card--expanded' : ''}`}
                  >
                    <div className="nav__card-header">
                      <div className="nav__card-body">
                        <h3 className="nav__card-title">{item.label}</h3>
                        <p className="nav__card-desc">{item.description}</p>
                      </div>
                      <span className={`nav__arrow ${isExpanded ? 'nav__arrow--expanded' : ''}`}>▶</span>
                    </div>
                  </div>
                  {isExpanded && (
                    <div className="nav__submenu">
                      {item.submenu.map((subItem) => {
                        const isSubActive = location.pathname === subItem.path;
                        return (
                          <Link
                            key={subItem.path}
                            to={subItem.path}
                            className="nav__submenu-link"
                          >
                            <div className={`nav__submenu-item ${isSubActive ? 'nav__submenu-item--active' : ''}`}>
                              <h4 className="nav__submenu-title">{subItem.label}</h4>
                              <p className="nav__submenu-desc">{subItem.description}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.path || menuKey}
                to={item.path}
                className="nav__link"
                style={accentStyle}
              >
                <div className={`nav__card ${isActive ? 'nav__card--active' : ''}`}>
                  <h3 className="nav__card-title">{item.label}</h3>
                  <p className="nav__card-desc">{item.description}</p>
                </div>
              </Link>
            );
          })}
        </div>)}
      </div>
    </nav>
  );
};

export default Navigation;
