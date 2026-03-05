import { useState, useEffect, useRef, useCallback } from "react";
import { Code, Play, CheckCircle2, Loader2, Copy, Check, Terminal } from "lucide-react";

interface AnimatedCodeBlockProps {
  code: string;
  language: string;
  status?: "executed" | "pending" | "live";
  blockId: string;
}

// Simple syntax highlighting
function highlightLine(line: string, language: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  let remaining = line;
  let keyIdx = 0;

  const pushToken = (text: string, className: string) => {
    tokens.push(
      <span key={keyIdx++} className={className}>
        {text}
      </span>
    );
  };

  // Process character by character with regex patterns
  const patterns: { regex: RegExp; className: string }[] = [];

  if (language === "Python" || language === "python") {
    patterns.push(
      { regex: /^(#[^\n]*)/, className: "text-[#6a9955]" }, // comments
      { regex: /^("""[^]*?"""|'''[^]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/, className: "text-[#ce9178]" }, // strings
      { regex: /^(f"(?:[^"\\]|\\.)*"|f'(?:[^'\\]|\\.)*')/, className: "text-[#ce9178]" }, // f-strings
      { regex: /^\b(def|class|import|from|return|if|elif|else|for|while|with|as|try|except|finally|raise|assert|yield|lambda|and|or|not|in|is|True|False|None|self|async|await)\b/, className: "text-[#c586c0]" }, // keywords
      { regex: /^\b(print|len|range|int|str|float|list|dict|set|tuple|type|isinstance|enumerate|zip|map|filter|sorted|min|max|sum|abs|round|open|super)\b/, className: "text-[#dcdcaa]" }, // builtins
      { regex: /^\b(\d+\.?\d*)\b/, className: "text-[#b5cea8]" }, // numbers
      { regex: /^([A-Z]\w*)/, className: "text-[#4ec9b0]" }, // class names
      { regex: /^(\w+)(?=\()/, className: "text-[#dcdcaa]" }, // function calls
      { regex: /^([\[\]{}(),:=+\-*/<>!&|@%^~])/, className: "text-[#d4d4d4]" }, // operators
    );
  } else if (language === "SQL" || language === "sql") {
    patterns.push(
      { regex: /^(--[^\n]*)/, className: "text-[#6a9955]" }, // comments
      { regex: /^('(?:[^'\\]|\\.)*')/, className: "text-[#ce9178]" }, // strings
      { regex: /^\b(SELECT|FROM|WHERE|AND|OR|NOT|IN|AS|ON|JOIN|LEFT|RIGHT|INNER|OUTER|GROUP|BY|ORDER|HAVING|LIMIT|OFFSET|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|TABLE|INDEX|VIEW|CASE|WHEN|THEN|ELSE|END|WITH|UNION|ALL|DISTINCT|EXISTS|BETWEEN|LIKE|IS|NULL|TRUE|FALSE|ASC|DESC|COUNT|AVG|SUM|MIN|MAX|ROUND|COALESCE|INTERVAL|NOW)\b/i, className: "text-[#569cd6]" }, // keywords
      { regex: /^\b(\d+\.?\d*)\b/, className: "text-[#b5cea8]" }, // numbers
    );
  } else if (language === "YAML" || language === "yaml") {
    patterns.push(
      { regex: /^(#[^\n]*)/, className: "text-[#6a9955]" }, // comments
      { regex: /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/, className: "text-[#ce9178]" }, // strings
      { regex: /^(\w[\w.-]*):/, className: "text-[#9cdcfe]" }, // keys
      { regex: /^\b(true|false|null|yes|no)\b/i, className: "text-[#569cd6]" }, // booleans
      { regex: /^\b(\d+\.?\d*%?)\b/, className: "text-[#b5cea8]" }, // numbers
      { regex: /^(-\s)/, className: "text-[#d4d4d4]" }, // list dashes
    );
  } else if (language === "REST API" || language === "rest") {
    patterns.push(
      { regex: /^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\b/, className: "text-[#c586c0]" }, // methods
      { regex: /^(\/[\w{}/.-]+)/, className: "text-[#4ec9b0]" }, // paths
      { regex: /^("(?:[^"\\]|\\.)*")/, className: "text-[#ce9178]" }, // strings
      { regex: /^\b(Authorization|Content-Type|X-[\w-]+|Response)\b/, className: "text-[#9cdcfe]" }, // headers
      { regex: /^\b(\d+\.?\d*)\b/, className: "text-[#b5cea8]" }, // numbers
      { regex: /^\b(true|false|null)\b/, className: "text-[#569cd6]" }, // literals
      { regex: /^([{}[\]:,])/, className: "text-[#d4d4d4]" }, // brackets
    );
  }

  while (remaining.length > 0) {
    let matched = false;
    for (const pat of patterns) {
      const match = remaining.match(pat.regex);
      if (match) {
        pushToken(match[0], pat.className);
        remaining = remaining.slice(match[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Take one character as plain text
      const nextSpecial = remaining.slice(1).search(/[#"'\/\w\d[\]{}(),:=+\-*<>!&|@%^~-]/);
      const len = nextSpecial === -1 ? remaining.length : nextSpecial + 1;
      pushToken(remaining.slice(0, len), "text-[#d4d4d4]");
      remaining = remaining.slice(len);
    }
  }

  return tokens;
}

export function AnimatedCodeBlock({ code, language, status, blockId }: AnimatedCodeBlockProps) {
  const lines = code.split("\n");
  const [visibleLines, setVisibleLines] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [copied, setCopied] = useState(false);
  const [executionTime, setExecutionTime] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);

  const startAnimation = useCallback(() => {
    setVisibleLines(0);
    setIsRunning(true);
    setIsComplete(false);
    setExecutionTime(0);
    startTimeRef.current = Date.now();

    let currentLine = 0;
    const totalLines = lines.length;

    const reveal = () => {
      currentLine++;
      setVisibleLines(currentLine);
      setExecutionTime(Date.now() - startTimeRef.current);

      // Auto-scroll to bottom
      if (containerRef.current) {
        const scrollEl = containerRef.current;
        scrollEl.scrollTop = scrollEl.scrollHeight;
      }

      if (currentLine < totalLines) {
        // Calculate delay to spread animation over ~2.5-3 seconds total
        const targetDuration = 2500; // ms
        const baseDelay = targetDuration / totalLines;
        const line = lines[currentLine];
        const isEmpty = line.trim() === "";
        const isComment = line.trim().startsWith("#") || line.trim().startsWith("--") || line.trim().startsWith("//");
        // Add variation: empty lines faster, comments slightly slower, code lines with jitter
        const jitter = (Math.random() - 0.3) * baseDelay * 0.6;
        const delay = isEmpty ? baseDelay * 0.4 : isComment ? baseDelay * 0.8 + jitter : baseDelay + jitter;
        animFrameRef.current = window.setTimeout(reveal, Math.max(20, delay)) as unknown as number;
      } else {
        setIsRunning(false);
        setIsComplete(true);
        setExecutionTime(Date.now() - startTimeRef.current);
      }
    };

    // Start after a brief pause
    animFrameRef.current = window.setTimeout(reveal, 150) as unknown as number;
  }, [lines]);

  // Auto-start animation on mount
  useEffect(() => {
    startAnimation();
    return () => {
      if (animFrameRef.current) clearTimeout(animFrameRef.current);
    };
  }, [blockId]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReplay = () => {
    if (animFrameRef.current) clearTimeout(animFrameRef.current);
    startAnimation();
  };

  const statusLabel = status === "executed" ? "Executed" : status === "live" ? "Live" : "Pending";
  const statusDotColor = status === "executed" ? "bg-green-400" : status === "live" ? "bg-blue-400" : "bg-amber-400";

  return (
    <div className="border-t border-[#2a2a3e] bg-[#1a1a2e] overflow-hidden">
      {/* Terminal header bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#151525] border-b border-[#2a2a3e]">
        <div className="flex items-center gap-2">
          {isRunning && (
            <div className="flex items-center gap-1">
              <Loader2 className="w-2.5 h-2.5 text-blue-400 animate-spin" />
              <span className="text-[8px] text-blue-400 font-mono">executing...</span>
            </div>
          )}
          {isComplete && (
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5 text-green-400" />
              <span className="text-[8px] text-green-400 font-mono">completed in {executionTime}ms</span>
            </div>
          )}
          {!isRunning && !isComplete && (
            <div className="flex items-center gap-1">
              <Terminal className="w-2.5 h-2.5 text-gray-500" />
              <span className="text-[8px] text-gray-500 font-mono">ready</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          <div className={`w-[5px] h-[5px] rounded-full ${statusDotColor} ${status === "live" ? "animate-pulse" : ""}`} />
          <span className="text-[8px] text-gray-500 font-mono">{statusLabel}</span>
        </div>
      </div>

      {/* Code area */}
      <div
        ref={containerRef}
        className="overflow-auto max-h-[280px] scrollbar-thin"
        style={{ scrollbarWidth: "thin", scrollbarColor: "#333 #1a1a2e" }}
      >
        <div className="flex min-w-0">
          {/* Line numbers gutter */}
          <div className="sticky left-0 bg-[#151525] border-r border-[#2a2a3e] select-none shrink-0 z-10">
            {lines.map((_, i) => (
              <div
                key={i}
                className={`px-2.5 text-right text-[10px] font-mono leading-[1.7] transition-all duration-150 ${
                  i < visibleLines
                    ? "text-gray-600"
                    : "text-transparent"
                } ${i === visibleLines - 1 && isRunning ? "text-blue-500" : ""}`}
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code content */}
          <div className="flex-1 py-0 px-3 overflow-x-auto">
            {lines.map((line, i) => {
              const isVisible = i < visibleLines;
              const isCurrentLine = i === visibleLines - 1 && isRunning;
              const isNewlyRevealed = i === visibleLines - 1;

              return (
                <div
                  key={i}
                  className={`text-[10px] font-mono leading-[1.7] whitespace-pre transition-all duration-200 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-1"
                  } ${isCurrentLine ? "bg-[#1e2a3e]/60 -mx-3 px-3 border-l-2 border-blue-500" : ""}`}
                >
                  {isVisible && (
                    <>
                      {highlightLine(line, language)}
                      {isNewlyRevealed && isRunning && (
                        <span className="inline-block w-[6px] h-[13px] bg-blue-400 ml-0.5 animate-pulse align-middle" />
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#151525] border-t border-[#2a2a3e]">
        <div className="flex items-center gap-2">
          <span className="text-[8px] text-gray-600 font-mono">
            {isRunning
              ? `Line ${visibleLines}/${lines.length}`
              : `${lines.length} lines`}
          </span>
          {isRunning && (
            <div className="w-16 h-1 bg-[#2a2a3e] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-100"
                style={{ width: `${(visibleLines / lines.length) * 100}%` }}
              />
            </div>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleReplay}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] text-gray-500 hover:text-blue-400 hover:bg-[#2a2a3e] transition-colors cursor-pointer font-mono"
            title="Replay execution"
          >
            <Play className="w-2.5 h-2.5" />
            replay
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[8px] text-gray-500 hover:text-green-400 hover:bg-[#2a2a3e] transition-colors cursor-pointer font-mono"
            title="Copy code"
          >
            {copied ? <Check className="w-2.5 h-2.5 text-green-400" /> : <Copy className="w-2.5 h-2.5" />}
            {copied ? "copied!" : "copy"}
          </button>
        </div>
      </div>
    </div>
  );
}