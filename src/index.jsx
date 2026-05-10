import { useState, useEffect, useRef, useCallback } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Timer,
  BarChart3,
  Tags,
  Settings2,
  Plus,
  Search,
  Moon,
  Sun,
  Menu,
  X,
  Pin,
  Trash2,
  Pencil,
  Copy,
  Flame,
 Target,
  Clock3,
  AlertTriangle,
} from "lucide-react";

// ─── Fonts & Global Styles ───────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=DM+Serif+Display:ital@0;1&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #f4f3ef;
      --surface: #ffffff;
      --surface2: #f9f8f5;
      --surface3: #eeede9;
      --border: rgba(0,0,0,0.08);
      --border2: rgba(0,0,0,0.14);
      --text: #1a1917;
      --text2: #6b6a66;
      --text3: #9e9d99;
      --accent: #2d6a4f;
      --accent-light: #d8f3dc;
      --accent-mid: #52b788;
      --red: #e63946;
      --red-light: #fce4e6;
      --amber: #e07b00;
      --amber-light: #fff0d4;
      --blue: #1d6fa4;
      --blue-light: #dbeafe;
      --purple: #6d4c9e;
      --purple-light: #ede9f8;
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
      --shadow: 0 4px 16px rgba(0,0,0,0.08), 0 1px 4px rgba(0,0,0,0.04);
      --shadow-lg: 0 12px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.06);
      --radius-sm: 8px;
      --radius: 12px;
      --radius-lg: 16px;
      --radius-xl: 20px;
      --font: 'DM Sans', sans-serif;
      --font-serif: 'DM Serif Display', serif;
      --sidebar-w: 240px;
      --transition: 200ms cubic-bezier(0.4, 0, 0.2, 1);
    }

    .dark {
      --bg: #111110;
      --surface: #1c1b1a;
      --surface2: #252422;
      --surface3: #2e2c2a;
      --border: rgba(255,255,255,0.08);
      --border2: rgba(255,255,255,0.14);
      --text: #f0ede8;
      --text2: #9e9d99;
      --text3: #6b6a66;
      --accent: #52b788;
      --accent-light: rgba(82,183,136,0.15);
      --accent-mid: #40916c;
      --red-light: rgba(230,57,70,0.15);
      --amber-light: rgba(224,123,0,0.15);
      --blue-light: rgba(29,111,164,0.15);
      --purple-light: rgba(109,76,158,0.15);
      --shadow-sm: 0 1px 3px rgba(0,0,0,0.3);
      --shadow: 0 4px 16px rgba(0,0,0,0.4);
      --shadow-lg: 0 12px 40px rgba(0,0,0,0.5);
    }

    html, body, #root { height: 100%; font-family: var(--font); background: var(--bg); color: var(--text); }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

    .app { display: flex; height: 100vh; overflow: hidden; }

    /* Sidebar */
    .sidebar {
      width: var(--sidebar-w); min-width: var(--sidebar-w);
      background: var(--surface);
      border-right: 1px solid var(--border);
      display: flex; flex-direction: column;
      padding: 20px 0;
      transition: var(--transition);
    }
    .sidebar-logo {
      padding: 0 20px 24px;
      display: flex; align-items: center; gap: 10px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 12px;
    }
    .logo-icon {
      width: 32px; height: 32px;
      background: var(--accent);
      border-radius: 9px;
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 16px; font-weight: 600;
    }
    .logo-text { font-size: 15px; font-weight: 600; letter-spacing: -0.3px; }
    .logo-sub { font-size: 10px; color: var(--text3); font-weight: 400; letter-spacing: 0.5px; text-transform: uppercase; }

    .nav-section { padding: 0 12px; margin-bottom: 4px; }
    .nav-label { font-size: 10px; font-weight: 600; letter-spacing: 0.8px; text-transform: uppercase; color: var(--text3); padding: 6px 8px 4px; }
    .nav-item {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 10px; border-radius: var(--radius-sm);
      font-size: 13.5px; font-weight: 400; color: var(--text2);
      cursor: pointer; transition: var(--transition);
      user-select: none; position: relative;
    }
    .nav-item:hover { background: var(--surface2); color: var(--text); }
    .nav-item.active { background: var(--accent-light); color: var(--accent); font-weight: 500; }
    .nav-item .nav-icon { font-size: 16px; width: 20px; text-align: center; flex-shrink: 0; }
    .nav-badge {
      margin-left: auto; background: var(--red); color: #fff;
      font-size: 10px; font-weight: 600;
      padding: 1px 6px; border-radius: 99px; min-width: 18px; text-align: center;
    }
    .sidebar-footer {
      margin-top: auto; padding: 16px 12px 0;
      border-top: 1px solid var(--border);
    }

    /* Main content */
    .main { flex: 1; overflow-y: auto; display: flex; flex-direction: column; min-width: 0; }
    .main-header {
      display: flex; align-items: center; gap: 16px;
      padding: 20px 32px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
      position: sticky; top: 0; z-index: 10;
    }
    .main-header h1 { font-size: 18px; font-weight: 600; letter-spacing: -0.4px; flex: 1; }
    .main-content { padding: 28px 32px; flex: 1; }

    /* Search */
    .search-bar {
      display: flex; align-items: center; gap: 8px;
      background: var(--surface2); border: 1px solid var(--border);
      border-radius: 10px; padding: 8px 14px;
      font-size: 13px; color: var(--text2);
      cursor: pointer; transition: var(--transition);
      min-width: 200px;
    }
    .search-bar:hover { border-color: var(--border2); }
    .search-input {
      background: none; border: none; outline: none;
      font: inherit; color: var(--text); width: 100%;
    }
    .search-input::placeholder { color: var(--text3); }

    /* Buttons */
    .btn {
      display: inline-flex; align-items: center; gap: 7px;
      padding: 8px 16px; border-radius: var(--radius-sm);
      font: inherit; font-size: 13px; font-weight: 500;
      cursor: pointer; transition: var(--transition);
      border: none; outline: none; user-select: none;
    }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { opacity: 0.88; }
    .btn-ghost { background: none; color: var(--text2); border: 1px solid var(--border); }
    .btn-ghost:hover { background: var(--surface2); color: var(--text); }
    .btn-danger { background: var(--red-light); color: var(--red); border: none; }
    .btn-danger:hover { opacity: 0.8; }
    .btn-icon { padding: 7px; border-radius: 8px; background: none; border: 1px solid var(--border); color: var(--text2); }
    .btn-icon:hover { background: var(--surface2); color: var(--text); }

    /* Cards */
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
    }
    .card:hover { box-shadow: var(--shadow); }

    /* Task card */
    .task-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-sm);
      padding: 16px 18px;
      transition: all var(--transition);
      position: relative;
      overflow: hidden;
    }
    .task-card:hover { box-shadow: var(--shadow); border-color: var(--border2); transform: translateY(-1px); }
    .task-card.completed { opacity: 0.6; }
    .task-card.pinned { border-color: var(--accent); }
    .task-card-priority-bar {
      position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
      border-radius: var(--radius-lg) 0 0 var(--radius-lg);
    }
    .task-card-inner { padding-left: 8px; }

    .task-header { display: flex; align-items: flex-start; gap: 12px; }
    .task-checkbox {
      width: 18px; height: 18px; border-radius: 50%;
      border: 2px solid var(--border2); flex-shrink: 0;
      margin-top: 2px; cursor: pointer; transition: var(--transition);
      display: flex; align-items: center; justify-content: center;
      background: none;
    }
    .task-checkbox.checked { background: var(--accent); border-color: var(--accent); }
    .task-checkbox.checked::after { content: '✓'; color: #fff; font-size: 10px; font-weight: 700; }
    .task-title { font-size: 14px; font-weight: 500; letter-spacing: -0.2px; flex: 1; }
    .task-title.done { text-decoration: line-through; color: var(--text3); }
    .task-subtitle { font-size: 12px; color: var(--text3); margin-top: 2px; }

    .task-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; }
    .tag {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px 8px; border-radius: 99px; font-size: 11px; font-weight: 500;
    }
    .tag-priority-critical { background: #fce4e6; color: #c62828; }
    .tag-priority-high { background: #fff3e0; color: #e65100; }
    .tag-priority-medium { background: #fff8e1; color: #f57f17; }
    .tag-priority-low { background: #e8f5e9; color: #2e7d32; }
    .dark .tag-priority-critical { background: rgba(198,40,40,0.15); color: #ef9a9a; }
    .dark .tag-priority-high { background: rgba(230,81,0,0.15); color: #ffcc80; }
    .dark .tag-priority-medium { background: rgba(245,127,23,0.15); color: #fff176; }
    .dark .tag-priority-low { background: rgba(46,125,50,0.15); color: #a5d6a7; }
    .tag-date { background: var(--surface2); color: var(--text2); }
    .tag-overdue { background: var(--red-light); color: var(--red); }
    .tag-cat { color: #fff; }

    .task-actions {
      display: flex; align-items: center; gap: 4px;
      opacity: 0; transition: var(--transition);
      margin-left: auto;
    }
    .task-card:hover .task-actions { opacity: 1; }
    .task-action-btn {
      width: 28px; height: 28px; border-radius: 7px;
      display: flex; align-items: center; justify-content: center;
      cursor: pointer; color: var(--text3); font-size: 13px;
      background: none; border: none; transition: var(--transition);
    }
    .task-action-btn:hover { background: var(--surface2); color: var(--text); }

    /* Timer */
    .task-timer {
      margin-top: 12px; padding-top: 12px;
      border-top: 1px solid var(--border);
    }
    .timer-display {
      font-size: 22px; font-weight: 300; letter-spacing: -1px;
      font-variant-numeric: tabular-nums; color: var(--text);
    }
    .timer-controls { display: flex; align-items: center; gap: 6px; }
    .timer-btn {
      padding: 5px 12px; border-radius: 99px; font-size: 11px; font-weight: 500;
      cursor: pointer; border: 1px solid var(--border); background: none;
      color: var(--text2); transition: var(--transition); font-family: var(--font);
    }
    .timer-btn:hover { background: var(--surface2); color: var(--text); }
    .timer-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }
    .timer-progress-bar {
      height: 3px; background: var(--surface3); border-radius: 99px;
      margin-top: 8px; overflow: hidden;
    }
    .timer-progress-fill {
      height: 100%; background: var(--accent); border-radius: 99px;
      transition: width 1s linear;
    }

    /* Progress bar */
    .progress-bar {
      height: 5px; background: var(--surface3);
      border-radius: 99px; overflow: hidden; margin-top: 10px;
    }
    .progress-fill {
      height: 100%; border-radius: 99px;
      transition: width 0.5s ease;
    }

    /* Date groups */
    .date-group-label {
      font-size: 11px; font-weight: 600; letter-spacing: 0.6px;
      text-transform: uppercase; color: var(--text3);
      padding: 20px 0 10px; display: flex; align-items: center; gap: 8px;
    }
    .date-group-label::after {
      content: ''; flex: 1; height: 1px; background: var(--border);
    }

    /* Modal */
    .modal-overlay {
      position: fixed; inset: 0; z-index: 100;
      background: rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
      padding: 20px;
      animation: fadeIn 150ms ease;
    }
    .modal {
      background: var(--surface); border-radius: var(--radius-xl);
      box-shadow: var(--shadow-lg); width: 100%; max-width: 580px;
      max-height: 90vh; overflow-y: auto;
      animation: slideUp 200ms cubic-bezier(0.34,1.56,0.64,1);
    }
    .modal-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 24px; border-bottom: 1px solid var(--border);
      position: sticky; top: 0; background: var(--surface); z-index: 1;
    }
    .modal-body { padding: 24px; }
    .modal-footer {
      display: flex; justify-content: flex-end; gap: 8px;
      padding: 16px 24px; border-top: 1px solid var(--border);
    }

    /* Form */
    .form-group { margin-bottom: 16px; }
    .form-label { font-size: 12px; font-weight: 500; color: var(--text2); margin-bottom: 6px; display: block; }
    .form-input, .form-select, .form-textarea {
      width: 100%; padding: 9px 12px;
      border: 1px solid var(--border2); border-radius: var(--radius-sm);
      font: inherit; font-size: 13.5px; color: var(--text);
      background: var(--surface2); outline: none;
      transition: border-color var(--transition);
    }
    .form-input:focus, .form-select:focus, .form-textarea:focus {
      border-color: var(--accent);
    }
    .form-textarea { resize: vertical; min-height: 80px; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .form-select { cursor: pointer; }

    /* Dashboard */
    .stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 24px; }
    .stat-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius-lg); padding: 18px 20px;
      box-shadow: var(--shadow-sm);
    }
    .stat-value { font-size: 28px; font-weight: 600; letter-spacing: -1px; }
    .stat-label { font-size: 12px; color: var(--text3); margin-top: 4px; font-weight: 400; }
    .stat-trend { font-size: 11px; color: var(--accent); margin-top: 6px; font-weight: 500; }

    /* Heatmap */
    .heatmap {
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 4px;
}

.heatmap-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.heatmap-cell {
  width: 22px;
  height: 22px;
  border-radius: 5px;
  background: var(--surface3);
  transition:
    transform 0.15s ease,
    opacity 0.2s ease;
}

.heatmap-cell:hover {
  transform: scale(1.12);
}

.heatmap-cell[data-level="1"] { background: #b7e4c7; }
.heatmap-cell[data-level="2"] { background: #74c69d; }
.heatmap-cell[data-level="3"] { background: #40916c; }
.heatmap-cell[data-level="4"] { background: #1b4332; }

.dark .heatmap-cell[data-level="1"] { background: #1b4332; }
.dark .heatmap-cell[data-level="2"] { background: #40916c; }
.dark .heatmap-cell[data-level="3"] { background: #74c69d; }
.dark .heatmap-cell[data-level="4"] { background: #b7e4c7; }

    /* Focus Mode */
    .focus-mode {
      position: fixed; inset: 0; z-index: 200;
      background: var(--bg);
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      animation: fadeIn 300ms ease;
    }
    .focus-timer-display {
      font-size: 88px; font-weight: 200; letter-spacing: -4px;
      font-variant-numeric: tabular-nums; color: var(--text);
      font-family: var(--font-serif);
      line-height: 1; margin-bottom: 16px;
    }
    .focus-task-name {
      font-size: 22px; font-weight: 300; color: var(--text2);
      margin-bottom: 48px; text-align: center;
    }
    .focus-controls { display: flex; gap: 12px; }
    .focus-btn {
      width: 52px; height: 52px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px; cursor: pointer; transition: var(--transition);
      border: 2px solid var(--border); background: var(--surface); color: var(--text);
    }
    .focus-btn.primary { background: var(--accent); border-color: var(--accent); color: #fff; }
    .focus-btn:hover { transform: scale(1.05); }
    .focus-quote {
      position: absolute; bottom: 48px;
      font-family: var(--font-serif); font-style: italic;
      font-size: 15px; color: var(--text3); text-align: center;
      max-width: 400px; padding: 0 20px;
    }
    .focus-close {
      position: absolute; top: 24px; right: 24px;
      cursor: pointer; color: var(--text3); font-size: 20px;
      background: none; border: none; transition: var(--transition);
    }
    .focus-close:hover { color: var(--text); }
    .focus-ambient {
      position: absolute; inset: 0; pointer-events: none;
      background: radial-gradient(ellipse 60% 50% at 50% 50%, rgba(82,183,136,0.06) 0%, transparent 70%);
    }
    .focus-progress {
      width: 280px; height: 3px; background: var(--surface3);
      border-radius: 99px; overflow: hidden; margin-bottom: 32px;
    }
    .focus-progress-fill {
      height: 100%; background: var(--accent); border-radius: 99px;
      transition: width 1s linear;
    }

    /* Calendar */
    .cal-grid { display: grid; grid-template-columns: repeat(7,1fr); gap: 4px; }
    .cal-cell {
      aspect-ratio: 1; border-radius: 8px; display: flex;
      flex-direction: column; align-items: center; justify-content: center;
      font-size: 13px; cursor: pointer; transition: var(--transition);
      position: relative; padding: 4px;
    }
    .cal-cell:hover { background: var(--surface2); }
    .cal-cell.today { background: var(--accent); color: #fff; font-weight: 600; }
    .cal-cell.other-month { color: var(--text3); }
    .cal-cell.has-tasks::after {
      content: ''; width: 4px; height: 4px; border-radius: 50%;
      background: var(--accent); position: absolute; bottom: 4px;
    }
    .cal-cell.today::after { background: rgba(255,255,255,0.7); }
    .cal-day-label { font-size: 11px; font-weight: 600; color: var(--text3); text-align: center; padding: 4px 0 8px; text-transform: uppercase; letter-spacing: 0.5px; }

    /* Checklist */
    .checklist-item {
      display: flex; align-items: center; gap: 8px;
      padding: 6px 0; border-bottom: 1px solid var(--border);
      font-size: 13px;
    }
    .checklist-cb { width: 14px; height: 14px; border-radius: 3px; cursor: pointer; }

    /* Analytics bar */
    .analytics-bar { display: flex; height: 200px; align-items: flex-end; gap: 8px; }
    .analytics-col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; }
    .analytics-bar-fill {
      width: 100%; border-radius: 4px 4px 0 0;
      background: var(--accent); min-height: 4px;
      transition: height 0.6s cubic-bezier(0.34,1.2,0.64,1);
      opacity: 0.8;
    }
    .analytics-bar-label { font-size: 10px; color: var(--text3); }

    /* Category pill */
    .category-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 10px; border-radius: 99px; font-size: 11.5px; font-weight: 500;
      color: #fff;
    }
    .cat-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }

    /* Animations */
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes slideUp { from { opacity: 0; transform: translateY(24px) scale(0.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
    @keyframes slideIn { from { transform: translateX(-16px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }

    .fade-in { animation: fadeIn 250ms ease; }
    .slide-in { animation: slideIn 200ms ease; }

    /* Toggle */
    .toggle {
      width: 38px; height: 22px; border-radius: 99px;
      background: var(--surface3); cursor: pointer; position: relative;
      transition: background var(--transition); border: none; flex-shrink: 0;
    }
    .toggle.on { background: var(--accent); }
    .toggle::after {
      content: ''; position: absolute; width: 16px; height: 16px;
      background: #fff; border-radius: 50%; top: 3px; left: 3px;
      transition: left var(--transition);
      box-shadow: 0 1px 3px rgba(0,0,0,0.2);
    }
    .toggle.on::after { left: 19px; }

    /* Settings */
    .setting-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: 14px 0; border-bottom: 1px solid var(--border);
    }
    .setting-row:last-child { border-bottom: none; }
    .setting-info h4 { font-size: 13.5px; font-weight: 500; }
    .setting-info p { font-size: 12px; color: var(--text3); margin-top: 2px; }

    .color-swatch {
      width: 22px; height: 22px; border-radius: 50%; cursor: pointer;
      border: 2px solid transparent; transition: var(--transition);
    }
    .color-swatch.selected { border-color: var(--text); }

    /* Accent selector */
    .accent-grid { display: flex; gap: 8px; flex-wrap: wrap; }

    /* Tooltip */
    .tooltip { position: relative; }
    .tooltip:hover .tooltip-text {
      opacity: 1; pointer-events: auto; transform: translateY(-4px);
    }
    .tooltip-text {
      position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%) translateY(0);
      background: var(--text); color: var(--surface); font-size: 11px;
      padding: 4px 8px; border-radius: 5px; white-space: nowrap;
      opacity: 0; pointer-events: none; transition: all 150ms ease; z-index: 50;
    }

    /* Focus ring */
    button:focus-visible, input:focus-visible, select:focus-visible {
      outline: 2px solid var(--accent); outline-offset: 2px;
    }

    /* Scrollable sections */
    .scroll-x { overflow-x: auto; }

    /* Separator */
    .sep { height: 1px; background: var(--border); margin: 8px 0; }

    /* Inline chart sparkline */
    .sparkline { display: inline-flex; align-items: flex-end; gap: 2px; height: 32px; }
    .spark-bar { width: 4px; background: var(--accent); border-radius: 2px 2px 0 0; opacity: 0.7; }

    /* Empty state */
    .empty-state {
      text-align: center; padding: 60px 20px; color: var(--text3);
    }
    .empty-state-icon { font-size: 40px; margin-bottom: 12px; opacity: 0.4; }
    .empty-state-text { font-size: 14px; }

    /* Chip filter */
    .chip-filter { display: flex; gap: 6px; flex-wrap: wrap; }
    .chip {
      padding: 5px 12px; border-radius: 99px; font-size: 12px; font-weight: 500;
      cursor: pointer; border: 1px solid var(--border); background: var(--surface);
      color: var(--text2); transition: var(--transition); user-select: none;
    }
      .theme-toggle {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text2);

  display: flex;
  align-items: center;
  justify-content: center;

  cursor: pointer;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease,
    color 0.2s ease;
}

.theme-toggle:hover {
  background: var(--surface2);
  border-color: var(--border2);
  transform: translateY(-1px);
}

.theme-toggle svg {
  transition: transform 0.25s ease;
}

.theme-toggle:hover svg {
  transform: rotate(8deg) scale(1.05);
}

.theme-toggle.dark {
  background: var(--surface2);
}
    .chip:hover { border-color: var(--border2); color: var(--text); }
    .chip.active { background: var(--accent); color: #fff; border-color: var(--accent); }

    /* Responsive */
    @media (max-width: 768px) {
      .sidebar { position: fixed; left: -240px; top: 0; bottom: 0; z-index: 50; transition: left var(--transition); }
      .sidebar.open { left: 0; }
      :root { --sidebar-w: 240px; }
      .main { width: 100%; }
      .main-content { padding: 20px 16px; }
      .main-header { padding: 16px; }
      .focus-timer-display { font-size: 60px; }
    }

    .subtask-row {
      display: flex; align-items: center; gap: 8px;
      padding: 5px 0; font-size: 12.5px; color: var(--text2);
    }
    .subtask-cb { width: 13px; height: 13px; border-radius: 3px; cursor: pointer; accent-color: var(--accent); }

    input[type=range] { accent-color: var(--accent); }
    input[type=color] { cursor: pointer; border: none; background: none; padding: 0; width: 28px; height: 28px; border-radius: 6px; }
  `}
  </style>
);

// ─── Data & Helpers ───────────────────────────────────────────────────────────
const PRIORITIES = ["Critical", "High", "Medium", "Low"];
const PRIORITY_COLORS = { Critical: "#e63946", High: "#e07b00", Medium: "#e9c46a", Low: "#2d6a4f" };
const STATUSES = ["Todo", "In Progress", "Done", "Archived"];
const RECURRENCES = ["None", "Daily", "Weekdays", "Weekly", "Monthly"];
const DEFAULT_CATEGORIES = [
  { id: 1, name: "Work", color: "#1d6fa4", icon: "💼" },
  { id: 2, name: "Health", color: "#2d6a4f", icon: "🏃" },
  { id: 3, name: "Personal", color: "#6d4c9e", icon: "✨" },
  { id: 4, name: "Finance", color: "#e07b00", icon: "💰" },
  { id: 5, name: "Study", color: "#e63946", icon: "📚" },
];
const QUOTES = [
  "The secret of getting ahead is getting started.",
  "Focus is the art of knowing what to ignore.",
  "Do the hard work, especially when you don't feel like it.",
  "Small steps every day lead to giant results.",
  "Clarity is the most important thing you can create.",
];
const ACCENTS = [
  { name: "Forest", value: "#2d6a4f", light: "#d8f3dc" },
  { name: "Ocean", value: "#1d6fa4", light: "#dbeafe" },
  { name: "Plum", value: "#6d4c9e", light: "#ede9f8" },
  { name: "Amber", value: "#b45309", light: "#fef3c7" },
  { name: "Rose", value: "#be185d", light: "#fce7f3" },
  { name: "Slate", value: "#475569", light: "#f1f5f9" },
];

const today = new Date();
const todayStr = today.toISOString().split("T")[0];

function formatDate(d) {
  if (!d) return "";
  const dt = new Date(d + "T00:00:00");
  const diff = Math.round((dt - new Date(todayStr + "T00:00:00")) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Tomorrow";
  if (diff === -1) return "Yesterday";
  return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}
function isOverdue(d) { return d && d < todayStr; }
function fmtTimer(s) {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
    : `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
}
function genId() { return Math.random().toString(36).slice(2); }

// ─── Local Storage ────────────────────────────────────────────────────────────
function useLS(key, def) {
  const [v, setV] = useState(() => {
    try { const s = localStorage.getItem(key); return s ? JSON.parse(s) : def; } catch { return def; }
  });
  const set = useCallback(val => {
    setV(prev => {
      const next = typeof val === "function" ? val(prev) : val;
      try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
      return next;
    });
  }, [key]);
  return [v, set];
}

// ─── Timer Hook ───────────────────────────────────────────────────────────────
function useTimer(defaultMin = 25) {
  const [mode, setMode] = useState("countdown");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(defaultMin * 60);
  const ref = useRef(null);

  useEffect(() => {
    if (running) {
      ref.current = setInterval(() => {
        setElapsed(e => {
          if (mode === "countdown" && e >= duration) { setRunning(false); return e; }
          return e + 1;
        });
      }, 1000);
    }
    return () => clearInterval(ref.current);
  }, [running, mode, duration]);

  const progress = mode === "countdown" ? Math.min((elapsed / duration) * 100, 100) : 0;
  const display = mode === "countdown" ? fmtTimer(Math.max(0, duration - elapsed)) : fmtTimer(elapsed);

  return {
    display, progress, running,
    start: () => setRunning(true),
    pause: () => setRunning(false),
    reset: () => { setRunning(false); setElapsed(0); },
    mode, setMode, duration, setDuration,
    elapsed,
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Checkbox({ checked, onChange, style }) {
  return (
    <button
      className={`task-checkbox${checked ? " checked" : ""}`}
      style={style}
      onClick={onChange}
      aria-label={checked ? "Mark incomplete" : "Mark complete"}
    />
  );
}

function PriorityTag({ priority }) {
  return <span className={`tag tag-priority-${priority?.toLowerCase()}`}>{priority}</span>;
}

function TaskTimer({ defaultMin = 25 }) {
  const timer = useTimer(defaultMin);
  return (
    <div className="task-timer">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <div className="timer-display">{timer.display}</div>
        <div className="timer-controls">
          {!timer.running
            ? <button className="timer-btn active" onClick={timer.start}>▶ Start</button>
            : <button className="timer-btn" onClick={timer.pause}>⏸ Pause</button>
          }
          <button className="timer-btn" onClick={timer.reset}>↺</button>
          <button
            className={`timer-btn${timer.mode === "stopwatch" ? " active" : ""}`}
            onClick={() => { timer.setMode(m => m === "countdown" ? "stopwatch" : "countdown"); timer.reset(); }}
          >
            {timer.mode === "countdown" ? "⏱" : "⏲"}
          </button>
        </div>
      </div>
      <div className="timer-progress-bar">
        <div className="timer-progress-fill" style={{ width: `${timer.progress}%` }} />
      </div>
    </div>
  );
}

function SubtaskList({ subtasks, onChange }) {
  const [newLabel, setNewLabel] = useState("");
  const done = subtasks.filter(s => s.done).length;
  const pct = subtasks.length ? Math.round((done / subtasks.length) * 100) : 0;

  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: "var(--text3)" }}>Subtasks {done}/{subtasks.length}</span>
        <span style={{ fontSize: 11, color: "var(--accent)", fontWeight: 500 }}>{pct}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%`, background: "var(--accent)" }} />
      </div>
      {subtasks.map(s => (
        <div key={s.id} className="subtask-row">
          <input
            type="checkbox" className="subtask-cb"
            checked={s.done}
            onChange={() => onChange(subtasks.map(x => x.id === s.id ? { ...x, done: !x.done } : x))}
          />
          <span style={{ textDecoration: s.done ? "line-through" : "none", opacity: s.done ? 0.5 : 1 }}>{s.label}</span>
        </div>
      ))}
      <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
        <input
          className="form-input" style={{ flex: 1, padding: "5px 8px", fontSize: 12 }}
          placeholder="Add subtask…" value={newLabel}
          onChange={e => setNewLabel(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter" && newLabel.trim()) {
              onChange([...subtasks, { id: genId(), label: newLabel.trim(), done: false }]);
              setNewLabel("");
            }
          }}
        />
        <button className="btn btn-ghost" style={{ padding: "5px 10px", fontSize: 12 }}
          onClick={() => {
            if (newLabel.trim()) {
              onChange([...subtasks, { id: genId(), label: newLabel.trim(), done: false }]);
              setNewLabel("");
            }
          }}>+</button>
      </div>
    </div>
  );
}

// ─── Task Card ────────────────────────────────────────────────────────────────
function TaskCard({ task, categories, onToggle, onEdit, onDelete, onDuplicate, onPin, onFocus }) {
  const [expanded, setExpanded] = useState(false);
  const cat = categories.find(c => c.id === task.categoryId);
  const overdue = isOverdue(task.dueDate) && !task.completed;

  return (
    <div
      className={`task-card fade-in${task.completed ? " completed" : ""}${task.pinned ? " pinned" : ""}`}
      style={{ marginBottom: 8 }}
    >
      <div className="task-card-priority-bar" style={{ background: PRIORITY_COLORS[task.priority] || "transparent" }} />
      <div className="task-card-inner">
        <div className="task-header">
          <Checkbox checked={task.completed} onChange={() => onToggle(task.id)} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              className={`task-title${task.completed ? " done" : ""}`}
              onClick={() => setExpanded(e => !e)}
              style={{ cursor: "pointer" }}
            >
              {task.pinned && <span style={{ color: "var(--accent)", marginRight: 4 }}>📌</span>}
              {task.title}
            </div>
            {task.subtitle && <div className="task-subtitle">{task.subtitle}</div>}
          </div>
          <div className="task-actions">
            <button className="task-action-btn tooltip" onClick={() => onFocus(task)} title="Focus">
              <span>⏱</span><span className="tooltip-text">Focus</span>
            </button>
            <button className="task-action-btn" onClick={() => onPin(task.id)} title="Pin">
              {task.pinned ? "📌" : "📍"}
            </button>
            <button className="task-action-btn" onClick={() => onEdit(task)} title="Edit">✏️</button>
            <button className="task-action-btn" onClick={() => onDuplicate(task)} title="Duplicate">⧉</button>
            <button className="task-action-btn" onClick={() => onDelete(task.id)} title="Delete" style={{ color: "var(--red)" }}>🗑</button>
          </div>
        </div>

        <div className="task-meta">
          {task.priority && <PriorityTag priority={task.priority} />}
          {cat && (
            <span className="category-pill" style={{ background: cat.color }}>
              {cat.icon} {cat.name}
            </span>
          )}
          {task.dueDate && (
            <span className={`tag ${overdue ? "tag-overdue" : "tag-date"}`}>
              📅 {overdue ? "Overdue · " : ""}{formatDate(task.dueDate)}
            </span>
          )}
          {task.estimatedMin && (
            <span className="tag tag-date">⏳ {task.estimatedMin}m</span>
          )}
          {task.recurrence && task.recurrence !== "None" && (
            <span className="tag tag-date">🔁 {task.recurrence}</span>
          )}
          {(task.tags || []).map(t => (
            <span key={t} className="tag tag-date"># {t}</span>
          ))}
        </div>

        {expanded && (
          <div style={{ marginTop: 12, animation: "fadeIn 200ms ease" }}>
            {task.description && (
              <p style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.6, marginBottom: 10 }}>{task.description}</p>
            )}
            {task.notes && (
              <div style={{ background: "var(--surface2)", borderRadius: 8, padding: "10px 12px", fontSize: 12.5, color: "var(--text2)", marginBottom: 10 }}>
                📝 {task.notes}
              </div>
            )}
            {task.subtasks && task.subtasks.length > 0 && (
              <SubtaskList subtasks={task.subtasks} onChange={() => {}} />
            )}
            {task.startTime && (
              <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 8 }}>
                🕐 {task.startTime}{task.endTime ? ` – ${task.endTime}` : ""}
              </div>
            )}
          </div>
        )}

        {expanded && (
          <TaskTimer defaultMin={task.estimatedMin || 25} />
        )}

        {!expanded && task.subtasks && task.subtasks.length > 0 && (() => {
          const done = task.subtasks.filter(s => s.done).length;
          const pct = Math.round((done / task.subtasks.length) * 100);
          return (
            <div style={{ marginTop: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--text3)", marginBottom: 3 }}>
                <span>{done}/{task.subtasks.length} subtasks</span><span>{pct}%</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%`, background: "var(--accent)" }} /></div>
            </div>
          );
        })()}

        <button
          style={{ marginTop: 6, background: "none", border: "none", color: "var(--text3)", fontSize: 11, cursor: "pointer", padding: "2px 0" }}
          onClick={() => setExpanded(e => !e)}
        >
          {expanded ? "▲ Collapse" : "▼ Show more"}
        </button>
      </div>
    </div>
  );
}

// ─── Task Modal ───────────────────────────────────────────────────────────────
function TaskModal({ task, categories, onSave, onClose }) {
  const isNew = !task?.id;
  const [form, setForm] = useState({
    title: "", subtitle: "", description: "", dueDate: todayStr,
    startTime: "", endTime: "", estimatedMin: 25,
    categoryId: null, priority: "Medium", status: "Todo",
    tags: [], recurrence: "None", notes: "", subtasks: [],
    pinned: false, completed: false,
    ...task,
  });
  const [tagInput, setTagInput] = useState("");
  const [subtaskInput, setSubtaskInput] = useState("");

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  function save() {
    if (!form.title.trim()) return;
    onSave({ ...form, id: form.id || genId() });
  }

  function addTag() {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm(f => ({ ...f, tags: [...f.tags, tagInput.trim()] }));
      setTagInput("");
    }
  }
  function removeTag(t) { setForm(f => ({ ...f, tags: f.tags.filter(x => x !== t) })); }

  function addSubtask() {
    if (subtaskInput.trim()) {
      setForm(f => ({ ...f, subtasks: [...f.subtasks, { id: genId(), label: subtaskInput.trim(), done: false }] }));
      setSubtaskInput("");
    }
  }

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span style={{ fontWeight: 600, fontSize: 15 }}>{isNew ? "New Task" : "Edit Task"}</span>
          <button className="btn btn-icon" onClick={onClose} style={{ padding: 6 }}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Title *</label>
            <input className="form-input" placeholder="Task title…" value={form.title} onChange={set("title")} />
          </div>
          <div className="form-group">
            <label className="form-label">Subtitle</label>
            <input className="form-input" placeholder="Brief description…" value={form.subtitle} onChange={set("subtitle")} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-select" value={form.priority} onChange={set("priority")}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={set("status")}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input type="date" className="form-input" value={form.dueDate} onChange={set("dueDate")} />
            </div>
            <div className="form-group">
              <label className="form-label">Estimated (min)</label>
              <input type="number" className="form-input" value={form.estimatedMin} min={1} max={480}
                onChange={e => setForm(f => ({ ...f, estimatedMin: parseInt(e.target.value) || 25 }))} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Start Time</label>
              <input type="time" className="form-input" value={form.startTime} onChange={set("startTime")} />
            </div>
            <div className="form-group">
              <label className="form-label">End Time</label>
              <input type="time" className="form-input" value={form.endTime} onChange={set("endTime")} />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.categoryId || ""} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value ? Number(e.target.value) : null }))}>
                <option value="">None</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Recurrence</label>
              <select className="form-select" value={form.recurrence} onChange={set("recurrence")}>
                {RECURRENCES.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-textarea" placeholder="Detailed description…" value={form.description} onChange={set("description")} />
          </div>
          <div className="form-group">
            <label className="form-label">Notes</label>
            <textarea className="form-textarea" style={{ minHeight: 60 }} placeholder="Quick notes…" value={form.notes} onChange={set("notes")} />
          </div>
          <div className="form-group">
            <label className="form-label">Tags</label>
            <div style={{ display: "flex", gap: 6, marginBottom: 8, flexWrap: "wrap" }}>
              {form.tags.map(t => (
                <span key={t} className="chip active" style={{ cursor: "pointer" }} onClick={() => removeTag(t)}>{t} ×</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <input className="form-input" style={{ flex: 1 }} placeholder="Add tag…" value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addTag()} />
              <button className="btn btn-ghost" onClick={addTag}>+</button>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Subtasks / Checklist</label>
            {form.subtasks.map(s => (
              <div key={s.id} className="subtask-row">
                <input type="checkbox" className="subtask-cb" checked={s.done}
                  onChange={() => setForm(f => ({ ...f, subtasks: f.subtasks.map(x => x.id === s.id ? { ...x, done: !x.done } : x) }))} />
                <span style={{ flex: 1 }}>{s.label}</span>
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text3)", fontSize: 12 }}
                  onClick={() => setForm(f => ({ ...f, subtasks: f.subtasks.filter(x => x.id !== s.id) }))}>✕</button>
              </div>
            ))}
            <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
              <input className="form-input" style={{ flex: 1 }} placeholder="Add subtask…" value={subtaskInput}
                onChange={e => setSubtaskInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && addSubtask()} />
              <button className="btn btn-ghost" onClick={addSubtask}>+</button>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
            <button className={`toggle${form.pinned ? " on" : ""}`} onClick={() => setForm(f => ({ ...f, pinned: !f.pinned }))} aria-label="Pin task" />
            <span style={{ fontSize: 13, color: "var(--text2)" }}>Pin this task</span>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={save}>{isNew ? "Create Task" : "Save Changes"}</button>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard Section ────────────────────────────────────────────────────────
function Dashboard({ tasks, categories }) {
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed && t.status !== "Archived").length;
  const overdue = tasks.filter(t => isOverdue(t.dueDate) && !t.completed).length;
  const todayTasks = tasks.filter(t => t.dueDate === todayStr);
  const todayDone = todayTasks.filter(t => t.completed).length;
  const pct = todayTasks.length ? Math.round((todayDone / todayTasks.length) * 100) : 0;

  // Weekly data (last 7 days)
  const weekData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today); d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().split("T")[0];
    const dayTasks = tasks.filter(t => t.dueDate === ds);
    const done = dayTasks.filter(t => t.completed).length;
    return {
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
      total: dayTasks.length, done,
      pct: dayTasks.length ? Math.round((done / dayTasks.length) * 100) : 0,
    };
  });
  const maxWeek = Math.max(...weekData.map(d => d.total), 1);

  // Heatmap (last 14 weeks x 7 days)
  const heatmapCols = Array.from({ length: 14 }, (_, wi) =>
    Array.from({ length: 7 }, (_, di) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (13 - wi) * 7 - (6 - di));
      const ds = d.toISOString().split("T")[0];
      const done = tasks.filter(t => t.dueDate === ds && t.completed).length;
      return { done, date: ds };
    })
  );

  // Category breakdown
  const catStats = categories.map(c => {
    const catTasks = tasks.filter(t => t.categoryId === c.id);
    const catDone = catTasks.filter(t => t.completed).length;
    return { ...c, total: catTasks.length, done: catDone, pct: catTasks.length ? Math.round((catDone / catTasks.length) * 100) : 0 };
  }).filter(c => c.total > 0);

  const totalFocusHrs = Math.round((tasks.filter(t => t.completed).length * 0.4) * 10) / 10;

  return (
    <div className="fade-in">
      <div className="stat-grid">
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--accent)" }}>{completed}</div>
          <div className="stat-label">Completed Tasks</div>
          <div className="stat-trend">↑ All time</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--blue)" }}>{pending}</div>
          <div className="stat-label">Pending Tasks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: overdue > 0 ? "var(--red)" : "var(--text3)" }}>{overdue}</div>
          <div className="stat-label">Overdue</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: "var(--purple)" }}>{totalFocusHrs}h</div>
          <div className="stat-label">Focus Hours</div>
          <div className="stat-trend">↑ Estimated</div>
        </div>
      </div>

      {/* Daily Progress */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14 }}>Today's Progress</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 2 }}>{todayDone} of {todayTasks.length} tasks completed</div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, color: "var(--accent)" }}>{pct}%</div>
        </div>
        <div className="progress-bar" style={{ height: 8 }}>
          <div className="progress-fill" style={{ width: `${pct}%`, background: "var(--accent)" }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Weekly Chart */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Weekly Completion</div>
          <div className="analytics-bar">
            {weekData.map((d, i) => {
              const totalHeight = maxWeek > 0 ? (d.total / maxWeek) * 150 : 4;
              const doneHeight = maxWeek > 0 ? (d.done / maxWeek) * 150 : 0;

              return (
                <div
                  key={i}
                  className="analytics-col"
                  style={{
                    position: "relative",
                    height: 150,
                    display: "flex",
                    alignItems: "flex-end",
                    justifyContent: "center",
                  }}
                >
                  {/* Total */}
                  <div
                    className="analytics-bar-fill"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      width: "70%",
                      height: totalHeight,
                      background: "var(--surface3)",
                      borderRadius: 8,
                    }}
                  />

                  {/* Completed */}
                  <div
                    className="analytics-bar-fill"
                    style={{
                      position: "absolute",
                      bottom: 0,
                      width: "70%",
                      height: doneHeight,
                      background: "var(--accent)",
                      borderRadius: 8,
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
            {weekData.map((d, i) => <div key={i} className="analytics-bar-label" style={{ flex: 1, textAlign: "center" }}>{d.label}</div>)}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--text3)" }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--surface3)" }} />Total
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--text3)" }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "var(--accent)" }} />Done
            </span>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Category Performance</div>
          {catStats.length === 0 && <div style={{ fontSize: 13, color: "var(--text3)" }}>No data yet. Start adding categorized tasks!</div>}
          {catStats.map(c => (
            <div key={c.id} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12.5, display: "flex", alignItems: "center", gap: 5 }}>
                  <span>{c.icon}</span>{c.name}
                </span>
                <span style={{ fontSize: 12, color: "var(--text3)" }}>{c.done}/{c.total}</span>
              </div>
              <div className="progress-bar" style={{ height: 5 }}>
                <div className="progress-fill" style={{ width: `${c.pct}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Heatmap */}
      <div className="card" style={{ padding: "24px 28px" }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Activity Heatmap</div>
        <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 10 }}>Last 14 weeks</div>
        <div className="heatmap scroll-x">
          {heatmapCols.map((col, wi) => (
            <div key={wi} className="heatmap-col">
              {col.map((cell, di) => (
                <div key={di} className="heatmap-cell" title={`${cell.date}: ${cell.done} tasks`}
                  data-level={cell.done === 0 ? 0 : cell.done <= 1 ? 1 : cell.done <= 2 ? 2 : cell.done <= 4 ? 3 : 4} />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 28 }}>
          <span style={{ fontSize: 10, color: "var(--text3)" }}>Less</span>
          {[0, 1, 2, 3, 4].map(l => <div key={l} className="heatmap-cell" data-level={l} />)}
          <span style={{ fontSize: 10, color: "var(--text3)" }}>More</span>
        </div>
      </div>

      {/* Insights */}
      <div className="card" style={{ padding: "20px 24px", marginTop: 16 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Smart Insights</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12 }}>
          {[
            { icon: "🏆", label: "Most Productive Day", value: weekData.reduce((a, b) => b.done > a.done ? b : a, weekData[0])?.label || "—" },
            { icon: "🎯", label: "Completion Rate", value: tasks.length ? `${Math.round((completed / tasks.length) * 100)}%` : "0%" },
            { icon: "🔥", label: "Tasks This Week", value: weekData.reduce((a, b) => a + b.total, 0) },
            { icon: "⚡", label: "Critical Tasks", value: tasks.filter(t => t.priority === "Critical" && !t.completed).length },
          ].map((ins, i) => (
            <div key={i} style={{ background: "var(--surface2)", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 20, marginBottom: 4 }}>{ins.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 600 }}>{ins.value}</div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 2 }}>{ins.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Tasks Section ────────────────────────────────────────────────────────────
function Tasks({ tasks, categories, onToggle, onEdit, onDelete, onDuplicate, onPin, onFocus, onNew }) {
  const [filter, setFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [catFilter, setCatFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("date");

  let filtered = tasks.filter(t => t.status !== "Archived");

  if (filter === "Today") filtered = filtered.filter(t => t.dueDate === todayStr);
  else if (filter === "Pending") filtered = filtered.filter(t => !t.completed);
  else if (filter === "Completed") filtered = filtered.filter(t => t.completed);
  else if (filter === "Overdue") filtered = filtered.filter(t => isOverdue(t.dueDate) && !t.completed);
  else if (filter === "Pinned") filtered = filtered.filter(t => t.pinned);

  if (priorityFilter !== "All") filtered = filtered.filter(t => t.priority === priorityFilter);
  if (catFilter !== "All") filtered = filtered.filter(t => t.categoryId === Number(catFilter));
  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(q) ||
      (t.subtitle || "").toLowerCase().includes(q) ||
      (t.description || "").toLowerCase().includes(q) ||
      (t.tags || []).some(tag => tag.toLowerCase().includes(q))
    );
  }

  // Sort
  filtered = [...filtered].sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (sort === "date") return (a.dueDate || "9999") < (b.dueDate || "9999") ? -1 : 1;
    if (sort === "priority") return PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority);
    if (sort === "title") return a.title.localeCompare(b.title);
    return 0;
  });

  // Group
  const groups = {};
  filtered.forEach(t => {
    let key;
    if (!t.dueDate) key = "No Date";
    else if (t.dueDate < todayStr) key = "Overdue";
    else if (t.dueDate === todayStr) key = "Today";
    else if (t.dueDate === new Date(today.getTime() + 86400000).toISOString().split("T")[0]) key = "Tomorrow";
    else key = new Date(t.dueDate + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });

  const groupOrder = ["Overdue", "Today", "Tomorrow"];
  const sortedKeys = [
    ...groupOrder.filter(k => groups[k]),
    ...Object.keys(groups).filter(k => !groupOrder.includes(k)).sort(),
  ];

  return (
    <div className="fade-in">
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
        <div className="chip-filter">
          {["All", "Today", "Pending", "Completed", "Overdue", "Pinned"].map(f => (
            <button key={f} className={`chip${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        <select className="form-select" style={{ width: "auto", fontSize: 12, padding: "5px 10px" }} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="date">Sort: Date</option>
          <option value="priority">Sort: Priority</option>
          <option value="title">Sort: Title</option>
        </select>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        <select className="form-select" style={{ width: "auto", fontSize: 12, padding: "5px 10px" }} value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
          <option value="All">All Priorities</option>
          {PRIORITIES.map(p => <option key={p}>{p}</option>)}
        </select>
        <select className="form-select" style={{ width: "auto", fontSize: 12, padding: "5px 10px" }} value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
        </select>
        <input className="form-input" style={{ width: 200, fontSize: 12 }} placeholder="Search tasks…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {filtered.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-text">No tasks found. Press <kbd style={{ background: "var(--surface2)", padding: "1px 6px", borderRadius: 4, fontSize: 12 }}>N</kbd> to create one.</div>
        </div>
      )}

      {sortedKeys.map(key => (
        <div key={key}>
          <div className="date-group-label">
            <span style={{ color: key === "Overdue" ? "var(--red)" : undefined }}>{key}</span>
            <span style={{ color: "var(--text3)", fontWeight: 400, fontSize: 10 }}>{groups[key].length} task{groups[key].length !== 1 ? "s" : ""}</span>
          </div>
          {groups[key].map(task => (
            <TaskCard
              key={task.id} task={task} categories={categories}
              onToggle={onToggle} onEdit={onEdit} onDelete={onDelete}
              onDuplicate={onDuplicate} onPin={onPin} onFocus={onFocus}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Calendar Section ─────────────────────────────────────────────────────────
function Calendar({ tasks, onEdit }) {
  const [view, setView] = useState("month");
  const [current, setCurrent] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const year = current.getFullYear(), month = current.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function cellDate(d) { return `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`; }

  return (
    <div className="fade-in">
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button className="btn btn-ghost" onClick={() => setCurrent(new Date(year, month - 1, 1))}>←</button>
        <span style={{ fontWeight: 600, fontSize: 16, flex: 1, textAlign: "center" }}>{MONTHS[month]} {year}</span>
        <button className="btn btn-ghost" onClick={() => setCurrent(new Date(year, month + 1, 1))}>→</button>
        <div className="chip-filter">
          {["month", "week", "day"].map(v => (
            <button key={v} className={`chip${view === v ? " active" : ""}`} onClick={() => setView(v)} style={{ textTransform: "capitalize" }}>{v}</button>
          ))}
        </div>
        <button className="btn btn-ghost" onClick={() => setCurrent(new Date(today.getFullYear(), today.getMonth(), 1))}>Today</button>
      </div>

      <div className="card" style={{ padding: "20px 24px" }}>
        <div className="cal-grid" style={{ marginBottom: 8 }}>
          {DAYS.map(d => <div key={d} className="cal-day-label">{d}</div>)}
        </div>
        <div className="cal-grid">
          {cells.map((d, i) => {
            if (!d) return <div key={i} />;
            const ds = cellDate(d);
            const dayTasks = tasks.filter(t => t.dueDate === ds);
            const isToday = ds === todayStr;
            return (
              <div key={i} className={`cal-cell${isToday ? " today" : ""}${dayTasks.length > 0 ? " has-tasks" : ""}`}>
                <span>{d}</span>
                {dayTasks.length > 0 && !isToday && (
                  <div style={{ display: "flex", gap: 2, flexWrap: "wrap", marginTop: 2, justifyContent: "center" }}>
                    {dayTasks.slice(0, 3).map((t, ti) => {
                      const cat = tasks && t.categoryId ? null : null;
                      return (
                        <div key={ti} style={{
                          width: 6, height: 6, borderRadius: "50%",
                          background: PRIORITY_COLORS[t.priority] || "var(--accent)"
                        }} />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Task list for selected month */}
      <div style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 12 }}>Tasks in {MONTHS[month]}</div>
        {tasks.filter(t => t.dueDate?.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`)).length === 0 && (
          <div style={{ fontSize: 13, color: "var(--text3)" }}>No tasks scheduled this month.</div>
        )}
        {tasks
          .filter(t => t.dueDate?.startsWith(`${year}-${String(month + 1).padStart(2, "0")}`))
          .sort((a, b) => (a.dueDate || "") < (b.dueDate || "") ? -1 : 1)
          .map(t => (
            <div key={t.id} className="card" style={{ padding: "12px 16px", marginBottom: 8, display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}
              onClick={() => onEdit(t)}>
              <div style={{ width: 3, height: 32, borderRadius: 99, background: PRIORITY_COLORS[t.priority] || "var(--border)", flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 500, textDecoration: t.completed ? "line-through" : "none", opacity: t.completed ? 0.5 : 1 }}>{t.title}</div>
                <div style={{ fontSize: 11.5, color: "var(--text3)", marginTop: 2 }}>{formatDate(t.dueDate)} · {t.priority}</div>
              </div>
              {t.completed && <span style={{ color: "var(--accent)", fontSize: 14 }}>✓</span>}
            </div>
          ))
        }
      </div>
    </div>
  );
}

// ─── Focus Mode ───────────────────────────────────────────────────────────────
function FocusMode({ task, onClose }) {
  const timer = useTimer(task?.estimatedMin || 25);
  const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];

  return (
    <div className="focus-mode">
      <div className="focus-ambient" />
      <button className="focus-close" onClick={onClose}>✕</button>

      <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 8, letterSpacing: 2, textTransform: "uppercase" }}>
        {timer.mode === "countdown" ? "Focus Session" : "Stopwatch"}
      </div>
      {task && <div className="focus-task-name">{task.title}</div>}

      <div className="focus-timer-display">{timer.display}</div>

      <div className="focus-progress">
        <div className="focus-progress-fill" style={{ width: `${timer.progress}%` }} />
      </div>

      <div className="focus-controls">
        <button className="focus-btn" onClick={timer.reset} title="Reset">↺</button>
        {!timer.running
          ? <button className="focus-btn primary" onClick={timer.start}>▶</button>
          : <button className="focus-btn primary" onClick={timer.pause}>⏸</button>
        }
        <button className="focus-btn"
          onClick={() => { timer.setMode(m => m === "countdown" ? "stopwatch" : "countdown"); timer.reset(); }}
          title="Toggle mode">
          {timer.mode === "countdown" ? "⏱" : "⏲"}
        </button>
      </div>

      <div style={{ marginTop: 32, display: "flex", gap: 12, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "var(--text3)" }}>Duration:</span>
        <input type="range" min={5} max={120} step={5} value={timer.duration / 60}
          onChange={e => { timer.setDuration(Number(e.target.value) * 60); timer.reset(); }}
          style={{ width: 120 }}
        />
        <span style={{ fontSize: 13, color: "var(--text2)", fontWeight: 500 }}>{timer.duration / 60}m</span>
      </div>

      <div className="focus-quote">"{quote}"</div>
    </div>
  );
}

// ─── Analytics Section ────────────────────────────────────────────────────────
function Analytics({ tasks, categories }) {
  const byPriority = PRIORITIES.map(p => ({
    label: p, total: tasks.filter(t => t.priority === p).length,
    done: tasks.filter(t => t.priority === p && t.completed).length,
  }));
  const maxPri = Math.max(...byPriority.map(p => p.total), 1);

  const last30 = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today); d.setDate(d.getDate() - (29 - i));
    const ds = d.toISOString().split("T")[0];
    return { date: ds, done: tasks.filter(t => t.dueDate === ds && t.completed).length };
  });

  return (
    <div className="fade-in">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Priority breakdown */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>By Priority</div>
          {byPriority.map(p => (
            <div key={p.label} style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontSize: 12.5 }}>{p.label}</span>
                <span style={{ fontSize: 11, color: "var(--text3)" }}>{p.done}/{p.total}</span>
              </div>
              <div className="progress-bar" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%`, background: PRIORITY_COLORS[p.label] }} />
              </div>
            </div>
          ))}
        </div>

        {/* Status breakdown */}
        <div className="card" style={{ padding: "20px 24px" }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>By Status</div>
          {STATUSES.map(s => {
            const count = tasks.filter(t => t.status === s).length;
            const pct = tasks.length ? Math.round((count / tasks.length) * 100) : 0;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: "var(--text2)", width: 80 }}>{s}</span>
                <div className="progress-bar" style={{ flex: 1, height: 6 }}>
                  <div className="progress-fill" style={{ width: `${pct}%`, background: "var(--accent)" }} />
                </div>
                <span style={{ fontSize: 11, color: "var(--text3)", width: 28, textAlign: "right" }}>{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 30-day trend */}
      <div className="card" style={{ padding: "20px 24px", marginBottom: 16 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>30-Day Completion Trend</div>
        <div style={{ display: "flex", height: 100, alignItems: "flex-end", gap: 3 }}>
          {last30.map((d, i) => {
            const maxD = Math.max(...last30.map(x => x.done), 1);
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{
                  width: "100%", borderRadius: "3px 3px 0 0",
                  background: d.done > 0 ? "var(--accent)" : "var(--surface3)",
                  height: `${(d.done / maxD) * 90}px`, minHeight: d.done > 0 ? 4 : 2,
                  opacity: d.done > 0 ? 0.8 : 0.3,
                }} />
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, fontSize: 10, color: "var(--text3)" }}>
          <span>30 days ago</span><span>Today</span>
        </div>
      </div>

      {/* Tags cloud */}
      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14 }}>Top Tags</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {Object.entries(
            tasks.flatMap(t => t.tags || []).reduce((a, t) => ({ ...a, [t]: (a[t] || 0) + 1 }), {})
          ).sort((a, b) => b[1] - a[1]).slice(0, 20).map(([tag, count]) => (
            <span key={tag} className="chip" style={{ fontSize: 12 }}>#{tag} <span style={{ color: "var(--accent)", marginLeft: 4 }}>{count}</span></span>
          ))}
          {tasks.flatMap(t => t.tags || []).length === 0 && <span style={{ fontSize: 13, color: "var(--text3)" }}>No tags yet. Add tags to your tasks!</span>}
        </div>
      </div>
    </div>
  );
}

// ─── Categories Section ───────────────────────────────────────────────────────
function Categories({ categories, tasks, onChange }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", color: "#2d6a4f", icon: "📁" });

  function save() {
    if (!form.name.trim()) return;
    if (editing === "new") {
      onChange([...categories, { ...form, id: Date.now() }]);
    } else {
      onChange(categories.map(c => c.id === editing ? { ...c, ...form } : c));
    }
    setEditing(null);
  }

  function del(id) { onChange(categories.filter(c => c.id !== id)); }

  return (
    <div className="fade-in">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 12 }}>
        {categories.map(cat => {
          const catTasks = tasks.filter(t => t.categoryId === cat.id);
          const done = catTasks.filter(t => t.completed).length;
          return (
            <div key={cat.id} className="card" style={{ padding: "18px 20px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: cat.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                    {cat.icon}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{cat.name}</div>
                    <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 1 }}>{catTasks.length} tasks</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 4 }}>
                  <button className="task-action-btn" onClick={() => { setEditing(cat.id); setForm({ name: cat.name, color: cat.color, icon: cat.icon }); }}>✏️</button>
                  <button className="task-action-btn" style={{ color: "var(--red)" }} onClick={() => del(cat.id)}>🗑</button>
                </div>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${catTasks.length ? (done / catTasks.length) * 100 : 0}%`, background: cat.color }} />
              </div>
              <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>{done}/{catTasks.length} completed</div>
            </div>
          );
        })}
        <button
          className="card" style={{ padding: "18px 20px", cursor: "pointer", border: "2px dashed var(--border)", background: "none", boxShadow: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, color: "var(--text3)", fontSize: 14, fontFamily: "var(--font)" }}
          onClick={() => { setEditing("new"); setForm({ name: "", color: "#2d6a4f", icon: "📁" }); }}
        >
          + New Category
        </button>
      </div>

      {editing && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setEditing(null)}>
          <div className="modal" style={{ maxWidth: 360 }}>
            <div className="modal-header">
              <span style={{ fontWeight: 600 }}>{editing === "new" ? "New Category" : "Edit Category"}</span>
              <button className="btn btn-icon" onClick={() => setEditing(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Icon</label>
                <input className="form-input" maxLength={2} value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} style={{ width: 70 }} />
              </div>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-input" placeholder="Category name…" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Color</label>
                <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setEditing(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Settings Section ─────────────────────────────────────────────────────────
function Settings({ settings, onChange }) {
  return (
    <div className="fade-in">
      <div className="card" style={{ padding: "20px 24px", marginBottom: 16 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Appearance</div>
        <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 16 }}>Customize how Flowstate looks and feels.</div>

        <div className="setting-row">
          <div className="setting-info">
            <h4>Dark Mode</h4>
            <p>Toggle between light and dark theme</p>
          </div>
          <button className={`toggle${settings.dark ? " on" : ""}`} onClick={() => onChange({ ...settings, dark: !settings.dark })} />
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <h4>Accent Color</h4>
            <p>Choose your preferred accent color</p>
          </div>
          <div className="accent-grid">
            {ACCENTS.map(a => (
              <button
                key={a.name}
                className={`color-swatch${settings.accent === a.value ? " selected" : ""}`}
                style={{ background: a.value }}
                title={a.name}
                onClick={() => onChange({ ...settings, accent: a.value, accentLight: a.light })}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: "20px 24px", marginBottom: 16 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>Productivity</div>
        <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 16 }}>Customize your work sessions.</div>

        <div className="setting-row">
          <div className="setting-info">
            <h4>Default Focus Duration</h4>
            <p>Minutes for each focus session</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="range" min={5} max={120} step={5} value={settings.focusMin || 25}
              onChange={e => onChange({ ...settings, focusMin: Number(e.target.value) })}
              style={{ width: 100 }}
            />
            <span style={{ fontSize: 13, fontWeight: 500, width: 36 }}>{settings.focusMin || 25}m</span>
          </div>
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <h4>Show Completed Tasks</h4>
            <p>Keep completed tasks visible in list</p>
          </div>
          <button className={`toggle${settings.showCompleted ? " on" : ""}`} onClick={() => onChange({ ...settings, showCompleted: !settings.showCompleted })} />
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <h4>Auto-archive Completed</h4>
            <p>Archive tasks after completion</p>
          </div>
          <button className={`toggle${settings.autoArchive ? " on" : ""}`} onClick={() => onChange({ ...settings, autoArchive: !settings.autoArchive })} />
        </div>
      </div>

      <div className="card" style={{ padding: "20px 24px" }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 16 }}>Keyboard Shortcuts</div>
        {[
          ["N", "New task"],
          ["Cmd/Ctrl + K", "Search"],
          ["F", "Focus mode"],
          ["Esc", "Close modal / exit focus"],
        ].map(([key, desc]) => (
          <div key={key} className="setting-row">
            <span style={{ fontSize: 13, color: "var(--text2)" }}>{desc}</span>
            <kbd style={{ background: "var(--surface2)", border: "1px solid var(--border2)", padding: "2px 8px", borderRadius: 6, fontSize: 12, fontFamily: "monospace" }}>{key}</kbd>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tasks, setTasks] = useLS("pos_tasks", [
    { id: "demo1", title: "Design new dashboard layout", subtitle: "Clean up metrics section", description: "Revamp the analytics dashboard with better charts and clearer insights.", dueDate: todayStr, priority: "High", status: "In Progress", categoryId: 1, estimatedMin: 60, tags: ["design", "ui"], subtasks: [{ id: "s1", label: "Wireframe", done: true }, { id: "s2", label: "High-fidelity mockup", done: false }], recurrence: "None", pinned: true, completed: false, notes: "Check Figma for reference screens." },
    { id: "demo2", title: "Morning meditation", subtitle: "10 minutes of mindfulness", dueDate: todayStr, priority: "Medium", status: "Todo", categoryId: 2, estimatedMin: 10, tags: ["health", "daily"], subtasks: [], recurrence: "Daily", pinned: false, completed: false },
    { id: "demo3", title: "Review Q3 financial report", dueDate: todayStr, priority: "Critical", status: "Todo", categoryId: 4, estimatedMin: 45, tags: ["finance", "review"], subtasks: [{ id: "s3", label: "Read executive summary", done: false }, { id: "s4", label: "Check budget variances", done: false }], recurrence: "None", pinned: false, completed: false },
    { id: "demo4", title: "Read 30 pages of Atomic Habits", dueDate: new Date(today.getTime() + 86400000).toISOString().split("T")[0], priority: "Low", status: "Todo", categoryId: 5, estimatedMin: 40, tags: ["reading"], subtasks: [], recurrence: "Daily", pinned: false, completed: false },
    { id: "demo5", title: "Weekly team sync", dueDate: new Date(today.getTime() + 86400000 * 2).toISOString().split("T")[0], priority: "High", status: "Todo", categoryId: 1, estimatedMin: 30, tags: ["meeting", "work"], subtasks: [{ id: "s5", label: "Prepare agenda", done: true }, { id: "s6", label: "Send calendar invite", done: true }], recurrence: "Weekly", pinned: false, completed: true },
    { id: "demo6", title: "Fix login page bug", subtitle: "Session timeout issue on mobile", dueDate: new Date(today.getTime() - 86400000).toISOString().split("T")[0], priority: "Critical", status: "Todo", categoryId: 1, estimatedMin: 90, tags: ["bug", "urgent"], subtasks: [], recurrence: "None", pinned: false, completed: false },
  ]);

  const [categories, setCategories] = useLS("pos_cats", DEFAULT_CATEGORIES);
  const [settings, setSettings] = useLS("pos_settings", { dark: false, accent: "#2d6a4f", accentLight: "#d8f3dc", focusMin: 25, showCompleted: true, autoArchive: false });

  const [section, setSection] = useState("dashboard");
  const [editTask, setEditTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [focusTask, setFocusTask] = useState(null);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Apply theme
  useEffect(() => {
    document.documentElement.className = settings.dark ? "dark" : "";
    document.documentElement.style.setProperty("--accent", settings.accent);
    document.documentElement.style.setProperty("--accent-light", settings.accentLight);
    document.documentElement.style.setProperty("--accent-mid", settings.accent + "cc");
  }, [settings]);

  // Keyboard shortcuts
  useEffect(() => {
    function onKey(e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;
      if (e.key === "n" || e.key === "N") { setEditTask(null); setShowModal(true); }
      if (e.key === "f" || e.key === "F") { setFocusMode(true); }
      if (e.key === "Escape") { setShowModal(false); setFocusMode(false); setShowSearch(false); }
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setShowSearch(s => !s); }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function saveTask(t) {
    setTasks(prev => {
      const exists = prev.find(x => x.id === t.id);
      return exists ? prev.map(x => x.id === t.id ? t : x) : [t, ...prev];
    });
    setShowModal(false);
    setEditTask(null);
  }

  function toggleTask(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }

  function deleteTask(id) { setTasks(prev => prev.filter(t => t.id !== id)); }

  function duplicateTask(t) {
    const dup = { ...t, id: genId(), title: t.title + " (copy)", pinned: false };
    setTasks(prev => [dup, ...prev]);
  }

  function pinTask(id) { setTasks(prev => prev.map(t => t.id === id ? { ...t, pinned: !t.pinned } : t)); }

  function openFocus(task) { setFocusTask(task); setFocusMode(true); }

  const pendingCount = tasks.filter(t => !t.completed && t.status !== "Archived").length;
  const overdueCount = tasks.filter(t => isOverdue(t.dueDate) && !t.completed).length;

  const navItems = [
  {
    id: "dashboard",
    icon: <LayoutDashboard size={18} strokeWidth={2.2} />,
    label: "Dashboard"
  },
  {
    id: "tasks",
    icon: <CheckSquare size={18} strokeWidth={2.2} />,
    label: "Tasks",
    badge: pendingCount > 0 ? pendingCount : null
  },
  {
    id: "calendar",
    icon: <CalendarDays size={18} strokeWidth={2.2} />,
    label: "Calendar"
  },
  {
    id: "focus",
    icon: <Timer size={18} strokeWidth={2.2} />,
    label: "Focus Mode"
  },
  {
    id: "analytics",
    icon: <BarChart3 size={18} strokeWidth={2.2} />,
    label: "Analytics"
  },
  {
    id: "categories",
    icon: <Tags size={18} strokeWidth={2.2} />,
    label: "Categories"
  },
  {
    id: "settings",
    icon: <Settings2 size={18} strokeWidth={2.2} />,
    label: "Settings"
  },
];

  const SECTION_TITLES = {
    dashboard: "Dashboard", tasks: "Tasks", calendar: "Calendar",
    focus: "Focus Mode", analytics: "Analytics", categories: "Categories", settings: "Settings",
  };

  function handleNavClick(id) {
    if (id === "focus") { setFocusMode(true); return; }
    setSection(id);
    setMobileNav(false);
  }

  return (
    <>
      <GlobalStyles />
      <div className="app">
        {/* Mobile overlay */}
        {mobileNav && <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 40 }} onClick={() => setMobileNav(false)} />}

        {/* Sidebar */}
        <nav className={`sidebar${mobileNav ? " open" : ""}`}>
          <div className="sidebar-logo">
            <div className="logo-icon">F</div>
            <div>
              <div className="logo-text">Flowstate</div>
              <div className="logo-sub">Productivity OS</div>
            </div>
          </div>

          <div className="nav-section">
            <div className="nav-label">Main</div>
            {navItems.map(item => (
              <div key={item.id}
                className={`nav-item${section === item.id ? " active" : ""}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge > 99 ? "99+" : item.badge}</span>}
              </div>
            ))}
          </div>

          {overdueCount > 0 && (
            <div style={{ margin: "0 12px", background: "var(--red-light)", border: "1px solid var(--red)", borderRadius: 10, padding: "10px 12px" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--red)" }}>⚠ {overdueCount} overdue</div>
              <div style={{ fontSize: 11, color: "var(--red)", opacity: 0.8, marginTop: 2 }}>Tasks need attention</div>
            </div>
          )}

          <div className="sidebar-footer">
            <button
              className="nav-item"
              style={{
                width: "100%",
                justifyContent: "flex-start",
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.opacity = "0.9";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.opacity = "1";
                e.currentTarget.style.transform = "translateY(0)";
              }}
              onClick={() => {
                setEditTask(null);
                setShowModal(true);
              }}
            >
              <span className="nav-icon" style={{ color: "#fff" }}>＋</span>
              New Task
            </button>
            <div className="sep" />
            <div style={{ fontSize: 11, color: "var(--text3)", padding: "4px 8px" }}>
              {tasks.filter(t => t.completed).length} tasks completed all-time
            </div>
          </div>
        </nav>

        {/* Main */}
        <main className="main">
          <header className="main-header">
            <button className="btn btn-icon" onClick={() => setMobileNav(!mobileNav)} style={{ display: "none" }}>☰</button>
            <h1>{SECTION_TITLES[section]}</h1>

            {showSearch ? (
              <div className="search-bar" style={{ flex: 1, maxWidth: 400 }}>
                <span>🔍</span>
                <input
                  className="search-input" autoFocus
                  placeholder="Search tasks, tags, categories…"
                  value={globalSearch}
                  onChange={e => setGlobalSearch(e.target.value)}
                  onKeyDown={e => { if (e.key === "Escape") { setShowSearch(false); setGlobalSearch(""); }}}
                />
                <button style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text3)" }} onClick={() => { setShowSearch(false); setGlobalSearch(""); }}>✕</button>
              </div>
            ) : (
              <button className="search-bar" onClick={() => setShowSearch(true)} style={{ minWidth: 160 }}>
                <span>🔍</span> <span>Search</span>
                <span style={{ marginLeft: "auto", fontSize: 10, opacity: 0.6 }}>⌘K</span>
              </button>
            )}

            <button className="btn btn-primary" onClick={() => { setEditTask(null); setShowModal(true); }}>
              + New Task
            </button>
            <button
              className={`theme-toggle${settings.dark ? " dark" : ""}`}
              onClick={() => setSettings(s => ({ ...s, dark: !s.dark }))}
              title={settings.dark ? "Light mode" : "Dark mode"}
            >
              {settings.dark ? (
                <Sun size={17} strokeWidth={2.3} />
              ) : (
                <Moon size={17} strokeWidth={2.3} />
              )}
            </button>
          </header>

          <div className="main-content">
            {section === "dashboard" && <Dashboard tasks={tasks} categories={categories} />}
            {section === "tasks" && (
              <Tasks tasks={tasks} categories={categories}
                onToggle={toggleTask} onEdit={t => { setEditTask(t); setShowModal(true); }}
                onDelete={deleteTask} onDuplicate={duplicateTask} onPin={pinTask}
                onFocus={openFocus} onNew={() => { setEditTask(null); setShowModal(true); }}
              />
            )}
            {section === "calendar" && <Calendar tasks={tasks} onEdit={t => { setEditTask(t); setShowModal(true); }} />}
            {section === "analytics" && <Analytics tasks={tasks} categories={categories} />}
            {section === "categories" && <Categories categories={categories} tasks={tasks} onChange={setCategories} />}
            {section === "settings" && <Settings settings={settings} onChange={setSettings} />}
          </div>
        </main>

        {/* Task Modal */}
        {showModal && (
          <TaskModal
            task={editTask}
            categories={categories}
            onSave={saveTask}
            onClose={() => { setShowModal(false); setEditTask(null); }}
          />
        )}

        {/* Focus Mode */}
        {focusMode && (
          <FocusMode task={focusTask} onClose={() => { setFocusMode(false); setFocusTask(null); }} />
        )}
      </div>
    </>
  );
}
