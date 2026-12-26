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

// Crown-to-chin height and chin-to-shirt-hem length on the 512x900 canvas.
// Keep the drawing's characteristic silhouette within a common 3.3-head fit.
const figureProfiles = [
  [225,219], [222,216], // studio
  [225,218], [228,219], // animation
  [222,215], [221,213], // webtoon
  [243,231], [246,234], // flat
  [222,216], [218,211], // watercolour
  [230,218], [237,222]  // pixel
];

function figureLandmarks({graphic, gender, age, body = 0, hair = null}) {
  const row = graphic*2+gender;
  const [hem, cuff, , tallNeck] = garmentAnchors[row];
  const youth = !body && age === 0;
  const tall = body === 7;
  const waist = hem + (youth ? 13 : body === 2 ? 32 : 0);
  const ankle = cuff + (youth ? 2 : tall ? -9 : 0);
  const [cx,neck] = fittingCuts[row][body ? 1 : age];
  // The male cartoon build tiles still have jaw ink at the person tile's cut.
  const sourceNeck = (tall ? tallNeck : neck) + (row===6 && body ? 6 : 0);
  const [span,torso] = figureProfiles[row];
  const [,personCut,personCrown] = fittingCuts[row][age];
  const [chins,styles] = portraitBounds[row];
  const [crown,chin] = hair===null ? [personCrown,chins[age]] : styles[hair];
  const headHeight = span + (tall ? 10 : youth ? -6 : 0);
  const headScale = headHeight/(chin-crown);
  const bodyScale = tall ? .92 : 1;
  // Trim excess portrait neck before attaching the collar. Never cut the jaw.
  const portraitEnd = Math.min(hair===null ? personCut : Infinity,chin+Math.round(8/headScale));
  const outCrown = tall ? 38 : youth ? 88 : 64;
  const outChin = outCrown+headHeight;
  const outNeck = outChin+Math.round((portraitEnd-chin)*headScale);
  const outWaist = outChin+torso+(body===2 ? 12 : tall ? 8 : youth ? -5 : 0);
  const sole = outCrown+Math.round(3.3*headHeight);
  const outAnkle = sole-(878-ankle);
  // Preserve the shoes at their original scale and leave space below the hands.
  const hand = waist+96;
  const outHand = outWaist + Math.min(81,Math.round((outAnkle-outWaist)*.37));
  return {cx, sourceNeck, waist, ankle, hand, youth, headHeight, headScale, bodyScale, portraitEnd,
    outCrown, outChin, outNeck, outWaist, outHand, outAnkle, sole};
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
  band(ankle,height,outAnkle,outAnkle+height-ankle);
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
  // The hairstyle art already has the default young adult face. Keep its
  // original linework on graphic styles with hard edges.
  const compact = flat || pixel;
  if (hair && !(compact && age === 1)) {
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
  ctx.translate(head.eyeX,head.eyeY);
  ctx.scale(head.eyeGap,head.eyeGap);
  const ink = ["#3c2924","#392827","#332537","#171213","#583f33","#231828"][model.graphic];
  const weight = [.115,.13,.115,.17,.11,.21][model.graphic];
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
    for (let row=-above; row<below; row++) {
      const shift = delta * (row<0 ? (1+row/above)*.6 : (row/below-1)*.4);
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

// Separate the hands from the original trousers only when one garment changes.
// Skin locates the full hand span, including pale highlights and interior ink.
// Below the fingertips the original trouser contour is unobstructed.
function drawStockHips(ctx, base, cx, waist, half, graphic, keepHands) {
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
    let last = -1, inner, outer;
    for (let y=0; y<strip.height; y++) {
      let left = limit, right = 0;
      for (let x=start; x<limit; x++) {
        const i = index(x,y);
        if (buf[i]>135 && buf[i]-buf[i+2]>20 && buf[i]-buf[i+1]>8) {
          left = Math.min(left,x);
          right = x;
        }
      }
      if (right) {
        inner = left;
        outer = right;
        last = y;
      }
      if (!keepHands) continue;
      for (let x=0; x<(side===1 ? strip.width-cx : cx+1); x++) {
        const i = index(x,y);
        const inHand = right && x>=inner && x<=outer;
        const ink = buf[i+1]<225 && buf[i]+5>=buf[i+2];
        const outline = last>=0 && y-last<=margin && x>=inner-(bold ? margin : 3) &&
          x<=outer+margin && ink;
        if (!inHand && !outline) buf[i+3]=0;
      }
    }
    if (keepHands || last<0) continue;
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

// The fitting room uses a single set of coordinates for the garment layers.
// The same renderer supplies the detail tiles, full look, and the clipboard.
function drawLook(canvas, model, focus, head) {
  const { graphic, gender, body, top, bottom, shoes, topColor, bottomColor, shoesColor } = model;
  const pixel = graphic === 5, flat = graphic === 3;
  const target = canvas.getContext("2d",{willReadFrequently:!focus});
  const areas = {
    top: top === 4 ? [36, 140, 230, 253] : [35, 138, 230, 175],
    bottom: bottom === 6 ? [54, 155, 192, 216] : [57, 252, 186, 184],
    shoes: [58, 375, 184, 101]
  };
  const [x, y, w, h] = areas[focus] || [0, 0, head.base.width, head.base.height];
  const res = focus ? (pixel ? .34 : 1.6) : 1;
  canvas.width = Math.round(w * res);
  canvas.height = Math.round(h * res);
  target.fillStyle = "white";
  target.fillRect(0,0,canvas.width,canvas.height);
  target.imageSmoothingEnabled = !pixel;
  // Only new garments receive pixel scaling or paper grain. The original
  // illustration already has its own texture and must bypass both effects.
  const separate = !focus && (pixel || graphic===4) && (model.hasTop || model.hasBottom || model.hasShoes);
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
  const ink = ["#634435", "#663f32", "#3b2731", "#130e0d", "#664b44", "#241a35"][graphic];
  const outline = [.35, .48, 1.23, 3.5, 1.1, 4.2][graphic];
  const skin = ["#ffca9b","#ffcdab","#ffe1ce","#ffe2ca","#ffdfbd","#ffcfab"][graphic];
  const shade = (color, n) => {
    const num = parseInt(color.slice(1), 16);
    const channel = off => {
      const v = num >> off & 255;
      return Math.round(n < 0 ? v * (1+n) : v+(255-v)*n);
    };
    return "rgb(" + [channel(16),channel(8),channel(0)].join(",") + ")";
  };
  function fabric(color, a, b) {
    if (flat) return color;
    const paint = ctx.createLinearGradient(a,0,b,0);
    const amount = graphic === 4 ? .55 : 1;
    const stops = pixel
      ? [[0,-.12],[.12,-.12],[.12,0],[.83,0],[.83,-.16],[1,-.16]]
      : graphic===2 ? [[0,-.22],[.11,-.08],[.16,-.08],[.16,.04],[.4,.13],[.8,.02],[.83,-.13],[1,-.24]]
      : [[0,-.36],[.08,-.13],[.29,.19],[.55,.06],[.81,-.06],[.96,-.23],[1,-.31]];
    for (const [at,d] of stops) {
      paint.addColorStop(at,shade(color, d*amount));
    }
    return paint;
  }
  function shape(d, color, line = ink, weight = outline) {
    const path = new Path2D(d);
    if (color) { ctx.fillStyle = color; ctx.fill(path); }
    if (line && weight) { ctx.strokeStyle=line; ctx.lineWidth=weight; ctx.stroke(path); }
  }
  const detail = (d, line = "#10193555", weight = 1.5) => shape(d,null,line,weight);
  const tint = (d, color = "#20214B20") => shape(d,color,null);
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
    shape("M99 280 L148 284 Q147 329 141 357 Q146 377 135 418 L109 418 Q100 386 103 361Z",fabric(skin,99,146));
    tint("M101 319H146L145 330L101 325Z");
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
      } else if (bottom===4) detail("M122 298L121 348M122 365L122 398",edge,.95);
    });
    shape("M104 265H196L201 280Q150 285 99 280Z",fabric(c,100,200),edge,1);
    tint("M99 279Q150 284 201 279L202 292L160 288L150 294L98 289Z","#25183e24");
    detail("M143 280V296Q143 303 150 303 M150 280V306",edge,1);
    stud(150,276,2.7,"#d8c9a7");
  }
  function shoe() {
    if (shoes===2 || shoes===9) return trainers();
    const c = shoesColor, paint = fabric(c,80,145);
    const sole = shade(c,-.44);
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
    if (bottom===1||bottom===8) {
      shape("M100 264H200L"+(bottom===1?"220 349Q150 361 80 349Z":"207 381L92 350Z"),fabric(c,80,220));
      if(bottom===1) {
        for(let i=-2;i<=2;i++){
          const a=150+i*17,b=150+i*23;
          tint("M"+a+" 277L"+(b-7)+" 350H"+(b+3)+"Z");
          detail("M"+a+" 281L"+(b+3)+" 350");
        }
      } else {
        detail("M190 280 Q149 335 92 350 M190 280 Q166 329 120 340");
        shape("M188 279 Q210 256 213 279L204 291L216 331L193 313Z",shade(c,-.1));
      }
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
  function arm(bare) {
    const shoulder=bare?"M130 162Q87 164 82 188":"M93 178";
    const warm="#ad55534f";
    shape(shoulder+"C80 194 84 216 78 236C72 255 77 269 75 293L71 305Q70 311 74 319L80 326Q84 329 85 326Q89 328 90 324Q93 324 93 320L90 313L90 307Q94 315 97 312Q98 309 94 299L89 292C89 274 98 256 96 237L109 202L128 194Z",fabric(skin,73,99));
    if(!flat) {
      tint("M80 217L98 221L95 234Q97 252 89 273L87 291L94 303L84 297L84 282L91 239L79 228Z",warm);
      tint("M72 306L79 319L88 324Q84 329 80 324L74 318Z",warm);
      detail("M85 326L80 318L79 312 M90 324L85 316L84 310 M90 307L88 304", "#8d47488f",1.1);
      detail("M76 297Q82 295 88 297", "#ae655740",.9);
    }
  }

  function sleeve(c, casual) {
    const edge=shade(c,-.42);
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
  function upper() {
    const c=topColor, paint=fabric(c,92,208);
    const edge=shade(c,-.36),light=shade(c,.34);
    const bare=top===10||top===11, coat=top===5, blouse=top===6;
    const long=![1,4,8,10,11].includes(top);
    const knit=top===7||top===8||top===9;
    const bottomY=top===11?256:coat?301:top===4?357:284;
    const jacket=top===3||top===9;
    const inner=top===8?"#fafbff":c;
    if(coat)shape("M87 186Q80 132 150 166Q220 132 213 186Z",shade(c,-.24));
    ctx.save();
    ctx.translate(0,172*(1-reach));
    ctx.scale(1,reach);
    both(()=>{
      if (!focus) arm(bare);
      if (bare) return;
      if (long) return sleeve(inner,knit||top===0);
      shape("M114 165Q90 167 85 180L73 210Q81 215 102 218L115 197Z",fabric(inner,73,110));
      tint("M100 185L87 210L100 216L110 198Z");
      detail("M76 205Q89 212 100 212",shade(inner,-.32));
    });
    ctx.restore();
    // Draw the rear rim behind the skin and below the portrait cut.
    if(top===0) shape("M102 172Q93 161 104 154Q115 153 150 154Q185 153 196 154Q207 161 198 172L151 187Z",shade(c,-.35));
    if (!focus) {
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
    if (!focus && top===11) {
      const end = model.hasBottom ? 268 : 283;
      shape("M102 249H198V"+end+"H102Z",fabric(skin,102,198));
    }
    const neck=bare?"M108 166L129 160Q150 205 171 160L192 166":
      "M95 173C100 166 117 164 128 158C137 175 163 175 172 158C183 164 200 166 205 173";
    const sides=top===4?"Q198 215 193 243L230 "+skirtY+"Q150 "+(skirtY+19)+" 70 "+skirtY+"L107 243Q102 215 95 173":bare?"Q185 192 201 202L201 "+bottomY+"Q150 "+(bottomY+7)+" 99 "+bottomY+"L99 202Q115 192 108 166":"Q197 215 206 "+bottomY+"Q150 "+(bottomY+8)+" 94 "+bottomY+"Q103 213 95 173";
    shape(neck+sides+"Z",jacket?"#f7f8fa":paint);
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
    if(top===2||blouse||coat||top===8){
      if(top!==8)detail("M150 181V"+bottomY,edge);
      if(top===8)shape("M121 160L150 210L179 160L168 157L150 175L132 157Z","#fffdf8",edge,3);
      else if(blouse) {
        both(()=>shape("M150 178Q121 152 120 180Q121 201 147 183L132 218L144 214Z",light,edge,1.4));
        stud(150,179,5,light);
      } else {
        both(()=>shape("M149 177L129 154L113 165L128 190Z",light,edge,1.3));
        if(coat)both(()=>shape("M104 237L139 241V271H104Z",shade(c,-.08),edge,1));
        else detail("M165 202H190V220L177 226L165 220Z",edge);
      }
      if(!coat&&top!==8)for(let y=195;y<274;y+=19)stud(150,y,2.3);
    }
    if(top===4) {
      shape("M105 238H195V250H105Z",edge,edge);
      for(let x=90;x<=210;x+=30)tint("M"+(150+(x-150)*.46)+" 250L"+(x-11)+" "+(skirtY-1)+"H"+x+"Z");
      // The flared skirt passes behind the hands and forearms.
      if (!focus) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0,250,300,145);
        ctx.clip();
        ctx.translate(0,172*(1-reach));
        ctx.scale(1,reach);
        both(()=>arm(false));
        ctx.restore();
      }
    }
    if(jacket) {
      both(()=>{
        shape("M95 172L123 160L151 224L151 279L95 288Q100 209 95 172Z",fabric(c,95,150));
        if(top===3)shape("M122 157L104 179L119 185L111 191L150 227Z",light,edge,1.25);
        detail("M104 244L135 246",edge,4);
      });
      for(let y=228;y<=269;y+=20)stud(151,y,3,top===3?"#c1a575":light);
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
    detail("M130 227H170V251L150 258L130 251Z");
    stud(124,212,4,"#ffdb8c");stud(176,212,4,"#ffdb8c");
  }
  // Detail tiles use garment coordinates. The full preview always uses the
  // original artwork's canvas, even when only one accessory has been picked.
  let scale = 1, bodyScale = 1, reach = 1, skirtY = 353;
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
    const torsoLength = (waist+7-join)/132;
    const belt = waist - Math.round(19*torsoLength);
    // Tall tiles have a lower trouser cuff than their shoe fitting anchor.
    const shoeStart = ankle + (body===7 ? 10 : 2);
    const legLength = ((hasShoes ? ankle : shoeStart+4)-belt)/154;
    // Keep fingertips near the original upper thigh, independent of leg length.
    reach = ((waist+96-join)/torsoLength-20)/155;
    const place = (y, anchor, length, draw) => {
      if (separate) ctx.clearRect(0,0,w,h);
      ctx.save();
      ctx.translate(cx,y);
      ctx.scale(scale,length);
      ctx.translate(-150,-anchor);
      draw();
      ctx.restore();
      if (separate) {
        if (graphic === 4) paperGrain();
        target.drawImage(ctx.canvas,0,0,w,h);
      }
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
      const drawShoes = () => place(ankle,418,(878-ankle)/42,footwear);
      if (!hasShoes) stock(hasBottom || dress ? shoeStart : ankle,base.height);
      else if (shoes !== 4) drawShoes();
      if (hasBottom || dress) {
        place(belt,265,legLength,() => {
          both(leg);
          if (hasBottom) lower();
        });
      } else if (hasTop) {
        const end = drawStockHips(target,base,cx,waist,half,graphic,false);
        stock(end,ankle);
      }
      if (hasTop) {
        if (dress) skirtY = 152+(waist+(ankle-waist)*.46-join)/torsoLength;
        place(join,152,torsoLength,upper);
      } else if (hasBottom) {
        stock(join,waist);
        drawStockHips(target,base,cx,waist,half,graphic,true);
      } else {
        stock(join,ankle);
      }
      if (bottom === 6 && !dress) place(join,152,torsoLength,bib);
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
      const noise = (Math.imul(seed ^ seed>>>16, 0x45d9f3b) >>> 24) / 14 - 9;
      for (let k=0;k<3;k++) data[i+k]+=noise+(255-data[i+k])*.085;
    }
    ctx.putImageData(sheet,0,0);
  }
}
