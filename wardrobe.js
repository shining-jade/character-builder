// Per style, gender and age: centre of neck, neckline, crown and neck width (512 by 900).
const fittingCuts = [
  [[256,264,94,51],[255,246,68,52],[255,244,68,57],[255,240,68,56],[256,246,68,52],[255,246,68,53],[255,245,68,51]],
  [[256,295,94,42],[256,275,68,42],[257,275,68,43],[257,275,68,46],[256,275,68,44],[256,275,68,44],[257,273,68,43]],
  [[255,267,94,43],[255,248,68,45],[253,249,68,54],[254,249,68,53],[254,249,68,47],[254,243,68,45],[253,247,68,46]],
  [[258,317,94,57],[259,298,68,56],[258,299,68,59],[257,300,68,60],[258,298,68,58],[258,298,68,56],[258,298,61,56]],
  [[256,259,94,43],[256,239,68,45],[255,242,68,53],[255,240,68,50],[256,239,68,45],[256,239,68,45],[255,239,68,44]],
  [[259,289,94,45],[260,270,68,47],[259,272,68,47],[259,270,68,46],[259,270,68,46],[258,269,68,46],[258,270,68,46]],
  [[258,345,94,52],[258,323,68,52],[258,328,68,53],[258,326,68,53],[258,327,68,53],[257,327,68,53],[259,327,68,53]],
  [[258,355,94,98],[258,338,68,102],[258,340,68,107],[257,339,68,106],[258,339,68,105],[258,339,68,105],[258,340,68,111]],
  [[256,273,94,40],[257,254,68,41],[256,259,68,57],[254,255,68,48],[256,255,68,42],[256,255,68,42],[256,253,68,41]],
  [[264,301,94,43],[263,281,68,44],[264,282,68,45],[265,282,68,45],[263,281,68,45],[263,280,68,43],[264,280,68,45]],
  [[256,314,94,56],[256,296,68,58],[257,296,68,58],[257,291,68,57],[257,296,68,58],[257,296,68,58],[257,296,68,58]],
  [[259,332,94,75],[259,317,68,78],[259,314,68,77],[258,317,68,78],[258,317,68,78],[259,313,68,77],[259,313,68,74]]
];

// Eye centre and half the pupil distance in 252px-wide source coordinates.
// Each style/sex row contains the seven ages followed by the nine hairstyles.
const portraitPoints = [
  [[[125,95,10],[125,84,11],[125,83,11],[125,83,10],[125,84,10],[125,84,10],[125,84,10]],[[127,104,21],[125,99,21],[126,105,21],[126,94,19],[126,104,21],[124,105,19],[126,101,19],[127,94,20],[125,110,19]]],
  [[[126,113,11],[125,102,11],[125,102,11],[126,101,11],[125,102,11],[125,102,11],[126,101,12]],[[127,106,21],[126,94,20],[128,100,20],[126,92,20],[127,101,21],[124,111,20],[126,90,20],[126,85,19],[126,117,20]]],
  [[[125,95,10],[125,84,10],[124,84,10],[125,83,11],[124,83,11],[125,83,10],[124,83,10]],[[126,104,20],[126,103,20],[126,101,20],[129,97,20],[126,103,20],[124,106,19],[128,103,20],[127,90,19],[127,108,19]]],
  [[[127,110,14],[128,100,15],[126,97,13],[126,97,13],[127,99,14],[127,96,13],[127,92,13]],[[126,107,21],[126,98,19],[128,103,20],[127,92,19],[126,104,20],[122,102,19],[127,94,20],[127,92,19],[125,114,19]]],
  [[[125,96,11],[125,84,12],[125,83,12],[125,83,11],[125,83,11],[125,84,11],[125,84,11]],[[126,103,22],[126,98,21],[126,103,22],[126,93,21],[126,103,22],[123,102,21],[125,98,22],[126,88,20],[126,110,20]]],
  [[[125,101,12],[126,91,12],[125,92,13],[126,90,12],[125,89,13],[125,90,13],[125,90,13]],[[125,107,22],[124,101,21],[126,105,22],[128,90,20],[125,104,22],[124,108,21],[128,100,22],[126,91,20],[127,118,21]]],
  [[[126,131,17],[127,120,18],[126,120,17],[126,119,17],[127,120,17],[126,120,17],[127,120,17]],[[125,120,23],[126,121,22],[126,126,23],[126,113,21],[126,122,22],[125,125,21],[126,116,22],[126,106,21],[126,134,21]]],
  [[[127,131,19],[127,121,19],[127,121,19],[127,120,19],[127,121,20],[127,121,19],[127,120,19]],[[126,121,23],[125,115,22],[126,120,23],[125,106,22],[126,115,23],[123,122,22],[126,108,23],[126,102,22],[125,130,22]]],
  [[[126,98,12],[126,87,13],[126,86,12],[125,86,12],[126,87,12],[126,87,12],[126,86,12]],[[127,100,22],[125,101,22],[127,106,22],[126,99,21],[126,101,22],[122,103,20],[127,98,22],[127,87,20],[126,110,20]]],
  [[[130,105,14],[130,96,14],[130,94,14],[130,94,14],[129,94,14],[129,93,14],[129,93,14]],[[127,101,22],[126,98,20],[129,104,23],[128,91,21],[129,99,22],[124,104,21],[129,93,21],[128,91,21],[126,112,21]]],
  [[[126,121,15],[126,111,16],[126,110,16],[126,110,16],[126,110,16],[126,111,16],[126,110,16]],[[126,124,23],[125,117,21],[126,118,21],[126,108,21],[126,122,21],[124,125,20],[126,119,21],[125,106,21],[125,127,21]]],
  [[[125,124,18],[126,113,18],[126,113,18],[126,113,19],[126,113,18],[126,113,19],[126,114,18]],[[125,119,23],[126,116,22],[126,117,22],[126,107,22],[126,120,24],[122,125,21],[126,107,23],[126,100,22],[126,132,21]]]
];

// Shirt hem, trouser hem, half hip width and tall-build neckline in the
// original 512×900 artwork, in the same style/sex order as fittingCuts.
const garmentAnchors = [
  [497,812,74,207], [490,819,75,246],
  [493,827,73,214], [512,826,71,278],
  [433,815,74,199], [438,819,71,247],
  [533,810,75,299], [524,808,71,319],
  [493,819,74,225], [481,820,70,254],
  [508,805,70,262], [495,794,71,288]
];

// Measured in source pixels, in the same order as portraitPoints:
// seven chin positions on people tiles, then [crown, chin] for each hairstyle.
// The neck cut is a compositing boundary, not the bottom of the face.
const portraitBounds = [
  [[259,241,241,239,241,243,243], [[25,410],[21,399],[12,417],[10,372],[18,414],[4,394],[33,386],[7,370],[12,407]]],
  [[291,271,272,273,271,272,271], [[21,394],[13,352],[16,367],[6,354],[19,382],[3,389],[8,348],[3,326],[9,406]]],
  [[260,240,243,244,241,239,239], [[18,404],[11,401],[3,395],[9,379],[13,402],[6,389],[18,394],[7,355],[5,401]]],
  [[297,279,280,282,279,277,270], [[10,406],[14,371],[8,388],[11,357],[16,401],[0,382],[8,366],[10,357],[13,410]]],
  [[255,235,240,236,236,236,236], [[21,398],[16,381],[12,390],[9,358],[33,389],[7,376],[15,369],[9,339],[6,394]]],
  [[275,255,258,257,254,256,256], [[11,407],[16,379],[9,390],[7,339],[24,393],[13,392],[14,377],[9,346],[4,417]]],
  [[341,323,327,324,324,324,325], [[25,424],[24,428],[14,433],[25,391],[27,428],[11,420],[23,405],[10,374],[15,445]]],
  [[342,324,326,324,325,325,324], [[33,420],[27,402],[26,409],[25,375],[30,408],[10,412],[19,383],[8,363],[12,432]]],
  [[268,248,250,251,249,249,249], [[28,385],[17,392],[13,399],[8,373],[17,386],[8,376],[10,379],[9,335],[16,399]]],
  [[288,268,271,271,269,269,269], [[17,386],[17,362],[9,392],[11,344],[16,379],[7,380],[12,354],[7,348],[6,399]]],
  [[307,289,289,284,289,289,289], [[36,428],[24,413],[13,414],[17,387],[44,417],[7,417],[31,407],[7,376],[6,432]]],
  [[324,306,306,306,305,306,306], [[29,425],[36,394],[11,407],[11,379],[27,416],[15,415],[15,380],[10,358],[12,432]]]
];

// One proportion per graphic for the preview renderer.
// Each pair is [standing height, chin to shirt hem] on the 512x900 canvas.
// The hand band maps the lower sleeves and fingertips together. The webtoon
// drawings have longer forearms, extending well below the usual 96px band.
const figureProfiles = [
  {ratio:4,   builds:[[743,211],[733,204]], handBand:84}, // figurine
  {ratio:3.6, builds:[[743,210],[752,210]], handBand:77}, // animation
  {ratio:3.8, builds:[[733,205],[729,202]], handBand:85}, // webtoon
  {ratio:3.5, builds:[[802,231],[812,234]], handBand:91}, // flat
  {ratio:3.7, builds:[[733,210],[719,206]], handBand:77}, // watercolour
  {ratio:3.5, builds:[[759,224],[782,228]]},              // pixel
  // Craft portraits: eye centre, half pupil spacing, crown, chin and
  // last safe source row above the collar, for male and female artwork.
  {ratio:3.9, craft:"paper", width:1.34, ink:"#5a362e70", outline:.68, skin:"#ffd0a6",
    frames:["#442d27",.105], relief:.21, grain:[78,34,2],
    points:[[474,325,45,108,461,471],[474,340,55,92,466,487]]},
  {ratio:3.8, craft:"yarn", width:1.45, ink:"#54302366", outline:.8, skin:"#ffcfa2",
    frames:["#42322d",.13], relief:1, grain:[54,71,1.85],
    points:[[470,335,49,90,466,473],[469,340,58,88,472,493]]},
  {ratio:3.9, craft:"clay", width:1.4, ink:"#68351640", outline:.55, skin:"#f9bf91",
    frames:["#432f28",.15], relief:.76, grain:[56,24,2.2],
    cheek:"M-141 0 Q-149 49 -97 56 Q-75 106 -39 112 L-39 126 H43 V113 Q86 95 102 55 Q144 53 147 0",
    points:[[474,335,48,102,475,487],[470,333,52,101,459,473]]},
  {ratio:4.2, craft:"pencil", width:1.32, ink:"#75432caf", outline:1.05, skin:"#ffceaa",
    frames:["#583c31",.1], relief:.54, grain:[64,72,2.1],
    cheek:"M-130 0 Q-126 54 -88 58 Q-80 88 -39 108 V120 H44 V107 Q81 85 93 56 Q119 54 133 0",
    points:[[474,318,46,102,456,466],[472,330,51,125,450,468]]},
  {ratio:4.2, craft:"anime", width:1.25, ink:"#342127", outline:1.25, skin:"#ffcca2",
    frames:["#392735",.115], relief:.82,
    cheek:"M-119 0 Q-119 28 -96 46 Q-91 59 -80 58 Q-72 87 -34 109 V122 H34 V109 Q72 88 82 58 Q118 44 119 0",
    points:[[474,326,45,108,451,461],[475,328,50,113,448,460]]},
  {ratio:3.9, craft:"story", width:1.43, ink:"#86401d60", outline:.6, skin:"#ffc395",
    frames:["#543324",.145], relief:.36, grain:[72,54,2.1],
    cheek:"M-163 0 Q-157 57 -115 53 Q-88 101 -36 117 V122 H39 V116 Q93 96 114 54 Q158 50 161 0",
    points:[[474,346,55,109,470,485],[469,341,54,114,463,489]]}
];

