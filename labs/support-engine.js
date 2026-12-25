/* Support engine (El-Moasser Biology pp. 9–12): the four deposited substances, the plant tissues, and what each wall does to water and to the cell. */
(function (root) {
  'use strict';
  const SUB = {
    cellulose: { side: 'outside', permeable: true, living: true, tissue: 'Collenchyma', gives: 'strength and elasticity' },
    lignin: { side: 'inside', permeable: false, living: false, tissue: 'Sclerenchyma, xylem vessels and tracheids', gives: 'strength and hardness' },
    cutin: { side: 'outside', permeable: false, living: true, tissue: 'Epidermis of stem and leaves (parenchyma)', gives: 'no water lost from the epidermal cells' },
    suberin: { side: 'inside', permeable: false, living: false, tissue: 'Cork cells', gives: 'no water lost from the inner tissues' }
  };
  const TISSUE = {
    parenchyma: { kind: 'simple', living: true, wall: 'thin cellulose' }, collenchyma: { kind: 'simple', living: true, wall: 'cellulose, irregular' }, sclerenchyma: { kind: 'simple', living: false, wall: 'lignin' },
    xylem: { kind: 'compound', living: false, wall: 'lignin, except the pits' }, phloem: { kind: 'compound', living: true, wall: 'cellulose' }
  };
  // Water rises from the inner tissue (0) through the cell (.3–.7) to the outside (1). Where does it stop?
  const stopsAt = s => { const x = SUB[s]; return !x || x.permeable ? 1 : x.side === 'inside' ? .2 : .74; };
  const living = s => !SUB[s] || SUB[s].living;
  // bending of the stem in the wind (0–2), degrees; teaching values
  const bend = (type, wind) => (type === 'herb' ? 20 : 1.2) * wind;
  const api = { SUB, TISSUE, stopsAt, living, bend };
  if (typeof module !== 'undefined') module.exports = api; else root.SupportEngine = api;
})(this);
