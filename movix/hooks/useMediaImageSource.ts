// Doublure : les affiches inventées sont déjà dans la page, rien à charger.
const rien = () => {};
export const useMediaImageSource = (source: string, ..._: unknown[]) => ({ loadedSource: source, imageRef: rien, onLoad: rien, onSourceLoad: rien });
