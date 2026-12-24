import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import './Button.css';

export type ButtonVariant =
  | 'solid-black'
  | 'solid-white'
  | 'outline-dark'
  | 'outline-light'
  | 'primary';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = ButtonBaseProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: string;
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
    to?: never;
  };

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton;

function buildClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string
): string {
  return [
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    fullWidth ? 'btn--full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

export function Button(props: ButtonProps) {
  const {
    variant = 'solid-black',
    size = 'md',
    fullWidth = false,
    className,
    children,
  } = props;

  const classes = buildClasses(variant, size, fullWidth, className);

  if ('to' in props && props.to !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _cn,
      children: _ch,
      to,
      ...rest
    } = props;
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _fw,
      className: _cn,
      children: _ch,
      href,
      target = '_blank',
      rel = 'noopener noreferrer',
      ...rest
    } = props;
    return (
      <a href={href} target={target} rel={rel} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    className: _cn,
    children: _ch,
    type = 'button',
    ...rest
  } = props as ButtonAsButton;

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}

export default Button;