function figureLandmarks({graphic, gender, age, body = 0, hair = null}) {
  if (isCraft(graphic)) {
    const height = body===7 ? 795 : age===0 ? 714 : 750;
    const headHeight = Math.round(height/figureProfiles[graphic].ratio);
    const outCrown = Math.round((900-height)*.46), outChin = outCrown+headHeight;
    const outNeck = outChin+16, outWaist=outNeck+Math.round((height-headHeight)*.36);
    const sole=outCrown+height;
    return {cx:256, headHeight, outCrown, outChin, outNeck, outWaist,
      outHand:outWaist+55, outAnkle:sole-80, sole};
  }
  const row = graphic*2+gender;
  const [hem, cuff, , tallNeck] = garmentAnchors[row];
  const youth = !body && age === 0;
  const tall = body === 7;
  const waist = hem + (youth ? 13 : body === 2 ? 32 : 0);
  const ankle = cuff + (youth ? 2 : tall ? -9 : 0);
  const [cx,neck] = fittingCuts[row][body ? 1 : age];
  // The male cartoon build tiles still have jaw ink at the person tile's cut.
  const sourceNeck = (tall ? tallNeck : neck) + (row===6 && body ? 6 : 0);
  const {ratio,builds,handBand} = figureProfiles[graphic];
  const [span,torso] = builds[gender];
  const [,personCut,personCrown] = fittingCuts[row][age];
  const [chins,styles] = portraitBounds[row];
  const [crown,chin] = hair===null ? [personCrown,chins[age]] : styles[hair];
  const height = span + (tall ? 33 : youth ? -20 : 0);
  const headHeight = Math.round(height/ratio);
  const headScale = headHeight/(chin-crown);
  const bodyScale = (tall ? .92 : 1) * (graphic===0 ? .92 : 1);
  // Trim excess portrait neck before attaching the collar. Never cut the jaw.
  const portraitEnd = Math.min(hair===null ? personCut : Infinity,chin+Math.round(8/headScale));
  const outCrown = tall ? 38 : youth ? 88 : 64;
  const outChin = outCrown+headHeight;
  const outNeck = outChin+Math.round((portraitEnd-chin)*headScale);
  const outWaist = outChin+torso+(body===2 ? 12 : tall ? 8 : youth ? -5 : 0);
  const sole = outCrown+height;
  const outAnkle = sole-Math.round((878-ankle)*(graphic===0 ? bodyScale : 1));
  // Leave room for the hands to hang naturally alongside the hips.
  const hand = waist + (graphic===2 ? 130 : 96);
  const outHand = outWaist + Math.min(handBand ?? Math.round(torso*.37),Math.round((outAnkle-outWaist)*.37));
  return {cx, sourceNeck, waist, ankle, hand, youth, headHeight, headScale, bodyScale, portraitEnd,
    outCrown, outChin, outNeck, outWaist, outHand, outAnkle, sole};
}

// Source rows at the shirt hem, fingertips and trouser cuffs in each new
// transparent cutout. Register them on the shared paper-doll coordinates so
// individual garments still meet the wrists and ankles when swapped.
function registeredFigure(model, image) {
  const {cx,sourceNeck,waist,hand,ankle}=figureLandmarks(model);
  const cuts=model.gender ? [209,299,531] : [242,322,547];
  const source=[0,...cuts,image.height], dest=[sourceNeck,waist,hand,ankle,878];
  const canvas=document.createElement("canvas");
  canvas.width=512;
  canvas.height=900;
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="white";
  ctx.fillRect(0,0,512,900);
  for (let i=0;i<4;i++) {
    ctx.drawImage(image,0,source[i],image.width,source[i+1]-source[i],
      cx-image.width/2,dest[i],image.width,dest[i+1]-dest[i]);
  }
  return canvas;
}

// Render the same anchored bands for the original tiles and the dressing room.
// The head uses a uniform scale, so glasses and eyes remain aligned.
function fitProportions(canvas, model, head) {
  const fit = figureLandmarks(model);
  const {cx,sourceNeck,waist,hand,ankle,outNeck,outWaist,outHand,outAnkle,headScale} = fit;
  const ctx = canvas.getContext("2d");
  const {width,height} = canvas;
  const source = document.createElement("canvas");
  source.width = width;
  source.height = height;
  source.getContext("2d").drawImage(canvas,0,0);
  ctx.save();
  ctx.fillStyle = "white";
  ctx.fillRect(0,0,width,height);
  ctx.imageSmoothingEnabled = model.graphic !== 5;
  ctx.imageSmoothingQuality = "high";
  const band = (from,to,start,end) =>
    ctx.drawImage(source,0,from,width,to-from,0,start,width,end-start);
  ctx.save();
  // Narrow tall builds as a unit so original and custom garments stay aligned.
  ctx.translate(cx,0);
  ctx.scale(fit.bodyScale,1);
  ctx.translate(-cx,0);
  band(sourceNeck,waist,outNeck,outWaist);
  band(waist,hand,outWaist,outHand);
  band(hand,ankle,outHand,outAnkle);
  band(ankle,height,outAnkle,outAnkle+Math.round((height-ankle)*(fit.sole-outAnkle)/(878-ankle)));
  ctx.restore();
  ctx.translate(cx,outNeck);
  ctx.scale(headScale,headScale);
  ctx.translate(-cx,-sourceNeck);
  const {layer,left,top,sx} = head;
  // Clip the portrait at the neckline, except for hanging locks.
  ctx.beginPath();
  ctx.rect(-width,-height,3*width,height+sourceNeck);
  if (head.long) {
    ctx.rect(-width,sourceNeck,width+cx-20,height);
    ctx.rect(cx+20,sourceNeck,width,height);
  }
  ctx.clip();
  ctx.drawImage(layer,left,top,layer.width*sx,layer.height);
  paintFrames(ctx,head,model);
  ctx.restore();
  if (model.graphic!==5 && !(model.hasTop && model.graphic===3)) {
    blendNeck(ctx,head,fit,model);
  }
  return canvas;
}

function portraitLayer(model, image, hair, cut, base = image) {
  const { graphic, gender, age, haircolor, face } = model;
  const row = graphic * 2 + gender;
  const [ages, styles] = portraitPoints[row];
  const [ax, ay, ad] = ages[age];
  const [x, y, d] = hair ? styles[model.hair] : ages[age];
  const source = hair || image;
  const size = source.width / 252;
  const flat = graphic === 3;
  const pixel = graphic === 5;
  const {cx, sourceNeck:join, portraitEnd, headScale} = figureLandmarks(model);
  const width = hair ? d * (gender ? 1.98 : 2.18) : cut[3]/size;
  const stretch = [1,1.07,1.12,.94][face] ?? 1;
  const layer = document.createElement("canvas");
  layer.width = source.width;
  layer.height = hair ? source.height : portraitEnd;
  const c = layer.getContext("2d",{willReadFrequently:true});
  c.drawImage(source,0,0);
  // The hairstyle art already has the young adult face. A second portrait
  // can leave disconnected bangs and an extra lip inside the mask.
  const compact = flat || pixel;
  if (hair && (age !== 1 || graphic===1)) {
    const features = document.createElement("canvas");
    features.width = layer.width;
    features.height = layer.height;
    const f = features.getContext("2d");
    f.translate(x*size, y*size);
    f.scale(d*size,d*size);
    // Keep the hairstyle portrait's jaw and fringe. Flat and pixel faces have
    // a shorter distance from the pupils to the chin than rendered faces.
    if (flat) f.scale(1, gender ? 1.15 : 1.08);
    f.drawImage(image,-ax/ad,-ay/ad,252/ad,252*image.height/image.width/ad);
    f.globalCompositeOperation = "destination-in";
    if (compact) {
      // Keep a level upper edge above both eyes and curve in under the smile.
      f.beginPath();
      f.moveTo(-1.8,-.55);
      f.lineTo(1.8,-.55);
      f.bezierCurveTo(2,1.05,1.12,1.68,0,1.68);
      f.bezierCurveTo(-1.12,1.68,-2,1.05,-1.8,-.55);
      f.closePath();
      f.fillStyle = "white";
      if (flat) f.filter = "blur(2px)";
      f.fill();
    } else {
      f.translate(0,.54);
      f.scale(2.04,1.82);
      const mask = f.createRadialGradient(0,0,.66,0,0,1);
      mask.addColorStop(0,"white");
      mask.addColorStop(1,"transparent");
      f.fillStyle = mask;
      f.fillRect(-10,-10,20,20);
    }
    c.drawImage(features,0,0);
  }

  // The collar must fit the same way regardless of the chosen hair tint.
  const neckRow = c.getImageData(0,portraitEnd-2,layer.width,1).data;
  // Keep facial features and garment whites out of the hair tint.
  const palette = [[32,29,36],[232,189,106],[121,72,48],[69,43,38],
    [176,117,76],[199,124,54],[122,108,105],[204,191,161]];
  const tint = palette[haircolor] || (hair && age >= 4 ? [[123,116,115],[175,172,169],[218,214,207]][age-4] : null);
  const long = hair && ([3,4,5,6,7].includes(model.hair) || (gender && [1,2].includes(model.hair)));
  if (hair || tint) {
    const pixels = c.getImageData(0,0,layer.width,layer.height);
    const buf = pixels.data;
    // Thin outlines of the original white shirt aren't strands of hair.
    const original = long ? buf.slice() : null;
    const stride = 4*layer.width;
    const hasVolume = j => {
      let dark = 0;
      for (let dy=-15;dy<=15;dy+=3) for (let dx=-15;dx<=15;dx+=3) {
        if (original[j+dy*stride+dx*4+1]<128 && ++dark>=52) return true;
      }
      return false;
    };
    const clamp = n => Math.max(0,Math.min(1,n));
    const grey = !hair && age >= 4;
    // Dark roots and the hair behind the ears are part of the hair mass in
    // shaded styles. Keep the ink outlines in flat cartoons and pixel art.
    const blonde = (haircolor === 1 || haircolor === 7) && !compact;
    const shadeBase = grey ? [100,157,227][age-4] : [47,44,54,62,82,61][graphic];
    for (let row=0;row<layer.height;row++) {
      const v = (row/size-y)/d;
      for (let col=0;col<layer.width;col++) {
        const u = Math.abs(col/size-x)/d;
        const j = (row*layer.width+col)*4;
        const l = .26*buf[j]+.61*buf[j+1]+.13*buf[j+2];
        const below = row >= portraitEnd;
        if (below) {
          // Only the hanging locks should overlap the garment.
          const minX = model.hair === 7 ? .8 : 1 + .42*clamp((row-portraitEnd)/(20*size));
          const edge = (layer.height-row)/size;
          const end = edge<20 ? clamp((edge - 6 - 4*Math.sin(col/18) - 2*Math.sin(col/5))/5) : 1;
          buf[j+3] = long && u>minX && l<192 && hasVolume(j) ? 255*clamp((192-l)/83)*end : 0;
          if (!buf[j+3]) continue;
        }
        if (!tint) continue;
        if (flat && v>-.58 && v<1.78 && u<1.57) continue;
        // Pale brown brushstrokes at the parting can be as warm as skin.
        // Feather the forehead protection so they do not leave a hard stripe.
        const warm = buf[j]-buf[j+2]>(grey ? 26 : 34);
        let skin = warm && v > -2.6 && u < 2.7 && buf[j]>160 ? 1 : 0;
        if (graphic === 1 && hair) {
          // Protect shaded ears when tinting the selected hairstyle.
          const warmth=buf[j]-buf[j+2];
          const ear=clamp((v+.48)*3)*clamp((1.95-v)*3)*clamp((u-1.6)*3);
          const forehead=clamp((v+(grey ? 3.35 : 2.68))*4);
          skin=clamp((warmth-35+ear*6)/15)*clamp((buf[j]-78)/44)*forehead;
          if (v>1.1 && u<.76 && buf[j]>100) skin=1;
          if (below) skin=0;
        }
        if (blonde && graphic === 4 && warm) {
          const forehead = clamp((-v-.55)/.8);
          skin = clamp((buf[j]-160-42*forehead)/22) * clamp((v+2.9)*2) * clamp((2.9-u)*2);
        }
        if (skin === 1) continue;
        const highlights = grey ? clamp((253-l)/7) : compact ? clamp((160-l)/48)
          : graphic === 4 ? clamp((230-l)/65) : clamp((196-l)/64);
        const shadows = blonde ? 1 : grey ? clamp((l-12)/32)
          : compact ? clamp((l-14)/27) : clamp((l-8)/28);
        let mix = highlights * shadows * (1-skin);
        if (!mix) continue;
        if (!flat) {
          // Feather around each eye and the mouth so bangs and side locks
          // can take the tint all the way to the edge of the face.
          const brow = !hair && (graphic<2 || (blonde && graphic===4)) ? 1.24 : .95;
          const eye = ((u-1)/.64)**2 + ((v+.22)/brow)**2;
          const lowerFace = (u/1.4)**2 + ((v-.94)/1.45)**2;
          mix *= clamp((Math.min(eye, lowerFace)-.75)/.85);
        }
        // The 40s artwork has both dark and silver strands. Match their
        // tones by brightness, without introducing a seam at the parting.
        let light = (l-shadeBase) / (grey ? (age===4 ? 360 : 155) : 105);
        if (blonde) {
          // Keep texture in dark hair and avoid clipping golden highlights.
          light = light < 0 ? Math.max(-.55,light*.90) : Math.min(.93,light*.85);
        }
        for (let channel=0;channel<3;channel++) {
          const base = tint[channel];
          const value = base + light*(light<0 ? base : 255-base);
          buf[j+channel] += (value-buf[j+channel])*mix;
        }
      }
    }
    c.putImageData(pixels,0,0);
  }
  // Measure both sides at the cut, before fitting the collar. A bun, bob or
  // ponytail can leave the neck a few pixels off the portrait centre.
  const middle = hair ? x*size : cut[0];
  const centre = Math.round(middle);
  // The bottom row in a flat portrait can still contain the black chin stroke.
  const tone = flat && neckRow[centre*4]<160 ? [255,226,202]
    : Array.from(neckRow.slice(centre*4,centre*4+3));
  const edge = side => {
    const limit = Math.ceil(d*size*1.65);
    for (let i=1; i<limit; i++) {
      const col = centre + i*side;
      const offset = col*4;
      const red = neckRow[offset];
      const blue = neckRow[offset+2];
      if (red<tone[0]*.70 || red-blue<8 && red>236) {
        if (i<d*size*.46) break;
        return (col-middle)*stretch;
      }
    }
    return side*width*size*stretch/2;
  };
  const sx = stretch;
  const left = cx-middle*sx, top = join-portraitEnd;
  return {layer, base, cx, join, tone, long, neckLeft:edge(-1)*headScale, neckRight:edge(1)*headScale,
    eyeX:left+x*size*sx, eyeY:top+y*size, eyeGap:d*size*stretch,
    left, top, sx};
}

