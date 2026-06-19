"use client";

import React from "react";

interface Props {
  children: React.ReactNode;
}
interface State {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("Portfolio render error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-base px-6 text-center">
          <p className="font-mono text-sm text-accent-cyan">{"// something broke"}</p>
          <h1 className="font-display text-2xl text-ink">
            This section hit a snag.
          </h1>
          <p className="max-w-md text-ink-muted">
            Refresh the page to try again. If the problem continues, reach out
            directly via the contact section.
          </p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="rounded-full bg-grad-primary px-6 py-2 text-sm font-medium text-base"
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
