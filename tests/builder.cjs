// Run with Node and Playwright Chromium: node tests/builder.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");
const root = path.resolve(__dirname, "..");

async function checkPortraits(page) {
  const failures = await page.evaluate(async () => {
    const failures = [];
    for (const gender of [0, 1]) {
      const [ages, hairstyles] = portraitPoints[6 + gender];
      for (const [hair, [x, y, d]] of hairstyles.entries()) {
        for (const age of ages.keys()) {
          const model = outfitModel({ graphic: 3, gender, age, hair, haircolor: 1 });
          const { layer } = await fittedHead(model);
          // Count separate dark lines down the centre, below the smile.
          const scale = layer.width / 252;
          const line = layer.getContext("2d").getImageData(Math.round(x * scale),
            Math.round((y + 1.8 * d) * scale), 1, Math.round(1.12 * d * scale)).data;
          let strokes = 0;
          for (let i = 0; i < line.length; i += 4) {
            if (line[i+3]>127 && line[i]<160 && (!i || line[i-1]<=127 || line[i-4]>=160)) strokes++;
          }
          if (strokes !== 1) failures.push({ gender, age, hair, strokes });
        }
      }
    }
    return failures;
  });
  assert.deepEqual(failures, []);
}

async function checkOriginalArtwork(page) {
  const failures = await page.evaluate(async () => {
    const failures = [];
    const pixels = (canvas, start, end) => {
      const data = canvas.getContext("2d").getImageData(0,start,canvas.width,end-start);
      return new Uint32Array(data.data.buffer);
    };
    for (const [row, cuts] of fittingCuts.entries()) {
      const graphic = Math.floor(row/2), gender = row%2;
      for (const [age, [,neck,crown]] of cuts.entries()) {
        const identity = { graphic, gender, age };
        const source = await loadImage(personPath(identity));
        const original = await optionImage(personPath(identity)).ready;
        const raw = document.createElement("canvas");
        raw.width = source.width;
        raw.height = source.height;
        raw.getContext("2d", {willReadFrequently:true}).drawImage(source,0,0);
        const {outNeck, outCrown, outChin, outWaist, outHand, ankle, outAnkle, sole} = figureLandmarks(identity);
        const legRatio = (outAnkle-outWaist)/(outWaist-outNeck);
        const ratio=figureProfiles[graphic].ratio;
        if (!(outChin<=outNeck && Math.abs((sole-outCrown)/ratio-(outChin-outCrown)) <= .5) ||
            legRatio<1 || legRatio>1.5 || outHand-outWaist>92 || sole>=source.height) {
          failures.push({ ...identity, error:"Unexpected body proportions", legRatio });
        }
        // The new figurine uses its own shoes. Other styles retain the original pixels.
        const shoeHeight = Math.min(source.height-ankle,source.height-outAnkle);
        const shoes = pixels(original,outAnkle,outAnkle+shoeHeight);
        if (graphic!==0 && pixels(raw,ankle,ankle+shoeHeight).some((v,i) => v !== shoes[i])) {
          failures.push({ ...identity, error:"Footwear changed" });
        }
        if (age === 1 && gender === 1 && (graphic === 1 || graphic === 4)) {
          const pixelsRaw = raw.getContext("2d").getImageData(0,0,raw.width,neck).data;
          for (const haircolor of [1,7]) {
            const {layer, eyeX, eyeY, eyeGap} = await fittedHead(outfitModel({...identity, haircolor}));
            const data = layer.getContext("2d").getImageData(0,0,layer.width,neck).data;
            let darkHair = 0;
            for (let y=crown; y<layer.height; y++) {
              for (let x=0; x<layer.width; x++) {
                const i = (y*layer.width+x)*4;
                const dx = Math.abs(x-eyeX)/eyeGap, dy = (y-eyeY)/eyeGap;
                // Sample the crown and the shaded locks behind both ears.
                if ((dy < -2.65 || (dx>1.5 && dy>1.5)) && data[i]<85) darkHair++;
                if (Math.abs(dx-1)<.25 && Math.abs(dy)<.25 && data[i]!==pixelsRaw[i]) {
                  failures.push({ ...identity, haircolor, error:"Eye recoloured" });
                  return failures;
                }
              }
            }
            if (darkHair) failures.push({ ...identity, haircolor, darkHair });
          }
        }
        const check = async (options, start, end = source.height) => {
          const model = outfitModel({ ...identity, ...options });
          const preview = await outfitPreview(model).ready;
          const expected = pixels(original,start,end);
          const actual = pixels(preview,start,end);
          if (preview.width !== source.width || preview.height !== source.height ||
              expected.some((value,i) => value !== actual[i])) {
            failures.push({ ...identity, options, start, end });
          }
        };
        await check({haircolor:1}, outNeck);
        if (age === 1) {
          await check({glasses:0}, 0);
          await check({glasses:1}, outNeck);
          await check({hair:3, haircolor:1}, 600);
          await check({top:0, topColor:6}, outAnkle-55);
          await check({bottom:1}, 0, outWaist-30);
          await check({shoes:2}, 0, outAnkle-25);
        }
      }
    }
    return failures;
  });
  assert.deepEqual(failures, []);
}

