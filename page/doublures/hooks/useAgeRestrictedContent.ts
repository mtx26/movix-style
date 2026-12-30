// Doublure : aucun titre à masquer sur cette page.
export const useAgeRestrictedContent = <T,>(items?: readonly T[] | null, ..._: unknown[]) => ({ items: (items ?? []) as T[], isFiltering: false });