function paintFrames(ctx, head, model) {
  const kind = model.glasses;
  if (!kind) return;
  ctx.save();
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.translate(head.eyeX,head.eyeY);
  ctx.scale(head.eyeGap,head.eyeGap);
  const frames=figureProfiles[model.graphic].frames;
  const ink = frames?.[0] ?? ["#3c2924","#392827","#332537","#171213","#583f33","#231828"][model.graphic];
  const weight = frames?.[1] ?? [.115,.13,.115,.17,.11,.21][model.graphic];
  const metal = kind===4 ? "#6f797f" : ink;
  ctx.lineWidth = kind===4 ? .055 : weight;
  ctx.strokeStyle = metal;
  ctx.beginPath();
  ctx.moveTo(-.21,-.04);ctx.quadraticCurveTo(0,-.2,.21,-.04);
  ctx.stroke();
  for(const side of [-1,1]){
    ctx.save();
    ctx.scale(side,1);
    ctx.beginPath();ctx.moveTo(1.8,-.17);ctx.lineTo(2.28,-.31);ctx.stroke();
    ctx.beginPath();
    if(kind===1) ctx.arc(1,0,.81,0,2*Math.PI);
    else if(kind===5) {
      ctx.moveTo(.17,-.49);ctx.quadraticCurveTo(.86,-.7,1.98,-.5);
      ctx.lineTo(1.74,.33);ctx.quadraticCurveTo(.32,.95,.17,-.49);
    } else ctx.roundRect(.18,-.62,1.64,1.25,.3);
    ctx.fillStyle = kind===5 ? "#184d777d" : "#e5f4ff13";
    ctx.fill();
    ctx.lineWidth = kind===3||kind===4 ? .042 : weight;
    ctx.stroke();
    if(kind===3){
      ctx.beginPath();ctx.moveTo(.18,-.12);ctx.quadraticCurveTo(.08,-.77,1,-.68);
      ctx.quadraticCurveTo(1.95,-.77,1.82,-.12);ctx.lineWidth=weight;ctx.stroke();
    }
    ctx.beginPath();ctx.moveTo(1.24,-.38);ctx.lineTo(1.46,-.17);
    ctx.strokeStyle="#ffffffa6";ctx.lineWidth=.085;ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

// Ease the width change independently on each side of the neck.
function blendNeck(ctx, head, {outNeck:y,outChin}, model) {
  const {cx,neckLeft,neckRight} = head;
  const radius = 64, above = 12, below = 8;
  const patch = ctx.getImageData(cx-radius,y-above,radius*2,above+below);
  const src = patch.data.slice();
  for (const side of [-1,1]) {
    const offset = (x,row) => 4*((row+above)*patch.width+radius+side*x);
    const edge = row => {
      for (let x=10; x<46; x++) {
        const i = offset(x,row);
        if (src[i]<140 || src[i]-src[i+2]<13) return x;
      }
      return 46;
    };
    const upper = Math.round(side<0 ? -neckLeft : neckRight), lower = edge(1);
    if (Math.min(upper,lower)<15 || Math.max(upper,lower)>42 || upper===lower) continue;
    const delta = Math.max(-13,Math.min(13,upper-lower));
    const rise = Math.max(1,y-outChin);
    for (let row=1-rise; row<below; row++) {
      const shift = delta * (row<0 ? (1+row/rise)*.6 : (row/below-1)*.4);
      for (let x=1; x<radius-1; x++) {
        const u = x + shift*Math.min(1,x/18,(radius-1-x)/18);
        const j = offset(Math.floor(u),row), i = offset(x,row);
        for (let k=0;k<3;k++) {
          patch.data[i+k] = src[j+k]+(src[j+k+side*4]-src[j+k])*(u%1);
        }
      }
    }
  }
  // Blend under the chin, retaining the shaded sides of the illustrated
  // neck as it meets a new collar. Leave the jaw and collar strokes intact.
  if (model.hair!=null || model.hasTop) {
    const start = above-Math.max(1,Math.min(5,y-outChin-2));
    const stop = above+(model.hasTop ? 7 : 2);
    const left = Math.round(neckLeft), right = Math.round(neckRight);
    for (let x=left; x<=right; x++) {
      const fade = Math.min(1,(x-left)/5,(right-x)/5);
      for (let r=start+1;r<stop;r++) for (let k=0;k<3;k++) {
        const index = 4*(radius+x)+k;
        const a = patch.data[index+4*start*patch.width], b = patch.data[index+4*stop*patch.width];
        const j = index+4*r*patch.width;
        patch.data[j] += (a+(b-a)*(r-start)/(stop-start)-patch.data[j])*fade;
      }
    }
  }
  ctx.putImageData(patch,cx-radius,y-above);
}

// Extract both forearms once from the selected body. The same transparent
// cutout stays in front of every skirt and behind the two sleeve cuffs.
function dollArms(head, graphic, waist, half, exposedPixelArms) {
  // Changing sleeves on the same portrait must not reuse a redrawn outline.
  const key=exposedPixelArms ? "exposedArms" : "arms";
  if (head[key]) return head[key];
  const {base,cx,join} = head;
  const layer = document.createElement("canvas");
  const start = Math.round(join+(waist-join)*.74);
  layer.width = base.width;
  layer.height = waist+184-start;
  const c = layer.getContext("2d");
  c.drawImage(base,0,-start);
  const image = c.getImageData(0,0,layer.width,layer.height);
  const b = image.data;
  const margin = [2,2,4,9,4,10][graphic];
  // On the new figurines a clear gap separates the thumb from the fingers.
  // Search across the gap, but keep the intervening pixels transparent.
  const fingerGap = graphic===0 ? 24 : margin+2;
  const hands = [-1,1].map(side => {
    const rows = [];
    const limit = side<0 ? cx : layer.width-1-cx;
    let tip = 0;
    for (let y=0;y<layer.height;y++) {
      const at = x => 4*(y*layer.width+cx+side*x);
      let left=limit, right=0;
      // Follow the outside run of skin. Shirt shadows can have a warm hue too.
      for (let x=limit;x>half*.63;x--) {
        const i=at(x);
        if (b[i]>125 && b[i]-b[i+2]>(graphic<2 ? 32 : 22) && b[i]-b[i+1]>8) {
          left=x;
          if (!right) right=x;
        } else if (right && left-x>fingerGap) break;
      }
      if (right-left>=3) {
        rows[y]={left,right};
        tip=y;
      }
      const bounds=rows[y] || (y-tip<=margin && rows[tip]);
      for (let x=0;x<=limit;x++) {
        const i=at(x);
        if (bounds && x>=bounds.left-margin && x<=bounds.right+margin) {
          // The pixel doll shares part of the inner arm outline with the
          // original shirt. Restore that edge when extracting the arm.
          if (exposedPixelArms && x<bounds.left && x>=bounds.left-7) {
            b[i]=27; b[i+1]=18; b[i+2]=31; b[i+3]=255;
            continue;
          }
          // Drop the warm contact shadow cast onto the original white pants.
          const warmth=b[i]-b[i+2];
          if (graphic<2) {
            b[i+3]=Math.max(0,Math.min(255,(warmth-31)*16));
            continue;
          }
          const skin=warmth>15 && b[i]-b[i+1]>6;
          const stroke=b[i+1]<(graphic===4 ? 176 : 225) &&
            warmth>=(graphic===2 && x<bounds.left ? 3 : -12);
          if (skin || stroke) continue;
        }
        b[i+3]=0;
      }
    }
    const wrist = Math.max(0,tip-[54,54,56,43,50,42][graphic]);
    const span = row => {
      const sample = rows[row] || rows.slice(row,row+12).find(Boolean);
      return sample || {left:half,right:half*1.4};
    };
    return {side,wrist:wrist+start, cuff:span(wrist), elbow:span(0)};
  });
  c.putImageData(image,0,0);
  return head[key]={layer,start,hands};
}

// Remove the old hands from the white trousers before placing the cutout.
function drawStockHips(ctx, base, cx, waist, half, graphic) {
  const strip = document.createElement("canvas");
  strip.width = base.width;
  strip.height = 184;
  const c = strip.getContext("2d");
  c.drawImage(base,0,-waist);
  const pixels = c.getImageData(0,0,strip.width,strip.height);
  const buf = pixels.data;
  const bold = graphic === 3 || graphic === 5;
  const margin = bold ? 10 : 4;
  const start = Math.floor(half*.65);
  const limit = Math.min(cx,strip.width-cx)-1;
  for (const side of [-1,1]) {
    const index = (x,y) => 4*(y*strip.width+cx+side*x);
    let last = -1;
    for (let y=0; y<strip.height; y++) {
      for (let x=start; x<limit; x++) {
        const i = index(x,y);
        if (buf[i]>135 && buf[i]-buf[i+2]>20 && buf[i]-buf[i+1]>8) {
          last = y;
          break;
        }
      }
    }
    if (last<0) continue;
    // Carry a clean strip of the leg edge up behind the new sleeves. Blend
    // only the outside of the hip, keeping the original centre seam and folds.
    const stop = Math.min(strip.height-1,last+margin+3);
    let edge = limit;
    while (edge>start && buf[index(edge,stop)+1]>238) edge--;
    const hip = Math.max(edge, Math.min(half,edge+16));
    for (let y=0; y<stop; y++) {
      const t = 1-y/stop;
      const boundary = edge + (hip-edge)*t*t;
      const band = Math.min(32,Math.ceil(edge*.46));
      for (let x=Math.floor(boundary-band); x<limit; x++) {
        const i = index(x,y);
        const u = Math.min(limit,x+edge-boundary);
        const sample = index(Math.floor(u),stop);
        const mix = Math.min(1,Math.max(0,2*(1+(x-boundary)/band)));
        for (let k=0; k<3; k++) {
          const a = buf[sample+k], b = buf[sample+k+side*4];
          const color = graphic===5 ? a : a+(b-a)*(u%1);
          buf[i+k] += (color-buf[i+k])*mix;
        }
      }
    }
  }
  c.putImageData(pixels,0,0);
  ctx.drawImage(strip,0,waist);
  return waist+strip.height;
}

// Each illustrated style has its own cutouts. Cache promises as the mobile
// card, fitting room and clipboard often request the same garment together.
const fabricCache = new Map();
const hasGarmentArt = graphic => [0,1,2,4].includes(graphic);

function tintGarment(image, color, graphic, part, index) {
  const layer = document.createElement("canvas");
  const w = layer.width = image.naturalWidth, h = layer.height = image.naturalHeight;
  const ctx = layer.getContext("2d",{willReadFrequently:true});
  ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,w,h), d=pixels.data;
  // The atlases use powder blue as dyeable fabric. Warm buttons, laces,
  // contrast trim, outlines and transparent pixels are independent of dye.
  const rgb=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16));
  const paper=graphic===4, webtoon=graphic===2, white=color==="#ffffff";
  const wash=paper && part!=="shoes";
  const paintedTop=wash && part==="top";
  const softPants=graphic<2 && part==="bottom" && [0,2,4].includes(index);
  const histogram=new Uint32Array(256);
  let count=0;
  for (let i=0;i<d.length;i+=4) {
    if (d[i+3]>180 && d[i+2]-d[i]>(wash ? -3 : 10)) { histogram[d[i+1]]++; count++; }
  }
  let mid=0, n=0;
  while (mid<245 && n<count*.52) n+=histogram[mid++];
  mid=Math.max(80,mid);
  const base=rgb.map(v=>white ? 238 : paper ? v*.69+74 : webtoon ? v*.83+35 : v*.91+18);
  for (let i=0;i<d.length;i+=4) {
    if (!d[i+3]) continue;
    // Watercolour washes fade to neutral paper. Keep the warm trim and
    // shoe laces unpainted, and protect the dark ink on the webtoon art.
    const blue=d[i+2]-d[i];
    let mask=Math.max(0,Math.min(1,wash ? (blue+13)/15 : (blue+1)/(paper?10:15)));
    if (paintedTop) {
      // Keep the cream ribbing inside its curved neckline. A straight
      // horizontal mask leaves a visible stripe across both shoulders.
      const x=((i/4)%w)/w-.5, y=Math.floor(i/4/w)/h;
      const collar=x*x/(.18*.18)+y*y/(.15*.15);
      const side=Math.abs(x);
      if (index===1 || index===11) {
        const cuff=index===11 && side>.26 && y>.68-side*.58;
        if (!cuff) mask=Math.max(mask,Math.min(1,(collar-.9)*5));
      } else if (index===2 || index===6 || index===7) {
        // Preserve the ivory bow, collar and button placket but tint the
        // pale paper showing through the sleeves and knitted panels.
        const bow=index===6 && y<.47 && side<.17;
        const trim=bow || (index!==7 && (side<.04 || y<.16 && side<.19 || y>.86 && side>.34));
        if (!trim) mask=1;
      }
    }
    if (webtoon || wash) mask*=Math.min(1,Math.max(0,(d[i+1]-48)/60));
    if (!mask) continue;
    // Reduce contrast at the knees without flattening the seams or cuffs.
    const y=softPants ? i/(4*w*h) : 0;
    const strength=softPants ? 1-.37*Math.min(1,y*6,(1-y)*8) : 1;
    const delta=(d[i+1]-mid)*strength;
    const shadow=Math.min(.94,Math.max(0,-delta/mid*1.26));
    const light=Math.max(0,delta/(255-mid))*(white ? 1 : wash ? .43 : webtoon ? .53 : .77);
    for (let k=0;k<3;k++) {
      const tone=base[k]*(1-shadow)+(255-base[k])*light;
      d[i+k]+=(tone-d[i+k])*mask;
    }
  }
  ctx.putImageData(pixels,0,0);
  return layer;
}