async function checkChinHeight(page) {
  const failures = await page.evaluate(async () => {
    const errors = [];
    for (let graphic=0; graphic<figureProfiles.length; graphic++) for (let gender=0; gender<2; gender++) {
      for (const body of [0,7]) for (const hair of [null,0,1,4,8]) {
        const look = {graphic,gender,body,hair,age:2};
        const model = outfitModel(hair===null ? look : {...look,haircolor:1,glasses:2,
          top:7,bottom:3,bottomColor:5,shoes:5,shoesColor:6});
        const canvas = await outfitPreview(model).ready;
        const {width,height} = canvas;
        const data = canvas.getContext("2d").getImageData(0,0,width,height).data;
        const {outChin,cx} = figureLandmarks(model);
        let top = height, bottom = 0;
        for (let y=0; y<height; y++) {
          let visible = 0;
          for (let i=y*width*4; i<(y+1)*width*4; i+=4) {
            if (Math.min(data[i],data[i+1],data[i+2])<224 && ++visible===3) {
              top = Math.min(top,y);
              bottom = y;
              break;
            }
          }
        }
        const heads = (bottom-top)/(outChin-top);
        const target=figureProfiles[graphic].ratio;
        if (top<5 || bottom>=height-5 || !(Math.abs(heads-target)<.055))
          errors.push({...look,top,bottom,heads});
        // Independently locate the watercolour chin stroke below the mouth.
        if (graphic===4 && gender===1 && hair===1) {
          let chin, darkest = Infinity;
          for (let y=outChin-12; y<outChin+12; y++) {
            let sum = 0;
            for (let x=cx-6;x<=cx+6;x++) sum+=data[4*(width*y+x)+1];
            if (sum<darkest) { darkest=sum; chin=y; }
          }
          if (Math.abs((bottom-top)/(chin-top)-target)>.055) errors.push({...look,top,bottom,chin});
        }
      }
    }
    return errors;
  });
  assert.deepEqual(failures, []);
}

async function checkAnimationTint(page) {
  const samples = await page.evaluate(async () => {
    const results = [];
    for (const haircolor of [null, 0, 1]) {
      const h = await fittedHead(outfitModel({ graphic:1, gender:1, age:6, hair:2, haircolor }));
      // Sample the ear on the curly hairstyle relative to the eyes.
      const x = Math.round((h.eyeX - h.left - 2.73*h.eyeGap)/h.sx);
      const y = Math.round(h.eyeY - h.top + .92*h.eyeGap/h.sx);
      const [r, g, b, a] = h.layer.getContext("2d").getImageData(x,y,1,1).data;
      results.push({ haircolor, r, g, b, a });
    }
    return results;
  });
  for (const sample of samples) {
    assert.ok(sample.a > 220 && sample.r - sample.b > 45 &&
      ["r", "g", "b"].every(c => Math.abs(sample[c] - samples[0][c]) < 10),
      "Hair dye reached ear " + JSON.stringify(sample));
  }
}

