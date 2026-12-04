/**
 * Variants: primary | secondary | ghost. Pass `href` to render a link
 * (external links open in a new tab so the user doesn't lose their place).
 */
export default function Button({ variant = 'primary', href, icon: Icon, children, className = '', type = 'button', ...rest }) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      {Icon && <Icon size={20} strokeWidth={2.25} aria-hidden="true" />}
      <span>{children}</span>
    </>
  );
  if (href) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}
