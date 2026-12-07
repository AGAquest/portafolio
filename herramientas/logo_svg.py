"""Genera el logo AGV como SVG en código: símbolos del sprite y logos animados (vuelo).
Uso: python logo_svg.py  → escribe logo-fragmentos.json con cada fragmento SVG listo para pegar en index.html.
"""
import json
import os
AQUI=os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(AQUI,'ave.py')).read())
L=json.load(open(os.path.join(AQUI,'letras.json')))
# horizontal lockup geometry (same as pack)
S_H=0.5; BX=236-527*S_H; BY=737-254*S_H
VB={'vertical':(180,98,592,717),'horizontal':(BX-16,BY+8*S_H-14,(772-BX)+16,492*S_H+28),'isotipo':(254,122,556,520)}
def vb(t): x,y,w,h=VB[t]; return f'{x:g} {y:g} {w:g} {h:g}'
def defs(p, glow=False):
    return (f'<linearGradient id="{p}-ab" x1="0" y1="130" x2="0" y2="500" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7BEA93"/><stop offset=".55" stop-color="#4FD06B"/><stop offset="1" stop-color="#34AE55"/></linearGradient>'
            f'<radialGradient id="{p}-af" cx="440" cy="260" r="400" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".42" stop-color="#fff"/><stop offset=".95" stop-color="#fff" stop-opacity="0"/></radialGradient>'
            f'<mask id="{p}-am" maskUnits="userSpaceOnUse" x="-700" y="-400" width="2000" height="1400"><rect x="-700" y="-400" width="2000" height="1400" fill="#000"/><rect x="-60" y="-60" width="700" height="650" fill="url(#{p}-af)"/></mask>'
            f'<linearGradient id="{p}-ls" x1="0" y1="680" x2="0" y2="793" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#F2F4F6"/><stop offset="1" stop-color="#A9AEB6"/></linearGradient>'
            f'<linearGradient id="{p}-lv" x1="0" y1="680" x2="0" y2="793" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7BEA93"/><stop offset="1" stop-color="#36AE57"/></linearGradient>')
def ave_static(p):
    st=f'url(#{p}-ab)'
    g=''.join(f'<path d="{d}" stroke="{st}" stroke-width="{w}" fill="none" stroke-linejoin="round"{"" if l<3 else " opacity=\".85\""}/>' for d,w,l in LINES)
    g+=''.join(f'<path d="{d}" stroke="#D4FADC" stroke-width="{w*0.34:.1f}" fill="none" opacity=".85"/>' for d,w,l in LINES[:3])
    neck=''.join(f'<path d="{d}" stroke="{st}" stroke-width="{w}"/>' for d,w in NECK)
    return f'<g mask="url(#{p}-am)">{g}</g>{neck}<path d="{HEAD}" fill="{st}"/><path d="M372 145L460 144L505 180" stroke="#D4FADC" stroke-width="3.5" fill="none" opacity=".85"/>'
def letras_static(p, blanco=False):
    if blanco: return f'<path fill-rule="evenodd" fill="#E9ECEF" d="{L["A"]}{L["G"]}{L["tri"]}{L["V"]}"/>'
    return f'<path fill-rule="evenodd" fill="url(#{p}-ls)" d="{L["A"]}{L["G"]}"/><path fill="#5CDB76" d="{L["tri"]}"/><path fill="url(#{p}-lv)" d="{L["V"]}"/>'
def wrap_ave(t, inner):
    if t=='horizontal': return f'<g transform="translate({BX:g} {BY:g}) scale({S_H}) translate(-200 -110)"><g transform="translate(200 110)">{inner}</g></g>'
    # En el logo vertical el ave se corre 30 u a la izquierda: así su centro visual
    # (las flechas sólidas, no las estelas que se desvanecen) queda sobre el centro de AGV.
    if t=='vertical': return f'<g transform="translate(170 110)">{inner}</g>'
    return f'<g transform="translate(200 110)">{inner}</g>'
def sprite():
    p='spr'
    s=f'<defs>{defs(p)}</defs>'
    s+=f'<symbol id="sym-logo" viewBox="{vb("horizontal")}">{wrap_ave("horizontal",ave_static(p))}{letras_static(p)}</symbol>'
    s+=f'<symbol id="sym-logo-vertical" viewBox="{vb("vertical")}">{wrap_ave("vertical",ave_static(p))}{letras_static(p)}</symbol>'
    s+=f'<symbol id="sym-ave" viewBox="{vb("isotipo")}">{wrap_ave("isotipo",ave_static(p))}</symbol>'
    s+=f'<symbol id="sym-logo-blanco" viewBox="{vb("horizontal")}">{wrap_ave("horizontal","".join(f"<path d=\"{d}\" stroke=\"#E9ECEF\" stroke-width=\"{w}\" fill=\"none\" stroke-linejoin=\"round\"/>" for d,w,l in LINES)+"".join(f"<path d=\"{d}\" stroke=\"#E9ECEF\" stroke-width=\"{w}\"/>" for d,w in NECK)+f"<path d=\"{HEAD}\" fill=\"#E9ECEF\"/>")}{letras_static(p,True)}</symbol>'
    return s