async function checkFittingSeams(page) {
  const failures = await page.evaluate(async () => {
    const failures = [];
    const render = async options => {
      const model = outfitModel({ age:1, ...options });
      const canvas = await outfitPreview(model).ready;
      const data = canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height).data;
      const {cx,outWaist,outNeck} = figureLandmarks(model);
      return {
        waist:outWaist, neck:outNeck,
        channel:(dx,y,k=0) => data[4*(y*canvas.width+cx+dx)+k]
      };
    };
    // Check the composite, including the jaw that used to survive on the body tile.
    for (let body=1; body<=7; body++) {
      const {channel,neck} = await render({graphic:3,gender:0,age:6,body,hair:0});
      for (let y=neck; y<neck+5; y++) {
        if (channel(0,y)<150) failures.push({body,y,error:"Second jaw"});
      }
    }
    const skirt = await render({graphic:2,gender:1,body:7,bottom:1,bottomColor:6});
    const hoodie = await render({graphic:1,gender:1,body:1,top:0,topColor:6});
    for (const side of [-1,1]) {
      for (let y=skirt.waist+2; y<skirt.waist+78; y++) {
        let outline = false;
        for (let x=88; x<109; x++) {
          if (skirt.channel(side*x,y,1)<155 && skirt.channel(side*x,y)>skirt.channel(side*x,y,2))
            outline = true;
        }
        const wrist = side*86;
        if (!outline || skirt.channel(wrist,y)<skirt.channel(wrist,y,2))
          failures.push({side,y,error:"Broken wrist or sleeve"});
      }
      let last;
      for (let y=hoodie.waist+94; y<hoodie.waist+166; y++) {
        let edge = 96;
        while (edge && hoodie.channel(side*edge,y,1)>242) edge--;
        if (!edge || Math.abs(edge-last)>3) failures.push({side,y,edge,last,error:"Trouser step"});
        last = edge;
      }
    }
    return failures;
  });
  assert.deepEqual(failures, []);
}

async function checkDressingLayers(page) {
  const failures = await page.evaluate(async () => {
    const errors = [];
    for (let graphic=0; graphic<6; graphic++) for (let gender=0; gender<2; gender++) {
      const identity = {graphic,gender,age:2,body:0,hair:4,glasses:1};
      const {cx,outCrown,outChin,outWaist,outAnkle,sole} = figureLandmarks(identity);
      const render = async clothes => {
        const canvas = await outfitPreview(outfitModel({...identity,...clothes})).ready;
        return canvas.getContext("2d").getImageData(0,0,512,900).data;
      };
      const base = await render({});
      const look = {top:0,topColor:6,bottom:1,bottomColor:6};
      const dressed = await render(look);
      const tee = await render({top:1,topColor:6,bottom:0,bottomColor:6});
      const boots = await render({...look,shoes:4,shoesColor:9});
      const sameRows = (a,b,end) => a.subarray(0,end*512*4).every((v,i)=>v===b[i]);
      if (!sameRows(base,dressed,outChin+1)) errors.push({graphic,gender,error:"Chin moved"});
      if (!sameRows(dressed,boots,outAnkle-85)) errors.push({graphic,gender,error:"Boots moved skirt"});
      // Measure the visible fingertips independently of the sleeve anchors.
      // Blue clothing keeps the skin sample clear of warm garment colours.
      const fingers = (data,side,end=outWaist+125) => {
        let last=0;
        for (let y=outWaist;y<end;y++) {
          let hits=0;
          for (let dx=56;dx<=127;dx++) {
            const i=4*(y*512+cx+side*dx);
            if (data[i]>135 && data[i]-data[i+2]>25 && data[i]-data[i+1]>8) hits++;
          }
          if (hits>=4) last=y;
        }
        return last;
      };
      for (const side of [-1,1]) {
        const before=fingers(base,side), after=fingers(dressed,side);
        if (!before || Math.abs(before-after)>5) errors.push({graphic,gender,side,before,after});
        // Only scan down to the ankles when jeans cover the entire leg.
        const reach=(fingers(tee,side,outAnkle)-outCrown)/(sole-outCrown);
        if (reach<.62 || reach>.67) errors.push({graphic,gender,side,reach});
      }
      if (!sameRows(base,await render({}),900)) errors.push({graphic,gender,error:"Reset failed"});
    }
    return errors;
  });
  assert.deepEqual(failures, []);
}

