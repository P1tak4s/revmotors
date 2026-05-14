type Props = { className?: string };

export function Logo({ className }: Props) {
  return (
    <svg
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#2563eb" />
      <path
        d="M11 28V12h9.4c3.1 0 5.1 1.8 5.1 4.6 0 2-1.1 3.5-2.9 4.2L26 28h-3.6l-2.9-6.2h-5V28H11Zm3.5-9.2h5.5c1.4 0 2.3-.8 2.3-2.1 0-1.2-.9-2-2.3-2h-5.5v4.1Z"
        fill="white"
      />
      <circle cx="29" cy="13" r="2" fill="white" opacity="0.85" />
    </svg>
  );
}
