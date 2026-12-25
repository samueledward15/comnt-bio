# Bone art
Turns the BodyParts3D models (© DBCLS, CC BY-SA 2.1 JP; STL mirror: github.com/Kevin-Mattheus-Moerman/BodyParts3D) into the flat vector drawings of `labs/bone-art.js`.
1. Sparse-clone the mirror into `/tmp/bp/r` with the files of `paths.txt`, and copy this folder to `/tmp/bp`.
2. `pip install potracer`, then `gcc -O3 -shared -fPIC ras.c -o ras.so -lm`.
3. `python3 go.py` (all scenes), then `python3 exp.py` (vertebra parts, organs, and the export).
4. Limbs: `python3 limb.py`, then `python3 exp2.py` (writes `labs/bone-art-limbs.js`).

5. Joints: `pip install cairosvg`, `python3 joints.py`, then `python3 exp3.py` (writes `labs/bone-art-joints.js`; the ligaments, cartilage caps and fibrous tissue are modelled in `joints.py`).

A new scene: one `do(name, [(key, [mesh names])], VIEW, pixels)` line in `go.py`. The drawings keep the CC BY-SA licence and the credit line.