async function checkPixelArms(page) {
  const failures = await page.evaluate(async () => {
    const errors=[];
    for (const gender of [0,1]) for (let body=0;body<8;body++) {
      const model=outfitModel({graphic:5,gender,age:2,body,top:1,topColor:1,bottom:1,bottomColor:6});
      const {cx,outNeck,outWaist}=figureLandmarks(model);
      const canvas=await outfitPreview(model).ready;
      const ctx=canvas.getContext("2d");
      const stock=await outfitPreview({...model,hasTop:false}).ready;
      const original=stock.getContext("2d");
      // Keep both arms visible. On the standard female sprite, also
      // guard against pulling them in tight or pushing them too far out.
      for (const side of [-1,1]) for (const t of [.64,.83]) {
        const y=Math.round(outNeck+(outWaist-outNeck)*t);
        const row=ctx.getImageData(0,y,canvas.width,1).data;
        const span=data=>{
          const hits=[];
          for (let x=0;x<190;x++) {
            const i=4*(cx+side*x);
            if (data[i]>150 && data[i]-data[i+2]>25 && data[i]-data[i+1]>8) hits.push(x);
          }
          return hits;
        };
        const skin=span(row);
        const base=span(original.getImageData(0,y,canvas.width,1).data);
        const shift=skin.at(-1)-base.at(-1);
        const standard=gender===1 && body===0;
        if (skin.length<10 || (t===.83 && (!base.length || shift < (standard ? 13 : -3) || shift > 23)))
          errors.push({gender,body,side,t,shift,skin,base});
      }
      // A hoodie should keep the doll's original hand placement, even
      // after switching from the tee on the same cached portrait.
      if (gender===1 && body===0) {
        const hoodie=await outfitPreview({...model,top:0}).ready;
        const row=hoodie.getContext("2d").getImageData(0,outWaist+40,hoodie.width,1).data;
        for (const side of [-1,1]) {
          let hand=0;
          for (let x=70;x<=95;x++) {
            const i=4*(cx+side*x);
            if (row[i]>150 && row[i]-row[i+2]>25) hand++;
          }
          if (hand<10) errors.push({side,hand,error:"Hoodie wrist moved outwards"});
        }
      }
    }
    return errors;
  });
  assert.deepEqual(failures,[]);
}

async function checkCropFit(page) {
  const errors=await page.evaluate(async()=>{
    const failures=[];
    for (const graphic of [3,5]) for (const gender of [0,1]) for (let body=0;body<8;body++) {
      const measure=async top=>{
        const model=outfitModel({graphic,gender,age:2,body,top,topColor:6,bottom:8,bottomColor:2});
        const {cx,outNeck,outWaist}=figureLandmarks(model);
        const canvas=await outfitPreview(model).ready;
        const ctx=canvas.getContext("2d");
        const y=t=>Math.round(outNeck+(outWaist-outNeck)*t);
        const count=(data,match)=>{
          let hits=0;
          for (let i=0;i<data.length;i+=4) if (match(data[i],data[i+1],data[i+2])) hits++;
          return hits;
        };
        const sleeve=count(ctx.getImageData(cx-180,y(.34),360,1).data,(r,g,b)=>b-r>70);
        const waist=count(ctx.getImageData(cx,y(.56),1,outWaist-y(.56)).data,(r,g,b)=>r-b>20 && g>160);
        return {sleeve,waist};
      };
      const tank=await measure(10), crop=await measure(11);
      if (crop.sleeve<tank.sleeve+25 || crop.waist<16 || tank.waist>3)
        failures.push({graphic,gender,body,tank,crop});
    }
    return failures;
  });
  assert.deepEqual(errors,[]);
}

