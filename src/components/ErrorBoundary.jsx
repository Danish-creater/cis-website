import { Component } from 'react';

// Keeps the header, footer and chat working even if one page crashes.
export default class ErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidCatch(error, info) { console.error(error, info); }
  render() {
    if (this.state.error) {
      return (
        <section className="section center">
          <h2>Something went wrong.</h2>
          <button className="btn btn-primary" onClick={() => location.reload()}>Reload page</button>
        </section>
      );
    }
    return this.props.children;
  }
}
