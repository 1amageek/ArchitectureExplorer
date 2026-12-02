/* Exercise the real Map controller/projection with a measured SVG host double. */
'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
require('../Sources/ArchitectureGraph/Resources/c4-layout.js');
require('../Sources/ArchitectureGraph/Resources/c4-objects.js');
class SVGHost {
 constructor(tag){this.tag=tag;this.attrs={};this.dataset={};this.children=[];this.style={};this.listeners=new Map();this.firstChild={data:''};this.clientWidth=800;this.clientHeight=600;const classes=new Set();this.classList={toggle(value,on){if(on)classes.add(value);else classes.delete(value);},add(value){classes.add(value);},remove(value){classes.delete(value);},contains(value){return classes.has(value);}};}
 set textContent(value){this.firstChild.data=String(value);this.children=[];}
 get textContent(){return this.firstChild.data;}
 setAttribute(key,value){this.attrs[key]=String(value);if(key.startsWith('data-'))this.dataset[key.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=String(value);}
 removeAttribute(key){delete this.attrs[key];}
 append(...items){for(const item of items){item.parent=this;this.children.push(item);}}
 replaceChildren(...items){this.children=[];this.append(...items);}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(child=>child!==this);}
 querySelector(tag){for(const child of this.children){if(child.tag===tag)return child;const nested=child.querySelector(tag);if(nested)return nested;}return null;}
 addEventListener(type,callback){if(!this.listeners.has(type))this.listeners.set(type,[]);this.listeners.get(type).push(callback);}
 fire(type,extra={}){let stopped=false;const event={target:this,preventDefault(){},stopPropagation(){stopped=true;},...extra};for(const callback of this.listeners.get(type)||[])callback(event);return stopped;}
 getTotalLength(){return 1;}
 getComputedTextLength(){return this.textContent.length*6;}
 getBBox(){return this.tag==='text'?{x:-this.getComputedTextLength()/2,y:-10,width:this.getComputedTextLength(),height:14}:{x:-20,y:-60,width:40,height:60};}
 cloneNode(){const copy=new SVGHost(this.tag);copy.attrs={...this.attrs};return copy;}
 getBoundingClientRect(){return {left:0,top:0,width:800,height:600};}
 matches(){return false;}
}
function setup(relations=false,extraRoutes=false){
 const context={performance,document:{createElementNS:(_,tag)=>new SVGHost(tag)},AbortController,matchMedia:()=>({matches:false,addEventListener(){}}),ResizeObserver:class{observe(){}disconnect(){}},requestAnimationFrame:()=>0,cancelAnimationFrame(){},C4Layout,C4Objects:{...C4Objects,renderSymbols(){}}};
 vm.createContext(context);
 const assets=path.join(__dirname,'../Sources/ArchitectureGraph/Resources');
 for(const file of ['three-c4.min.js','c4-map.js'])vm.runInContext(fs.readFileSync(path.join(assets,file),'utf8'),context);
 const host=new SVGHost('host'),calls=[];
 const node={id:'app',kind:'application',name:'Application',attributes:{'context.areas':[{id:'domain',name:'Domain'}]}};
 const nodes=relations?[node,{id:'store',kind:'dataStore',name:'Store'}]:[node];
 const edges=relations?[{id:'writes',source:'app',target:'store',kind:'dependsOn'}]:[];
 if(extraRoutes){
  nodes.push({id:'actor',kind:'person',name:'Actor'},{id:'service',kind:'softwareSystem',name:'Service'});
  edges.push(
   {id:'starts',source:'actor',target:'app',kind:'dependsOn',attributes:{'context.operation':'Starts job'}},
   {id:'reads',source:'service',target:'store',kind:'dependsOn'});
 }
 const map=new context.C4Map(host,{nodes,edges},{menu:(...args)=>calls.push(args),zoom(){},node(){throw Error('Opening options must not activate selection');},edge(){},expand(){},clear(){}});
 const descendants=element=>[element,...element.children.flatMap(descendants)];
 return {map,calls,all:()=>descendants(host)};
}
test('Map report access stays in object and caption context menus without standalone report controls',()=>{
 const {map,calls,all}=setup();const camera=[map.cx,map.cy,map.scale];
 const object=map.targets.get('app');
 object.fire('contextmenu',{clientX:120,clientY:80});
 assert.equal(calls.length,1);assert.equal(calls[0][0],object);assert.equal(calls[0][1].id,'app');
 assert.equal(calls[0][2].x,120);assert.equal(calls[0][2].y,80);
 object.fire('keydown',{key:'F10',shiftKey:true});assert.equal(calls.length,2);
 const caption=all().find(el=>el.dataset.owner==='app');
 caption.fire('contextmenu',{clientX:150,clientY:90});
 assert.equal(calls.length,3);assert.equal(calls[2][0],caption);assert.equal(calls[2][1].id,'app');
 assert.ok(!all().some(el=>(el.attrs.class||'').includes('c4-report')));
 assert.ok(!all().some(el=>/^Reports?$/.test(el.textContent)));
 assert.deepEqual([map.cx,map.cy,map.scale],camera);map.dispose();
});
test('the arrow is attached to the single visible and selectable route',()=>{
 const {map}=setup(true);
 const edge=map.targets.get('writes');
 const lines=edge.children.filter(child=>child.tag==='path'&&child.attrs.class==='c4-line');
 assert.deepEqual(lines,[edge.route]);
 assert.equal(edge.route.attrs['marker-end'],'url(#c4-arrow)');
 assert.equal(edge.children.find(child=>child.attrs.class==='c4-hit').attrs.d,edge.route.attrs.d);
 assert.equal(map.svg.querySelector('marker').attrs.refX,'10');
 map.dispose();
});

test('Map selection shows the direction of incident routes and preserves the original camera and IDs',()=>{
 const {map,all}=setup(true,true);
 const camera=[map.cx,map.cy,map.scale];
 const target=id=>map.targets.get(id);
 const has=(id,name)=>target(id).classList.contains(name);
 map.select('app');
 assert.ok(has('writes','c4-direct')&&!has('writes','c4-incoming'));
 assert.ok(has('starts','c4-direct')&&has('starts','c4-incoming'));
 assert.ok(has('reads','c4-faded'));
 assert.ok(has('store','c4-connected')&&has('actor','c4-connected'));
 assert.ok(!has('service','c4-connected'));
 map.select('starts');
 assert.ok(has('starts','selected')&&!has('starts','c4-faded'));
 assert.equal(target('starts').attrs['aria-label'],'Actor → Application · Starts job');
 assert.equal(all().find(el=>el.dataset.owner==='starts').textContent,'Actor → Application · Starts job');
 assert.ok(has('writes','c4-faded')&&has('reads','c4-faded'));
 assert.ok(has('actor','c4-selected-endpoint')&&has('app','c4-selected-endpoint'));
 map.select(null);
 assert.ok(!has('writes','c4-faded')&&!has('starts','selected')&&!has('actor','c4-selected-endpoint'));
 assert.deepEqual([map.cx,map.cy,map.scale],camera);
 map.dispose();
});
