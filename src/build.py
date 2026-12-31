"""Builds the chapter folders inside index.html from src/ch<N>-*.html (missing lessons show as 'Soon' rows).
Run: python3 src/build.py   Book: El-Moasser Biology 2026, main book; printed page = PDF page + 2."""
import os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = {
  1: dict(icon='bone', title='Ch 1 · Support &amp; Movement in Living Organisms', sub='8 lessons and an exam · real anatomy you can take apart',
          lead='إيه اللي بيخلّي الشجرة واقفة، وإيه اللي بيحرّك إيدك؟ 8 دروس خطوة بخطوة وبعدهم امتحان، وكل الرسومات معمولة من موديلات تشريح حقيقية. والنسخة الأولى لسه تحت لو عايز ألعابها والبطاقات.',
          lessons=[
    ('l11', '1-1', 'Support in Plants', 'ch1-l11.html', '9–13'),
    ('l12', '1-2', 'The Axial Skeleton', 'ch1-l12.html', '13–21'),
    ('l13', '1-3', 'The Appendicular Skeleton', 'ch1-l13.html', '22–29'),
    ('l14', '1-4', 'Cartilages, Joints, Ligaments &amp; Tendons', 'ch1-l14.html', '29–35'),
    ('l15', '1-5', 'Movement in Plants', 'ch1-l15.html', '36–41'),
    ('l16', '1-6', 'The Muscular System', 'ch1-l16.html', '42–47'),
    ('l17', '1-7', 'The Nerve Impulse &amp; the Muscle', 'ch1-l17.html', '47–51'),
    ('l18', '1-8', 'Muscle Contraction &amp; Fatigue', 'ch1-l18.html', '52–56'),
    ('x1', 'Exam', 'Chapter 1, Papers A and B', 'ch1-exam.html', '9–56')],
          extra='''    <section class="cl-folder" data-id="ch1old" data-icon="bone" data-href="v1/"
             data-title="Chapter 1 · the first version" data-sub="The whole chapter: 29 labs, games and flashcards"></section>
'''),
  2: dict(icon='gland', title='Ch 2 · Hormonal Coordination in Living Organisms', sub='7 lessons and an exam · experiments you run yourself',
          lead='كل تجربة هنا بتتحسب بجد: غيّر الضوء أو الهرمون وشوف الجسم بيرد إزاي. الشرح بالعامية، والأسئلة والمصطلحات بالإنجليزي زي الامتحان.',
          lessons=[  # (id, number, title, source file, printed pages)
    ('l21', '2-1', 'Plant Hormones (Auxins)', 'ch2-l21.html', '58–60'),
    ('l22', '2-2', 'Animal Hormones &amp; Types of Glands', 'ch2-l22.html', '60–65'),
    ('l23', '2-3', 'The Pituitary Gland', 'ch2-l23.html', '66–70'),
    ('l24', '2-4', 'The Thyroid &amp; Parathyroid Glands', 'ch2-l24.html', '71–78'),
    ('l25', '2-5', 'The Adrenal Glands', 'ch2-l25.html', '79–82'),
    ('l26', '2-6', 'The Pancreas &amp; Blood Sugar', 'ch2-l26.html', '82–86'),
    ('l27', '2-7', 'Sex Glands, Digestive Hormones &amp; Chapter Map', 'ch2-l27.html', '86–95'),
    ('x2', 'Exam', 'Chapter 2, Papers A and B', 'ch2-exam.html', '57–95')]),
  3: dict(icon='flower', title='Ch 3 · Reproduction in Living Organisms', sub='11 lessons and an exam · from one Amoeba to a newborn',
          lead='ازاي الحياة بتكمّل بعد ما الفرد يموت؟ من أميبا بتتقسم اتنين، للزهرة، للإنسان. الشرح بالعامية، والأسئلة والمصطلحات بالإنجليزي زي الامتحان.',
          lessons=[
    ('l31', '3-1', 'Asexual Reproduction: Fission &amp; Budding', 'ch3-l31.html', '97–106'),
    ('l32', '3-2', 'Regeneration, Spores, Parthenogenesis &amp; Tissue Culture', 'ch3-l32.html', '107–114'),
    ('l33', '3-3', 'Sexual Reproduction: Conjugation &amp; Gametes', 'ch3-l33.html', '115–122'),
    ('l34', '3-4', 'Alternation of Generations', 'ch3-l34.html', '123–130'),
    ('l35', '3-5', 'The Flower, Pollen &amp; Ovule', 'ch3-l35.html', '131–137'),
    ('l36', '3-6', 'Double Fertilization, Seeds &amp; Fruits', 'ch3-l36.html', '138–147'),
    ('l37', '3-7', 'The Male System &amp; Sperm Formation', 'ch3-l37.html', '148–154'),
    ('l38', '3-8', 'The Female System &amp; Ovum Formation', 'ch3-l38.html', '155–160'),
    ('l39', '3-9', 'The Menstrual Cycle', 'ch3-l39.html', '161–166'),
    ('l310', '3-10', 'Fertilization, Pregnancy &amp; Birth', 'ch3-l310.html', '167–175'),
    ('l311', '3-11', 'Twins, Birth Control, IVF &amp; Cloning', 'ch3-l311.html', '176–181'),
    ('x3', 'Exam', 'Chapter 3, Papers A and B', 'ch3-exam.html', '96–181')]),
  4: dict(icon='shield', title='Ch 4 · Immunity in Living Organisms', sub='7 lessons and an exam · attack, defend, remember',
          lead='كل يوم فيه ميكروبات بتحاول تدخل. النبات والإنسان بيدافعوا إزاي؟ اختار الدفاع بنفسك وشوف مين يعدّي. الشرح بالعامية، والأسئلة والمصطلحات بالإنجليزي زي الامتحان.',
          lessons=[
    ('l41', '4-1', 'Immunity in Plants', 'ch4-l41.html', '182–191'),
    ('l42', '4-2', 'The Lymphatic System &amp; Its Organs', 'ch4-l42.html', '192–198'),
    ('l43', '4-3', 'White Blood Cells &amp; Assisting Chemicals', 'ch4-l43.html', '198–203'),
    ('l44', '4-4', 'Antibodies', 'ch4-l44.html', '203–208'),
    ('l45', '4-5', 'Natural Immunity', 'ch4-l45.html', '209–213'),
    ('l46', '4-6', 'Acquired Immunity', 'ch4-l46.html', '213–220'),
    ('l47', '4-7', 'Memory, Vaccines &amp; Comparison', 'ch4-l47.html', '221–228'),
    ('x4', 'Exam', 'Chapter 4, Papers A and B', 'ch4-exam.html', '182–228')]),
  5: dict(icon='dna', title='Ch 5 · DNA and Genetic Information', sub='6 lessons and an exam · the experiments that found the code of life',
          lead='جواك 2 متر DNA في كل خلية. مين اكتشف إنه هو اللي شايل صفاتك، وشكله إيه، وبيتنسخ إزاي؟ هتعمل التجارب بنفسك. الشرح بالعامية، والأسئلة والمصطلحات بالإنجليزي زي الامتحان.',
          lessons=[
    ('l51', '5-1', 'Is DNA the Genetic Material?', 'ch5-l51.html', '230–237'),
    ('l52', '5-2', 'The Structure of DNA', 'ch5-l52.html', '238–243'),
    ('l53', '5-3', 'DNA Replication &amp; Repair', 'ch5-l53.html', '244–251'),
    ('l54', '5-4', 'DNA in Prokaryotes &amp; Eukaryotes', 'ch5-l54.html', '252–257'),
    ('l55', '5-5', 'The Genome', 'ch5-l55.html', '258–261'),
    ('l56', '5-6', 'Mutations', 'ch5-l56.html', '261–268'),
    ('x5', 'Exam', 'Chapter 5, Papers A and B', 'ch5-exam.html', '229–268')]),
}
ex = lambda f: os.path.exists(os.path.join(ROOT, 'src', f))
rd = lambda f: open(os.path.join(ROOT, 'src', f), encoding='utf8').read().rstrip() + '\n'
p = os.path.join(ROOT, 'index.html'); s = open(p, encoding='utf8').read()
for n, c in CH.items():
    L = c['lessons']
    body = ''.join(f'    <!-- ===================== LESSON {num} · book p.{pg} ===================== -->\n' + rd(src) if ex(src)
                   else f'    <article class="cl-unit" data-id="{lid}" data-num="{num}" data-title="{t}" data-soon></article>\n' for lid, num, t, src, pg in L)
    folder = f'''<!-- CH{n}:START (generated by src/build.py — edit src/ch{n}-*.html, not this block) -->
  <section class="cl-folder" data-id="ch{n}" data-big data-icon="{c['icon']}"
           data-title="{c['title']}"
           data-sub="{c['sub'].format(n=len(L))}"
           data-lead="{c['lead']}">

{body}{c.get('extra', '')}  </section>
  <!-- CH{n}:END -->'''
    s = re.sub(rf'<!-- CH{n}:START.*?<!-- CH{n}:END -->', lambda m: folder, s, flags=re.S)
    print(f'Chapter {n}: {sum(ex(l[3]) for l in L)}/{len(L)} lessons built')
open(p, 'w', encoding='utf8').write(s)
