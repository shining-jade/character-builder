// Per style, gender and age: centre of neck, neckline, crown and neck width (512 by 900).
const fittingCuts = [
  [[256,264,94,51],[255,246,68,52],[255,244,68,57],[255,240,68,56],[256,246,68,52],[255,246,68,53],[255,245,68,51]],
  [[256,295,94,42],[256,275,68,42],[257,275,68,43],[257,275,68,46],[256,275,68,44],[256,275,68,44],[257,273,68,43]],
  [[255,267,94,43],[255,248,68,45],[253,249,68,54],[254,249,68,53],[254,249,68,47],[254,243,68,45],[253,247,68,46]],
  [[258,317,94,57],[259,298,68,56],[258,299,68,59],[257,300,68,60],[258,298,68,58],[258,298,68,56],[258,298,68,56]],
  [[256,259,94,43],[256,239,68,45],[255,242,68,53],[255,240,68,50],[256,239,68,45],[256,239,68,45],[255,239,68,44]],
  [[259,289,94,45],[260,270,68,47],[259,272,68,47],[259,270,68,46],[259,270,68,46],[258,269,68,46],[258,270,68,46]],
  [[258,345,94,52],[258,323,68,52],[258,328,68,53],[258,326,68,53],[258,327,68,53],[257,327,68,53],[259,327,68,53]],
  [[258,355,94,98],[258,338,68,102],[258,340,68,107],[257,339,68,106],[258,339,68,105],[258,339,68,105],[258,340,68,111]],
  [[256,273,94,40],[257,254,68,41],[256,259,68,57],[254,255,68,48],[256,255,68,42],[256,255,68,42],[256,253,68,41]],
  [[264,301,94,43],[263,281,68,44],[264,282,68,45],[265,282,68,45],[263,281,68,45],[263,280,68,43],[264,280,68,45]],
  [[256,314,94,56],[256,296,68,58],[257,296,68,58],[257,291,68,57],[257,296,68,58],[257,296,68,58],[257,296,68,58]],
  [[259,332,94,75],[259,317,68,78],[259,314,68,77],[258,317,68,78],[258,317,68,78],[259,313,68,77],[259,313,68,74]]
];

