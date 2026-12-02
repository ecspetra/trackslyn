import { Component, ErrorInfo, ReactNode } from 'react';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import styles from './ErrorBoundary.module.scss';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  private handleReload = () => window.location.reload();

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <main className={styles.fallback}>
        <StatusMessage actionLabel="Reload" onAction={this.handleReload}>
          Something went wrong. Reload the page to continue listening.
        </StatusMessage>
      </main>
    );
  }
}
