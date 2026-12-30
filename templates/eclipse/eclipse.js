(() => {
  const $ = selector => document.querySelector(selector)
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const nav = $('#nav'), menu = $('#menu')
  function setMenu(open) {
    nav.classList.toggle('open',open)
    menu.setAttribute('aria-expanded',open)
  }
  menu.onclick = () => setMenu(!nav.classList.contains('open'))
  document.addEventListener('click',event => { if(!menu.contains(event.target)) setMenu(false) })
  document.addEventListener('keydown',event => { if(event.key==='Escape') setMenu(false) })

  const shots = [...document.querySelectorAll('.screen img')]
  const tabs = [...document.querySelectorAll('#slides button')]
  const captions = [
    'Keep Claude Code, Codex and shell sessions together in your project.',
    'Group the tools for each project in a space and start them together.',
    'Adjust colors, spacing and type with a live preview of your theme.',
    'Set a working folder, startup order and readiness check for each pane.'
  ]
  const dialog = $('#expanded'), pause = $('#pause')
  let index = 0, elapsed = 0, playing = !motion.matches, visible = true
  function show(i) {
    elapsed = 0
    index = (i+4)%4
    shots.forEach((shot,n) => {
      shot.hidden = n!==index
      tabs[n].setAttribute('aria-pressed', n===index)
    })
    $('#story').textContent = captions[index]
    $('#frame').textContent = '0'+(index+1)+' / 04'
    if (dialog.open) displayFull()
    $('#slides').style.setProperty('--progress', 0)
  }
  function play(yes) {
    playing = yes
    pause.setAttribute('aria-label',yes?'Pause slideshow':'Play slideshow')
    pause.querySelector('path').setAttribute('d',yes?'M8 6v12m8-12v12':'M7 5l11 7-11 7Z')
  }
  tabs.forEach((tab,i) => tab.onclick = () => { play(false); show(i) })
  play(playing)
  pause.onclick = () => play(!playing)
  function displayFull() {
    const image = dialog.querySelector('img')
    image.src = shots[index].src
    image.alt = shots[index].alt
  }
  document.querySelectorAll('[data-zoom]').forEach(btn => btn.onclick = () => {
    displayFull()
    dialog.showModal()
  })
  dialog.onclick = () => dialog.close()
  dialog.onkeydown = e => {
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')show(index+(e.key==='ArrowLeft'?-1:1))
  }
  const sky = $('.sky')
  const atmosphere = $('#atmosphere')
  const gl = atmosphere.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:true})
  let render = () => {}
  if(gl) {
    const program = gl.createProgram()
    function shader(kind, code) {
      const s = gl.createShader(kind)
      gl.shaderSource(s,code)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s))
      gl.attachShader(program,s)
    }
    shader(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}')
    shader(gl.FRAGMENT_SHADER, `
    precision highp float;
    uniform vec2 size;
    uniform float horizon;
    float random(vec2 p) {
      vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      a+=dot(a,a.yzx+33.33);
      return fract((a.x+a.y)*a.z);
    }
    float noise(vec2 p) {
      vec2 v=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(random(v),random(v+vec2(1,0)),f.x),
                 mix(random(v+vec2(0,1)),random(v+1.),f.x),f.y);
    }
    float clouds(vec2 p) {
      float t=0.,k=.5;
      for(int i=0;i<7;i++){
        t+=k*noise(p);
        p=mat2(1.72,1.19,-1.19,1.72)*p+12.5;
        k*=.52;
      }
      return t;
    }
    void main() {
      vec2 uv=gl_FragCoord.xy/size;
      float x=uv.x-.5;
      float y=uv.y+horizon-1.;
      float d=y+.51*x*x;
      float ax=abs(x);
      float grain=random(gl_FragCoord.xy);
      float neb=clouds(vec2(x*6.,y*9.+x*4.+2.));
      float mist=clouds(vec2(x*11.,d*48.+8.+x*3.)+neb*2.);
      float band=pow(neb*.63+mist*.55,2.);
      float air=max(0.,d)*(.86+.14*ax);
      vec3 night=vec3(.022,.022,.07);
      vec3 color=night+vec3(.10,.056,.28)*exp(-4.*air)*(.75+.9*band);
      color+=vec3(.33,.16,.59)*exp(-11.*air)*(.55+1.65*band);
      color+=vec3(.53,.14,.26)*exp(-26.*air)*(.91-.9*ax);
      color+=vec3(.64,.37,.15)*exp(-49.*air)*(1.13-ax*1.9);
      color+=vec3(.45,.28,.08)*exp(-10.*abs(x))*exp(-6.*air);
      float surface=clouds(vec2(x*19.,abs(d)*94.+8.)+neb*2.);
      vec3 planet=vec3(.019,.017,.052)+vec3(.15,.09,.28)*exp(9.*min(0.,d))
                *(.16+surface*surface*1.52);
      vec3 ridges=pow(max(0.,(surface+mist*.45-.34)),2.0)*vec3(.86,.34,.32);
      planet+=ridges*exp(20.*min(0.,d))*(1.-ax);
      planet+=vec3(.38,.13,.18)*exp(80.*min(0.,d))*(1.-ax);
      color=mix(planet,color,smoothstep(-.002,.0006,d));
      color+=vec3(.85,.61,.48)*exp(-380.*abs(d))*(1.-ax);
      color+=vec3(.5,.4,.35)*exp(-1200.*abs(d));
      color+=vec3(.96,.6,.34)*exp(-17.*abs(x)-50.*abs(y));
      color+=vec3(.86,.39,.19)*exp(-7.*abs(x)-180.*abs(y));
      color+=(grain-.5)*.024;
      gl_FragColor=vec4(color,1.);
    }`)
    gl.linkProgram(program)
    gl.useProgram(program)
    const buf=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,buf)
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
    const a=gl.getAttribLocation(program,'p')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0)
    render=(width,height,level) => {
      gl.viewport(0,0,width,height)
      gl.uniform2f(gl.getUniformLocation(program,'size'),width,height)
      gl.uniform1f(gl.getUniformLocation(program,'horizon'),level)
      gl.drawArrays(gl.TRIANGLES,0,3)
    }
  }
  const stars = $('#stars'), ctx = stars.getContext('2d')
  let width,height,horizon,ratio
  const points = Array.from({length:420},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28])
  const last = {time:performance.now()}
  function frame(t) {
    const dt = Math.min(100,t-last.time)
    last.time=t
    const sec = motion.matches ? 1 : t*.001
    if (playing && visible && !dialog.open) {
      elapsed+=dt
      if (elapsed>=8500)show(index+1)
      $('#slides').style.setProperty('--progress',elapsed/8500)
    }
    ctx.clearRect(0,0,width,height)
    for(const [rx,ry,mag,phase] of points) {
      const x=((rx+sec*.0008*mag)%1)*width, y=ry*horizon
      const s = .36+Math.pow(mag,6)*1.25
      ctx.globalAlpha=(.58+.27*Math.sin(phase+sec*(.5+mag)))*(.34+mag*.65)*(1-ry*.57)
      ctx.fillStyle=phase<2?'#f1e1ff':'#f7f3ff'
      ctx.beginPath();ctx.arc(x,y,s,0,Math.PI*2);ctx.fill()
      if(mag>.966) {
        ctx.fillRect(x-.35,y-4*s,.7,8*s)
        ctx.fillRect(x-3*s,y-.35,6*s,.7)
      }
    }
    for(let i=0;i<3;i++) {
      const phase = (sec+i*5)%15/2.3
      if (phase>1) continue
      const x=width*([.22,.92,.8][i]-.26*phase), y=horizon*(.09+i*.11+phase*.21)
      const trail=ctx.createLinearGradient(x,y,x+115,y-44)
      trail.addColorStop(0,'#fff7ee')
      trail.addColorStop(1,'#aaaaff00')
      ctx.globalAlpha=Math.sin(phase*Math.PI)*.8
      ctx.strokeStyle=trail;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+115,y-44);ctx.stroke()
    }
    ctx.globalAlpha=1
  }
  function size() {
    width=sky.clientWidth
    height=sky.clientHeight
    horizon=$('#showcase').getBoundingClientRect().top-sky.getBoundingClientRect().top-(width<600?36:46)
    ratio=Math.min(devicePixelRatio,1.5,2300/width)
    stars.width=atmosphere.width=Math.floor(width*ratio)
    stars.height=atmosphere.height=Math.floor(height*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    sky.querySelector('.radiance').style.top=horizon+'px'
    render(stars.width,stars.height,horizon/height)
    frame(performance.now())
  }
  let pending=0
  function tick(t) {
    pending=0
    if (!visible || (motion.matches && !playing)) return
    if(t-last.time>=32) frame(t)
    pending=requestAnimationFrame(tick)
  }
  function animate() { if(!pending) pending=requestAnimationFrame(tick) }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;animate()}).observe($('.intro'))
  motion.addEventListener('change',()=>{play(!motion.matches);animate()})
  pause.addEventListener('click',animate)
  new ResizeObserver(size).observe($('.intro'))
  size()
})()
