import React, { useEffect, useRef } from 'react'
import { MotionValue } from 'framer-motion'
import { prefersReducedMotion } from '../lib/scroll'

/**
 * About hero backdrop, drawn entirely in code (raw WebGL, no 3D library, no downloads):
 * a cloud of light particles over a mountain plain; scrolling pulls the camera back,
 * gathers the cloud into a core and turns on the beam above the small figure.
 */
const BG = `
precision highp float;
uniform vec2 u_res; uniform float u_t; uniform float u_p;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*noise(p); p=p*2.03+7.1; a*=.5; } return s; }
float cap(vec2 p, vec2 a, vec2 b, float r){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-r; }
float ridge(float x, float seed){ float d=smoothstep(.22,1.5,abs(x)); return d*(.16+.86*fbm(vec2(x*1.5+seed,seed)))+d*.05*noise(vec2(x*14.,seed)); }
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*u_res)/u_res.y;
  float on=smoothstep(.08,.42,u_p);
  float z=mix(.72,2.15,u_p);
  float hz=mix(-.40,-.13,smoothstep(0.,.8,u_p));
  vec2 q=vec2(uv.x,uv.y-hz)*z;
  vec3 tint=vec3(.70,.62,.98);
  vec3 col=vec3(.012,.008,.024);
  col+=tint*.045*fbm(uv*2.2+vec2(u_t*.012,0.))*smoothstep(-.1,.6,q.y);
  // beam
  float ax=abs(q.x);
  float beam=exp(-ax*mix(9.,15.,u_p))*.55+exp(-ax*46.)*.8;
  beam*=smoothstep(-.05,.02,q.y)*(1.-smoothstep(.7,1.75,q.y)*.55)*on;
  beam*=.86+.14*noise(vec2(q.x*30.,q.y*3.-u_t*.5));
  col+=mix(tint,vec3(1.),.45)*beam*.62;
  // two mountain layers
  for(int i=0;i<2;i++){
    float k=float(i);
    float m=ridge(q.x*(1.25-k*.35),3.7+k*9.)*(.78-k*.30);
    float inside=smoothstep(.006,-.006,q.y-m)*step(-.02,q.y);
    float rock=fbm(vec2(q.x*7.+k*4.,(q.y-m)*9.+q.x*3.));
    float lit=(.10+.95*on*exp(-ax*1.25))*(.16+2.1*rock*rock);
    col=mix(col,tint*lit*(.75-.2*k)+vec3(.008,.005,.016),inside);
  }
  // plain
  if(q.y<0.02){
    float g=smoothstep(.02,-.01,q.y);
    float depth=1./(.10-q.y);
    vec2 gp=vec2(q.x*depth*1.4,depth*2.2);
    float tex=fbm(gp*1.3)*.7+noise(gp*7.)*.3;
    float glow=exp(-(q.x*q.x*2.6+(q.y+.06)*(q.y+.06)*22.));
    vec3 gc=tint*(glow*mix(.22,.98,on)*(.42+.75*tex)+.018);
    gc=mix(gc,vec3(glow),.22*glow);
    col=mix(col,gc,g);
  }
  // mist at the horizon
  col+=tint*.20*on*exp(-abs(q.y-.015)*26.)*exp(-ax*1.4)*(.5+fbm(vec2(q.x*3.-u_t*.04,q.y*8.)));
  // figure
  vec2 f=(q-vec2(0.,-.055))/.17;
  float body=min(length(f-vec2(0.,.86))-.115, cap(f,vec2(0.,.66),vec2(0.,.42),.135));
  body=min(body,min(cap(f,vec2(-.07,.40),vec2(-.09,.04),.062),cap(f,vec2(.07,.40),vec2(.09,.04),.062)));
  body=min(body,min(cap(f,vec2(-.16,.66),vec2(-.21,.34),.05),cap(f,vec2(.16,.66),vec2(.21,.34),.05)));
  float fig=smoothstep(.02,-.02,body)*on;
  float rim=smoothstep(-.09,.0,body);
  col=mix(col,mix(vec3(.03,.02,.06),vec3(.92,.88,1.),rim*.85*smoothstep(.0,.9,f.y)+.08),fig);
  float vg=1.-.55*dot(uv*vec2(.62,.95),uv*vec2(.62,.95));
  col*=vg;
  col+=(hash(gl_FragCoord.xy+fract(u_t))-.5)*.016;
  gl_FragColor=vec4(col,1.);
}`

