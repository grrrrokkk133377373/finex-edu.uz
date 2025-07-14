// components/Logo.tsx
export default function Logo({ className = "" }: { className?: string }) {
    return (
      <svg
        className={className}
        viewBox="0 0 112 112"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="56" cy="56" r="50" fill="currentColor" />
      </svg>
    );
  }