async function garmentLayers(model,focus) {
  const layers={};
  if (!hasGarmentArt(model.graphic)) return layers;
  await Promise.all((focus ? [focus] : ["top","bottom","shoes"]).map(async part=>{
    if (!focus && !model["has"+part[0].toUpperCase()+part.slice(1)]) return;
    const path="assets/options/wardrobe/"+part+model.graphic+"-"+model[part]+".webp";
    const color=model[part+"Color"], key=path+color;
    if (!fabricCache.has(key)) {
      if (fabricCache.size>=36) fabricCache.delete(fabricCache.keys().next().value);
      const pending=loadImage(path).then(image=>tintGarment(image,color,model.graphic,part,model[part]))
        .catch(error=>{
          fabricCache.delete(key);
          console.warn("의상 원본을 불러오지 못해 기본 도안을 사용합니다.",path,error);
          return null;
        });
      fabricCache.set(key,pending);
    }
    layers[part]=await fabricCache.get(key);
  }));
  return layers;
}

// The fitting room uses a single set of coordinates for the garment layers.
// The same renderer supplies the detail tiles, full look, and the clipboard.
function drawLook(canvas, model, focus, head, layers={}) {
  const { graphic, gender, body, top, bottom, shoes, topColor, bottomColor, shoesColor } = model;
  const craft = isCraft(graphic);
  const profile = figureProfiles[graphic];
  const medium = profile.craft;
  const pixel = graphic === 5, flat = graphic === 3;
  const target = canvas.getContext("2d",{willReadFrequently:!focus});
  if (focus && layers[focus]) {
    const tile=layers[focus];
    canvas.width=canvas.height=384;
    const s=352/Math.max(tile.width,tile.height);
    target.drawImage(tile,(384-tile.width*s)/2,(384-tile.height*s)/2,tile.width*s,tile.height*s);
    return;
  }
  const areas = {
    top: top === 4 ? [36, 140, 230, 253] : [35, 138, 230, 175],
    bottom: bottom === 6 ? [54, 155, 192, 216] : [57, 252, 186, 184],
    shoes: [58, 375, 184, 101]
  };
  const [x, y, w, h] = areas[focus] || (craft ? [0,0,512,900] : [0, 0, head.base.width, head.base.height]);
  const res = focus ? (pixel ? .34 : 1.6) : 1;
  canvas.width = Math.round(w * res);
  canvas.height = Math.round(h * res);
  target.fillStyle = "white";
  target.fillRect(0,0,canvas.width,canvas.height);
  target.imageSmoothingEnabled = !pixel;
  // Composite transparent garment layers onto the body in drawing order.
  // The original illustration bypasses pixel scaling and paper grain.
  const separate = !craft && !focus && (model.hasTop || model.hasBottom || model.hasShoes);
  const ctx = separate ? document.createElement("canvas").getContext("2d",{willReadFrequently:true}) : target;
  if (separate) {
    ctx.canvas.width = Math.round(w/(pixel ? 5 : 1));
    ctx.canvas.height = Math.round(h/(pixel ? 5 : 1));
    ctx.scale(ctx.canvas.width/w,ctx.canvas.height/h);
  } else {
    ctx.scale(res,res);
    ctx.translate(-x,-y);
  }
  ctx.lineJoin = ctx.lineCap = "round";
  const ink = profile.ink ?? ["#634435", "#663f32", "#3b2731", "#130e0d", "#664b44", "#241a35"][graphic];
  const outline = profile.outline ?? [.35, .48, 1.23, 4.2, 1.1, 4.2][graphic];
  const skin = profile.skin ?? ["#ffca9b","#ffcdab","#ffe1ce","#ffe2ca","#ffdfbd","#ffcfab"][graphic];
  const shade = (color, n) => {
    const num = parseInt(color.slice(1), 16);
    const channel = off => {
      const v = num >> off & 255;
      return Math.round(n < 0 ? v * (1+n) : v+(255-v)*n);
    };
    return "rgb(" + [channel(16),channel(8),channel(0)].join(",") + ")";
  };
  const litMaterials = new Set();
  function fabric(color, a, b) {
    if (flat) return color;
    const paint = ctx.createLinearGradient(a,0,b,0);
    const amount = profile.relief ?? (graphic === 4 ? .43 : 1);
    const stops = pixel
      ? [[0,-.12],[.12,-.12],[.12,0],[.83,0],[.83,-.16],[1,-.16]]
      : medium==="anime" ? [[0,-.15],[.09,-.15],[.09,.02],[.79,.02],[.79,-.21],[1,-.21]]
      : medium==="clay" ? [[0,-.36],[.1,-.06],[.36,.18],[.68,.06],[.9,-.14],[1,-.37]]
      : graphic===2 ? [[0,-.22],[.11,-.08],[.16,-.08],[.16,.04],[.4,.13],[.8,.02],[.83,-.13],[1,-.24]]
      : graphic===0 ? [[0,-.3],[.05,-.2],[.18,.03],[.34,.17],[.55,.07],[.76,-.06],[.95,-.31],[1,-.21]]
      : graphic===1 ? [[0,-.36],[.09,-.09],[.21,.22],[.42,.08],[.66,.04],[.9,-.24],[.98,-.29],[1,.1]]
      : [[0,-.36],[.08,-.13],[.29,.19],[.55,.06],[.81,-.06],[.96,-.23],[1,-.31]];
    for (const [at,d] of stops) {
      paint.addColorStop(at,shade(color, d*amount));
    }
    if ((graphic<2 || ["paper","yarn","clay"].includes(medium)) && color!==skin) litMaterials.add(paint);
    return paint;
  }
  function shape(d, color, line = ink, weight = outline) {
    const path = new Path2D(d);
    if (color) {
      if (craft && litMaterials.has(color)) {
        ctx.save();
        ctx.shadowColor="#3b1d0e66";
        ctx.shadowBlur=graphic===6 ? 3 : 5;
        ctx.shadowOffsetY=3;
      }
      ctx.fillStyle = color; ctx.fill(path);
      if (craft && litMaterials.has(color)) ctx.restore();
    }
    // A soft inner shadow and a lit upper rim give rounded seams to the
    // figurine and the glossy animation style. Keep the silhouette transparent.
    if (litMaterials.has(color)) {
      ctx.save();
      ctx.clip(path);
      ctx.lineWidth=10;
      ctx.strokeStyle="#39223412";
      ctx.stroke(path);
      ctx.lineWidth=4;
      ctx.strokeStyle="#25153723";
      ctx.stroke(path);
      ctx.translate(0,1);
      ctx.lineWidth=1.5;
      ctx.strokeStyle=graphic===1 ? "#fff5e971" : "#fff6e941";
      ctx.stroke(path);
      ctx.restore();
    }
    if (line && weight) { ctx.strokeStyle=line; ctx.lineWidth=weight; ctx.stroke(path); }
  }
  const detail = (d, line = "#10193555", weight = 1.5) => shape(d,null,line,weight);
  const tint = (d, color = "#20214B20") => {
    ctx.save();
    if (graphic===0 || graphic===1 || graphic===4) {
      ctx.globalAlpha=graphic===1 ? .8 : .58;
      ctx.filter="blur("+(graphic===0 ? 2.6 : 1.4)+"px)";
    }
    shape(d,color,null);
    ctx.restore();
  };
  function both(draw) {
    ctx.save();
    draw();
    ctx.translate(300,0); ctx.scale(-1,1);
    draw();
    ctx.restore();
  }
  const stud = (cx,cy,r=2,fill="#fffcf1") => {
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(cx,cy,r,0,2*Math.PI);ctx.fill();
    ctx.lineWidth=.8;ctx.strokeStyle="#15213470";ctx.stroke();
  };
  // Visible skin and footwear. Mirror matching pieces around the centre line.
  const leg = () => {
    const tapered=layers.bottom || layers.top && top===4;
    // Start inside the hip, below the waistband. A full-width rectangular
    // thigh shows through either side of high-waisted shorts and culottes.
    const contour=tapered
      ? "M111 302L148 302Q146 329 140 357C143 380 131 405 132 418H112C114 404 101 381 105 361Q104 324 111 302Z"
      : "M99 280 L148 284 Q147 329 141 357 Q146 377 135 418 L109 418 Q100 386 103 361Z";
    shape(contour,fabric(skin,99,146));
    if (graphic<2) {
      const cast=ctx.createLinearGradient(0,327,0,375);
      cast.addColorStop(0,"#8a372656");
      cast.addColorStop(1,"#8a372600");
      shape("M102 327H143L141 374H104Z",cast,null);
    }
  };
  function trainers() {
    const c = shoesColor;
    const rubber = "#faf8f4";
    const line = shade(c,-.45);
    shape("M102 416Q107 409 116 410L135 413Q141 415 141 425L144 444Q142 453 121 454L97 451Q83 448 88 439Q90 434 96 430Z",fabric(c,86,144));
    tint("M138 417Q132 439 119 448L143 445Z","#1d1b4045");
    shape("M87 441C93 447 128 450 143 442L143 452C137 461 90 459 85 451Q83 447 87 441Z", rubber,ink,outline);
    tint("M86 448Q111 455 142 449L142 452Q122 461 86 452Z","#9aa3bc55");
    detail("M87 447Q112 454 141 448","#69637b85",.85);
    shape("M98 431Q104 420 109 416L129 416L116 435Z",shade(c,-.14),line,.9);
    shape("M87 441Q90 433 99 432Q115 430 122 446Q99 447 87 441Z",shoes===2?rubber:shade(c,.19),line,.9);
    detail("M91 439Q101 432 113 440","#ffffff8f",1.35);
    for (let i=0;i<3;i++){
      const x=104-i*2.8,y=422+i*4.6;
      detail("M"+x+" "+y+"q7 -1 17 1",line,3.5);
      detail("M"+x+" "+y+"q7 -1 17 1",rubber,2.25);
    }
    if (shoes===9) {
      shape("M136 423L132 435L125 433L119 438L129 425L131 431Z",rubber,line,.65);
    } else {
      detail("M136 424L124 439M139 429L130 440",rubber,2.2);
    }
  }
  function trousers() {
    const c=bottomColor, denim=bottom===0;
    const edge=shade(c,-.35);
    if (craft && denim && medium!=="anime" && medium!=="pencil") {
      both(()=>{
        shape("M99 265H151V303L143 412Q121 418 99 411L97 313Z",fabric(c,96,150));
        shape("M100 276H123Q121 298 98 298Z",shade(c,-.12),edge,.8);
        detail("M100 300Q123 299 126 278",shade(c,.4),1.2);
        shape("M98 404Q123 409 144 405L144 418Q123 423 98 418Z",shade(c,.19),edge,.95);
      });
      detail("M142 280V297Q143 302 150 302V278",edge,1.2);
      stud(150,287,2.5,"#e2b577");
      return;
    }
    if (bottom===4) {
      // Pressed slacks fall straight to the shoe, without a denim cuff.
      shape("M100 265H200Q206 291 205 315L208 418Q181 424 158 419L150 302L142 419Q119 424 92 418L95 315Q94 291 100 265Z",fabric(c,92,208));
      both(()=>{
        detail("M98 307L116 284 M120 305L116 412",edge,2.5);
        detail("M124 305L120 412",shade(c,.17),pixel?3:1.5);
      });
      detail("M100 277H200 M150 278V301",edge,2);
      stud(150,271,3,"#ead0a4");
      return;
    }
    const stitch=denim?"#ffe6c1b3":edge;
    // One continuous waist, with a soft break above each shoe.
    both(()=>{
      shape("M150 265H104C97 277 96 295 97 309L102 351Q99 354 102 362Q99 376 104 400L101 410Q101 416 105 419Q125 424 141 418L142 410L140 402Q144 379 142 359L144 352L143 349L150 306Z",fabric(c,98,150));
      if (!flat) {
        tint("M99 288L106 283L107 302L118 306L106 306Q103 318 106 338L102 346L97 307Z","#1715321c");
        tint("M150 300Q134 311 130 323L141 315Q137 340 138 346L122 354L139 352L132 361L141 359L144 352L143 349L150 306Z","#1e183532");
        tint("M143 358Q133 375 136 393L122 401L140 399L140 364Z","#19103126");
        tint("M103 361L111 364L109 384L105 396Z","#f4f0ff57");
        tint("M104 402L120 410L139 403L142 411L135 416L105 414L101 410Z","#1817352b");
        detail("M102 351Q112 355 121 353 M102 358L113 361 M137 400L122 405 M104 406L113 411",edge,.85);
      }
      detail("M99 304Q114 301 119 284 M103 305L107 349L105 362L108 401",edge,1);
      if(denim) {
        shape("M101 409Q122 414 142 409L142 419Q123 424 102 419Z",shade(c,.22),edge,1.1);
        detail("M103 417Q122 422 140 417 M105 306L109 348",stitch,.95);
        stud(104,299,1.55,"#e5b994");
      }
    });
    shape("M104 265H196L201 280Q150 285 99 280Z",fabric(c,100,200),edge,1);
    tint("M99 279Q150 284 201 279L202 292L160 288L150 294L98 289Z","#25183e24");
    detail("M143 280V296Q143 303 150 303 M150 280V306",edge,1);
    stud(150,276,2.7,"#d8c9a7");
  }
  function shoe() {
    if (shoes===2 || shoes===9) return trainers();
    const c = shoesColor, paint = fabric(c,80,145);
    const sole = shade(c,craft && shoes===0 ? -.12 : -.44);
    if (shoes===4) {
      shape("M99 386 Q120 391 143 386L145 443H96Z",paint);
      detail("M99 394Q120 399 143 394 M100 403L141 413 M141 403L100 413",shade(c,-.4),2.6);
    }
    if ([1,5,7,8].includes(shoes)) {
      shape("M106 410L137 410Q139 425 141 438Q142 453 127 455H99Q79 453 87 439Z",focus ? "#f2e1c9" : fabric(skin,87,142));
      shape("M86 446Q104 454 141 444L141 454Q129 465 90 459Q83 456 86 446Z",sole);
      if(shoes===1 || shoes===5) {
        shape("M92 433Q113 421 140 429L142 443Q116 436 85 447Z",paint);
        if(shoes===5){
          shape("M101 417Q119 410 139 417L140 424Q123 420 96 426Z",paint);
          stud(105,419,2.5,"#f1cc83");
        }
      } else {
        shape(shoes===7?"M86 441Q108 428 125 445L139 425L142 450Q132 462 78 456Z":"M87 434Q110 425 127 440L139 429L143 450Q118 465 84 454Z",paint);
        if (shoes===8) detail("M109 434Q92 422 99 435Q106 440 118 428Q125 436 109 434",shade(c,-.55),2);
      }
      return;
    }
    shape("M98 418Q118 408 141 416L144 446Q139 458 108 457Q76 460 79 443Q82 434 98 418Z",paint);
    shape("M79 445Q98 454 144 443L144 453Q125 465 85 458Q77 455 79 445Z",sole);
    if (shoes===6) {
      detail("M89 439Q101 421 125 430L134 441 M94 432L129 434",shade(c,-.45),3);
      detail("M106 431L118 432","#e3bd74",3);
    } else {
      const lace = shoes===4 ? "#fffdf5" : shade(c,-.6);
      detail("M99 425L119 427 M104 420L124 422 M94 430L114 432",lace,2.5);
      if(shoes===3)tint("M83 443Q94 434 106 438L93 440Z","#ffffff88");
    }
  }
  function lower() {
    if ([0,2,4].includes(bottom)) return trousers();
    const c=bottomColor;
    if (bottom===1) {
      shape("M102 264H198L221 348Q212 353 199 350Q186 356 175 352Q150 358 125 352Q114 356 101 350Q88 353 79 348Z",fabric(c,80,220));
      both(()=>{
        for (const [a,b,y] of [[117,101,349],[139,126,352]]) {
          shape("M"+a+" 275L"+(b-9)+" "+y+"H"+b+"Z",shade(c,-.38),null);
          detail("M"+(a+1)+" 278L"+(b+1)+" "+(y-2),shade(c,.23),pixel?3.5:2);
        }
      });
      detail("M103 274Q150 279 197 274",shade(c,-.32),3);
      return;
    }
    if (bottom===8) {
      // The inner wrap hangs lower on the knot side. Keep the knot
      // inboard of the right hand, even on a narrow build.
      const fold=shade(c,-.38);
      shape("M103 265Q140 272 190 268L197 270Q205 312 204 360Q156 383 98 373Z",shade(c,-.14));
      shape("M103 265Q140 272 190 268Q186 324 95 369Q91 310 103 265Z",fabric(c,94,196));
      detail("M105 282Q143 291 183 274 M104 316Q149 305 181 277 M114 341Q164 317 183 282",fold,pixel?3.5:2.4);
      shape("M181 273Q171 288 166 332L179 322L187 337L192 278Z",shade(c,.12),ink,2.4);
      shape("M187 273Q200 281 202 311L190 302L183 276Z",c,ink,2);
      shape("M175 268Q185 262 194 271L190 282Q180 286 174 277Z",shade(c,.25),ink,2.5);
      return;
    }
    const short=bottom===3||bottom===6, wide=bottom===7;
    both(()=>{
      const silhouette=short?"L149 332Q118 337 92 332L98 265":wide?"L145 385Q110 390 81 384L98 265":"Q148 343 138 419L105 419Q103 390 101 360L97 265";
      shape("M97 265H151V303"+silhouette+"Z",fabric(c,94,150));
      if(short||wide) {
        detail("M99 303Q112 301 122 283",shade(c,-.38),1.5);
        if(wide)detail("M122 300L111 379",shade(c,-.24));
        if(short){
          const b=323;
          shape("M94 "+b+"q24 4 53 0v10q-23 4-53 0Z",shade(c,.22),shade(c,-.36),1.2);
          detail("M101 306L98 "+b,"#ffedbd99",1.2);
          stud(105,292,1.7,"#e9c282");
        }
      }
      tint(short?"M143 307L139 322L148 323Z":"M145 307L135 348L144 360Z");
    });
    shape("M100 265H200V288Q150 293 100 288Z",fabric(c,100,200),shade(c,-.33),1);
    stud(150,283,2.8);
  }
  function sleeve(c, casual) {
    const edge=shade(c,-.42);
    if (top===5 || top===6) {
      const padded=top===5;
      const contour=padded
        ? "M114 165Q82 163 77 195Q68 209 73 218Q63 234 69 244Q58 257 65 268Q60 284 71 291L98 291Q107 275 104 255L116 189Z"
        : "M118 164Q87 157 82 185L76 224C73 243 50 271 71 289Q85 296 98 288Q109 267 102 235L115 184Z";
      shape(contour,fabric(c,62,111));
      if (padded) {
        detail("M78 195Q89 202 103 198 M74 218Q87 226 103 223 M70 244Q82 251 102 249 M66 268Q84 276 100 271",edge,3);
      } else {
        detail("M83 283Q75 275 79 261 M92 286L95 267 M89 178L89 193",edge,2.5);
      }
      shape("M69 287Q83 292 98 287L96 300Q83 303 70 299Z",shade(c,-.1),ink,3);
      if (!padded) stud(76,294,2.5);
      return;
    }
    shape("M115 165C94 166 87 172 82 186Q78 208 72 227Q68 235 71 241Q65 253 69 264C68 277 66 282 70 290Q85 297 98 290Q104 280 100 270L106 244L106 217L118 184Z",fabric(c,65,108));
    if (!flat) {
      tint("M84 184Q80 205 75 222L86 205L91 179Z","#ffffff37");
      tint("M100 186Q96 207 93 221L77 232L91 228L77 240L86 237Q80 248 87 257L96 271L83 265L93 279L71 283L74 289L97 288L100 277L99 266L106 242L105 213Z","#17194742");
      tint("M71 245L69 265L75 275L73 253L79 244Z","#ffffff31");
      detail("M71 232Q78 227 88 226 M69 241Q78 237 82 241 M98 271L86 259 M67 280L82 285",edge,1);
    }
    shape("M68 288Q83 292 97 289L95 300Q84 303 69 299Z",shade(c,-.09),ink);
    if(casual) for(let i=72;i<=93;i+=3)detail("M"+i+" 292v7",edge,.68);
    else stud(90,296,1.7);
  }

  function hoodie(c) {
    const edge=shade(c,-.4);
    // A dropped shoulder, gathered waist and ribbed hem.
    shape("M97 171Q113 165 123 159Q150 183 177 159L203 171C208 183 201 197 203 205Q199 226 205 249Q213 270 201 278Q175 285 150 283Q110 284 99 278Q88 267 94 254C101 231 94 214 97 205Q91 181 97 171Z",fabric(c,94,206));
    if(!flat){
      tint("M97 180L110 171L127 181L107 207L104 220L100 203Z","#ffffff24");
      tint("M97 199Q98 221 118 242L101 230L104 248L95 260L100 267L116 276L132 271L105 282L93 271L93 257L98 233Z","#20174030");
      tint("M201 195Q197 205 181 211L194 208L184 227L199 220L195 242L178 257L201 253L194 269L173 279L199 278L207 266L205 249L201 229Z","#19134537");
      tint("M139 191Q156 195 179 185L165 200L140 202L122 196Z","#16123226");
      tint("M112 226L139 233L171 226L157 235L138 239Z","#ffffff1f");
      detail("M95 259Q100 255 107 253 M100 274Q108 275 115 273 M190 236L201 228 M204 259L191 266",edge,.95);
    }
    shape("M99 277Q150 284 201 277L199 289Q150 295 101 289Z",shade(c,-.1),ink);
    for(let i=103;i<199;i+=3.4) {
      const y=283-Math.pow((i-150)/24,2);
      detail("M"+i+" "+y+"v8",edge,.62);
    }
    shape("M123 231Q150 234 177 231Q179 246 191 254L191 270Q150 274 109 270L109 254Q121 246 123 231Z",fabric(c,107,194),edge,1.25);
    detail("M126 234Q124 247 112 256 M174 234Q176 247 188 256 M111 268Q150 272 189 268","#ffffff65",1.25);
    tint("M124 233L128 234L115 257L112 269L109 270L109 254Z","#23193422");
    // Let the hood frame the base of the neck and overlap the shoulder seams.
    shape("M103 155C112 164 135 160 157 180L145 191Q121 184 103 174Q93 165 103 155Z",fabric(c,98,156));
    shape("M196 155Q190 163 164 169Q144 175 134 190Q170 185 196 173Q205 163 196 155Z",fabric(c,134,201));
    tint("M103 156Q110 170 139 180Q116 176 105 170Z","#f0f4ff40");
    tint("M137 188L176 171L197 157L185 170L166 182Z","#0d164436");
    both(()=>{
      stud(133,183,3,"#34324d");
      detail("M133 184C133 199 129 204 132 220","#29233f77",4.3);
      detail("M133 184C133 199 129 204 132 220","#fff9ed",2.55);
      detail("M132 217L132 222","#c7c4bb",2.7);
    });
  }
  const longSleeves = ![1,4,8,10,11].includes(top);
  function upper() {
    const c=topColor, paint=fabric(c,92,208);
    const edge=shade(c,-.36),light=shade(c,.34);
    const bare=top===10, coat=top===5, blouse=top===6;
    const knit=top===7||top===8||top===9;
    const bottomY=top===11?235:coat?301:top===4?357:284;
    const jacket=top===3||top===9;
    const inner=top===8?"#fafbff":c;
    if(coat)shape("M87 186Q80 132 150 166Q220 132 213 186Z",shade(c,-.24));
    const drawSide = hand => {
      if (longSleeves) {
        if (hand) {
          // The shoulder stays attached to the garment. Shear just the
          // sleeve toward the measured wrist on this side of the doll.
          const {left,right}=hand.cuff;
          const x=150-(left+right)/(2*scale);
          const y=152+(hand.wrist-head.join)/torsoLength;
          const width=Math.max(.82,Math.min(1.35,(right-left+14)/(28*scale)));
          const slope=(x-101+18*width)/128;
          const length=(y-172)/128;
          ctx.transform(width,0,slope,length,101-101*width-172*slope,172*(1-length));
        }
        return sleeve(inner,knit||top===0);
      }
      if (bare && hand) {
        const l=150-(hand.elbow.right+(pixel?5:2))/scale, r=150-hand.elbow.left/scale;
        const shoulder="M130 162Q"+l+" 164 "+l+" 188";
        const d=shoulder+"V201H"+r+"L128 194Z";
        shape(d,fabric(skin,l,r),null);
        detail(shoulder+"V201",ink,outline);
      }
      if (bare) return;
      const edge=hand ? Math.min(pixel ? 80 : 73,150-(hand.elbow.right+8+(hand.ease || 0))/scale) : 73;
      const shoulder=pixel && hand ? "M114 165Q"+(edge+13)+" 166 "+(edge+6)+" 183" : "M114 165Q90 167 85 180";
      shape(shoulder+"L"+edge+" 210Q81 215 102 218L115 197Z",fabric(inner,edge,110));
      tint("M100 185L87 210L100 216L110 198Z");
      detail("M"+(edge+4)+" 205Q89 212 100 212",shade(inner,-.32));
    };
    if (focus || craft) both(()=>drawSide(null));
    else for (const hand of arms.hands) {
      ctx.save();
      if (hand.side===1) { ctx.translate(300,0); ctx.scale(-1,1); }
      drawSide(hand);
      ctx.restore();
    }
    // Draw the rear rim behind the skin and below the portrait cut.
    if(top===0) shape("M102 172Q93 161 104 154Q115 153 150 154Q185 153 196 154Q207 161 198 172L151 187Z",shade(c,-.35));
    if (!focus && !craft) {
      // The scan locates the inner edge. Centre the bold cartoon stroke on it.
      const inset = flat ? outline/2 : 0;
      const neckScale = scale*bodyScale;
      const l = 150+head.neckLeft/neckScale-inset, r = 150+head.neckRight/neckScale+inset;
      const neckline = "M"+l+" 150.9 Q"+l+" 159 119 163 L150 198 L181 163 Q"+r+" 159 "+r+" 150.9";
      const gradient = ctx.createLinearGradient(0,151,0,171);
      gradient.addColorStop(0,"rgb("+head.tone.join(",")+")");
      gradient.addColorStop(1,skin);
      shape(neckline+"Z",gradient,null);
      detail("M"+l+" 151Q"+l+" 159 119 163 M"+r+" 151Q"+r+" 159 181 163",ink,outline);
      if(!flat && !pixel) {
        tint("M126 162Q138 164 144 169L130 166Z M174 162Q162 164 156 169L170 166Z","#ac4d4e27");
      }
    }
    if (top===0) return hoodie(c);
    if (coat) {
      shape("M95 172L121 156L150 187L179 156L205 172Q210 186 206 202Q212 216 208 228Q213 241 209 254Q214 268 210 277Q215 291 207 299Q150 307 93 299Q85 291 90 277Q86 268 91 254Q87 241 92 228Q88 216 94 202Q90 186 95 172Z",paint);
      both(()=>{
        detail("M95 201Q117 207 146 204 M94 227Q115 233 146 230 M93 253Q114 260 146 256 M92 278Q118 284 146 282",edge,3);
        shape("M99 271L126 244L132 250L104 277Z",shade(c,-.23),edge,2);
        shape("M122 155Q95 146 93 169L148 198L150 182Z",light,ink,3);
      });
      detail("M150 187V300",ink,6);
      detail("M150 189V299","#fbf3e3",2.5);
      shape("M146 194H154V207H146Z","#ffdb8b",ink,2);
      return;
    }
    const neck=bare?"M108 166L129 160Q150 205 171 160L192 166":
      "M95 173C100 166 117 164 128 158C137 175 163 175 172 158C183 164 200 166 205 173";
    const sides=top===4?"Q198 215 193 243L230 "+skirtY+"Q150 "+(skirtY+19)+" 70 "+skirtY+"L107 243Q102 215 95 173":bare?"Q185 192 201 202L201 "+bottomY+"Q150 "+(bottomY+7)+" 99 "+bottomY+"L99 202Q115 192 108 166":"Q197 215 206 "+bottomY+"Q150 "+(bottomY+8)+" 94 "+bottomY+"Q103 213 95 173";
    shape(neck+sides+"Z",jacket?"#f7f8fa":paint);
    if (top===11) {
      detail("M102 227Q150 232 198 227",edge,2.5);
      detail("M126 160C136 179 164 179 174 160",edge,3);
      return;
    }
    if (!flat && !bare && !jacket) {
      tint("M98 177L104 207Q117 181 132 176L119 196L108 232L101 249Z","#fff3e215");
      tint("M201 188L193 231L177 252L196 241L185 260L201 255Z","#18163717");
      tint("M99 268L141 281L112 268L128 270L104 259Z","#10153514");
    }
    if(!jacket){
      both(()=>{
        tint("M98 211L105 249L97 253Z");
        tint("M98 239L119 250L104 248Z");
      });
      if (!bare) detail("M126 160C136 179 164 179 174 160",edge,knit?3:1.3);
    }
    if(top===2||blouse||top===8){
      if(top!==8)detail("M150 181V"+bottomY,edge);
      if(top===8)shape("M121 160L150 210L179 160L168 157L150 175L132 157Z","#fffdf8",edge,3);
      else if(blouse) {
        both(()=>{
          shape("M149 181L126 211L136 209L141 217L151 183Z","#efd6c4",edge,2.2);
          shape("M149 175Q115 150 118 181Q119 198 149 184Z","#fff6df",edge,2.5);
          detail("M131 178L145 181","#bc927b",2);
        });
        stud(150,180,6,"#ffe3b8");
      } else {
        both(()=>shape("M149 177L129 154L113 165L128 190Z",light,edge,1.3));
        detail("M165 202H190V220L177 226L165 220Z",edge);
      }
      if(top!==8)for(let y=blouse?212:195;y<274;y+=19)stud(150,y,pixel?3.5:3);
    }
    if(top===4) {
      shape("M105 238H195V250H105Z",edge,edge);
      shape("M141 237H159V251H141Z",edge,"#ffe4a4",3);
      for(let x=90;x<=210;x+=30)tint("M"+(150+(x-150)*.46)+" 250L"+(x-11)+" "+(skirtY-1)+"H"+x+"Z");
    }
    if(top===9) {
      both(()=>{
        shape("M95 173L123 159L150 210V282H94Q101 219 95 173Z",fabric(c,95,150));
        detail("M120 161L146 212V276",edge,4);
        shape("M103 237H134V260Q119 268 103 260Z",shade(c,.09),edge,2.5);
        detail("M104 242H133",edge,2);
        if(medium==="story") {
          for (const y of [201,224,253]) {
            shape("M116 "+y+" q-11 -3 -8 -8 q6 0 8 8 m2 0 q0 -10 7 -9 q2 6 -7 9 m-2 -6 q-7 -10 0 -10 q5 3 0 10","#fff5c9c9",null);
          }
        }
      });
      for(let y=217;y<274;y+=(craft ? 18 : 22))stud(150,y,4.3,"#ffedc5");
    } else if(top===3) {
      both(()=>{
        shape("M95 172L123 160L151 224L151 279L95 288Q100 209 95 172Z",fabric(c,95,150));
        shape("M122 157L104 179L119 185L111 191L150 227Z",light,edge,1.25);
        detail("M104 244L135 246",edge,4);
      });
      for(let y=228;y<=269;y+=20)stud(151,y,3,"#c1a575");
    }
    if(knit) {
      shape("M94 274Q150 280 206 274V286Q150 292 94 286Z",shade(c,-.06),edge,1);
      for(let i=99;i<205;i+=4)detail("M"+i+" 278v7",edge,.8);
      if(top===7)for(let i=112;i<198;i+=12)detail("M"+i+" 194q-4 4 0 8t0 8t0 8t0 8t0 8t0 8t0 8t0 8t0 8",shade(c,-.14),1.6);
    }
  }
  function footwear() {
    both(() => {
      ctx.save();
      const width = [2,9].includes(shoes) || focus ? 1 : .85;
      ctx.translate(121*(1-width),0);
      ctx.scale(width,1);
      shoe();
      ctx.restore();
    });
  }
  function bib() {
    both(()=>shape("M110 168L122 164L132 218L119 220Z",bottomColor));
    shape("M116 206H184L199 287H101Z",fabric(bottomColor,100,200));
    const seam=shade(bottomColor,-.42);
    shape("M130 227H170V251L150 258L130 251Z",shade(bottomColor,.1),seam,2.5);
    detail("M130 234H170 M105 275H195",seam,2.5);
    both(()=>shape("M112 179L126 175L128 183L114 187Z",bottomColor,"#ffd786",2.5));
    stud(124,212,4,"#ffdb8c");stud(176,212,4,"#ffdb8c");
  }
  // Detail tiles use garment coordinates. The full preview always uses the
  // original artwork's canvas, even when only one accessory has been picked.
  let scale = 1, bodyScale = 1, torsoLength = 1, arms, skirtY = 353;
  if (craft) {
    drawCraft(ctx,model,focus,head?.base,{upper,lower,footwear,bib,both,leg,shape,fabric,skin});
    return;
  }
  if (focus) {
    if (focus === "top") upper();
    if (focus === "bottom") {
      lower();
      if (bottom === 6) bib();
    }
    if (focus === "shoes") footwear();
    if (graphic === 4) paperGrain();
  } else {
    const {base, cx, join} = head;
    const {hasTop, hasBottom, hasShoes} = model;
    const dress = top === 4;
    const hip = garmentAnchors[graphic*2+gender][2];
    const fit = figureLandmarks(model);
    const {waist, ankle, youth} = fit;
    bodyScale = fit.bodyScale;
    const half = Math.round(hip * [1,.76,1.3,.85,1.3,1.13,1,1.14][body] * (youth ? .97 : 1));
    scale = half/50;
    torsoLength = (waist+7-join)/132;
    const belt = waist - Math.round(19*torsoLength);
    // Tall tiles have a lower trouser cuff than their shoe fitting anchor.
    const shoeStart = ankle + (body===7 ? 10 : 2);
    const legLength = (shoeStart+4-belt)/154;
    const exposedPixelArms=pixel && hasTop && !longSleeves;
    if (hasTop || hasBottom) arms = dollArms(head,graphic,waist,half,exposedPixelArms);
    const shortSleeves=hasTop && !longSleeves && top!==10;
    if (shortSleeves && (pixel || flat || graphic===2)) {
      // Share the clearance between the sleeve and the torso. Only move
      // the arm halfway out of the overlap, leaving the shoulder anchored.
      const seam=half*(graphic===2 ? 1.02 : 1.12);
      arms={...arms,hands:arms.hands.map(hand=>{
        const inner=Math.min(hand.elbow.left,hand.cuff.left);
        const ease=pixel ? Math.max(0,Math.round((seam+15-inner)/2))
          : Math.min(12,Math.max(0,Math.round((seam+10-inner)*.55)));
        return {...hand,ease};
      })};
    }
    const drawArms = (sleeved, front=false) => {
      for (const {side,wrist,ease=0} of arms.hands) {
        const x=side<0 ? 0 : cx;
        const dest=x+side*ease;
        const y=!hasTop ? waist-arms.start : sleeved ? Math.max(0,wrist-8-arms.start) : 0;
        const width=side<0 ? cx : base.width-cx;
        if (hasTop && !sleeved && (!front || exposedPixelArms)) {
          // Continue the original arm colours and contour under short sleeves.
          const bare=top===10;
          const sleeveEnd=layers.top ? (top===10 ? 36 : dress ? 39 : 45) : bare ? 40 : exposedPixelArms ? 60 : 54;
          const start=Math.round(join+sleeveEnd*torsoLength);
          target.drawImage(arms.layer,x,0,width,1,dest,start,width,arms.start-start);
        }
        const height=arms.layer.height-y;
        target.drawImage(arms.layer,x,y,width,height,dest,arms.start+y,width,height);
      }
    };
    // Fit the centre panel to the body and the outer fabric to each wrist.
    // The paper doll never has to move to meet a garment's cuff.
    const illustratedTop = art => {
      const sleeve=longSleeves;
      const widthFactor=[1.64,1.55,1.55,1.59,1.96,1.78,1.63,1.69,1.62,1.65,1.02,1.55][top];
      const reach=Math.max(...arms.hands.map(hand=>hand.elbow.right+(hand.ease||0)));
      const tankWidth=graphic===1 ? Math.max(...arms.hands.map(h=>h.elbow.left))*1.07 : 0;
      const radius=Math.round(Math.max(half*widthFactor,dress ? reach*1.4 : top===10 ? tankWidth : reach+7));
      const drop=graphic===2
        ? [.17,.085,.11,.08,.06,.15,.085,.075,.05,.08,.23,.12][top]
        : [.204,.1,.12,.12,.07,.215,.1,.09,.09,.09,.25,.12][top];
      const y=join;
      const hem=dress ? waist+(ankle-waist)*.48 :
        top===11 ? waist-39*torsoLength : waist+(top===5 ? 36 : 12)*torsoLength;
      const height=Math.round(hem-y);
      const neckDepth=Math.round(height*drop);
      const left=cx+head.neckLeft/bodyScale, right=cx+head.neckRight/bodyScale;
      const tone="rgb("+head.tone.join(",")+")";
      const fillSkin=(wide,depth)=>{
        target.beginPath();
        target.moveTo(left,y-2);
        if (top===10) {
          target.quadraticCurveTo(left,y+depth*.16,cx-wide,y+depth*.18);
          target.bezierCurveTo(cx-wide,y+depth*1.28,cx+wide,y+depth*1.28,cx+wide,y+depth*.18);
          target.quadraticCurveTo(right,y+depth*.16,right,y-2);
        } else {
          target.quadraticCurveTo(left,y+depth*.35,cx-wide,y+depth*.44);
          if (top===0 || top===2 || top===5) {
            target.lineTo(cx-wide*.21,y+depth*.92);
            target.quadraticCurveTo(cx,y+depth*1.08,cx+wide*.21,y+depth*.92);
            target.lineTo(cx+wide,y+depth*.44);
          } else {
            target.quadraticCurveTo(cx,y+depth*1.56,cx+wide,y+depth*.44);
          }
          target.quadraticCurveTo(right,y+depth*.35,right,y-2);
        }
        target.closePath();
        const skinPaint=target.createLinearGradient(0,y,0,y+depth);
        skinPaint.addColorStop(0,tone);
        skinPaint.addColorStop(.76,skin);
        skinPaint.addColorStop(1,shade(skin,graphic===2 ? -.045 : -.1));
        target.fillStyle=skinPaint;target.fill();
      };
      if (top===10) {
        // Match the two shoulders to the cutout instead of a square skin panel.
        for (const {side,elbow} of arms.hands) {
          const shoulder=join+36*torsoLength;
          const outer=elbow.right, inner=elbow.left;
          target.save();
          target.translate(cx,0);target.scale(side,1);
          target.beginPath();
          target.moveTo(0,y+4);
          target.bezierCurveTo(outer*.72,y+3,outer,y+12,outer,shoulder+2);
          target.lineTo(inner,shoulder+2);
          if (graphic===1) {
            // Curve into the armhole behind the fabric, even on slim builds.
            target.bezierCurveTo(inner,shoulder-15,inner-5,shoulder-13,radius*.73,shoulder+27);
            target.lineTo(0,shoulder+27);
          } else {
            target.lineTo(inner,shoulder+12);
            target.lineTo(0,shoulder+12);
          }
          target.closePath();
          const gradient=target.createLinearGradient(inner,0,outer,0);
          gradient.addColorStop(0,shade(skin,-.12));
          gradient.addColorStop(.56,shade(skin,.15));gradient.addColorStop(1,skin);
          target.fillStyle=gradient;target.fill();
          if (graphic===2 || graphic===4) {
            target.strokeStyle=ink;
            target.lineWidth=outline*scale;
            target.beginPath();
            target.moveTo(0,y+4);
            target.bezierCurveTo(outer*.72,y+3,outer,y+12,outer,shoulder+2);
            target.stroke();
          }
          target.beginPath();
          target.rect(inner-2,shoulder-16,outer-inner+3,18);
          target.clip();
          // Feather the sampled forearm into the shoulder under the armhole.
          for (let row=0;row<18;row++) {
            target.globalAlpha=(row+1)/18;
            const from=side<0 ? cx-outer-2 : cx+inner-1;
            target.save();
            if (side<0) { target.translate(inner+outer+1,0);target.scale(-1,1); }
            target.drawImage(arms.layer,from,0,outer-inner+3,1,inner-1,shoulder+row-16,outer-inner+3,1.3);
            target.restore();
          }
          target.restore();
        }
      }
      fillSkin(half*.56,neckDepth+6);
      if (sleeve) {
        // Keep texture continuous at the armpit while matching unequal arm lengths.
        const panel=height/[.92,1,.96,.95,1,1,.96,.94,1,.96][top];
        const strip=document.createElement("canvas");
        strip.width=radius*2;
        strip.height=Math.ceil(Math.max(panel,...arms.hands.map(h=>(h.wrist+7-y)/(top===5 ? .92 : .98))));
        const pen=strip.getContext("2d",{willReadFrequently:true});
        pen.drawImage(art,0,0,strip.width,strip.height);
        const src=pen.getImageData(0,0,strip.width,strip.height), dst=pen.createImageData(strip.width,strip.height);
        const stride=4*strip.width;
        const offsets=arms.hands.map(({side,cuff})=>{
          const middle=(cuff.left+cuff.right)/2;
          let total=0, count=0;
          const line=Math.floor(strip.height*(top===5 ? .85 : .92));
          for(let x=Math.floor(.65*radius);x<radius;x++) {
            if(src.data[stride*line+4*(radius+side*x)+3]>140){total+=x;count++;}
          }
          const offset=(count ? total/count : radius*.82)-middle;
          return side*Math.min(radius*.21,Math.max(-radius*.06,offset));
        });
        for (let x=0;x<strip.width;x++) {
          const side=+(x>=radius), hand=arms.hands[side];
          const ease=Math.max(0,Math.min(1,(Math.abs(x-radius)/radius-.42)/.25));
          const t=ease*ease*(3-2*ease);
          const length=panel+((hand.wrist+7-y)/(top===5 ? .92 : .98)-panel)*t;
          for (let row=0;row<length;row++) {
            const pos=row*strip.height/length, a=Math.floor(pos), f=pos-a;
            const u=x+offsets[side]*t*(row/length)**1.7;
            if (u<0 || u>=strip.width-1) continue;
            const col=Math.floor(u), frac=u-col;
            const i=a*stride+col*4, j=a===strip.height-1 ? i : i+stride;
            for (let k=0;k<4;k++) {
              const l=src.data[i+k]*(1-f)+src.data[j+k]*f;
              const r=src.data[i+4+k]*(1-f)+src.data[j+4+k]*f;
              dst.data[row*stride+x*4+k]=l+(r-l)*frac;
            }
          }
        }
        pen.putImageData(dst,0,0);
        target.drawImage(strip,cx-radius,y);
      } else {
        target.drawImage(art,cx-radius,y,2*radius,height);
      }
      // The hood and tank have a visible inside panel. Follow the seam
      // instead of widening the neck across the trim on broad bodies.
      const opening=top===10 ? radius*.49 : top===0 ? radius*.22
        : Math.min(half*.45,(right-left)*.66);
      fillSkin(opening,neckDepth);
    };
    const illustratedBottom = art => {
      const width=[1.05,1.49,1.07,1.12,1.16,1,1.1,1.36,1.28][bottom]*half;
      const bibTop=join+Math.round(14*torsoLength);
      const start=bottom===6 ? bibTop : belt;
      const fraction=[1,.55,1,.414,1,1,.445,.76,.61][bottom];
      const end=fraction===1 ? (hasShoes ? ankle+4 : shoeStart+7) : waist+fraction*(ankle-waist);
      // Fit narrow waistbands independently of the flare of the hem.
      // These are the measured waist widths relative to each cutout.
      const band=graphic===2 ? [.74,.46,.72,.62,.53,.74,.66,.45,.58][bottom]
        : [.77,.44,.76,.64,.56,.78,.66,.42,.69][bottom];
      const extra=Math.max(0,.9*half/band-width);
      const length=Math.round(end-start);
      const line=art.height/length;
      for (let row=0;row<length;row++) {
        const distance=bottom===6 ? Math.abs(row/length-.54) : row/length;
        const radius=width+extra*Math.max(0,1-distance/.44)**2;
        target.drawImage(art,0,row*line,art.width,line,cx-radius,Math.round(start)+row,radius*2,1);
      }
    };
    const illustratedShoes = art => {
      const width=half*[1.1,1.13,1.16,1.1,1.12,1.13,1.1,1.08,1.1,1.16][shoes];
      const height=878-ankle+[15,15,19,17,52,18,19,17,15,20][shoes];
      target.drawImage(art,cx-width,878-height,width*2,height);
      // Fill only the visible openings on worn shoes. The isolated detail
      // tiles keep their original footbeds, straps, soles and bows.
      if (![1,5,7,8].includes(shoes)) return;
      for (const side of [-1,1]) {
        target.save();
        target.translate(cx,878-height);
        target.scale(side*width/100,height/100);
        const tone=target.createLinearGradient(18,0,84,0);
        tone.addColorStop(0,shade(skin,-.2));
        tone.addColorStop(.42,shade(skin,.12));
        tone.addColorStop(1,shade(skin,-.2));
        target.fillStyle=tone;
        const opening=(path)=>{
          target.fill(path);
          if (graphic===4 || graphic===2) {
            target.strokeStyle=graphic===2 ? ink : "#865b4199";
            target.lineWidth=1.3;target.stroke(path);
          }
        };
        if (shoes===7 || shoes===8) {
          const edge=shoes===7 ? 63 : 53;
          opening(new Path2D("M34 18H68C68 36 79 42 82 "+edge+"Q51 "+(edge+10)+" 18 "+edge+"C21 42 34 36 34 18Z"));
        } else {
          if (shoes===5) opening(new Path2D(graphic===2
            ? "M27 30Q51 34 75 30L81 56Q65 57 51 61Q39 57 21 56Z"
            : "M23 27Q50 31 77 27L82 46Q51 37 18 46Z"));
          const y=shoes===5 ? 72 : graphic===1 ? 69 : 66;
          opening(new Path2D(graphic===2 && shoes===5
            ? "M13 81Q50 67 87 81C79 94 24 94 13 81Z"
            : "M12 76Q51 "+(y-11)+" 88 76C82 89 25 90 12 76Z"));
          target.strokeStyle="#a5685055";target.lineWidth=1.2;
          for (let x=29;x<81;x+=14) {
            target.beginPath();target.moveTo(x,84);target.lineTo(x+1,78);target.stroke();
          }
        }
        target.restore();
      }
    };
    const place = (y, anchor, length, draw, end=h) => {
      ctx.save();
      ctx.resetTransform();
      ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
      ctx.restore();
      ctx.save();
      ctx.translate(cx,y);
      ctx.scale(scale,length);
      ctx.translate(-150,-anchor);
      draw();
      ctx.restore();
      if (graphic === 4) paperGrain();
      target.save();
      target.beginPath();
      target.rect(0,0,w,end);
      target.clip();
      target.drawImage(ctx.canvas,0,0,w,h);
      target.restore();
    };
    // Keep untouched rows pixel-identical. The original hands reach below
    // the shirt, so split those rows only if one garment is being replaced.
    const stock = (from, to) => {
      if (to <= from) return;
      target.drawImage(base,0,from,base.width,to-from,0,from,base.width,to-from);
    };
    if (!hasTop && !hasBottom && !hasShoes) {
      stock(join,base.height);
    } else {
      // The heavier pixel soles take up one more grid row than the sneakers.
      // Keep the ankle fixed when fitting both types to the same baseline.
      const soleY=pixel && shoes!==2 && shoes!==9 ? 873 : 878;
      const drawShoes = () => layers.shoes ? illustratedShoes(layers.shoes) : place(ankle,418,(soleY-ankle)/42,footwear);
      if (!hasShoes) stock(hasBottom || dress ? shoeStart : ankle,base.height);
      else if (shoes !== 4) drawShoes();
      // The waist belongs behind both garments, including the original trousers.
      // Taper under the shirt and let each waistband cover the lower edge.
      if (hasTop && top===11) {
        place(belt,265,torsoLength,() => {
          const contour="M110 232H190Q186 248 196 289H104Q114 248 110 232Z";
          shape(contour,fabric(skin,104,196));
          if (!flat && !pixel) {
            const hem=layers.top ? 245 : 259;
            const shadow=ctx.createLinearGradient(0,hem-3,0,hem+10);
            shadow.addColorStop(0,"#763a2940");
            shadow.addColorStop(1,"#763a2900");
            shape(contour,shadow,null);
          }
        });
      }
      if (hasBottom || dress) {
        if (dress || !layers.bottom || ![0,2,4,5].includes(bottom)) {
          place(belt,265,legLength,() => {
            both(leg);
            if (hasBottom && !layers.bottom) lower();
          },hasShoes ? ankle+2 : h);
        }
        if (layers.bottom && bottom!==6) illustratedBottom(layers.bottom);
      } else if (hasTop) {
        const end = drawStockHips(target,base,cx,waist,half,graphic);
        stock(end,ankle);
      }
      if (hasTop) {
        if (dress) skirtY = 152+(waist+(ankle-waist)*.46-join)/torsoLength;
        // Draw exposed pixel forearms over the side seam, directly below
        // the sleeve hem.
        if (!exposedPixelArms) drawArms(longSleeves);
        if (layers.top) illustratedTop(layers.top);
        else place(join,152,torsoLength,upper);
        if (dress || exposedPixelArms) drawArms(false,true);
      } else if (hasBottom) {
        stock(join,waist);
        drawArms(false);
      } else {
        stock(join,ankle);
      }
      if (bottom===6 && !dress) {
        if (layers.bottom) {
          illustratedBottom(layers.bottom);
          drawArms(hasTop && longSleeves,true);
        } else place(join,152,torsoLength,bib);
      }
      if (hasShoes && shoes === 4) drawShoes();
    }
    fitProportions(canvas,model,head);
  }
  function paperGrain() {
    // A fine, deterministic paper grain keeps the clothing close to the painted face.
    const sheet = ctx.getImageData(0,0,canvas.width,canvas.height);
    const data = sheet.data;
    for (let i=0;i<data.length;i+=4) {
      if (!data[i+3] || data[i]+data[i+1]+data[i+2]>750) continue;
      const seed = Math.imul(i>>>2, 0x45d9f3b);
      const noise = (Math.imul(seed ^ seed>>>16, 0x45d9f3b) >>> 24) / 18 - 7;
      const x=(i/4)%sheet.width, y=Math.floor(i/4/sheet.width);
      const wash=.18+.038*Math.sin(x*.055+y*.074+Math.sin(x*.08)*1.3)+.025*Math.sin(y*.12-x*.075);
      for (let k=0;k<3;k++) data[i+k]+=noise+(255-data[i+k])*wash;
    }
    ctx.putImageData(sheet,0,0);
  }
}