const PV = `
attribute vec4 a; uniform vec2 u_res; uniform float u_t; uniform float u_p; varying float v_a;
void main(){
  float gather=smoothstep(0.,.62,u_p);
  float z=mix(.72,2.15,u_p);
  float hz=mix(-.40,-.13,smoothstep(0.,.8,u_p));
  float th=a.x*6.2832+u_t*(.05+.16*a.w)*(1.+gather), ph=acos(2.*a.y-1.);
  float r=mix(.22+.26*pow(a.z,2.),.10+.075*a.z,gather);
  vec3 p=vec3(sin(ph)*cos(th),cos(ph),sin(ph)*sin(th))*r;
  float s=mix(1.,.34,gather);
  p+=s*.13*vec3(sin(p.y*9.+u_t*.5+a.w*4.),sin(p.z*8.+u_t*.42),sin(p.x*9.-u_t*.46));
  p+=s*.06*vec3(sin(p.z*19.-u_t*.6),cos(p.x*17.+u_t*.5),0.);
  float stray=step(.93,a.w); p*=1.+stray*(1.1+a.z*1.6);
  p.y+=mix(.52,.56,gather);
  vec2 pos=vec2(p.x,p.y)/z+vec2(0.,hz);
  gl_Position=vec4(pos.x*2.*u_res.y/u_res.x,pos.y*2.,0.,1.);
  float near=1.+p.z*1.6;
  gl_PointSize=max(1.,(1.25+4.6*pow(a.z,9.)+a.w*1.3)*near*u_res.y/700./mix(.85,1.5,u_p));
  v_a=(.40+.6*pow(a.z,4.))*clamp(near,.25,1.5)*mix(.72,1.,gather);
}`
const PF = `
precision mediump float; varying float v_a;
void main(){ float d=length(gl_PointCoord-.5); float m=smoothstep(.5,.12,d); gl_FragColor=vec4(vec3(.90,.86,1.)*m*v_a,1.); }`

export const AboutScene: React.FC<{ progress: MotionValue<number> }> = ({ progress }) => {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const gl = canvas?.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
    if (!canvas || !gl) return

    const program = (vs: string, fs: string) => {
      const p = gl.createProgram()!
      ;[
        [gl.VERTEX_SHADER, vs],
        [gl.FRAGMENT_SHADER, fs],
      ].forEach(([type, src]) => {
        const s = gl.createShader(type as number)!
        gl.shaderSource(s, src as string)
        gl.compileShader(s)
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s))
        gl.attachShader(p, s)
      })
      gl.linkProgram(p)
      return p
    }
    const bg = program('attribute vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }', BG)
    const pt = program(PV, PF)

    const quad = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, quad)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const COUNT = window.innerWidth < 768 ? 2600 : 6500
    const seeds = new Float32Array(COUNT * 4).map(() => Math.random())
    const pts = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, pts)
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW)

    const loc = (p: WebGLProgram) => ({
      a: gl.getAttribLocation(p, 'a'),
      res: gl.getUniformLocation(p, 'u_res'),
      t: gl.getUniformLocation(p, 'u_t'),
      p: gl.getUniformLocation(p, 'u_p'),
    })
    const lb = loc(bg)
    const lp = loc(pt)

    const resize = () => {
      // Soft, foggy image: rendering below native resolution is invisible but much cheaper
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      const k = Math.min(1, 1280 / Math.max(1, w))
      canvas.width = Math.max(1, Math.round(w * k))
      canvas.height = Math.max(1, Math.round(h * k))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    resize()

    let raf = 0
    let smooth = progress.get()
    const still = prefersReducedMotion()
    const pass = (p: WebGLProgram, l: ReturnType<typeof loc>, buf: WebGLBuffer | null, size: number, t: number) => {
      gl.useProgram(p)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      gl.enableVertexAttribArray(l.a)
      gl.vertexAttribPointer(l.a, size, gl.FLOAT, false, 0, 0)
      gl.uniform2f(l.res, canvas.width, canvas.height)
      gl.uniform1f(l.t, t)
      gl.uniform1f(l.p, smooth)
    }
    const draw = (now: number) => {
      smooth += (progress.get() - smooth) * 0.16
      const t = now / 1000
      gl.disable(gl.BLEND)
      pass(bg, lb, quad, 2, t)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      gl.enable(gl.BLEND)
      gl.blendFunc(gl.ONE, gl.ONE)
      pass(pt, lp, pts, 4, t)
      gl.drawArrays(gl.POINTS, 0, COUNT)
      raf = still ? 0 : requestAnimationFrame(draw)
    }
    // Only runs while on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      raf = e.isIntersecting ? requestAnimationFrame(draw) : 0
    })
    io.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
    }
  }, [progress])

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />
}
