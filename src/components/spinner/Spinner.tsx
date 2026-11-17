import { ReloadIcon } from '@radix-ui/react-icons';

interface SpinnerProps {
  label: string;
}

export function Spinner({ label }: SpinnerProps) {
  return (
    <div role="status">
      <ReloadIcon aria-hidden="true" className="size-8 motion-safe:animate-spin" />
      <span className="sr-only">{label}</span>
    </div>
  );
}