async function checkGarmentArt(page) {
  const report = await page.evaluate(async () => {
    let checked=0;
    const errors=[];
    for (const graphic of [0,1,2,4]) for (const part of ["top","bottom","shoes"]) {
      const key=part+"Color";
      for (const [index] of getCategory(part).options.entries()) {
        const selection={graphic,gender:1,age:2,[part]:index};
        const white=outfitModel({...selection,[key]:0});
        const blue=outfitModel({...selection,[key]:6});
        const a=(await garmentLayers(white))[part];
        const b=(await garmentLayers(blue))[part];
        if (!a || !b || a.width!==b.width || a.height!==b.height) {
          errors.push({...selection,reason:"Missing garment or size change"});continue;
        }
        const pixels=layer=>layer.getContext("2d").getImageData(0,0,layer.width,layer.height).data;
        const old=pixels(a), next=pixels(b);
        let changed=0, solid=0, empty=0, moved=0;
        for (let i=0;i<old.length;i+=4) {
          if (old[i+3]!==next[i+3]) moved++;
          if (old[i+3]<10) empty++;
          if (old[i+3]>200) {
            solid++;
            if (old[i]-next[i]>25) changed++;
          }
        }
        // The plain watercolour tee used to leave most of its light
        // brushstrokes undyed, including a band across both shoulders.
        const plainTee=graphic===4 && part==="top" && index===1;
        const blouse=graphic===4 && part==="top" && index===6;
        const minCoverage=plainTee ? .9 : blouse ? .78 : .06;
        if (moved || empty<100 || solid<1000 || changed<solid*minCoverage)
          errors.push({...selection,moved,solid,empty,changed});
        checked++;
      }
    }
    return {checked,errors};
  });
  assert.deepEqual(report.errors,[]);
  assert.equal(report.checked,124);
  console.log("Checked alpha and colour changes for 124 garment cutouts.");
}

async function checkWaistband(page) {
  const failures = await page.evaluate(async () => {
    const errors = [];
    for (const graphic of [0,1,2,4]) for (const body of [0,2]) {
      const model=outfitModel({graphic,gender:1,age:2,body,top:11,topColor:6,bottom:1,bottomColor:2});
      const {cx,outWaist,waist,sourceNeck,outNeck}=figureLandmarks(model);
      const belt=waist-Math.round(19*(waist+7-sourceNeck)/132);
      const y=Math.round(outWaist-(waist-belt)*(outWaist-outNeck)/(waist-sourceNeck));
      const canvas=await outfitPreview(model).ready;
      // The skirt's red waistband should be visible across the centre from
      // its upper edge, with skin immediately above and no white space.
      const sample=canvas.getContext("2d").getImageData(cx-12,y-6,24,14).data;
      const count=(row,check)=>{
        let n=0;
        for (let i=row*96;i<(row+1)*96;i+=4) if (check(sample[i],sample[i+1],sample[i+2])) n++;
        return n;
      };
      const skin=count(0,(r,g,b)=>r-b>20 && g>b);
      // The watercolour has a dark pencil outline above the red wash.
      const band=count(11,(r,g,b)=>(r-g>55 || r<190) && b>g-15);
      if (skin<20 || band<18) errors.push({graphic,body,skin,band});
    }
    return errors;
  });
  assert.deepEqual(failures,[]);
}

async function checkDressSelection(page) {
  const choose=async (key,index)=>{
    await page.click('[data-category-key="'+key+'"]');
    await page.locator("#thumbGrid button").nth(index+1).click();
  };
  await choose("graphic",0);
  await choose("bottom",1);
  await choose("bottomColor",2);
  await choose("top",4);
  assert.ok(await page.evaluate(()=>state.selections.bottom===null && state.selections.bottomColor===null &&
    !outfitModel().hasBottom && mainPrompt.value.includes("dress") && !mainPrompt.value.includes("skirt")));
  await choose("bottom",6);
  assert.ok(await page.evaluate(()=>state.selections.top===null && outfitModel().hasBottom &&
    mainPrompt.value.includes("overalls") && !mainPrompt.value.includes("wearing dress")));
  await page.click("#resetAll");
}

