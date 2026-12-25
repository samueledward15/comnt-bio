import re
A=dict(reversed(l.rstrip('\n').split('\t')) for l in open('avail.txt')); NEED=dict(l.split('\t') for l in open('need.txt').read().split('\n'))
G=dict(face='frontalis|temporoparietalis|orbicularis|corrugator|levator labii|zygomaticus|depressor (labii|anguli)|levator anguli|mentalis|buccinator|risorius|masseter|temporalis|nasalis|depressor septi|procerus|occipitalis',
 neck='sternocleidomastoid|sternohyoid|omohyoid|sternothyroid|thyrohyoid|digastric|mylohyoid|scalenus|splenius|semispinalis capitis|levator scapulae|stylohyoid',
 chest='pectoralis major',delt='deltoid',bi='biceps brachii',tri='triceps brachii|anconeus',arm='brachialis$|coracobrachialis',
 fore='carpi|pronator|supinator|brachioradialis|palmaris|flexor digitorum (superf|prof)|flexor pollicis|extensor (digitorum$|digiti|poll|indicis)|pollicis|(of (right|left) hand)|interosseous membrane of (right|left) forearm',
 abs='rectus abdominis|pyramidalis',obl='external oblique|internal oblique|transversus abd|serratus anterior|intercostal',trap='trapezius',lat='latissimus|teres major',back='rhomboid|infraspinatus|supraspinatus|teres minor|subscapularis|longissimus thoracis|spinalis thoracis|serratus post|multifidus|quadratus lumb|subclavius|pectoralis minor',
 glut='glute|tensor fasc|piriformis|gemellus|quadratus femoris|obturator',quad='rectus femoris|vastus',add='sartorius|gracilis|adductor (longus|magnus|brevis|minimus)|pectineus|iliacus|psoas',ham='biceps femoris|semitend|semimemb|popliteus',
 calf='gastrocnemius|soleus|plantaris',shin='tibialis anterior|extensor (hallucis|digitorum) (longus|brevis)|fibularis|peroneus|flexor (hallucis|digitorum) longus|tibialis posterior|interosseous membrane of (right|left) leg',
 foot='of (right|left) foot|hallucis brevis|flexor digitorum brevis|flexor accessorius|abductor',ten='calcaneal tendon')
MUS={k:[n for n in A if re.search(p,n)] for k,p in G.items()}
MUS['foot']=[n for n in MUS['foot'] if 'pollicis' not in n and 'extensor' not in n]; seen=set()
for k in MUS: MUS[k]=[n for n in MUS[k] if n not in seen and not seen.add(n)]
if __name__=='__main__':
    print({k:len(v) for k,v in MUS.items()}); P=set(open('paths.txt').read().split('\n'))
    with open('need.txt','a') as f, open('paths.txt','a') as q:
        for v in MUS.values():
            for n in v:
                if A[n] not in NEED: f.write(f'\n{A[n]}\t{n}'); NEED[A[n]]=n; q.write(f'\nassets/BodyParts3D_data/stl/{A[n]}.stl')
    print(len(NEED))
