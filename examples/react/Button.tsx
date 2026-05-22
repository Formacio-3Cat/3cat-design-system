/**
 * Button.tsx — Reference implementation of the Button component.
 *
 * Implements the rules defined in components/button/button.skill.md
 * and components/button/button.react.md.
 *
 * If the AI generates a button that doesn't match this implementation,
 * check the skill — either the AI ignored it or the skill is incomplete.
 */

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  /**
   * Button type. We force this to be explicit instead of relying on the
   * HTML default ('submit'), which is a common source of accidental
   * form submissions.
   */
  type?: 'button' | 'submit' | 'reset';
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'secondary',
      size = 'md',
      disabled = false,
      loading = false,
      iconLeft,
      iconRight,
      type = 'button',
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || loading;

    const classes = ['btn', `btn--${variant}`, `btn--${size}`, className]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {loading ? (
          <span className="btn__spinner" aria-hidden="true" />
        ) : (
          iconLeft && <span className="btn__icon">{iconLeft}</span>
        )}
        <span>{children}</span>
        {!loading && iconRight && <span className="btn__icon">{iconRight}</span>}
      </button>
    );
  },
);

Button.displayName = 'Button';
