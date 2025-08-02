import { Component } from 'react';

class ErrorBoundary extends Component {
    state = { hasError: false, error: null };

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    render() {
        if (this.state.hasError) {
        return (
            <div>
            <h2>Something went wrong with the map.</h2>
            <p>Error: {this.state.error.message}</p>
            <p>Please try refreshing the page or check your internet connection.</p>
            </div>
        );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;