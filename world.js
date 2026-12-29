import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
export { THREE };
export const chapters = [
 {name:'THE ASHEN SHORE',region:'THE FALL',sky:0x43343a,fog:0x594342,ground:0x473a35,stone:0x72645a,accent:0xd69c5d,light:0xf0b77a,kind:'ruins'},
 {name:'CYPRESS OF THE LOST',region:'WILD COUNTRY',sky:0x253c37,fog:0x345045,ground:0x304139,stone:0x686858,accent:0x8eb278,light:0xd4bd7e,kind:'jungle'},
 {name:'THE SUNKEN ORACLE',region:'WILD COUNTRY',sky:0x293b49,fog:0x426475,ground:0x39464c,stone:0x788184,accent:0x81c9d0,light:0xc5dfea,kind:'coast'},
 {name:'ALTAR OF THE PALE KING',region:'THE HIGH PASSES',sky:0x445268,fog:0x8194a0,ground:0x5e6263,stone:0xa2aaa9,accent:0x9ad8ee,light:0xe3edee,kind:'snow'},
 {name:'THE GILDED WASTE',region:'THE HIGH PASSES',sky:0x604536,fog:0x98684b,ground:0x846344,stone:0xb39a72,accent:0xeac16d,light:0xffd18a,kind:'desert'},
 {name:'HOLLOW OF ECHOES',region:'THE UNDERWORLD',sky:0x191e30,fog:0x353145,ground:0x302e38,stone:0x69616c,accent:0xb082da,light:0xc3a3e8,kind:'cave'},
 {name:'THE BLACK CITADEL',region:'THE UNDERWORLD',sky:0x28232e,fog:0x55404b,ground:0x3b3436,stone:0x70615e,accent:0xd77f65,light:0xe2a278,kind:'castle'},
 {name:'VILLAGE OF CINDERS',region:'THE BROKEN LANDS',sky:0x482a27,fog:0x703d32,ground:0x463333,stone:0x6c5147,accent:0xf07645,light:0xffa65e,kind:'fire'},
 {name:'TEMPLE OF THE FIRST DAWN',region:'THE BROKEN LANDS',sky:0x3a3d48,fog:0x77716b,ground:0x55504a,stone:0xaaa18e,accent:0xe4c88d,light:0xffe4ac,kind:'temple'},
 {name:'THE VEIL BELOW',region:'THE UNDERWORLD',sky:0x151a2a,fog:0x262d49,ground:0x242637,stone:0x55546b,accent:0x747cf1,light:0xa6a3ff,kind:'cave'},
 {name:'GATES OF THE TITANS',region:'OLYMPUS ASCENDANT',sky:0x373748,fog:0x777180,ground:0x55525b,stone:0x95909a,accent:0xebc978,light:0xffdfa0,kind:'castle'},
 {name:'THE STORM CROWN',region:'OLYMPUS ASCENDANT',sky:0x29374d,fog:0x617a95,ground:0x454d56,stone:0x828d99,accent:0xa5d9ff,light:0xd8edff,kind:'snow'},
 {name:'FURNACE OF ARES',region:'OLYMPUS ASCENDANT',sky:0x3c2022,fog:0x722e28,ground:0x39292b,stone:0x75514c,accent:0xff633c,light:0xffaa5b,kind:'fire'},
 {name:'THE GODSPEAK',region:'OLYMPUS ASCENDANT',sky:0x303c4b,fog:0x748a9a,ground:0x575b5d,stone:0xb1a993,accent:0xf0d697,light:0xffedc4,kind:'temple'},
 {name:'OLYMPUS ETERNAL',region:'THE LAST OATH',sky:0x282a42,fog:0x595c80,ground:0x494858,stone:0xb6abb2,accent:0xffd176,light:0xffe6b0,kind:'god'}
];
export function setup(canvas){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x43343a);scene.fog=new THREE.FogExp2(0x594342,.012);
 const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,180);camera.position.set(0,5,9);
 const hemi=new THREE.HemisphereLight(0xb7c6d6,0x36251e,1.9);scene.add(hemi);
 const sun=new THREE.DirectionalLight(0xffd7a0,3.15);sun.position.set(-7,13,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-24;sun.shadow.camera.right=24;sun.shadow.camera.top=24;sun.shadow.camera.bottom=-35;sun.shadow.bias=-.00025;scene.add(sun);
 const fill=new THREE.DirectionalLight(0x8a9abd,1.15);fill.position.set(8,7,-10);scene.add(fill);
 const group=new THREE.Group();scene.add(group);const hero=createHero();group.add(hero.root);
 return {renderer,scene,camera,hemi,sun,fill,group,hero};
}
function mat(color,rough=.78,metal=0){return new THREE.MeshStandardMaterial({color,roughness:rough,metalness:metal})}
function mesh(geometry,material,where,x=0,y=0,z=0){const o=new THREE.Mesh(geometry,material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;where.add(o);return o}
export function createHero(){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const armor=mat(0x282b30,.43,.52),edge=mat(0x8c7555,.35,.74),leather=mat(0x4b2927,.9),skin=mat(0x9d6c52,.9),dark=mat(0x18191d,.42,.35),red=mat(0x8d292a,.66),gold=mat(0xb3975c,.3,.7);
 mesh(new THREE.CylinderGeometry(.3,.33,.27,8),armor,body,0,1.04,0);mesh(new THREE.CylinderGeometry(.26,.36,.48,8),armor,body,0,1.42,0);
 const chest=mesh(new THREE.SphereGeometry(1,12,10),armor,body,0,1.58,0);chest.scale.set(.47,.34,.27);
 mesh(new THREE.BoxGeometry(.78,.1,.37),edge,body,0,1.72,.01);mesh(new THREE.BoxGeometry(.12,.43,.33),gold,body,0,1.48,.266);
 for(const side of [-1,1]){const pa=mesh(new THREE.SphereGeometry(.18,10,8),edge,body,side*.38,1.71,0);pa.scale.set(1,.72,1.05);mesh(new THREE.BoxGeometry(.1,.37,.34),leather,body,side*.25,1.17,0);const thigh=mesh(new THREE.CapsuleGeometry(.115,.35,4,7),dark,body,side*.17,.76,0);thigh.rotation.z=side*-.04;mesh(new THREE.BoxGeometry(.28,.12,.43),edge,body,side*.17,.43,.02);}
 const head=mesh(new THREE.SphereGeometry(.205,12,10),skin,body,0,2.0,.01);head.scale.set(.87,1.05,.8);mesh(new THREE.BoxGeometry(.36,.17,.32),dark,body,0,2.13,0);mesh(new THREE.BoxGeometry(.38,.08,.31),leather,body,0,1.84,.03);
 const hair=mesh(new THREE.SphereGeometry(.22,10,8),mat(0x211a19),body,0,2.15,-.02);hair.scale.set(1,.68,.88);mesh(new THREE.BoxGeometry(.07,.39,.08),mat(0x271c1b),body,.12,2.29,-.08).rotation.z=-.12;
 const cape=mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(-.2,0),new THREE.Vector2(.2,0),new THREE.Vector2(.46,-1.18),new THREE.Vector2(-.42,-1.26)])),red,body,0,1.72,-.2);cape.material.side=THREE.DoubleSide;cape.rotation.x=.08;
 const arms=[];for(const s of [-1,1]){const pivot=new THREE.Group();pivot.position.set(s*.47,1.68,0);body.add(pivot);mesh(new THREE.CapsuleGeometry(.105,.3,4,7),skin,pivot,0,-.25,0);mesh(new THREE.BoxGeometry(.25,.19,.25),edge,pivot,0,-.13,0);mesh(new THREE.CapsuleGeometry(.09,.22,4,7),leather,pivot,0,-.53,0);arms.push(pivot)}
 const blade=new THREE.Group();root.add(blade);mesh(new THREE.BoxGeometry(.075,.72,.045),edge,blade,0,.36,.08);const tip=mesh(new THREE.ConeGeometry(.055,.22,4),edge,blade,0,.83,.08);tip.rotation.z=0;mesh(new THREE.BoxGeometry(.36,.07,.11),gold,blade,0,.1,.08);mesh(new THREE.CylinderGeometry(.045,.05,.24,8),leather,blade,0,-.04,.08);blade.position.set(.59,1.16,.13);blade.rotation.z=-.5;
 const shadow=mesh(new THREE.CircleGeometry(.52,24),new THREE.MeshBasicMaterial({color:0x0b0a0b,transparent:true,opacity:.35,depthWrite:false}),root,0,.015,0);shadow.rotation.x=-Math.PI/2;shadow.castShadow=false;
 return {root,body,arms,blade,cape,shadow,hitFlash:0};
}
export function createEnemy(type,boss=false){
 const root=new THREE.Group(),core=new THREE.Group();root.add(core);const stone=mat(boss?0x49444b:type==='beast'?0x695045:type==='flying'?0x424353:type==='fire'?0x542e29:type==='ice'?0x607c8b:type==='skeleton'?0xaaa28c:0x39343c,.68,.2),armor=mat(0x26252a,.48,.45),red=mat(0xb94836,.45,.35),bone=mat(0xd6c9a9,.8),eye=mat(type==='fire'?0xff5e2b:type==='ice'?0x76dbff:0xf06440,.3,.15);
 const scale=boss?1.85:type==='stone'?1.38:type==='beast'?1.15:.92;core.scale.setScalar(scale);
 const torso=mesh(new THREE.CapsuleGeometry(.34,.53,4,8),stone,core,0,1.12,0);torso.scale.set(1,.92,.77);mesh(new THREE.SphereGeometry(.35,10,8),stone,core,0,1.82,-.02);
 for(const s of [-1,1]){mesh(new THREE.SphereGeometry(.2,8,6),armor,core,s*.36,1.48,0).scale.set(1,.8,1);mesh(new THREE.CapsuleGeometry(.1,.48,4,6),stone,core,s*.44,1.05,0).rotation.z=-s*.22;mesh(new THREE.CapsuleGeometry(.115,.47,4,6),stone,core,s*.17,.45,0);mesh(new THREE.BoxGeometry(.27,.13,.38),armor,core,s*.17,.15,.04);mesh(new THREE.SphereGeometry(.06,8,6),eye,core,s*.105,1.84,.26)}
 mesh(new THREE.BoxGeometry(.62,.13,.4),armor,core,0,1.45,.22);for(let i=-1;i<=1;i++)mesh(new THREE.BoxGeometry(.11,.22,.08),red,core,i*.18,1.44,.43);
 if(type==='skeleton'){for(let i=0;i<4;i++)mesh(new THREE.BoxGeometry(.4,.045,.13),bone,core,0,1.15-i*.13,.2);mesh(new THREE.BoxGeometry(.33,.065,.12),bone,core,0,.77,.17)}
 if(type==='stone'||boss){for(let i=0;i<3;i++){const spike=mesh(new THREE.ConeGeometry(.12,.42,5),stone,core,(i-1)*.24,2.1,-.03);spike.rotation.z=(i-1)*-.25}}
 if(type==='flying'){const wingMat=mat(0x35333f,.76);for(const s of [-1,1]){const w=mesh(new THREE.ConeGeometry(.35,.95,4),wingMat,core,s*.5,1.32,-.02);w.rotation.z=s*-.65;w.rotation.x=Math.PI/2}}
 if(type==='fire'||type==='ice'){const aura=mesh(new THREE.SphereGeometry(.74,12,10),new THREE.MeshBasicMaterial({color:type==='fire'?0xff5522:0x6ddaff,transparent:true,opacity:.14}),core,0,1.15,0);aura.scale.set(.75,1.35,.75)}
 const blade=new THREE.Group();core.add(blade);mesh(new THREE.BoxGeometry(.07,.7,.055),red,blade,0,.4,.1);mesh(new THREE.ConeGeometry(.065,.2,4),red,blade,0,.84,.1);mesh(new THREE.BoxGeometry(.32,.08,.1),armor,blade,0,.1,.1);blade.position.set(.55,1.2,.15);blade.rotation.z=-.6;
 return {root,core,blade,type,boss,health:boss?boss?210:130:type==='stone'?75:type==='beast'?64:44,maxHealth:boss?210:type==='stone'?75:type==='beast'?64:44,attack:0,stun:0,phase:1,dead:false,seed:Math.random()*8};
}
export function buildLevel(world,index){
 const c=chapters[index],g=world.group;world.scene.background.setHex(c.sky);world.scene.fog.color.setHex(c.fog);world.scene.fog.density=c.kind==='cave'||c.kind==='god'?.018:.011;world.hemi.color.setHex(c.light);world.hemi.groundColor.setHex(c.ground);world.sun.color.setHex(c.light);world.fill.color.setHex(c.accent);world.sun.intensity=c.kind==='cave'?.8:3.15;world.renderer.toneMappingExposure=c.kind==='cave'?.95:1.08;
 const ground=mesh(new THREE.PlaneGeometry(34,150),mat(c.ground,.95),g,0,-.13,-34);ground.rotation.x=-Math.PI/2;ground.castShadow=false;
 const path=mesh(new THREE.PlaneGeometry(10,145),mat(c.stone,.92),g,0,-.045,-34);path.rotation.x=-Math.PI/2;path.castShadow=false;
 // Broken flagstones and a winding procession down the center.
 const rng=(n)=>{const x=Math.sin(n*127.1+index*93.7)*43758.5453;return x-Math.floor(x)};
 for(let i=0;i<80;i++){const z=-4-rng(i+3)*69,x=(rng(i+83)-.5)*9;const slab=mesh(new THREE.BoxGeometry(.7+rng(i+44)*1.8,.1,.6+rng(i+12)*1.5),mat(i%3?c.stone:c.ground,.88),g,x,-.035,z);slab.rotation.y=(rng(i+33)-.5)*.3;slab.castShadow=false;}
 const pillarMat=mat(c.stone,.72),capMat=mat(c.accent,.48,.15);
 for(let side of [-1,1])for(let i=0;i<8;i++){const z=-2-i*9.1-(i%2)*.7,x=side*(8.5+(i%3)*1.3);const broken=(i+index)%4===1;const h=broken?2.4+ rng(i+17)*1.7:4.5+rng(i+24)*1.8;const p=mesh(new THREE.CylinderGeometry(.42,.56,h,8),pillarMat,g,x,h/2-.08,z);p.rotation.z=(rng(i+1)-.5)*.07;mesh(new THREE.CylinderGeometry(.61,.58,.24,8),capMat,g,x,h-.1,z);mesh(new THREE.CylinderGeometry(.64,.64,.18,8),pillarMat,g,x,.05,z);
  if((i+index)%3===0){const arch=new THREE.Group();g.add(arch);const left=mesh(new THREE.BoxGeometry(.28,3.2,.3),pillarMat,arch,-1.65,1.55,0);const right=mesh(new THREE.BoxGeometry(.28,3.2,.3),pillarMat,arch,1.65,1.55,0);const beam=mesh(new THREE.BoxGeometry(3.7,.3,.35),pillarMat,arch,0,3.1,0);arch.position.set(x,0,z);arch.rotation.y=(rng(i+65)-.5)*.12;}
 }
 // Environment silhouettes: cliff ridges, cypress, dunes, ice, obsidian, or scorched ruins.
 for(let s of [-1,1])for(let i=0;i<15;i++){const z=-4-rng(200+i)*74,x=s*(13+rng(120+i)*10),h=2.5+rng(60+i)*6;let color=c.stone;let geo;
  if(c.kind==='jungle'){geo=new THREE.ConeGeometry(.8+rng(i)*.8,h,7);color=i%2?0x263f34:0x38513b}else if(c.kind==='snow'){geo=new THREE.ConeGeometry(1.8,h,6);color=i%2?0x657785:0x879297}else if(c.kind==='desert'){geo=new THREE.ConeGeometry(2.5,h*.55,6);color=0x98704d}else if(c.kind==='cave'||c.kind==='god'){geo=new THREE.ConeGeometry(1.4,h,5);color=i%2?0x333244:0x474456}else{geo=new THREE.ConeGeometry(1.9,h,5);color=i%2?c.ground:c.stone}
  const rock=mesh(geo,mat(color,.96),g,x,h*.42-1,z);rock.rotation.z=(rng(i+30)-.5)*.3;rock.rotation.x=(rng(i+35)-.5)*.2;rock.castShadow=false;
  if(c.kind==='jungle'){const trunk=mesh(new THREE.CylinderGeometry(.14,.27,2.3,6),mat(0x4f4230),g,x,1,z);trunk.rotation.z=(rng(i+33)-.5)*.12;for(let k=0;k<4;k++){const leaf=mesh(new THREE.ConeGeometry(.55,2.4,5),mat(k%2?0x395641:0x4c6747),g,x,2.5+k*.55,z);leaf.rotation.z=(k-1.5)*.45;}}
  if(c.kind==='fire'){const ember=mesh(new THREE.SphereGeometry(.12+rng(i)*.18,6,5),new THREE.MeshBasicMaterial({color:i%2?0xff4b27:0xffa33e}),g,x,1+rng(i+9)*2,z);ember.userData.floating=true;}
 }
 // Altar, rune plate and the sealed gate at the end of each playable stretch.
 const seal=mesh(new THREE.CylinderGeometry(1.18,1.3,.18,8),mat(c.accent,.37,.48),g,0,.07,-42);seal.rotation.y=.2;const rune=mesh(new THREE.TorusGeometry(.73,.035,8,32),new THREE.MeshStandardMaterial({color:c.light,emissive:c.accent,emissiveIntensity:1.5}),g,0,.2,-42);rune.rotation.x=Math.PI/2;
 for(let a=0;a<4;a++){const glyph=mesh(new THREE.BoxGeometry(.12,.12,.12),new THREE.MeshBasicMaterial({color:c.light}),g,Math.sin(a*Math.PI/2)*.9,.25,-42+Math.cos(a*Math.PI/2)*.9);glyph.rotation.y=a}
 const gate=new THREE.Group();g.add(gate);for(let s=-1;s<=1;s+=2){mesh(new THREE.BoxGeometry(.46,6,.55),pillarMat,gate,s*4.4,3,-69);mesh(new THREE.CylinderGeometry(.31,.4,5.8,8),capMat,gate,s*4.4,3,-69)}mesh(new THREE.BoxGeometry(9.2,.5,.7),pillarMat,gate,0,5.9,-69);for(let i=-3;i<=3;i++)mesh(new THREE.BoxGeometry(.2,5.4,.32),capMat,gate,i*1.2,2.9,-69);
 const goal=mesh(new THREE.TorusGeometry(1.8,.12,8,32),new THREE.MeshStandardMaterial({color:c.light,emissive:c.accent,emissiveIntensity:2}),g,0,2.2,-69);goal.rotation.y=0;
 const fireMat=new THREE.MeshBasicMaterial({color:c.accent});for(let s of [-1,1])for(let i=0;i<3;i++){const flame=mesh(new THREE.ConeGeometry(.22,.8,6),fireMat,g,s*(5.8+i*.45),.42,-8-i*19);flame.userData.flame=true;}
 const crystals=[];for(let i=0;i<8;i++){const crystal=mesh(new THREE.OctahedronGeometry(.18+rng(i)*.2),new THREE.MeshStandardMaterial({color:c.light,emissive:c.accent,emissiveIntensity:1.1,metalness:.3,roughness:.3}),g,(rng(i+31)-.5)*7,.45,-7-rng(i+51)*58);crystal.rotation.set(rng(i+61),rng(i+71),rng(i+81));crystal.userData.relic=true;crystals.push(crystal)}
 return {theme:c,seal,rune,gate,goal,crystals,decor:g.children.slice()};
}
export function clearLevel(world){while(world.group.children.length>1){const o=world.group.children[1];world.group.remove(o);if(o.geometry)o.geometry.dispose();} }
export function effects(world){return {items:[]}}
export function burst(world,position,color=0xffc879,count=12){const group=new THREE.Group();world.group.add(group);for(let i=0;i<count;i++){const p=mesh(new THREE.IcosahedronGeometry(.045+Math.random()*.07,0),new THREE.MeshBasicMaterial({color,transparent:true}),group,0,0,0);p.userData.v=new THREE.Vector3((Math.random()-.5)*5,Math.random()*5,(Math.random()-.5)*5)}return {group,life:.65,max:.65}}
export function updateBurst(b,dt){b.life-=dt;for(const p of b.group.children){p.position.addScaledVector(p.userData.v,dt);p.userData.v.y-=9*dt;p.scale.multiplyScalar(1-dt*1.8);p.material.opacity=Math.max(0,b.life/b.max)}if(b.life<=0){b.group.parent?.remove(b.group);return false}return true}