// The fitting room uses a single set of coordinates for the garment layers.
// The same renderer supplies the detail tiles, full look, and the clipboard.
function drawLook(canvas, model, focus, person) {
  const { graphic, gender, body, top, bottom, shoes, topColor, bottomColor, shoesColor } = model;
  const pixel = graphic === 5, flat = graphic === 3;
  const ctx = canvas.getContext("2d");
  const areas = {
    top: top === 4 ? [36, 140, 230, 253] : [35, 138, 230, 168],
    bottom: bottom === 6 ? [54, 155, 192, 216] : [57, 252, 186, 184],
    shoes: [58, 375, 184, 101]
  };
  const [x, y, w, h] = areas[focus] || [0, 0, 300, 480];
  const res = pixel ? .34 : focus ? 1.6 : 2;
  canvas.width = Math.round(w * res);
  canvas.height = Math.round(h * res);
  ctx.scale(res, res);
  ctx.translate(-x, -y);
  ctx.fillStyle = "white";
  ctx.fillRect(x, y, w, h);
  ctx.lineJoin = ctx.lineCap = "round";
  const ink = ["#634435", "#663f32", "#3b2731", "#130e0d", "#664b44", "#241a35"][graphic];
  const outline = [0.6, .7, 1.55, 3.4, 1.25, 3.6][graphic];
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
    if (flat || pixel || graphic === 2) return color;
    const paint = ctx.createLinearGradient(a,0,b,0);
    const amount = graphic === 4 ? .46 : 1;
    for (const [at,d] of [[0,-.28],[.14,-.08],[.38,.13],[.68,.04],[.9,-.1],[1,-.26]]) {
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
    shape("M99 280 L148 284 L143 356 Q144 375 137 418 L106 418 Q102 390 101 361Z",fabric(skin,99,146));
    tint("M101 319H146L145 330L101 325Z");
  };
  function shoe() {
    const c = shoesColor, paint = fabric(c,80,145);
    const sole = [2,9].includes(shoes) ? "#f7f6f4" : shade(c,-.44);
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
      const lace = [2,9,4].includes(shoes) ? "#fffdf5" : shade(c,-.6);
      detail("M99 425L119 427 M104 420L124 422 M94 430L114 432",lace,2.5);
      if(shoes===2)shape("M79 445Q91 429 113 443L116 449Q90 453 79 445Z","#faf9f8","#29355055");
      if(shoes===9)detail("M133 423L126 437L118 434L114 440",shade(c,-.45),4);
      if(shoes===3)tint("M83 443Q94 434 106 438L93 440Z","#ffffff88");
    }
  }
  function lower() {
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
    const short=bottom===3||bottom===6, wide=bottom===7, slim=bottom===5;
    both(()=>{
      const silhouette=short?"L149 332Q118 337 92 332L98 265":wide?"L145 385Q110 390 81 384L98 265":slim?"Q148 343 138 419L105 419Q103 390 101 360L97 265":"L146 421Q122 427 95 421L97 355L97 265";
      shape("M97 265H151V303"+silhouette+"Z",fabric(c,94,150));
      if(!slim) {
        detail("M99 303Q112 301 122 283",shade(c,-.38),1.5);
        if(bottom===4||wide)detail(wide?"M122 300L111 379":"M122 298L119 415",shade(c,-.24));
        if(bottom===0||short){
          const b=short?323:409;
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
  function upper() {
    const c=topColor, paint=fabric(c,92,208);
    const edge=shade(c,-.36),light=shade(c,.34);
    const bare=top===10||top===11, coat=top===5, blouse=top===6;
    const long=![1,4,8,10,11].includes(top);
    const knit=top===7||top===8||top===9;
    const bottomY=top===11?256:coat?301:top===4?357:284;
    const jacket=top===3||top===9;
    const inner=top===8?"#fafbff":c;
    if(coat||top===0)shape("M87 186Q80 132 150 166Q220 132 213 186Z",shade(c,-.24));
    both(()=>{
      // Relaxed arms and hands are behind the sleeves.
      if (!focus) {
        const shoulder = bare ? "M131 161Q85 163 79 188" : "M89 184";
        shape(shoulder+"Q75 192 73 222L67 278Q61 309 74 316Q81 320 85 308Q90 313 91 299L88 282L105 204L129 205Z",fabric(skin,66,94));
        detail("M85 308L84 297","#65332573",1.6);
      }
      if (bare) return;
      const sleeve=long?"Q74 196 71 219L61 277Q70 285 92 283L111 203":"Q80 183 71 210L99 221L115 197";
      shape("M114 165Q96 168 89 176"+sleeve+"Z",fabric(inner,66,110));
      if(long) {
        shape("M61 274Q77 280 93 277L91 288Q79 291 60 285Z",shade(c,-.07));
        tint("M74 229L94 234L91 238Z");
        if(!knit)stud(84,283,1.8);
      }else detail("M74 205L99 215",shade(inner,-.22));
    });
    if (!focus) {
      const [ , at, crown, width ] = person.cut;
      const rx = width * 70 / ((at-crown)*scale);
      const collar = "M"+(150-rx)+" 151 L"+(150+rx)+" 151 L170 162L187 166L150 209L113 166L130 161Z";
      shape(collar, fabric(skin,130,170), null);
      tint("M"+(150-rx)+" 151 H"+(150+rx)+" L169 160 L135 166Z");
      if (flat || pixel) detail("M"+(150-rx)+" 151L130 161 M"+(150+rx)+" 151L170 161", ink, outline);
    }
    const neck=bare?"M108 166L129 160Q150 221 171 160L192 166":"M95 173L126 159Q150 192 174 159L205 173";
    const sides=top===4?"Q198 215 193 243L230 353Q150 372 70 353L107 243Q102 215 95 173":bare?"Q185 192 201 202L201 "+bottomY+"Q150 "+(bottomY+7)+" 99 "+bottomY+"L99 202Q115 192 108 166":"Q197 215 206 "+bottomY+"Q150 "+(bottomY+8)+" 94 "+bottomY+"Q103 213 95 173";
    shape(neck+sides+"Z",jacket?"#f7f8fa":paint);
    if(!jacket){
      both(()=>{
        tint("M98 211L105 249L97 253Z");
        tint("M98 239L119 250L104 248Z");
      });
      detail("M124 161Q150 199 176 161",edge,knit?4:1.3);
    }
    if(top===0) {
      shape("M92 158Q111 142 150 177Q189 142 208 158L186 182L150 192L114 182Z",paint,edge,2);
      shape("M121 230H179Q180 247 193 256V271H107V256Q120 248 121 230Z",shade(c,-.05),edge,1.4);
      both(()=>{stud(136,183,3);detail("M136 184L133 215","#fffaf0",2.4);});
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
      for(let x=90;x<=210;x+=30)tint("M"+(150+(x-150)*.46)+" 250L"+(x-11)+" 352H"+x+"Z");
    }
    if(jacket) {
      both(()=>{
        shape("M95 172L123 160L151 224L151 279L95 288Q100 209 95 172Z",fabric(c,95,150));
        if(top===3)shape("M122 157L104 179L119 185L111 191L150 227Z",light,edge,1.25);
        detail("M104 244L135 246",edge,4);
      });
      for(let y=228;y<=269;y+=20)stud(151,y,3,top===3?"#c1a575":light);
    }
    if(knit||top===0) {
      shape("M94 274Q150 280 206 274V286Q150 292 94 286Z",shade(c,-.06),edge,1);
      for(let i=99;i<205;i+=4)detail("M"+i+" 278v7",edge,.8);
      if(top===7)for(let i=112;i<198;i+=12)detail("M"+i+" 195q-5 4 0 8t0 8t0 8t0 8t0 8t0 8t0 8t0 8t0 8",shade(c,-.15),2);
    }
  }
  if(!focus) {
    // Keep the feet on the same baseline. Adjust the whole figure for height.
    const heightScale = (body === 7 ? 1 : .95) * (model.age === 0 ? .965 : 1);
    ctx.translate(150 * (1-heightScale), 460 * (1-heightScale));
    ctx.scale(heightScale, heightScale);
    ctx.fillStyle="#21395210";
    ctx.beginPath();ctx.ellipse(150,457,91,9,0,0,Math.PI*2);ctx.fill();
    if(person){
      const { image, cut } = person;
      const [cx,neck,topY] = cut;
      const ratio = 140/(neck-topY);
      ctx.drawImage(image,0,0,image.width,neck,150-cx*ratio,152-neck*ratio,image.width*ratio,neck*ratio);
    }
  }
  ctx.save();
  const factor=([1,.86,1.23,.93,1.18,1.13,1.04,.99][body]||1)*(gender===0?1.04:.98);
  const scale=focus ? 1 : factor;
  ctx.translate(150*(1-scale),0);ctx.scale(scale,1);
  if(focus!=="top") {
    if(!focus)both(leg);
    if(focus!=="bottom")both(shoe);
    if(focus!=="shoes" && (top!==4 || model.hasBottom || focus))lower();
  }
  if(!focus || focus==="top")upper();
  if (bottom === 6 && (focus === "bottom" || (!focus && top !== 4))) {
    both(()=>shape("M110 168L122 164L132 218L119 220Z",bottomColor));
    shape("M116 206H184L199 287H101Z",fabric(bottomColor,100,200));
    detail("M130 227H170V251L150 258L130 251Z");
    stud(124,212,4,"#ffdb8c");stud(176,212,4,"#ffdb8c");
  }
  ctx.restore();
}
