# Compose game entry icons from each game's own art. Output: fox-official-web-pub/img/
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageEnhance, ImageChops
W='C:/ClaudeWorkSpace/'; OUT=W+'fox-official-web-pub/img/'
S=1024  # work size, export 512
import os; os.makedirs(OUT,exist_ok=True)

def cover(path,box=None,size=S):
    im=Image.open(W+path).convert('RGB')
    if box: im=im.crop(box)
    w,h=im.size; s=min(w,h)
    im=im.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s))
    return im.resize((size,size),Image.LANCZOS).convert('RGBA')

def trim(path):
    im=Image.open(W+path).convert('RGBA')
    return im.crop(im.getchannel('A').point(lambda a:255 if a>16 else 0).getbbox())

def place(base,spr,h,cx,cy,glow=None,outline=10):
    r=h/spr.height
    spr=spr.resize((max(1,int(spr.width*r)),int(h)),Image.LANCZOS)
    x=int(cx-spr.width/2); y=int(cy-spr.height/2)
    pad=80
    a=Image.new('L',(spr.width+pad*2,spr.height+pad*2),0); a.paste(spr.getchannel('A'),(pad,pad))
    if glow:
        g=a.filter(ImageFilter.GaussianBlur(34)).point(lambda v:min(255,int(v*1.5)))
        base.paste(Image.new('RGBA',a.size,glow),(x-pad,y-pad),g)
    if outline:
        o=a.filter(ImageFilter.MaxFilter(outline*2+1)).filter(ImageFilter.GaussianBlur(1.5))
        base.paste(Image.new('RGBA',a.size,(255,255,255,255)),(x-pad,y-pad),o)
    sh=a.filter(ImageFilter.GaussianBlur(14)).point(lambda v:int(v*0.45))
    base.paste(Image.new('RGBA',a.size,(20,10,30,255)),(x-pad+6,y-pad+16),sh) if not outline else None
    base.alpha_composite(spr,(x,y))

def vignette(im,strength=0.55,color=(20,8,30)):
    m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
    d.ellipse((-S*0.25,-S*0.25,S*1.25,S*1.25),fill=255)
    m=ImageChops.invert(m.filter(ImageFilter.GaussianBlur(S*0.16))).point(lambda v:int(v*strength))
    im.paste(Image.new('RGBA',(S,S),color+(255,)),(0,0),m)

def tint(im,color,alpha):
    im.alpha_composite(Image.new('RGBA',im.size,color+(int(255*alpha),)))

def rays(im,cx,cy,color,n=14,alpha=46):
    import math
    L=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(L)
    for i in range(n):
        a0=2*math.pi*i/n; a1=a0+math.pi/n
        d.polygon([(cx,cy),(cx+math.cos(a0)*S*1.5,cy+math.sin(a0)*S*1.5),(cx+math.cos(a1)*S*1.5,cy+math.sin(a1)*S*1.5)],fill=color+(alpha,))
    im.alpha_composite(L.filter(ImageFilter.GaussianBlur(3)))

def save(im,name):
    im=im.convert('RGB').resize((512,512),Image.LANCZOS)
    im.save(OUT+name+'.png',optimize=True)
    im.save(OUT+name+'.webp',quality=88,method=6)
    im.resize((192,192),Image.LANCZOS).save(OUT+name+'-192.webp',quality=88,method=6)

font=lambda n:ImageFont.truetype(W+'FoxTD/assets/resources/font/foxround.ttf',n)

def hires():
    raw=Image.open(W+'FoxTD/tools/art_raw/fox_fire_1.png').convert('RGB')
    a=Image.open(W+'FoxTD/assets/resources/art/fox_fire_1.png').getchannel('A').resize(raw.size,Image.BICUBIC)
    a=a.filter(ImageFilter.GaussianBlur(2)).point(lambda v:0 if v<110 else min(255,int((v-110)*255/60)))
    im=raw.convert('RGBA'); im.putalpha(a)
    return im.crop(a.getbbox())
# 1 FoxTD: spirit fox guarding the torii at dusk
im=cover('FoxTD/assets/resources/art/bg_title.jpg',(0,470,720,1190))
im=ImageEnhance.Color(im).enhance(1.15)
rays(im,S/2,S*0.50,(255,236,170),alpha=34)
vignette(im,0.45,(60,20,70))
place(im,trim('FoxTD/assets/resources/art/fox_fire_1.png'),S*0.68,S*0.5,S*0.53,glow=(255,214,120,255),outline=9)
save(im,'icon-foxtd')

# 2 FoxSurvive: nine-tail alone against the horde, volcanic night
im=cover('FoxSurvive/assets/resources/art/stage_volcano.jpg')
im=ImageEnhance.Brightness(im).enhance(0.8)
tint(im,(60,0,30),0.22)
rays(im,S/2,S*0.55,(255,120,60),alpha=30)
vignette(im,0.7,(10,0,10))
place(im,trim('FoxSurvive/assets/resources/art/hero_shuanghua.png'),S*0.80,S*0.5,S*0.52,glow=(120,220,255,255),outline=9)
save(im,'icon-foxsurvive')

