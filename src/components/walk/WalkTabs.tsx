import { useRef, type KeyboardEvent } from 'react';
import { panelId, tabId, type WalkTabKey } from './walkTabIds';

interface TabDef {
  key: WalkTabKey;
  label: string;
  count: number;
}

interface WalkTabsProps {
  tabs: TabDef[];
  selected: WalkTabKey;
  onSelect: (key: WalkTabKey) => void;
}

/** 예정 / 지난 모임 탭 바. 좌우 화살표로 탭을 옮길 수 있다. */
export function WalkTabs({ tabs, selected, onSelect }: WalkTabsProps) {
  const refs = useRef<Partial<Record<WalkTabKey, HTMLButtonElement | null>>>({});

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = tabs[(index + step + tabs.length) % tabs.length];
    onSelect(next.key);
    refs.current[next.key]?.focus();
  };

  return (
    <div className="tabs" role="tablist" aria-label="모임 구분">
      {tabs.map((tab, index) => {
        const isSelected = tab.key === selected;
        return (
          <button
            key={tab.key}
            ref={(el) => {
              refs.current[tab.key] = el;
            }}
            className="tab"
            type="button"
            role="tab"
            id={tabId(tab.key)}
            aria-selected={isSelected}
            aria-controls={panelId(tab.key)}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(tab.key)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label} <span className="tab__count">({tab.count})</span>
          </button>
        );
      })}
    </div>
  );
}
