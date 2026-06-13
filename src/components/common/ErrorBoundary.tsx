"use client";

import React, { ReactNode } from "react";
import GlassCard from "../ui/GlassEffect/GlassCard";
import GlassButton from "../ui/GlassEffect/GlassButton";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by ErrorBoundary:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex-center min-h-[80vh] section-padding-sm w-full">
          <GlassCard variant="cyan" className="text-center spacing-lg h-full ">
            <h1 className="text-responsive-3xl font-bold mb-4 text-red-500">
              Oops! Something went wrong
            </h1>
            <p className="text-responsive-lg mb-6 max-w-2xl mx-auto">
              We encountered an unexpected error. Please try again or contact
              support if the problem persists.
            </p>
            {process.env.NODE_ENV === "development" && this.state.error && (
              <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 mb-6 text-left text-sm overflow-auto max-h-48">
                <p className="font-mono text-red-400">
                  {this.state.error.toString()}
                </p>
              </div>
            )}
            <GlassButton
              onClick={this.handleReset}
              variant="cyan"
              size="lg"
              className="gap-2"
              fullWidth
            >
              Try Again
            </GlassButton>
          </GlassCard>
        </div>
      );
    }

    return this.props.children;
  }
}