import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Terjadi kesalahan pada aplikasi.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught application error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#FBF9F5] px-4 text-[#1A1F1C]">
          <div className="max-w-md rounded-xl border border-[#E4DFD5] bg-white p-8 text-center">
            <p className="text-xs font-semibold tracking-widest text-[#9A3412] uppercase">
              Terjadi Kendala
            </p>
            <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1A1F1C]">
              Aplikasi Mengalami Gangguan
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#525C56]">
              Muat ulang halaman ini untuk melanjutkan akses ke Nawala Library.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#14532D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
