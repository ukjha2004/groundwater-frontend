import { Component } from "react";

/* If one page fails to render, show a message instead of a blank site. */
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    console.error("Page failed to render:", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="prototype-warning load-error">
          <span>⚠️</span>
          <div>
            <strong>This page could not be displayed.</strong>
            <p>Please choose another page from the menu, or reload the site.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
