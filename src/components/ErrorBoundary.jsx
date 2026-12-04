import { Component } from 'react'

// Shows a message instead of a blank page if something crashes while rendering.
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <div className="container page center">
        <p className="kicker">Something went wrong</p>
        <h1>This room failed to load</h1>
        <p className="muted">{String(this.state.error.message || this.state.error)}</p>
        <a href="/" className="btn">Back to the entrance</a>
      </div>
    )
  }
}
