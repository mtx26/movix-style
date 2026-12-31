import { H, Pic } from '../../page/morceaux';

export const DeviceShots = () => (
  <>
    <H id="televiseurs" t="Télés">
      Les applis LG, Android TV et Apple TV, avec un catalogue inventé.
    </H>
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <Pic n="ap-lg" alt="LG : carte choisie entre les crochets" />
      <Pic n="ap-lg-reglages" alt="LG : paramètres" />
      <Pic n="ap-android" alt="Android TV : menu ouvert" />
      <Pic n="ap-apple" alt="Apple TV : menu ouvert" />
    </div>
  </>
);