async function checkStyleProportions(page) {
  await page.click("#resetAll");
  const result = await page.evaluate(async () => {
    const errors = [];
    const ratios = [4,3.9,3.8,3.5,3.7,3.5,3.8,3.9,4.2,4.2,3.9];
    const additions = ["클레이 아트","색연필 일러스트","일본 애니메이션","그림책 일러스트"];
    if (getCategory("graphic").options.length!==ratios.length) errors.push("graphic count");
    const choices = {gender:1, age:2, hair:3, glasses:1, top:9, topColor:4, bottom:4, bottomColor:10};
    Object.assign(state.selections,choices);
    openCategory("graphic");
    const picture = async canvas => (await canvas.ready).toDataURL();
    for (const [graphic,ratio] of ratios.entries()) {
      const card = thumbGrid.querySelectorAll(".thumb:not(.reset-thumb)")[graphic];
      const before = await picture(card.querySelector("canvas"));
      card.click();
      if (card.textContent.trim()!==getCategory("graphic").options[graphic][0] ||
          /등신|heads tall/i.test(mainPrompt.value+koreanPrompt.value)) errors.push([graphic,"ratio label"]);
      if (figureProfiles[currentGraphic()].ratio!==ratio) errors.push([graphic,"preview ratio"]);
      if (graphic>=7 && (!koreanPrompt.value.includes(additions[graphic-7]) ||
          !mainPrompt.value.includes(getCategory("graphic").options[graphic][1]) ||
          !mainPrompt.value.includes(transparentEn) || !koreanPrompt.value.includes(transparentKo)))
        errors.push([graphic,"style prompt"]);
      if (before!==await picture(mainPreview.querySelector("canvas")) ||
          before!==await picture(document.querySelector("#mobileCharacter canvas")))
        errors.push([graphic,"preview mismatch"]);
      if (Object.entries(choices).some(([k,v])=>state.selections[k]!==v))
        errors.push([graphic,"lost selection"]);
    }
    thumbGrid.querySelector(".reset-thumb").click();
    if (/heads tall/.test(mainPrompt.value) || /등신/.test(koreanPrompt.value)) errors.push("reset");
    return errors;
  });
  assert.deepEqual(result,[]);
  await page.click("#resetAll");
}

async function checkCraftStyles(page) {
  const results = await page.evaluate(async () => {
    const errors = [];
    const v8="gameStyleCharacterBuilderStateV8";
    const original=localStorage.getItem(stateKey);
    localStorage.removeItem(stateKey);
    for(const graphic of [0,1,2,3,4,5]){
      localStorage.setItem(v8,JSON.stringify({selections:{graphic,gender:1,top:9,usage:1}}));
      const restored=loadState();
      if(restored.selections.graphic!==(graphic===1 ? 0 : graphic) ||
        restored.selections.top!==9 || restored.context.usage!==1) errors.push(["migration",graphic]);
    }
    localStorage.removeItem(v8);
    if(original) localStorage.setItem(stateKey,original);
    for (const graphic of [1,6,7,8,9,10]) for (const gender of [0,1]) {
      state.selections={...defaultSelections,graphic,gender};
      saveState();
      if(loadState().selections.graphic!==graphic) errors.push(["reload",graphic]);
      const id=currentGraphic();
      if(!isCraft(id)) errors.push(["mapping",graphic]);
      for(const key of ["age","body","face","hair","haircolor","glasses","top","bottom","shoes"]){
        const unique=new Set();
        for(const index of getCategory(key).options.keys()){
          const model=outfitModel({[key]:index});
          const full=await outfitPreview(model).ready;
          if (!full || full.width!==512 || full.height!==900) throw Error(key+" preview");
          const fit=figureLandmarks(model);
          const ctx=full.getContext("2d");
          if (ctx.getImageData(0,0,512,2).data.some(v=>v<240)) errors.push(["clipped",graphic,gender,key,index]);
          if (ctx.getImageData(256,fit.outChin+4,1,1).data[2]>245) errors.push(["neck",graphic,gender,key,index]);
          unique.add(full.toDataURL());
          const tile=clothingKeys.includes(key) ? outfitPreview(model,key) : optionImage(optionPath(key,index));
          if(!await tile.ready) errors.push(["tile",key,index]);
        }
        if(unique.size!==getCategory(key).options.length) errors.push(["duplicate",graphic,gender,key,unique.size]);
      }
      Object.assign(state.selections,{hair:3, haircolor:1, glasses:1, top:9, topColor:4, bottom:0, bottomColor:9, shoes:0});
      const blob=await selectedImagesBlob(selectedImageEntriesForCopy());
      if(blob.type!=="image/png" || !blob.size) errors.push(["copy",graphic]);
    }
    state.selections={...defaultSelections};
    saveState();
    render();
    return errors;
  });
  assert.deepEqual(results,[]);
}

