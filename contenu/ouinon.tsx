import { Check, X } from 'lucide-react';

/** Le bon exemple, puis celui à éviter. */
export const OuiNon = ({ oui, non }: { oui: React.ReactNode; non: React.ReactNode }) => (
  <div className="space-y-4">
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-sm text-white/70">
        <Check className="h-4 w-4 text-green-400" aria-hidden="true" /> À faire
      </p>
      <div className="flex flex-wrap items-center gap-2">{oui}</div>
    </div>
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-sm text-white/70">
        <X className="h-4 w-4" aria-hidden="true" /> À éviter
      </p>
      <div className="flex flex-wrap items-center gap-2">{non}</div>
    </div>
  </div>
);
