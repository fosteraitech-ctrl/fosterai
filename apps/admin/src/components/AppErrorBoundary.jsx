import React from "react";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("Dashboard runtime error:", error, errorInfo);
  }

  render() {
    const { error, errorInfo } = this.state;

    if (error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            padding: "24px",
            background: "#f8fafc",
            color: "#0f172a",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <div
            style={{
              maxWidth: "960px",
              margin: "0 auto",
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px",
              boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
            }}
          >
            <h1 style={{ marginTop: 0, marginBottom: "12px", fontSize: "28px" }}>
              Dashboard runtime error
            </h1>
            <p style={{ marginTop: 0, marginBottom: "16px" }}>
              The app started, but a component crashed while rendering. The details below should point us to the exact file.
            </p>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                background: "#0f172a",
                color: "#e2e8f0",
                padding: "16px",
                borderRadius: "8px",
                overflowX: "auto",
              }}
            >
              {String(error?.stack || error?.message || error)}
            </pre>
            {errorInfo?.componentStack ? (
              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                  background: "#e2e8f0",
                  color: "#0f172a",
                  padding: "16px",
                  borderRadius: "8px",
                  overflowX: "auto",
                  marginTop: "16px",
                }}
              >
                {errorInfo.componentStack}
              </pre>
            ) : null}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default AppErrorBoundary;
