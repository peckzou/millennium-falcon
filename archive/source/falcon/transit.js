import * as T from 'three'

// A depth-distributed volume of pairs of stars. The second vertex follows
// its own star, with a variable z offset. No accumulation or blur pass.
export function passage(sky){
 const cloud=new T.Group()
 const vertices=[],seeds=[]
 let seed=79991
 function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
 for(let i=0;i<3100;i++){
  const phi=random()*Math.PI*2,r=.015+random()**1.54*.973,y=random(),q=random()
  for(let end of [0,1]){
   vertices.push(Math.cos(phi)*r,Math.sin(phi)*r,y)
   seeds.push(q,end)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('trail',new T.Float32BufferAttribute(seeds,2))
 const uniforms={phase:{value:0},strength:{value:0}}
 const stars=new T.LineSegments(g,new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`
  attribute vec2 trail;uniform float phase,strength;varying vec4 tint;
  void main(){
   float index=trail.x;
   float d=1.-fract(position.z+phase*(.7+index*.86));
   float span=.01+strength*(.12+.34*index);
   float z=.031+d+span*trail.y;
   float alpha=strength*(.35+index*.75)*(1.-.88*trail.y)*smoothstep(.0,.04,d)*smoothstep(.0,.15,1.-d);
   tint=vec4(mix(vec3(.06,.35,.95),vec3(.87,1.,1.),index),alpha);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(230.*position.xy,-z*284.,1.);
  }`,
  fragmentShader:'varying vec4 tint;void main(){gl_FragColor=tint;}'
 }))
 stars.frustumCulled=false
 cloud.add(stars)
 const backdrop=new T.Mesh(new T.PlaneGeometry(1900,1320),new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,
  vertexShader:'varying vec2 st;void main(){st=position.xy/434.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float phase,strength;varying vec2 st;
   void main(){
    float dist=length(st),angle=atan(st.y,st.x);
    float r=dist+.027*sin(9.*angle+phase)+.019*sin(13.*angle-2.*phase);
    float ring=exp(-abs(r-.432)*5.);
    float light=ring*(.54+.36*cos(angle*33.+r*5.+phase)+.1*cos(angle*80.-phase));
    gl_FragColor=vec4(vec3(.002,.009,.036)+vec3(.012,.12,.32)*light,strength*.975);
   }`
 }))
 backdrop.position.z=-563;backdrop.renderOrder=8;stars.renderOrder=9
 cloud.add(backdrop);sky.add(cloud);cloud.visible=false
 return {cloud,show(time,camera){
  cloud.visible=time>0;cloud.quaternion.copy(camera.quaternion)
  uniforms.strength.value=T.MathUtils.smoothstep(time,.12,1.53)*(1-T.MathUtils.smoothstep(time,3.43,4.51))
  uniforms.phase.value=.095*time+Math.max(0,time-1.06)*.783
 }}
}
