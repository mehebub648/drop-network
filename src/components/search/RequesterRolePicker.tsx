import { HeartHandshake, UserRound, UsersRound } from 'lucide-react';
import type { RequesterRole } from '../../lib/searchDraft';

const ROLE_OPTIONS: Array<{ value: RequesterRole; label: string; Icon: typeof UserRound }> = [
  { value: 'PATIENT', label: "I'm the patient", Icon: UserRound },
  { value: 'RELATIVE', label: "I'm a relative", Icon: UsersRound },
  { value: 'THIRD_PARTY', label: "I'm helping someone else", Icon: HeartHandshake }
];

export default function RequesterRolePicker({
  value,
  onChange,
  legend = 'Who are you?',
  hideLegend = false,
  className = ''
}: {
  value: RequesterRole | '';
  onChange: (role: RequesterRole) => void;
  legend?: string;
  hideLegend?: boolean;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className={hideLegend ? 'sr-only' : 'text-sm font-extrabold text-slate-900'}>{legend}</legend>
      <div className={`${hideLegend ? '' : 'mt-3'} grid gap-2`}>
        {ROLE_OPTIONS.map(({ value: role, label, Icon }) => {
          const selected = value === role;
          return (
            <button
              key={role}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(role)}
              className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                selected
                  ? 'border-primary bg-rose-50 text-rose-950 shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-rose-200 hover:bg-rose-50'
              }`}
            >
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${selected ? 'bg-white text-primary' : 'bg-slate-50 text-slate-400'}`}>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 text-sm font-extrabold leading-5">{label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
