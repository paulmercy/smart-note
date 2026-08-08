import { useState } from 'react';

interface TitleBarProps {
  opacity: number;
  setOpacity: (v: number) => void;
  opacityEnabled: boolean;
  onToggleOpacity: () => void;
  alwaysOnTop: boolean;
  onToggleAlwaysOnTop: () => void;
  textColor: 'white' | 'green';
  onToggleColor: () => void;
}

export function TitleBar({
  opacity,
  setOpacity,
  opacityEnabled,
  onToggleOpacity,
  alwaysOnTop,
  onToggleAlwaysOnTop,
  textColor,
  onToggleColor,
}: TitleBarProps) {
  const [sliderOpen, setSliderOpen] = useState(false);

  return (
    <div className="title-bar">
      {/* Drag region — the empty space between buttons lets you move the window */}
      <div className="title-bar-drag">
        <span className="title-bar-label">📝 Smart Note</span>
      </div>

      <div className="title-bar-actions">
        {/* Text color toggle */}
        <button
          className="tb-btn color-btn"
          title={`Text color: ${textColor}`}
          onClick={onToggleColor}
        >
          <span
            className="color-dot"
            style={{
              color: textColor === 'white' ? '#ffffff' : '#39FF14',
            }}
          >
            ●
          </span>
        </button>

        {/* Always-on-top toggle */}
        <button
          className={`tb-btn ${alwaysOnTop ? 'active' : ''}`}
          title={`Always on top: ${alwaysOnTop ? 'ON' : 'OFF'}`}
          onClick={onToggleAlwaysOnTop}
        >
          📌
        </button>

        {/* Opacity quick toggle + slider popover */}
        <div className="opacity-wrapper">
          <button
            className={`tb-btn ${opacityEnabled ? 'active' : ''}`}
            title="Toggle opacity"
            onClick={() => {
              onToggleOpacity();
              setSliderOpen((p) => !p);
            }}
          >
            {opacityEnabled ? '👁' : '🙈'}
          </button>
          {sliderOpen && (
            <div className="opacity-popover" onClick={(e) => e.stopPropagation()}>
              <label className="opacity-label">
                Opacity: {Math.round(opacity * 100)}%
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(opacity * 100)}
                onChange={(e) => setOpacity(Number(e.target.value) / 100)}
                className="opacity-slider"
              />
              <button
                className="opacity-close-btn"
                onClick={() => setSliderOpen(false)}
              >
                Done
              </button>
            </div>
          )}
        </div>

        {/* Minimize */}
        <button
          className="tb-btn"
          title="Minimize"
          onClick={() => window.api?.minimizeWindow()}
        >
          —
        </button>

        {/* Close */}
        <button
          className="tb-btn close-btn"
          title="Close"
          onClick={() => window.api?.closeWindow()}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