// The craft illustrations supply the portrait and a swatch of their own
// material. Clothes use the same vector patterns as the other paper dolls.
const isCraft = id => !!figureProfiles[id]?.craft;
const craftPath = m => "assets/options/craft/"+figureProfiles[m.graphic].craft+"-"+(m.gender?"f":"m")+".webp";
const craftImages = new Map();
function craftSource(model) {
  const path=craftPath(model);
  if (!craftImages.has(path)) {
    craftImages.set(path,loadImage(path).catch(e=>{craftImages.delete(path); throw e;}));
  }
  return craftImages.get(path);
}

const craftSwatches = new WeakMap();
function craftTexture(ctx,image,profile) {
  if (!profile.grain) return;
  if (!craftSwatches.has(image)) {
    // The inside of the left trouser leg has no seams or highlights.
    const tile=document.createElement("canvas");
    const [n,limit,contrast]=profile.grain;
    tile.width=tile.height=n;
    const t=tile.getContext("2d",{willReadFrequently:true});
    t.drawImage(image,355,1090,84,84,0,0,n,n);
    const patch=t.getImageData(0,0,n,n), data=patch.data;
    // Remove broad lighting gradients before repeating the fine grain.
    // Paper and crochet retain their original cut edges and stitch relief.
    let smooth;
    if(profile.craft!=="paper" && profile.craft!=="yarn"){
      t.filter="blur(3px)";
      t.drawImage(tile,0,0);
      smooth=t.getImageData(0,0,n,n).data;
    }
    let sum=0;
    for(let i=0;i<data.length;i+=4) sum+=data[i+1];
    const mid=sum/(n*n);
    for(let i=0;i<data.length;i+=4) {
      const d=data[i+1]-(smooth ? smooth[i+1] : mid), light=d>0;
      data[i]=light ? 255 : 55;
      data[i+1]=light ? 250 : 26;
      data[i+2]=light ? 223 : 16;
      data[i+3]=Math.min(limit,Math.abs(d)*contrast);
    }
    t.putImageData(patch,0,0);
    craftSwatches.set(image,tile);
  }
  ctx.save();
  ctx.resetTransform();
  ctx.globalCompositeOperation="source-atop";
  ctx.fillStyle=ctx.createPattern(craftSwatches.get(image),"repeat");
  ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.restore();
}

