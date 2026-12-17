import { forwardRef } from 'react';

/** Must match HONEYPOT_KEY in lib/formGuard.mjs. */
export const HONEYPOT_KEY = 'CmcExtraInfo';

/**
 * Bot trap: people never see or reach this field, so any value means a bot.
 * The name is deliberately meaningless so browser autofill leaves it empty.
 */
export const HoneypotField = forwardRef<HTMLInputElement>((_props, ref) => (
  <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
    <input ref={ref} type="text" name={HONEYPOT_KEY} tabIndex={-1} autoComplete="off" defaultValue="" />
  </div>
));
HoneypotField.displayName = 'HoneypotField';
