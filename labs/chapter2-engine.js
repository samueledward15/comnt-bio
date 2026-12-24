/* Chapter 2 engine: every hormone of the chapter (El-Moasser Biology pp. 86–95) with its source, its job, what triggers it, and the book's groups. */
(function (root) {
  'use strict';
  const GROUPS = [['balance', 'Internal balance', 'p. 93'], ['metab', 'Metabolism', 'p. 93'], ['mammary', 'Mammary glands', 'p. 94'], ['male', 'Male maturity', 'p. 94'], ['female', 'Female maturity', 'p. 94'], ['preg', 'Pregnancy', 'p. 95'], ['digest', 'Digestion', 'p. 95'], ['impulse', 'Impulse transmission', 'p. 95']];
  // name, source, function, trigger ('hormone:X' | 'nerve' | 'level:X' | ''), groups, a clue that never names the hormone
  const H = [
    ['Auxins', 'plant buds and coleoptile tips', 'Organize the development of plant tissues, flowering and fruits', '', [], 'I bend a seedling towards light'],
    ['GH', 'anterior lobe of the pituitary', 'Controls metabolism, especially protein synthesis, and body growth', '', ['metab'], 'My excess makes a child a giant'],
    ['TSH', 'anterior lobe of the pituitary', 'Stimulates the thyroid gland to secrete thyroxine', '', [], 'I rise when thyroxine falls'],
    ['ACTH', 'anterior lobe of the pituitary', 'Stimulates the adrenal cortex to secrete its hormones', '', [], 'I give orders to the adrenal cortex'],
    ['FSH', 'anterior lobe of the pituitary', 'Female: ovarian follicles into Graafian follicle. Male: seminiferous tubules and sperms', '', ['male', 'female'], 'I form the sperms, and I ripen the follicle'],
    ['LH', 'anterior lobe of the pituitary', 'Female: ovulation and the corpus luteum. Male: interstitial cells and their hormones', '', ['male', 'female'], 'I form the corpus luteum and the interstitial cells'],
    ['Prolactin', 'anterior lobe of the pituitary', 'Stimulates milk production in the mammary glands', '', ['mammary'], 'I produce milk, but I don’t release it'],
    ['ADH', 'hypothalamus, stored in the posterior lobe', 'Reabsorbs water in the kidney tubules and increases the blood pressure', '', ['balance'], 'Without me you would never leave the bathroom'],
    ['Oxytocin', 'hypothalamus, stored in the posterior lobe', 'Contracts the uterus in labour and releases milk after it', '', ['mammary', 'preg'], 'I contract the uterus and release the milk'],
    ['Thyroxine', 'thyroid gland', 'Controls the basal metabolic rate, and physical and mental growth', 'hormone:TSH', ['metab'], 'I need iodine, and I set the speed of the body'],
    ['Calcitonin', 'thyroid gland', 'Decreases blood calcium and prevents its withdrawal from bones', 'level:calcium', ['balance', 'impulse'], 'I put the extra calcium into the bones'],
    ['Parathormone', 'parathyroid glands', 'Increases blood calcium by withdrawing it from bones', 'level:calcium', ['balance', 'impulse'], 'My excess makes the bones fragile'],
    ['Cortisone', 'adrenal cortex', 'Regulates the metabolism of carbohydrates', 'hormone:ACTH', ['metab'], 'I make glucose from proteins and lipids'],
    ['Corticosterone', 'adrenal cortex', 'Regulates the metabolism of carbohydrates', 'hormone:ACTH', ['metab'], ''],
    ['Aldosterone', 'adrenal cortex', 'Reabsorbs sodium and excretes the excess potassium', '', ['balance', 'impulse'], 'I keep sodium and send potassium away'],
    ['Adrenaline', 'adrenal medulla', 'Increases glucose, the heartbeat and the blood pressure in an emergency', 'nerve', [], 'I wake up when a dog runs after you'],
    ['Noradrenaline', 'adrenal medulla', 'Works with adrenaline in an emergency', 'nerve', [], ''],
    ['Glucagon', 'alpha cells of the pancreas', 'Increases blood glucose from liver glycogen', 'level:glucose', ['balance'], 'I break the glycogen of the liver only, when you fast'],
    ['Insulin', 'beta cells of the pancreas', 'Decreases blood glucose: into cells, glycogen and lipids', 'level:glucose', ['balance', 'metab'], 'I am the only one here who lowers blood glucose'],
    ['Testosterone', 'interstitial cells of the testis', 'Growth of the prostate and the seminal vesicles; male secondary sex characters', 'hormone:LH', ['male'], 'I come from the interstitial cells'],
    ['Androsterone', 'interstitial cells of the testis', 'Growth of the prostate and the seminal vesicles; male secondary sex characters', 'hormone:LH', ['male'], ''],
    ['Estrogen', 'Graafian follicle, corpus luteum and placenta', 'Female secondary sex characters and the menstrual cycle', 'hormone:FSH', ['mammary', 'female'], 'I come first from the Graafian follicle'],
    ['Progesterone', 'corpus luteum and placenta', 'Prepares the uterus for the fertilized ovum; mammary changes in pregnancy', 'hormone:LH', ['mammary', 'preg'], 'I prepare the wall of the uterus for a guest'],
    ['Relaxin', 'corpus luteum, placenta and endometrium', 'Relaxes the pubic symphysis at the end of pregnancy', '', ['preg'], 'I relax the pubic symphysis before the birth'],
    ['Gastrin', 'stomach lining', 'Stimulates the same stomach lining to secrete gastric juice', '', ['digest'], 'I leave the stomach in the blood, and I come back to it'],
    ['Secretin', 'intestinal lining (duodenum)', 'Stimulates the pancreas to secrete pancreatic juice', '', ['digest'], 'Starling met me first, and I have one target'],
    ['Cholecystokinin', 'intestinal lining (duodenum)', 'Stimulates the pancreas, and contracts the gallbladder to release bile', '', ['digest'], 'I squeeze the gallbladder']
  ].map(r => ({ name: r[0], source: r[1], job: r[2], trigger: r[3], groups: r[4], clue: r[5] }));
  const inGroup = g => H.filter(x => x.groups.includes(g)).map(x => x.name);
  const by = n => H.find(x => x.name === n);
  // pituitary order → gonad → hormone → effect
  const AXIS = {
    testosterone: { order: 'LH', organ: 'testis', site: 'Interstitial cells', out: 'Testosterone, androsterone', effect: ['Prostate and seminal vesicles grow;', 'male characters appear'] },
    estrogen: { order: 'FSH', organ: 'ovary', site: 'Graafian follicle', out: 'Estrogen', effect: ['Female characters appear;', 'the menstrual cycle is regulated'] },
    progesterone: { order: 'LH', organ: 'ovary', site: 'Corpus luteum', out: 'Progesterone', effect: ['The uterus is ready to receive', 'the fertilized ovum'] },
    relaxin: { order: null, organ: 'uterus', site: 'Placenta, corpus luteum', out: 'Relaxin', effect: ['The pubic symphysis relaxes', 'at the end of pregnancy'] }
  };
  const GI = { gastrin: { from: 'stomach', to: ['stomach'], juice: ['gastric'] }, secretin: { from: 'duodenum', to: ['pancreas'], juice: ['pancreatic'] }, cck: { from: 'duodenum', to: ['pancreas', 'gallbladder'], juice: ['pancreatic', 'bile'] } };
  const api = { GROUPS, H, inGroup, by, AXIS, GI };
  if (typeof module !== 'undefined') module.exports = api; else root.Chapter2Engine = api;
})(this);