function drawCraft(ctx,m,focus,image,parts) {
  const {upper,lower,footwear,bib,both,leg,shape,fabric,skin}=parts;
  const profile=figureProfiles[m.graphic];
  const {cx,outCrown,outNeck,outWaist,sole,headHeight}=figureLandmarks(m);
  ctx.save();
  ctx.resetTransform();
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.restore();
  if (focus) {
    if (focus==="top") upper();
    if (focus==="bottom") { lower(); if (m.bottom===6) bib(); }
    if (focus==="shoes") footwear();
    craftTexture(ctx,image,profile);
  } else {
    const sx=profile.width*[1,.81,1.22,.9,1.18,1.11,1.04,.97][m.body]*(m.age===0 ? .95 : 1);
    const place=(start,end,y,last,draw)=>{
      ctx.save();
      ctx.translate(cx,y);
      ctx.scale(sx,(last-y)/(end-start));
      ctx.translate(-150,-start);
      draw();
      ctx.restore();
    };
    const dress=m.top===4;
    const legs=draw=>place(267,418,outWaist-26,sole-64,draw);
    const torso=draw=>place(158,285,outNeck,outWaist,draw);
    legs(()=>{
      if(dress || ![0,2,4,5].includes(m.bottom)) both(leg);
      if (!dress) lower();
    });
    place(418,459,sole-64,sole,footwear);
    torso(()=>{
      // Neck is behind both the head and the collar. The shirt hem covers
      // the waistband, except for a cropped top.
      shape("M133 126H167V154Q167 159 180 164L150 191L120 164Q133 159 133 154Z",fabric(skin,126,174));
      if (m.top===11) shape("M106 225H194V280H106Z",fabric(skin,106,194));
      both(()=>{
        const start=m.top===10 ? 171 : 192;
        const arm="M107 "+start+"Q80 "+(start-4)+" 78 211Q68 252 74 288C70 300 73 314 83 317Q91 319 89 309Q99 313 94 292Q91 282 96 251L110 207Z";
        shape(arm,fabric(skin,70,105));
      });
      upper();
      if (!dress && m.bottom===6) bib();
    });
    craftTexture(ctx,image,profile);
    drawCraftPortrait(ctx,m,image,cx,outCrown,headHeight);
  }
  ctx.save();
  ctx.resetTransform();
  ctx.globalCompositeOperation="destination-over";
  ctx.fillStyle="#fff";
  ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height);
  ctx.restore();
}