# 3 FoxTower: the stele in the abyss with foxfire
im=cover('FoxTower/assets/resources/art/stage_nether.jpg')
im=ImageEnhance.Brightness(im).enhance(0.62)
tint(im,(30,10,70),0.35)
rays(im,S/2,S*0.5,(140,255,230),alpha=26)
vignette(im,0.75,(5,0,20))
L=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(L)
for rr,w in ((0.43,10),(0.36,5)):
    d.ellipse((S*(0.5-rr),S*(0.52-rr),S*(0.5+rr),S*(0.52+rr)),outline=(150,255,235,150),width=w)
im.alpha_composite(L.filter(ImageFilter.GaussianBlur(2)))
place(im,trim('FoxTower/assets/resources/art/prop_core.png'),S*0.66,S*0.5,S*0.50,glow=(120,255,230,255),outline=0)
place(im,trim('FoxTower/assets/resources/art/fox_fire_2_0.png'),S*0.36,S*0.73,S*0.76,glow=(255,150,60,255),outline=7)
save(im,'icon-foxtower')

# 4 FoxRush: runner between a blue and a red gate
im=Image.new('RGBA',(S,S),(0,0,0,255)); d=ImageDraw.Draw(im)
for y in range(S):  # sky
    t=y/(S*0.42); t=min(1,t)
    d.line([(0,y),(S,y)],fill=(int(90+110*t),int(170+60*t),int(245-5*t),255))
g=cover('FoxRush/public/img/ground_meadow.jpg').crop((0,0,S,int(S*0.6)))
im.paste(g,(0,int(S*0.40)))
d=ImageDraw.Draw(im)
d.polygon([(S*0.36,S*0.40),(S*0.64,S*0.40),(S*1.02,S),(S*-0.02,S)],fill=(214,190,140,255))
d.line([(S*0.36,S*0.40),(S*-0.02,S)],fill=(255,248,225,255),width=12)
d.line([(S*0.64,S*0.40),(S*1.02,S)],fill=(255,248,225,255),width=12)
d.ellipse((S*0.66,S*0.06,S*0.86,S*0.26),fill=(255,244,190,255))
G=Image.new('RGBA',(S,S),(0,0,0,0)); gd=ImageDraw.Draw(G)
def gate(x0,x1,col,txt):
    y0,y1=S*0.20,S*0.60
    gd.rounded_rectangle((x0,y0,x1,y1),26,fill=col+(205,),outline=(255,255,255,255),width=10)
    f=font(200); bb=gd.textbbox((0,0),txt,font=f)
    gd.text(((x0+x1)/2-(bb[0]+bb[2])/2,(y0+y1)/2-(bb[1]+bb[3])/2-8),txt,font=f,fill=(255,255,255,255),stroke_width=8,stroke_fill=(20,30,60,255))
gate(S*0.06,S*0.49,(40,130,245),'×2')
gate(S*0.51,S*0.94,(232,62,70),'−5')
im.alpha_composite(G)
vignette(im,0.3,(20,40,20))
place(im,trim('FoxRush/public/img/hero_yuxian.png'),S*0.62,S*0.5,S*0.66,glow=(255,255,255,255),outline=9)
save(im,'icon-foxrush')

# 5 DualSeal: chancellor | general, split by a gold line, two seals
def face(path,box,w):
    f=Image.open(W+path).convert('RGB').crop(box)
    r=S/f.height
    return f.resize((int(f.width*r),S),Image.LANCZOS)
im=Image.new('RGBA',(S,S),(240,230,210,255))
a=face('dual-seal-pub/art/chancellor_f.jpg',(60,0,660,620),S)
b=face('dual-seal-pub/art/general_m.jpg',(90,0,690,620),S)
im.paste(a,(int(S*0.27-a.width/2),0))
m=Image.new('L',(S,S),0); md=ImageDraw.Draw(m)
md.polygon([(S*0.60,0),(S,0),(S,S),(S*0.40,S)],fill=255)
bl=Image.new('RGBA',(S,S),(0,0,0,0)); bl.paste(b,(int(S*0.76-b.width/2),0))
im.paste(bl,(0,0),m)
L=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(L)
d.polygon([(0,0),(S*0.60,0),(S*0.40,S),(0,S)],fill=(31,106,90,56))
d.polygon([(S*0.60,0),(S,0),(S,S),(S*0.40,S)],fill=(165,42,32,50))
d.line([(S*0.60,-10),(S*0.40,S+10)],fill=(60,40,10,255),width=34)
d.line([(S*0.60,-10),(S*0.40,S+10)],fill=(232,190,96,255),width=20)
def seal(cx,cy,col):
    r=118
    d.rounded_rectangle((cx-r,cy-r,cx+r,cy+r),26,fill=col+(255,),outline=(253,246,227,255),width=10)
    for k in (0.62,0.26):
        d.rectangle((cx-r*k,cy-r*k,cx+r*k,cy+r*k),outline=(253,246,227,255),width=14)
seal(S*0.17,S*0.83,(31,106,90)); seal(S*0.83,S*0.83,(165,42,32))
im.alpha_composite(L)
vignette(im,0.35,(30,20,10))
save(im,'icon-dualseal')

# contact
sh=Image.new('RGB',(512*5+60,512+20),(40,40,40))
for i,n in enumerate(['foxtd','foxsurvive','foxtower','foxrush','dualseal']):
    sh.paste(Image.open(OUT+'icon-'+n+'.png'),(10+i*522,10))
sh.save(W+'_tmp/official/icons.jpg',quality=88)
