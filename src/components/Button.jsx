import { Link } from "react-router";

const baseClasses =
  "relative inline-flex overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  default: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

// Renders a router <Link> when `to` is given, otherwise a <button>.
export const Button = ({ className = "", size = "default", to, children, ...props }) => {
  const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;
  const content = (
    <span className="relative flex w-full items-center justify-center gap-2">{children}</span>
  );
  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
};
