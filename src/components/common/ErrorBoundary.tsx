import { Component, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export default class ErrorBoundary extends Component<
  Props,
  State
> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#DCE0D9] p-5">
          <div className="w-full max-w-md rounded-xl bg-white p-8 text-center shadow">

            <AlertTriangle
              size={48}
              className="mx-auto mb-4 text-[#6B0F1A]"
            />

            <h1 className="text-2xl font-bold text-[#31081F]">
              Something went wrong
            </h1>

            <p className="mt-3 text-[#595959]">
              An unexpected error occurred.
              Please reload the application.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="mt-6 rounded-lg bg-[#6B0F1A] px-5 py-2 text-white"
            >
              Reload Application
            </button>

          </div>
        </div>
      );
    }

    return this.props.children;
  }
}