# Geometría del ave AGV medida sobre el logo original (unidades del recorte 575x525).
import math
# Geometry measured on the original (crop coords 575x525)
def rc(S,V,E,r):
    def towards(a,b,d):
        L=math.hypot(b[0]-a[0],b[1]-a[1]); return (a[0]+(b[0]-a[0])*d/L, a[1]+(b[1]-a[1])*d/L)
    a=towards(V,S,r); b=towards(V,E,r)
    return f'M{S[0]:.1f} {S[1]:.1f}L{a[0]:.1f} {a[1]:.1f}Q{V[0]:.1f} {V[1]:.1f} {b[0]:.1f} {b[1]:.1f}L{E[0]:.1f} {E[1]:.1f}'
SU=0.80; SL=0.84   # slopes upper/lower arms
def chev(Vx,Vy,ys,ye,r):
    S=(Vx-(Vy-ys)/SU, ys); E=(Vx-(ye-Vy)/SL, ye); return rc(S,(Vx,Vy),E,r)
LINES=[ # (path, width, level)  level 1 = main
 (chev(424,282,8,500,36),26,1),
 (chev(390,284,26,486,30),17,1),
 (chev(360,286,56,470,26),14,2),
 (chev(333,287,96,452,22),12,2),
 (rc((20,283),(300,283),(300-(445-283)/SL,445),14),11,2),
 ('M0 145H262',11,2), ('M40 212H322',10,3), ('M110 240H345',9,3),
]
NECK=[('M350 212L402 163',13),('M368 222L422 170',13),('M386 232L442 178',13),('M404 242L462 188',12)]
HEAD='M355 139L464 137L527 186L460 199L357 199L388 168Z'
VB=(0,0,575,525)
