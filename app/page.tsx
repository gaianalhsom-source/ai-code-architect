"use client";

import { useState } from "react";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submitTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "The request failed.");
      setAnswer(data.answer || "The model returned an empty response.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="/"> <span className="brand-mark">⌘</span> AI Code Architect</a>
        <span className="status"><i /> Development workspace</span>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR AI SOFTWARE ENGINEERING WORKSPACE</p>
        <h1>Build, debug, and improve<br /><span>software with an AI partner.</span></h1>
        <p className="intro">Describe a coding task. Get an implementation plan, code, debugging guidance, and clear next steps.</p>
      </section>

      <section className="workspace">
        <div className="panel-heading">
          <div><span className="step">01</span><h2>Describe your task</h2></div>
          <span className="hint">OpenAI-powered assistant</span>
        </div>
        <form onSubmit={submitTask}>
          <label htmlFor="task">What should we work on?</label>
          <textarea
            id="task"
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            placeholder="Example: Review this TypeScript function, find the bug, and suggest a safe fix..."
            maxLength={20000}
            required
          />
          <div className="form-footer">
            <span>{prompt.length.toLocaleString()} / 20,000</span>
            <button type="submit" disabled={busy || !prompt.trim()}>{busy ? "Working..." : "Ask AI Architect"} <span>→</span></button>
          </div>
        </form>
      </section>

      {(busy || answer || error) && (
        <section className="result">
          <div className="panel-heading"><div><span className="step">02</span><h2>Architect response</h2></div></div>
          {busy && <p className="muted">Analyzing your request...</p>}
          {error && <p className="error">{error}</p>}
          {answer && <pre className="answer">{answer}</pre>}
        </section>
      )}

      <footer>
        <span>AI Code Architect · Early foundation release</span>
        <span>API keys stay on the server</span>
      </footer>
    </main>
  );
}