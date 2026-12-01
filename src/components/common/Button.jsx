export default function Button({ href, children, variant = "primary", className = "", ...props }) {
  return (
    <a className={`btn-site btn-site--${variant} ${className}`} href={href} {...props}>
      {children}
    </a>
  );
}
