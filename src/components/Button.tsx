type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  href?: string;
  onClick?: () => void;
};

export function Button({ children, variant = 'primary', href, onClick }: ButtonProps) {
  const className = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-secondary'}`;
  if (href) {
    return (
      <a className={className} href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button className={className} onClick={onClick} type="button">
      {children}
    </button>
  );
}
