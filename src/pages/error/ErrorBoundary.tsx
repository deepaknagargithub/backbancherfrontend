import { Component, ErrorInfo, ReactNode } from "react";

//Components
import { SomethingWentWrong } from "./SomethingWentWrong";

//Types
interface Props {
  children: ReactNode;
}
interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false, // Track error state
  };

  // Update state on error
  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  // Log error details
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return <SomethingWentWrong />; // Render fallback UI
    }

    return this.props.children; // Render child components
  }
}