function drawCraftPortrait(ctx,m,image,cx,crown,height) {
  const {craft:medium,points,cheek}=figureProfiles[m.graphic];
  const [mx,my,gap,top,jaw,end]=points[m.gender];
  const hair=m.hair;
  const custom=hair!=null && hair!==(m.gender?4:0);
  // Include the raised bun and the layered fringe in crown-to-chin height.
  const fringe=custom && (!m.gender || hair===0 || hair===1);
  const rise=hair===8 ? 289 : fringe ? Math.max(241,my-top) : my-top;
  const sy=height/(jaw-my+rise);
  const sx=sy*([1,1.08,1.125,.93][m.face]||1)*(m.age===0?1.045:1);
  const eyeY=crown+rise*sy;
  const color=m.haircolor;
  const base=[[34,29,31],[231,184,92],[125,72,41],[79,42,31],[174,111,70],[196,119,47],[121,107,101],[213,192,148]][color]
    || [[72,42,28],[72,42,28],[67,40,28],[67,40,28],[121,104,99],[167,159,149],[225,218,204]][m.age];
  const portrait=document.createElement("canvas");
  portrait.width=500;portrait.height=end-top+8;
  const c=portrait.getContext("2d");
  c.drawImage(image,mx-250,top-8,500,portrait.height,0,0,500,portrait.height);
  if (color!=null || m.age>=4 || custom) {
    const pixels=c.getImageData(0,0,500,portrait.height), d=pixels.data;
    for(let y=0;y<portrait.height;y++) for(let x=0;x<500;x++){
      const k=(500*y+x)*4;
      if(!d[k+3]) continue;
      const dx=Math.abs(x-250),dy=y+top-8-my;
      // Keep brows and lashes out of the hair mask. The locks behind
      // the jaw extend inwards to the sides of the neck.
      const eye=((dx-gap)/49)**2+(dy/40)**2;
      const brow=((dx-gap)/43)**2+((dy+49)/20)**2;
      if(eye<1 || brow<1 || (dy>38 && dy<95 && dx<57)) continue;
      if(medium==="anime" && dy>=0 && (!m.gender || dx<Math.max(35,119-dy*.72))) continue;
      const v=d[k]*.35+d[k+1]*.5+d[k+2]*.15;
      const blend=Math.max(0,Math.min(1,(161-d[k])/48));
      if(custom && dy>0) {
        if(!cheek || !m.gender) d[k+3]*=1-blend;
        continue;
      }
      for(let j=0;j<3;j++) d[k+j]+=blend*(base[j]+(v-48)*.98-d[k+j]);
    }
    c.putImageData(pixels,0,0);
  }
  ctx.save();
  ctx.translate(cx,eyeY);
  ctx.scale(sx,sy);
  const rgb=n=>"rgb("+base.map(k=>Math.min(255,Math.max(0,k+n))).join(",")+")";
  // Individual ribbons of paper or strands of twisted wool.
  function lock(path,width) {
    const p=new Path2D(path);
    ctx.save();
    ctx.lineCap="round";
    ctx.lineJoin="round";
    const drawn=["anime","pencil","story"].includes(medium);
    if (!drawn) {ctx.shadowColor="#30190c68";ctx.shadowBlur=2;ctx.shadowOffsetY=2;}
    const strokes=medium==="anime" ? [[width+3,-38],[width,0],[width*.55,10]]
      : medium==="story" ? [[width+1,-6],[width*.82,3]]
      : [[width+3,-30],[width,-10],[width*.75,0],[width*.38,14]];
    for(const [size,tone] of strokes) {
      ctx.lineWidth=size;ctx.strokeStyle=rgb(tone);ctx.stroke(p);
      ctx.shadowColor="transparent";
    }
    if(medium==="yarn"){
      ctx.lineWidth=width*.78;ctx.setLineDash([3,6]);ctx.strokeStyle="#f4dfb532";ctx.lineCap="butt";ctx.stroke(p);
    } else if(drawn){
      ctx.setLineDash(medium==="anime" ? [16,55] : [4,8,10,4]);
      ctx.strokeStyle=medium==="anime" ? "#ffcc9666" : "#ffe8ae44";
      ctx.lineWidth=medium==="pencil" ? 1.8 : 4;
      ctx.stroke(p);
      if(medium==="pencil"){
        for(const dx of [-8,-4,4,8]) {
          ctx.save();ctx.translate(dx,dx/2);ctx.lineDashOffset=dx;ctx.stroke(p);ctx.restore();
        }
      }
    }
    ctx.restore();
  }
  if(custom){
    // A curved backing joins the hairline to the ears on tied styles.
    ctx.fillStyle=rgb(-12);
    ctx.beginPath();
    ctx.ellipse(0,-19,medium==="anime" ? 111 : 143,109,0,0,Math.PI*2);
    ctx.fill();
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      if(hair===1 || hair===4 || hair===3) {
        const length=hair===3 ? 285 : hair===1 ? 172 : 111;
        for(let i=0;i<8;i++){
          const a=75+i*14;
          const turn=hair===3 ? " q-22 54 5 94 t-32 107" : " Q"+a+" "+length+" "+(a-27)+" "+(length-i*2);
          const start=cheek ? (68+i*7)+" -139 Q"+(a+16)+" -61 " : (90+i*10)+" -68 Q"+(a+46)+" -12 ";
          lock("M"+start+a+" "+(hair===3?68:78)+turn,26);
        }
      }
      if(hair===6 || (hair===5 && side===1)){
        const a=hair===5 ? -134 : 31;
        for(let i=0;i<6;i++)lock("M92 "+a+" C"+(246-i*12)+" "+a+" "+(146+i*12)+" 135 "+(174+i*8)+" 173 Q193 251 142 229",29);
      }
      if(hair===2)for(let i=0;i<10;i++){
        const x=138+19*Math.sin(i*4),y=i*24-154;
        lock("M"+x+" "+y+" q74 -25 47 32 t-35 -2 q9 -23 23 -9",31);
      }
      ctx.restore();
    }
    if(hair===8){
      for(let i=0;i<6;i++)lock("M-67 -195 Q"+(-55+i*16)+" "+(-340+i*18)+" 65 -196",38);
    }
    if(hair===7)for(let i=0;i<10;i++){
      const dir=i%2?1:-1;
      lock("M"+(131-dir*20)+" "+(32+i*26)+" q"+(dir*64)+" 8 "+(dir*31)+" 47",42-i*2);
    }
    // Use just the original face inside a new hairstyle. Never draw a second mouth.
    ctx.save();
    // A geometric crop removes the original bob including light pencil
    // strokes, while preserving the dark line along the chin and ears.
    const lower=m.gender && cheek ? cheek :
      "M-146 0 L-160 67 -100 100 -48 "+(jaw-my+6)+" H48 L100 100 160 67 146 0";
    ctx.clip(new Path2D(lower+" Q178 -33 188 -120 V-250 H-188 V-120 Q-178 -33 -146 -8 Z"));
    ctx.drawImage(portrait,-250,top-8-my);
    ctx.restore();
    if (hair===0 || hair===1 || hair===8 || !m.gender) for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      for(let i=0;i<6;i++){
        const part=hair===0 ? -42*side : -9;
        const y=-145-i*13-(side===1?6:0);
        lock("M"+part+" "+y+" C"+(51+i*10)+" "+(y-33)+" "+(103+i*8)+" "+(-33-i*16)+" "+(135+i*7)+" "+(-49+i*6),36);
      }
      ctx.restore();
    }
    if(hair===2)for(let i=0;i<9;i++){
      lock("M"+(i*32-142)+" "+(-122-24*Math.sin(i*.41))+" q-23 -42 13 -46 q46 5 16 42 q-24 13 -19 -8",29);
    }
  }else ctx.drawImage(portrait,-250,top-8-my);
  if(m.age>=2){
    ctx.lineWidth=2.1;ctx.strokeStyle="rgba(112,58,28,"+(.09*(m.age-1))+")";
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      for(let i=0;i<Math.min(3,m.age-1);i++){
        ctx.beginPath();ctx.moveTo(gap+28,12+i*6);ctx.lineTo(gap+40,11+i*9);ctx.stroke();
      }
      if(m.age>2){ctx.beginPath();ctx.moveTo(42,69);ctx.quadraticCurveTo(57,75,55,92);ctx.stroke()}
      ctx.restore();
    }
  }
  ctx.restore();
  paintFrames(ctx,{eyeX:cx,eyeY,eyeGap:gap*sx},m);
}
