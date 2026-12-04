import json
L="jet-black melanistic leopard with glossy coal-black fur and faint darker black rosettes visible only where light hits, intense amber eyes"
J="oversized black lambskin leather bomber jacket with a subtle tonal heat-embossed leopard rosette pattern over the whole leather (black on black, visible only in raking light), black ribbed knit collar, cuffs and hem, heavy matte black two-way zip, drop shoulders, boxy fit"
M="a tall male fashion model with deep brown skin and a close-cropped buzz cut, stern neutral expression"
ST="seamless flat deep crimson red photo studio backdrop, hard directional key light from upper left, deep black shadows, cinematic, shot on medium format camera, photorealistic, ultra detailed, luxury fashion campaign photography"
W="2048x1152 ( 16:9 )"; P="1536x864 ( 16:9 )"; V="864x1536 ( 9:16 )"; S="1104x1472 ( 3:4 )"; Q="1280x1280 ( 1:1 )"
jobs=[
("hero_stare",W,f"Editorial photograph of a huge {L}, standing facing the camera head-on, calm and intimidating, mouth closed, staring straight into the lens, head and shoulders large in frame, {ST}"),
("roar",W,f"Editorial photograph of a huge {L}, roaring directly at the camera, mouth wide open showing long white fangs and pink tongue, ears pinned back, whiskers forward, head and chest filling the frame, {ST}"),
("roar_close",W,f"Extreme close-up photograph of the face of a {L}, snarling with bared long fangs, wrinkled muzzle, fur texture and whiskers razor sharp, eyes glowing amber, {ST}, shallow depth of field"),
("walk",W,f"Low-angle side view photograph of a {L} walking slowly from left to right across the floor, full body in frame, muscular shoulders, tail low, {ST}, low camera at floor level"),
("model_walk",W,f"Full-length low-angle fashion photograph of {M} wearing an {J}, black t-shirt, black straight trousers and black boots, striding beside a {L} that walks next to his legs, both moving left to right, {ST}"),
("jacket_chest",W,f"Close-up fashion photograph of the chest and shoulder of a man wearing an {J}, the embossed leopard rosettes clearly revealed by hard raking light skimming across the leather, zip pull visible, {ST}"),
("stare_sit",W,f"Fashion photograph, {M} standing still wearing an {J} and black trousers, cropped at the chest, a {L} sitting upright at his side, the leopard staring directly into the camera, camera at leopard eye level, {ST}"),
("eyes",W,f"Extreme macro close-up of the eyes of a {L}, piercing amber irises looking straight into the lens, black fur with faint rosettes in raking light, crimson red rim light, cinematic, photorealistic"),
("final",W,f"Cinematic fashion campaign photograph, {M} standing tall facing camera wearing an {J} open over a black t-shirt, a large {L} lying at his feet looking at the camera, full figure centered with space around, {ST}"),
("product_front",S,f"Professional e-commerce product photograph of an {J}, ghost mannequin, front view, zipped, perfectly centered, even soft studio light with gentle top light revealing the embossed rosette texture, seamless deep crimson red background, photorealistic"),
("product_back",S,f"Professional e-commerce product photograph of the back of an {J}, ghost mannequin, back view, perfectly centered, even soft studio light with gentle top light revealing the embossed rosette texture, seamless deep crimson red background, photorealistic"),
("product_lining",S,f"Professional product photograph of an {J} lying open flat, showing the quilted black satin interior lining with diamond quilting and a small woven amber label, overhead flat lay, seamless deep crimson red background, soft studio light, photorealistic"),
("product_cuff",Q,f"Macro product photograph of the black ribbed knit cuff and the heavy matte black metal two-way zipper of an {J}, black leather with embossed leopard rosettes, raking light, seamless crimson red background, photorealistic"),
("rosette_macro",P,f"Macro photograph of black lambskin leather heat-embossed with a leopard rosette pattern, black on black, the rosettes revealed by hard raking light, fine leather grain, extreme detail, dark moody, photorealistic"),
("portrait",S,f"Editorial fashion portrait of {M}, waist up, wearing an {J} zipped halfway over a black t-shirt, collar up, looking into the camera, hard top light revealing embossed rosettes on the leather, {ST}"),
("full_length",V,f"Full-length editorial fashion photograph of {M} standing wearing an {J} open over a black t-shirt, black straight trousers and black leather boots, hands relaxed, {ST}"),
("look_back",S,f"Editorial fashion photograph from behind of {M} wearing an {J}, looking over his shoulder, top light catching the embossed leopard rosettes across the back of the jacket, {ST}"),
("story_shadow",W,f"Dark atmospheric photograph of a {L} emerging from total darkness, only the right half of its face lit by a narrow beam of hard light revealing the hidden rosettes in its black fur, amber eye glowing, near-black background with a hint of crimson, cinematic, photorealistic"),
("rosettes_fur",P,f"Macro photograph of the shoulder fur of a {L}, raking light revealing the hidden rosette pattern in the glossy black fur, extreme detail, dark crimson ambient light, photorealistic"),
("drop02_coat",S,f"Moody fashion photograph of a long black lambskin leather coat with faint embossed leopard rosettes hanging in near darkness, a single sliver of hard light across it, dark crimson background, mysterious teaser, photorealistic"),
("hero_stare_m",V,f"Editorial photograph of a huge {L}, facing the camera head-on, calm and intimidating, mouth closed, staring straight into the lens, head and chest filling the upper half of the frame, {ST}"),
]
out=[]
for n,r,p in jobs:
    for k,seed in enumerate((11,29)):
        out.append({"name":f"{n}_{k}","res":r,"seed":seed,"prompt":p})
if __name__ == "__main__":
    json.dump(out,open("jobs_all.json","w",encoding="utf-8"),indent=1)
    print(len(out))
