from PIL import Image,ImageOps,ImageDraw,ImageEnhance
from pathlib import Path
root=Path('items46/runtime/event/20261223_meow_palm/assets/images/ui')
out=Path('items46/result-panels')
chip=Image.open(root/'meow_palm_IMG034_chip.webp').convert('RGBA')
deck=Image.open(root/'meow_palm_IMG003_deck.webp').convert('RGBA')
red=Image.open(root/'meow_palm_IMG041_button.webp').convert('RGBA')
# Existing approved image assets, nine-sliced, with real blue woven surface sampled from cabinet deck.
def nine(src,size,border=(26,21,26,21)):
 w,h=size;l,t,r,b=border;sw,sh=src.size;xs=[0,l,sw-r,sw];ys=[0,t,sh-b,sh];dx=[0,l,w-r,w];dy=[0,t,h-b,h];dst=Image.new('RGBA',size)
 for y in range(3):
  for x in range(3):
   piece=src.crop((xs[x],ys[y],xs[x+1],ys[y+1])).resize((dx[x+1]-dx[x],dy[y+1]-dy[y]),Image.Resampling.LANCZOS);dst.alpha_composite(piece,(dx[x],dy[y]))
 return dst
def panel(name,size,kind):
 w,h=size;frame=nine(chip,size)
 if kind=='red':tex=red.crop((60,16,560,84));tex=ImageEnhance.Brightness(tex).enhance(.46)
 else:
  tex=deck.crop((96,115,688,285))
  if kind=='carry':tex=ImageEnhance.Brightness(tex).enhance(.78)
 # Use actual approved cloth/lacquer inside slim gold bezel. No drawn replacement gradients.
 tex=ImageOps.fit(tex,(w-14,h-14),method=Image.Resampling.LANCZOS)
 mask=Image.new('L',tex.size);d=ImageDraw.Draw(mask);d.rounded_rectangle((0,0,tex.width-1,tex.height-1),radius=15,fill=255)
 frame.paste(tex,(7,7),mask);frame.save(out/f'{name}.webp',quality=94,method=6)
panel('tally-count',(656,148),'blue')
panel('tally-draws',(656,88),'red')
panel('tally-carry',(656,88),'carry')
