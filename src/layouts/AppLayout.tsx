import React, { type ReactNode } from 'react';
import { useAssistantUI } from '../state/assistantUI.tsx';
import { AssistantPanel } from '../components/AssistantPanel/AssistantPanel';

interface AppLayoutProps {
  children: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { isOpen } = useAssistantUI();

  if (!isOpen) {
    // When closed, render only main content (no gap, no panel)
    return <>{children}</>;
  }

  // When open, render main content + 20px gap + assistant panel
  return (
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        transition: 'all 200ms ease',
      }}
    >
      {/* Main Content */}
      <div
        style={{
          flex: 1,
          minWidth: 0, // Prevent flex item from overflowing
          transition: 'flex 200ms ease',
        }}
      >
        {children}
      </div>

      {/* 20px Gap */}
      <div
        style={{
          width: '20px',
          flexShrink: 0,
        }}
      />

      {/* Assistant Panel */}
      <div
        style={{
          flexShrink: 0,
          height: '100%',
          transition: 'width 200ms ease',
        }}
      >
        <AssistantPanel />
      </div>
    </div>
  );
};