# ---------- animated (vuelo) ----------
H_IDX=[5,6,7,4]       # horizontals (incl. bent inner) indexes in LINES
C_IDX=[0,1,2,3]       # chevrons
def vuelo(t, p, clase='', label='AGV', letras_fijas=False, motor=''):
    st=f'url(#{p}-ab)'
    pz=[]
    order=0
    seq=[]
    # assembly order (o) and exit order (x)
    for n,i in enumerate(H_IDX): seq.append(('linea',i,0.00+n*0.05, 0.62+n*0.06))
    for n,i in enumerate(C_IDX): seq.append(('ala',i,0.20+n*0.05, 0.30+n*0.07))
    g=''
    for k,i,o,x in seq:
        d,w,l=LINES[i]
        op='' if l<3 else ' opacity=".85"'
        hi=''
        if i in (0,1,2): hi=f'<path class="vz-hi" pathLength="1" d="{d}" stroke="#D4FADC" stroke-width="{w*0.34:.1f}" fill="none" opacity=".85"/>'
        pulse=f'<path class="vz-pulso" pathLength="1" d="{d}" stroke="#D9FBE0" stroke-width="{max(3,w*0.4):.1f}" fill="none" stroke-linecap="round" style="animation-delay:-{(i*0.37)%1.6:.2f}s"/>'
        g+=f'<g class="vz" data-k="{k}" data-o="{o:.2f}" data-x="{x:.2f}"><path class="vz-tr" pathLength="1" d="{d}" stroke="{st}" stroke-width="{w}" fill="none" stroke-linejoin="round"{op}/>{hi}{pulse}</g>'
    neck=''
    for n,(d,w) in enumerate(NECK):
        neck+=f'<g class="vz" data-k="cuello" data-o="{0.44+n*0.04:.2f}" data-x="{0.12+n*0.04:.2f}"><path class="vz-tr" pathLength="1" d="{d}" stroke="{st}" stroke-width="{w}"/></g>'
    head=f'<g class="vz" data-k="cabeza" data-o="0.60" data-x="0.00"><path d="{HEAD}" fill="{st}"/><path d="M372 145L460 144L505 180" stroke="#D4FADC" stroke-width="3.5" fill="none" opacity=".85"/></g>'
    ave=f'<g mask="url(#{p}-am)">{g}</g>{neck}{head}'
    let=(f'<g class="vz" data-k="letra" data-o="0.66" data-x="0.70"><path fill-rule="evenodd" fill="url(#{p}-ls)" d="{L["A"]}"/></g>'
         f'<g class="vz" data-k="letra" data-o="0.72" data-x="0.76"><path fill="url(#{p}-ls)" d="{L["G"]}"/></g>'
         f'<g class="vz" data-k="letra" data-o="0.78" data-x="0.82"><path fill="url(#{p}-lv)" d="{L["V"]}"/></g>'
         f'<g class="vz" data-k="tri" data-o="0.90" data-x="0.58"><path fill="#5CDB76" d="{L["tri"]}"/></g>')
    if letras_fijas: let=letras_static(p)
    body=wrap_ave(t,ave)+('' if t=='isotipo' else let)
    m=f' data-motor="{motor}"' if motor else ''
    return f'<svg class="vuelo {clase}"{m} data-vuelo="{t}" viewBox="{vb(t)}" role="img" aria-label="{label}"><defs>{defs(p)}</defs>{body}</svg>'
if __name__=='__main__':
    json.dump({'sprite':sprite(),'hero':vuelo('vertical','vh','vuelo--brillo vuelo--luz emblema__logo','AGV'),'nav':vuelo('horizontal','vn','nav__logo','AGV',letras_fijas=True),
               'arranque':vuelo('vertical','va','arranque__logo vuelo--brillo','AGV',motor='arranque'),'video':vuelo('vertical','vv','v-logo','AGV',motor='video'),'final':vuelo('horizontal','vf','v-final__logo','AGV',motor='video'),
               'contacto':vuelo('horizontal','vc','contacto__logo vuelo--brillo','AGV'),
               'orbita':vuelo('isotipo','vo','v-orbita__ave','AGV',motor='video'),'emblemaV':vuelo('isotipo','ve','v-emblema__logo','AGV',motor='video'),'VB':{k:vb(k) for k in VB}},open(os.path.join(AQUI,'logo-fragmentos.json'),'w'))
    print({k:len(v) for k,v in json.load(open(os.path.join(AQUI,'logo-fragmentos.json'))).items() if k!='VB'}, json.load(open(os.path.join(AQUI,'logo-fragmentos.json')))['VB'])