async function checkStyleChoices(page) {
  for (const gender of [0,1]) {
    await page.click('[data-category-key="gender"]');
    await page.locator("#thumbGrid button").nth(gender+1).click();
    await page.click('[data-category-key="graphic"]');
    const choices=page.locator("#thumbGrid button");
    // Only the reset button and the eleven styles belong in this list.
    assert.equal(await choices.count(),12);
    for (let i=0;i<11;i++) {
      const card=choices.nth(i+1);
      const sample=await card.locator("canvas").evaluate(async c=>(await c.ready).toDataURL());
      await card.click();
      const applied=await page.locator("#mainPreview canvas").evaluate(async c=>(await c.ready).toDataURL());
      assert.ok(sample===applied,"Wrong style preview "+i);
      assert.deepEqual(await page.evaluate(()=>[state.selections.graphic,state.selections.gender]),[i,gender]);
    }
  }
  await page.click("#resetAll");
}

async function checkBuilder(page) {
  const choose = async (key, index) => {
    await page.click('[data-category-key="' + key + '"]');
    await page.locator("#thumbGrid button").nth(index + 1).click();
  };
  const preview = () => page.locator("#mainPreview canvas").evaluate(async canvas => {
    if (!await canvas.ready) throw new Error("Preview failed");
    return canvas.toDataURL();
  });
  const checkPractice = async () => {
    await page.waitForFunction(() => referenceImage.complete && referenceImage.naturalWidth);
    assert.ok(await page.evaluate(() =>
      referenceImage.src === mainPreview.querySelector("canvas").toDataURL()));
  };
  await choose("face", 2);
  const face = await preview();
  await choose("body", 2);
  assert.ok(face !== await preview());
  await choose("top", 4);
  await choose("topColor", 6);
  const first = await preview();
  await page.click("#variationStep");
  await page.click("#trySample");
  await checkPractice();
  await page.evaluate(() => {
    setSingle("usage", 2);
    setSingle("feeling", 3);
    sheets.pose = [];
  });
  await page.click("#baseStep");
  await choose("topColor", 1);
  assert.ok(first !== await preview());
  await page.click("#variationStep");
  await checkPractice();
  await page.click("#baseStep");
  await page.click("#resetAll");
  assert.ok(await page.evaluate(() => referenceImage.hidden &&
    Object.values({ ...single, ...state.selections }).every(value => value === null) &&
    JSON.stringify(sheets) === JSON.stringify(defaultSheets())));

  await page.click("#variationStep");
  await page.setInputFiles("#referenceFile", path.join(root, "assets/options/people/0-f-1.webp"));
  await page.waitForSelector("#referenceImage");
  const upload = await page.getAttribute("#referenceImage", "src");
  assert.match(upload, /^blob:/);
  await page.click("#baseStep");
  await choose("hair", 4);
  await page.click("#resetAll");
  await page.click("#variationStep");
  assert.equal(await page.getAttribute("#referenceImage", "src"), upload);
}

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.route("**/*", route => {
      const name = new URL(route.request().url()).pathname.slice(1) || "index.html";
      if (!/^(index\.html|wardrobe\.js|assets\/[\w./-]+)$/.test(name) || name.includes("..")) {
        return route.abort();
      }
      const file = path.join(root, name);
      if (fs.existsSync(file)) return route.fulfill({ path: file });
      errors.push("Missing asset " + name);
      return route.abort();
    });
    await page.goto("http://localhost/");
    await checkPortraits(page);
    await checkChinHeight(page);
    await checkOriginalArtwork(page);
    await checkAnimationTint(page);
    await checkFittingSeams(page);
    await checkDressingLayers(page);
    await checkPixelArms(page);
    await checkCropFit(page);
    await checkGarmentArt(page);
    await checkWaistband(page);
    await checkStyleProportions(page);
    await checkCraftStyles(page);
    await checkStyleChoices(page);
    await checkDressSelection(page);
    await checkBuilder(page);
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage blocked", "SecurityError"); }
      });
    });
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("http://localhost/?storage=blocked");
    await page.click('[data-category-key="haircolor"]');
    await page.locator("#thumbGrid button").nth(2).click();
    await page.goBack();
    await page.waitForSelector("#categoryList");
    assert.equal(await page.evaluate(() => state.selections.haircolor), 1);
    assert.deepEqual(errors, []);
    console.log("Portrait, original artwork, preview, upload, reset, storage and history checks passed.");
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
