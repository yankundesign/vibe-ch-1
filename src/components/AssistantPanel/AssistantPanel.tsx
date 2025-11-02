import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Button, Text, Icon } from '@momentum-design/components/react';
import { useAssistantUI } from '../../state/assistantUI.tsx';
import { sendMessage, type Message } from '../../services/openai';
import styles from './AssistantPanel.module.css';

const SUGGESTIONS = [
  { text: "Modify configuration", icon: "settings-bold" },
  { text: "Analyze data for insights", icon: "analysis-bold" },
  { text: "Get insights from reports", icon: "document-bold" },
  { text: "Ask about devices and workspace", icon: "devices-bold" }
];

export const AssistantPanel: React.FC = () => {
  const { setOpen, setWidth, widthPx } = useAssistantUI();
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isResizing, setIsResizing] = useState(false);

  const handleClose = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setInputValue(suggestion);
    inputRef.current?.focus();
  }, []);

  const handleRefresh = useCallback(() => {
    // TODO: Implement refresh functionality
    console.log('Refresh clicked');
  }, []);

  const handleFullscreen = useCallback(() => {
    // TODO: Implement fullscreen functionality
    console.log('Fullscreen clicked');
  }, []);

  const handleMenu = useCallback(() => {
    // TODO: Implement menu functionality
    console.log('Menu clicked');
  }, []);

  const handleAddContext = useCallback(() => {
    // TODO: Implement add context functionality
    console.log('Add context clicked');
  }, []);

  const handleSendClick = useCallback(async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: inputValue.trim()
    };

    // Add user message immediately
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setError(null);
    setIsLoading(true);

    try {
      // Prepare messages for API (include system message)
      const systemMessage: Message = {
        role: 'system',
        content: 'You are a helpful Cisco AI Assistant. You assist users with Webex workspace management, analytics, and insights. Be concise and helpful.'
      };

      const apiMessages = [systemMessage, ...messages, userMessage];
      
      // Get AI response
      const aiResponse = await sendMessage(apiMessages);
      
      // Add AI response
      const assistantMessage: Message = {
        role: 'assistant',
        content: aiResponse
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error('Failed to get AI response:', err);
      setError('Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [inputValue, messages, isLoading]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendClick();
    }
  }, [handleSendClick]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Resize handle functionality
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  }, []);

  useEffect(() => {
    if (!isResizing) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!panelRef.current) return;
      
      const panelRect = panelRef.current.getBoundingClientRect();
      const newWidth = panelRect.right - e.clientX;
      
      // Update width live during drag (will be clamped in setWidth)
      setWidth(newWidth);
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, setWidth]);

  return (
    <div
      ref={panelRef}
      id="assistantPanel"
      role="complementary"
      aria-label="AI Assistant"
      className={styles.assistantPanel}
      style={{ width: `${widthPx}px` }}
    >
      {/* Resize Handle */}
      <div
        className={styles.assistantPanel__resizeHandle}
        onMouseDown={handleMouseDown}
        aria-description="Drag to resize assistant panel"
      />

      {/* Header */}
      <div className={styles.assistantPanel__header}>
        <div className={styles.assistantPanel__headerLeft}>
          <Button
            variant="tertiary"
            size={32}
            prefixIcon="list-menu-bold"
            aria-label="Menu"
            onClick={handleMenu}
            className={styles.assistantPanel__headerButton}
          />
          <Text type="heading-small-bold" tagname="h2" className={styles.assistantPanel__title}>
            Cisco AI Assistant
          </Text>
        </div>
        <div className={styles.assistantPanel__headerRight}>
          <Button
            variant="tertiary"
            size={32}
            prefixIcon="refresh-bold"
            aria-label="Refresh"
            onClick={handleRefresh}
            className={styles.assistantPanel__headerButton}
          />
          <Button
            variant="tertiary"
            size={32}
            prefixIcon="maximize-bold"
            aria-label="Fullscreen"
            onClick={handleFullscreen}
            className={styles.assistantPanel__headerButton}
          />
          <Button
            variant="tertiary"
            size={32}
            prefixIcon="cancel-bold"
            aria-label="Close assistant"
            onClick={handleClose}
            className={styles.assistantPanel__headerButton}
          />
        </div>
      </div>

      {/* Main Content - Landing State or Messages */}
      <div className={styles.assistantPanel__main}>
        {messages.length === 0 ? (
          // Landing State
          <div className={styles.assistantPanel__landing}>
            <div className={styles.assistantPanel__logoContainer}>
              <svg className={styles.assistantPanel__logo} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="webexBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#0D5EAF', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#0C7ECA', stopOpacity: 1 }} />
                  </linearGradient>
                  <linearGradient id="webexCyan" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: '#00BCF2', stopOpacity: 1 }} />
                    <stop offset="50%" style={{ stopColor: '#4DD4CE', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: '#7DE0A8', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                <circle cx="28" cy="40" r="26" fill="url(#webexBlue)"/>
                <circle cx="52" cy="34" r="21" fill="url(#webexCyan)"/>
              </svg>
            </div>
            
            <Text type="heading-large-bold" tagname="h3" className={styles.assistantPanel__landingTitle}>
              How can I help today?
            </Text>

            {/* Suggestions */}
            <div className={styles.assistantPanel__suggestions}>
              {SUGGESTIONS.map((suggestion, index) => (
                <button
                  key={index}
                  className={styles.assistantPanel__suggestionButton}
                  onClick={() => handleSuggestionClick(suggestion.text)}
                >
                  <Icon name={suggestion.icon as any} size={20} className={styles.assistantPanel__suggestionIcon} />
                  <span>{suggestion.text}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          // Messages View
          <div className={styles.assistantPanel__messages}>
            {messages.map((message, index) => (
              <div
                key={index}
                className={`${styles.assistantPanel__message} ${
                  message.role === 'user' 
                    ? styles.assistantPanel__message_user 
                    : styles.assistantPanel__message_assistant
                }`}
              >
                <div className={styles.assistantPanel__messageContent}>
                  {message.content}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className={`${styles.assistantPanel__message} ${styles.assistantPanel__message_assistant}`}>
                <div className={styles.assistantPanel__messageContent}>
                  <span className={styles.assistantPanel__typing}>Thinking...</span>
                </div>
              </div>
            )}
            
            {error && (
              <div className={styles.assistantPanel__error}>
                {error}
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Bar */}
      <div className={styles.assistantPanel__footer}>
        <button 
          className={styles.assistantPanel__contextButton}
          onClick={handleAddContext}
        >
          <span className={styles.assistantPanel__atSymbol}>@</span>
          <span>Add context</span>
        </button>
        
        <div className={styles.assistantPanel__inputBar}>
          <input
            ref={inputRef}
            type="text"
            className={styles.assistantPanel__input}
            placeholder="Ask Cisco AI Assistant"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button
            variant="tertiary"
            size={32}
            prefixIcon="send-filled"
            aria-label="Send message"
            onClick={handleSendClick}
            className={styles.assistantPanel__sendButton}
            disabled={!inputValue.trim()}
          />
        </div>

        <p className={styles.assistantPanel__disclaimer}>
          Assistant can make mistakes. Verify responses.
        </p>
      </div>
    </div>
  );
};

