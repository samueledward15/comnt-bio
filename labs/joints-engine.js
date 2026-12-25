/* Joints engine (El-Moasser Biology pp. 29–35): types of joints, how far each one moves, the knee ligaments, the Achilles tendon. */
(function (root) {
  'use strict';
  const TYPE = { fibrous: { tissue: 'fibrous tissue', move: 0 }, cartilaginous: { tissue: 'cartilage', move: 1 }, synovial: { tissue: 'cartilage caps and synovial fluid', move: 2 } };
  // range in degrees along each direction; 0 = the joint does not go that way
  const JOINT = {
    elbow: { bones: ['humerus', 'radius', 'ulna'], bend: [0, 125], side: [0, 0] },
    knee: { bones: ['femur', 'patella', 'tibia'], bend: [0, 120], side: [0, 0] },
    shoulder: { bones: ['scapula', 'humerus'], bend: [-35, 90], side: [0, 90] },
    hip: { bones: ['hip bone', 'femur'], bend: [-20, 90], side: [0, 42] }
  };
  const directions = k => ['bend', 'side'].filter(d => JOINT[k][d][0] !== JOINT[k][d][1]).length;
  const range = k => directions(k) > 1 ? 'wide' : 'limited';
  const LIG = { acl: ['femur', 'tibia'], pcl: ['femur', 'tibia'], mcl: ['femur', 'tibia'], lcl: ['femur', 'fibula'] };
  const links = b => Object.keys(LIG).filter(k => LIG[k][1] === b).length;
  // calf muscle contraction c (0–1) → how far the heel lifts (0–1)
  const heel = (c, tendon) => tendon === 'torn' ? 0 : c;
  // the skull: share of fibrous and bony tissue between the bones at age a (0 = newborn, 1 = old)
  const skull = a => ({ fibrous: 1 - a, bony: a });
  const api = { TYPE, JOINT, directions, range, LIG, links, heel, skull };
  if (typeof module !== 'undefined') module.exports = api; else root.JointsEngine = api;
})(this);
