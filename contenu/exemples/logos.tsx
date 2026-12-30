import { MovixWordmark } from '@/components/brand/MovixWordmark';
import movix from '../../logos/movix.svg?raw';
import horizontal from '../../logos/movix-horizontal.svg?raw';
import inverse from '../../logos/movix-inverse.svg?raw';
import loadix from '../../logos/loadix.svg?raw';
import groupe from '../../logos/groupe-ix.svg?raw';
import { H, Path, Logo } from '../../page/morceaux';

export const Logos = () => (
  <>
    <H id="logos" t="Logos">
      Créés par MysticSaba, sous licence{' '}
      <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">
        CC BY-SA 4.0
      </a>
      . À chaque reprise : citer MysticSaba, indiquer la licence et partager une version modifiée sous la même licence.
    </H>
    <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3">
      <Logo s={inverse} n="movix-inverse.svg" />
      <Logo s={horizontal} n="movix-horizontal.svg" light />
      <Logo s={movix} n="movix.svg" h="h-20" />
      <Logo s={loadix} n="loadix.svg" h="h-20" />
      <Logo s={groupe} n="groupe-ix.svg" h="h-20" />
      <div className="min-w-0">
        <div className="grid h-36 place-items-center rounded-xl border border-white/10">
          <MovixWordmark className="h-9 w-auto text-[#f4f4f0]" />
        </div>
        <Path p="src/components/brand/MovixWordmark.tsx" />
      </div>
    </div>
  </>
);
