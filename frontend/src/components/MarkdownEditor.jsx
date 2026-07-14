import { useState, useEffect, useCallback } from 'react';
import MDEditor from '@uiw/react-md-editor';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { AlertCircle } from 'lucide-react';

export function MarkdownEditor({
  value,
  onChange,
  placeholder = 'Write your post here... (Markdown supported)',
  id = 'markdown-editor',
  draftKey = null,
  onAutoSave = null,
  autoSaveDelay = 5000,
}) {
  const [localValue, setLocalValue] = useState(value || '');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);

  // Load draft from localStorage on mount if draftKey provided
  useEffect(() => {
    if (draftKey) {
      const draft = localStorage.getItem(`draft-${draftKey}`);
      if (draft) {
        setLocalValue(draft);
        onChange?.(draft);
        setHasUnsavedChanges(false);
      }
    }
  }, [draftKey]);

  // Update counts when content changes
  useEffect(() => {
    setCharCount(localValue.length);
    // Simple word count (split by whitespace)
    const words = localValue.trim().split(/\s+/).filter(w => w.length > 0).length;
    setWordCount(words);
  }, [localValue]);

  // Autosave to localStorage
  useEffect(() => {
    if (!draftKey) return;

    const timer = setTimeout(() => {
      localStorage.setItem(`draft-${draftKey}`, localValue);
      if (onAutoSave) {
        onAutoSave(localValue);
      }
    }, autoSaveDelay);

    return () => clearTimeout(timer);
  }, [localValue, draftKey, autoSaveDelay, onAutoSave]);

  // Warn on unsaved changes when leaving
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const handleChange = useCallback((val) => {
    setLocalValue(val || '');
    onChange?.(val || '');
    setHasUnsavedChanges(true);
  }, [onChange]);

  const clearDraft = useCallback(() => {
    if (draftKey) {
      localStorage.removeItem(`draft-${draftKey}`);
    }
    setHasUnsavedChanges(false);
  }, [draftKey]);

  return (
    <div className="space-y-5">
      {/* Stats Bar */}
      <div className="glass-card glass-input flex items-center justify-between px-5 py-3 rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.10)',
        }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-text-secondary-theme font-medium">
            <span className="inline-flex items-center gap-1">
              <span>📝</span>
              {charCount.toLocaleString()} characters
            </span>
            <span className="text-text-secondary-theme/40">•</span>
            <span className="inline-flex items-center gap-1">
              <span>📊</span>
              {wordCount.toLocaleString()} words
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {hasUnsavedChanges && (
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium animate-pulse">
              <AlertCircle className="w-3.5 h-3.5" />
              Unsaved changes
            </div>
          )}
        </div>
      </div>

      {/* Editor Container */}
      <div 
        data-color-mode="dark"
        className="glass-panel rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.10)',
        }}
      >
        <MDEditor
          value={localValue}
          onChange={handleChange}
          preview="live"
          hideToolbar={false}
          visibleDragbar={false}
          height={450}
          textareaProps={{
            placeholder,
          }}
          className="!bg-transparent !text-text-primary-theme"
          contentStyle={{
            backgroundColor: 'transparent',
            color: 'var(--color-text-primary-theme)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '14px',
            padding: '20px',
            lineHeight: '1.6',
          }}
        />
      </div>

      {/* Live Preview Section */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 rounded-full"
            style={{ background: 'linear-gradient(to bottom, #3B82F6, #60A5FA)' }} />
          <h3 className="text-sm font-bold text-text-secondary-theme uppercase tracking-wide">Preview</h3>
        </div>
        <div className="prose dark:prose-invert max-w-none glass-panel rounded-2xl p-6 overflow-auto max-h-96 animate-blur-in"
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.10)',
          }}>
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              h1: ({...props}) => <h1 className="text-4xl font-bold mb-4 text-text-primary-theme mt-6" {...props} />,
              h2: ({...props}) => <h2 className="text-3xl font-bold mb-3 text-text-primary-theme mt-5" {...props} />,
              h3: ({...props}) => <h3 className="text-2xl font-bold mb-2 text-text-primary-theme mt-4" {...props} />,
              h4: ({...props}) => <h4 className="text-xl font-bold mb-2 text-text-secondary-theme mt-4" {...props} />,
              h5: ({...props}) => <h5 className="text-lg font-bold mb-2 text-text-secondary-theme mt-3" {...props} />,
              h6: ({...props}) => <h6 className="text-base font-bold mb-2 text-text-secondary-theme mt-3" {...props} />,
              p: ({...props}) => <p className="mb-4 text-text-secondary-theme leading-relaxed" {...props} />,
              a: ({...props}) => <a className="text-[#3B82F6] hover:text-[#67E8F9] underline transition-colors" {...props} />,
              blockquote: ({...props}) => <blockquote className="border-l-4 border-[#3B82F6] pl-4 my-4 text-text-secondary-theme italic rounded-lg py-3 px-4" style={{ background: 'rgba(59,130,246,0.06)' }} {...props} />,
              code: ({inline, ...props}) => 
                inline ? 
                  <code className="px-2 py-1 rounded text-sm text-[#3B82F6] font-mono" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }} {...props} /> :
                  <code className="block p-4 rounded-lg my-4 text-text-secondary-theme font-mono text-sm overflow-x-auto" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
              pre: ({...props}) => <pre className="rounded-lg my-4 overflow-x-auto" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', padding: '1rem' }} {...props} />,
              ul: ({...props}) => <ul className="list-disc list-inside mb-4 text-text-secondary-theme space-y-2 ml-2" {...props} />,
              ol: ({...props}) => <ol className="list-decimal list-inside mb-4 text-text-secondary-theme space-y-2 ml-2" {...props} />,
              li: ({...props}) => <li className="text-text-secondary-theme" {...props} />,
              table: ({...props}) => <table className="w-full border-collapse my-4 rounded-lg overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
              th: ({...props}) => <th className="px-4 py-2 text-[#3B82F6] font-bold text-left" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(59,130,246,0.08)' }} {...props} />,
              td: ({...props}) => <td className="px-4 py-2 text-text-secondary-theme" style={{ border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
              img: ({...props}) => <img className="max-w-full h-auto rounded-lg my-4" style={{ border: '1px solid rgba(255,255,255,0.08)' }} {...props} />,
              hr: ({...props}) => <hr className="my-6" style={{ borderColor: 'rgba(255,255,255,0.08)' }} {...props} />,
            }}
          >
            {localValue || placeholder}
          </ReactMarkdown>
        </div>
      </div>

      {/* Helper Text */}
      <div className="flex items-start gap-3 p-4 glass-card rounded-xl"
        style={{
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
        }}>
        <span className="text-lg mt-0.5">💡</span>
        <div className="text-xs text-text-secondary-theme leading-relaxed">
          Supports <code className="text-[#3B82F6]">**bold**</code>, <code className="text-[#3B82F6]">*italic*</code>, <code className="text-[#3B82F6]">`code`</code>, <code className="text-[#3B82F6]">[links](url)</code>, lists, tables, and more. Press <kbd className="text-text-secondary-theme font-mono text-xs">Ctrl+?</kbd> for shortcuts.
        </div>
      </div>
    </div>
  );
}
