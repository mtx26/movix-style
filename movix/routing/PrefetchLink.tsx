// Doublure : sur cette page, un lien de Movix ne mène nulle part.
import React from 'react';

type Props = Omit<React.ComponentPropsWithoutRef<'a'>, 'href'> & { to?: unknown };
export const PrefetchLink = React.forwardRef<HTMLAnchorElement, Props>(({ to: _to, onClick, ...reste }, ref) => (
  <a ref={ref} href="#" onClick={(e) => { e.preventDefault(); onClick?.(e); }} {...reste} />
));
export default PrefetchLink;
