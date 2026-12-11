import sys; sys.path.insert(0,'.')
from build import make; from specs import R
for k in sys.argv[1:]: print(k,make(R[k],f'out_{k}'))
