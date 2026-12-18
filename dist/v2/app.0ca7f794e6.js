(()=>{function dn(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function Qu(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Hs={duration:.5,overwrite:!1,delay:0},Tc,Ze,me,Di=1e8,ce=1/Di,pc=Math.PI*2,Tm=pc/4,Em=0,ju=Math.sqrt,Am=Math.cos,Rm=Math.sin,Ue=function(t){return typeof t=="string"},be=function(t){return typeof t=="function"},mn=function(t){return typeof t=="number"},za=function(t){return typeof t>"u"},tn=function(t){return typeof t=="object"},pi=function(t){return t!==!1},Ec=function(){return typeof window<"u"},Ia=function(t){return be(t)||Ue(t)},tf=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ti=Array.isArray,mc=/(?:-?\.?\d|\.)+/gi,Ac=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ps=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,oc=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Rc=/[+-]=-?[.\d]+/,ef=/[^,'"\[\]\s]+/gi,Cm=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Me,Qi,gc,Cc,yi={},Fa={},nf,sf=function(t){return(Fa=Vs(t,yi))&&ei},Ha=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},Br=function(t,e){return!e&&console.warn(t)},rf=function(t,e){return t&&(yi[t]=e)&&Fa&&(Fa[t]=e)||yi},kr=function(){return 0},Pm={suppressEvents:!0,isStart:!0,kill:!1},La={suppressEvents:!0,kill:!1},Im={suppressEvents:!0},Pc={},Un=[],_c={},af,fi={},lc={},Xu=30,Da=[],Ic="",Lc=function(t){var e=t[0],i,n;if(tn(e)||be(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Da.length;n--&&!Da[n].targetTest(e););i=Da[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new Uc(t[n],i)))||t.splice(n,1);return t},On=function(t){return t._gsap||Lc(Ni(t))[0]._gsap},Dc=function(t,e,i){return(i=t[e])&&be(i)?t[e]():za(i)&&t.getAttribute&&t.getAttribute(e)||i},oi=function(t,e){return(t=t.split(",")).forEach(e)||t},we=function(t){return Math.round(t*1e5)/1e5||0},Ce=function(t){return Math.round(t*1e7)/1e7||0},ms=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},Lm=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Ua=function(){var t=Un.length,e=Un.slice(0),i,n;for(_c={},Un.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Nc=function(t){return!!(t._initted||t._startAt||t.add)},of=function(t,e,i,n){Un.length&&!Ze&&Ua(),t.render(e,i,n||!!(Ze&&e<0&&Nc(t))),Un.length&&!Ze&&Ua()},lf=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(ef).length<2?e:Ue(t)?t.trim():t},cf=function(t){return t},Mi=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},Dm=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},Vs=function(t,e){for(var i in e)t[i]=e[i];return t},qu=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=tn(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},Oa=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},Fr=function(t){var e=t.parent||Me,i=t.keyframes?Dm(ti(t.keyframes)):Mi;if(pi(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},Nm=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},hf=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var a=t[n],o;if(r)for(o=e[r];a&&a[r]>o;)a=a._prev;return a?(e._next=a._next,a._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=a,e.parent=e._dp=t,e},Va=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,a=e._next;r?r._next=a:t[i]===e&&(t[i]=a),a?a._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},Bn=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},us=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},Fm=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},xc=function(t,e,i,n){return t._startAt&&(Ze?t._startAt.revert(La):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},Um=function s(t){return!t||t._ts&&s(t.parent)},Yu=function(t){return t._repeat?Gs(t._tTime,t=t.duration()+t._rDelay)*t:0},Gs=function(t,e){var i=Math.floor(t=Ce(t/e));return t&&i===t?i-1:i},Ba=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Ga=function(t){return t._end=Ce(t._start+(t._tDur/Math.abs(t._ts||t._rts||ce)||0))},Wa=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Ce(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ga(t),i._dirty||us(i,t)),t},uf=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=Ba(t.rawTime(),e),(!e._dur||Vr(0,e.totalDuration(),i)-e._tTime>ce)&&e.render(i,!0)),us(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-ce}},ji=function(t,e,i,n){return e.parent&&Bn(e),e._start=Ce((mn(i)?i:i||t!==Me?Li(t,i,e):t._time)+e._delay),e._end=Ce(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),hf(t,e,"_first","_last",t._sort?"_start":0),vc(e)||(t._recent=e),n||uf(t,e),t._ts<0&&Wa(t,t._tTime),t},ff=function(t,e){return(yi.ScrollTrigger||Ha("scrollTrigger",e))&&yi.ScrollTrigger.create(e,t)},df=function(t,e,i,n,r){if(kc(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!Ze&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&af!==di.frame)return Un.push(t),t._lazy=[r,n],1},Om=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},vc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},Bm=function(t,e,i,n){var r=t.ratio,a=e<0||!e&&(!t._start&&Om(t)&&!(!t._initted&&vc(t))||(t._ts<0||t._dp._ts<0)&&!vc(t))?0:1,o=t._rDelay,l=0,c,h,f;if(o&&t._repeat&&(l=Vr(0,t._tDur,e),h=Gs(l,o),t._yoyo&&h&1&&(a=1-a),h!==Gs(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||Ze||n||t._zTime===ce||!e&&t._zTime){if(!t._initted&&df(t,e,n,i,l))return;for(f=t._zTime,t._zTime=e||(i?ce:0),i||(i=e&&!f),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,c=t._pt;c;)c.r(a,c.d),c=c._next;e<0&&xc(t,e,i,!0),t._onUpdate&&!i&&vi(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&vi(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===a&&(a&&Bn(t,1),!i&&!Ze&&(vi(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},km=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},Ws=function(t,e,i,n){var r=t._repeat,a=Ce(e)||0,o=t._tTime/t._tDur;return o&&!n&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Ce(a*(r+1)+t._rDelay*r):a,o>0&&!n&&Wa(t,t._tTime=t._tDur*o),t.parent&&Ga(t),i||us(t.parent,t),t},Zu=function(t){return t instanceof Ye?us(t):Ws(t,t._dur)},zm={_start:0,endTime:kr,totalDuration:kr},Li=function s(t,e,i){var n=t.labels,r=t._recent||zm,a=t.duration()>=Di?r.endTime(!1):t._dur,o,l,c;return Ue(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",o=e.indexOf("="),l==="<"||l===">"?(o>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(o<0?r:i).totalDuration()/100:1)):o<0?(e in n||(n[e]=a),n[e]):(l=parseFloat(e.charAt(o-1)+e.substr(o+1)),c&&i&&(l=l/100*(ti(i)?i[0]:i).totalDuration()),o>1?s(t,e.substr(0,o-1),i)+l:a+l)):e==null?a:+e},Ur=function(t,e,i){var n=mn(e[1]),r=(n?2:1)+(t<2?0:1),a=e[r],o,l;if(n&&(a.duration=e[1]),a.parent=i,t){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=pi(l.vars.inherit)&&l.parent;a.immediateRender=pi(o.immediateRender),t<2?a.runBackwards=1:a.startAt=e[r-1]}return new Ee(e[0],a,e[r+1])},kn=function(t,e){return t||t===0?e(t):e},Vr=function(t,e,i){return i<t?t:i>e?e:i},$e=function(t,e){return!Ue(t)||!(e=Cm.exec(t))?"":e[1]},Hm=function(t,e,i){return kn(i,function(n){return Vr(t,e,n)})},yc=[].slice,pf=function(t,e){return t&&tn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&tn(t[0]))&&!t.nodeType&&t!==Qi},Vm=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return Ue(n)&&!e||pf(n,1)?(r=i).push.apply(r,Ni(n)):i.push(n)})||i},Ni=function(t,e,i){return me&&!e&&me.selector?me.selector(t):Ue(t)&&!i&&(gc||!Xs())?yc.call((e||Cc).querySelectorAll(t),0):ti(t)?Vm(t,i):pf(t)?yc.call(t,0):t?[t]:[]},Mc=function(t){return t=Ni(t)[0]||Br("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Ni(e,i.querySelectorAll?i:i===t?Br("Invalid scope")||Cc.createElement("div"):t)}},mf=function(t){return t.sort(function(){return .5-Math.random()})},gf=function(t){if(be(t))return t;var e=tn(t)?t:{each:t},i=fs(e.ease),n=e.from||0,r=parseFloat(e.base)||0,a={},o=n>0&&n<1,l=isNaN(n)||o,c=e.axis,h=n,f=n;return Ue(n)?h=f={center:.5,edges:.5,end:1}[n]||0:!o&&l&&(h=n[0],f=n[1]),function(u,d,p){var g=(p||e).length,m=a[g],_,y,b,v,S,T,x,M,E;if(!m){if(E=e.grid==="auto"?0:(e.grid||[1,Di])[1],!E){for(x=-Di;x<(x=p[E++].getBoundingClientRect().left)&&E<g;);E<g&&E--}for(m=a[g]=[],_=l?Math.min(E,g)*h-.5:n%E,y=E===Di?0:l?g*f/E-.5:n/E|0,x=0,M=Di,T=0;T<g;T++)b=T%E-_,v=y-(T/E|0),m[T]=S=c?Math.abs(c==="y"?v:b):ju(b*b+v*v),S>x&&(x=S),S<M&&(M=S);n==="random"&&mf(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(e.amount)||parseFloat(e.each)*(E>g?g-1:c?c==="y"?g/E:E:Math.max(E,g/E))||0)*(n==="edges"?-1:1),m.b=g<0?r-g:r,m.u=$e(e.amount||e.each)||0,i=i&&g<0?Tf(i):i}return g=(m[u]-m.min)/m.max||0,Ce(m.b+(i?i(g):g)*m.v)+m.u}},Sc=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=Ce(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(mn(i)?0:$e(i))}},_f=function(t,e){var i=ti(t),n,r;return!i&&tn(t)&&(n=i=t.radius||Di,t.values?(t=Ni(t.values),(r=!mn(t[0]))&&(n*=n)):t=Sc(t.increment)),kn(e,i?be(t)?function(a){return r=t(a),Math.abs(r-a)<=n?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),c=Di,h=0,f=t.length,u,d;f--;)r?(u=t[f].x-o,d=t[f].y-l,u=u*u+d*d):u=Math.abs(t[f]-o),u<c&&(c=u,h=f);return h=!n||c<=n?t[h]:a,r||h===a||mn(a)?h:h+$e(a)}:Sc(t))},xf=function(t,e,i,n){return kn(ti(t)?!e:i===!0?!!(i=0):!n,function(){return ti(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},Gm=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,a){return a(r)},n)}},Wm=function(t,e){return function(i){return t(parseFloat(i))+(e||$e(i))}},Xm=function(t,e,i){return yf(t,e,0,1,i)},vf=function(t,e,i){return kn(i,function(n){return t[~~e(n)]})},qm=function s(t,e,i){var n=e-t;return ti(t)?vf(t,s(0,t.length),e):kn(i,function(r){return(n+(r-t)%n)%n+t})},Ym=function s(t,e,i){var n=e-t,r=n*2;return ti(t)?vf(t,s(0,t.length-1),e):kn(i,function(a){return a=(r+(a-t)%r)%r||0,t+(a>n?r-a:a)})},qs=function(t){for(var e=0,i="",n,r,a,o;~(n=t.indexOf("random(",e));)a=t.indexOf(")",n),o=t.charAt(n+7)==="[",r=t.substr(n+7,a-n-7).match(o?ef:mc),i+=t.substr(e,n-e)+xf(o?r:+r[0],o?0:+r[1],+r[2]||1e-5),e=a+1;return i+t.substr(e,t.length-e)},yf=function(t,e,i,n,r){var a=e-t,o=n-i;return kn(r,function(l){return i+((l-t)/a*o||0)})},Zm=function s(t,e,i,n){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var a=Ue(t),o={},l,c,h,f,u;if(i===!0&&(n=1)&&(i=null),a)t={p:t},e={p:e};else if(ti(t)&&!ti(e)){for(h=[],f=t.length,u=f-2,c=1;c<f;c++)h.push(s(t[c-1],t[c]));f--,r=function(p){p*=f;var g=Math.min(u,~~p);return h[g](p-g)},i=e}else n||(t=Vs(ti(t)?[]:{},t));if(!h){for(l in e)Oc.call(o,t,l,"get",e[l]);r=function(p){return Vc(p,o)||(a?t.p:t)}}}return kn(i,r)},$u=function(t,e,i){var n=t.labels,r=Di,a,o,l;for(a in n)o=n[a]-e,o<0==!!i&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},vi=function(t,e,i){var n=t.vars,r=n[e],a=me,o=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&Un.length&&Ua(),o&&(me=o),h=l?r.apply(c,l):r.call(c),me=a,h},Dr=function(t){return Bn(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Ze),t.progress()<1&&vi(t,"onInterrupt"),t},zs,Mf=[],Sf=function(t){if(t)if(t=!t.name&&t.default||t,Ec()||t.headless){var e=t.name,i=be(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:kr,render:Vc,add:Oc,kill:hg,modifier:cg,rawVars:0},a={targetTest:0,get:0,getSetter:Xa,aliases:{},register:0};if(Xs(),t!==n){if(fi[e])return;Mi(n,Mi(Oa(t,r),a)),Vs(n.prototype,Vs(r,Oa(t,a))),fi[n.prop=e]=n,t.targetTest&&(Da.push(n),Pc[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}rf(e,n),t.register&&t.register(ei,n,li)}else Mf.push(t)},le=255,Nr={aqua:[0,le,le],lime:[0,le,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,le],navy:[0,0,128],white:[le,le,le],olive:[128,128,0],yellow:[le,le,0],orange:[le,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[le,0,0],pink:[le,192,203],cyan:[0,le,le],transparent:[le,le,le,0]},cc=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*le+.5|0},bf=function(t,e,i){var n=t?mn(t)?[t>>16,t>>8&le,t&le]:0:Nr.black,r,a,o,l,c,h,f,u,d,p;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Nr[t])n=Nr[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&le,n&le,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&le,t&le]}else if(t.substr(0,3)==="hsl"){if(n=p=t.match(mc),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,a=h<=.5?h*(c+1):h+c-h*c,r=h*2-a,n.length>3&&(n[3]*=1),n[0]=cc(l+1/3,r,a),n[1]=cc(l,r,a),n[2]=cc(l-1/3,r,a);else if(~t.indexOf("="))return n=t.match(Ac),i&&n.length<4&&(n[3]=1),n}else n=t.match(mc)||Nr.transparent;n=n.map(Number)}return e&&!p&&(r=n[0]/le,a=n[1]/le,o=n[2]/le,f=Math.max(r,a,o),u=Math.min(r,a,o),h=(f+u)/2,f===u?l=c=0:(d=f-u,c=h>.5?d/(2-f-u):d/(f+u),l=f===r?(a-o)/d+(a<o?6:0):f===a?(o-r)/d+2:(r-a)/d+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},wf=function(t){var e=[],i=[],n=-1;return t.split(pn).forEach(function(r){var a=r.match(ps)||[];e.push.apply(e,a),i.push(n+=a.length+1)}),e.c=i,e},Ju=function(t,e,i){var n="",r=(t+n).match(pn),a=e?"hsla(":"rgba(",o=0,l,c,h,f;if(!r)return t;if(r=r.map(function(u){return(u=bf(u,e,1))&&a+(e?u[0]+","+u[1]+"%,"+u[2]+"%,"+u[3]:u.join(","))+")"}),i&&(h=wf(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace(pn,"1").split(ps),f=c.length-1;o<f;o++)n+=c[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split(pn),f=c.length-1;o<f;o++)n+=c[o]+r[o];return n+c[f]},pn=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Nr)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),$m=/hsl[a]?\(/,Fc=function(t){var e=t.join(" "),i;if(pn.lastIndex=0,pn.test(e))return i=$m.test(e),t[1]=Ju(t[1],i),t[0]=Ju(t[0],i,wf(t[1])),!0},zr,di=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,a=r,o=[],l,c,h,f,u,d,p=function g(m){var _=s()-n,y=m===!0,b,v,S,T;if((_>t||_<0)&&(i+=_-e),n+=_,S=n-i,b=S-a,(b>0||y)&&(T=++f.frame,u=S-f.time*1e3,f.time=S=S/1e3,a+=b+(b>=r?4:r-b),v=1),y||(l=c(g)),v)for(d=0;d<o.length;d++)o[d](S,u,T,m)};return f={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return u/(1e3/(m||60))},wake:function(){nf&&(!gc&&Ec()&&(Qi=gc=window,Cc=Qi.document||{},yi.gsap=ei,(Qi.gsapVersions||(Qi.gsapVersions=[])).push(ei.version),sf(Fa||Qi.GreenSockGlobals||!Qi.gsap&&Qi||{}),Mf.forEach(Sf)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=h||function(m){return setTimeout(m,a-f.time*1e3+1|0)},zr=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),zr=0,c=kr},lagSmoothing:function(m,_){t=m||1/0,e=Math.min(_||33,t)},fps:function(m){r=1e3/(m||240),a=f.time*1e3+r},add:function(m,_,y){var b=_?function(v,S,T,x){m(v,S,T,x),f.remove(b)}:m;return f.remove(m),o[y?"unshift":"push"](b),Xs(),b},remove:function(m,_){~(_=o.indexOf(m))&&o.splice(_,1)&&d>=_&&d--},_listeners:o},f})(),Xs=function(){return!zr&&di.wake()},Yt={},Jm=/^[\d.\-M][\d.\-,\s]/,Km=/["']/g,Qm=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,a=i.length,o,l,c;r<a;r++)l=i[r],o=r!==a-1?l.lastIndexOf(","):l.length,c=l.substr(0,o),e[n]=isNaN(c)?c.replace(Km,"").trim():+c,n=l.substr(o+1).trim();return e},jm=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},tg=function(t){var e=(t+"").split("("),i=Yt[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[Qm(e[1])]:jm(t).split(",").map(lf)):Yt._CE&&Jm.test(t)?Yt._CE("",t):i},Tf=function(t){return function(e){return 1-t(1-e)}},Ef=function s(t,e){for(var i=t._first,n;i;)i instanceof Ye?s(i,e):i.vars.yoyoEase&&(!i._yoyo||!i._repeat)&&i._yoyo!==e&&(i.timeline?s(i.timeline,e):(n=i._ease,i._ease=i._yEase,i._yEase=n,i._yoyo=e)),i=i._next},fs=function(t,e){return t&&(be(t)?t:Yt[t]||tg(t))||e},gs=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},a;return oi(t,function(o){Yt[o]=yi[o]=r,Yt[a=o.toLowerCase()]=i;for(var l in r)Yt[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Yt[o+"."+l]=r[l]}),r},Af=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},hc=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),a=r/pc*(Math.asin(1/n)||0),o=function(h){return h===1?1:n*Math.pow(2,-10*h)*Rm((h-a)*r)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Af(o);return r=pc/r,l.config=function(c,h){return s(t,c,h)},l},uc=function s(t,e){e===void 0&&(e=1.70158);var i=function(a){return a?--a*a*((e+1)*a+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:Af(i);return n.config=function(r){return s(t,r)},n};oi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;gs(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});Yt.Linear.easeNone=Yt.none=Yt.Linear.easeIn;gs("Elastic",hc("in"),hc("out"),hc());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(o){return o<e?s*o*o:o<i?s*Math.pow(o-1.5/t,2)+.75:o<n?s*(o-=2.25/t)*o+.9375:s*Math.pow(o-2.625/t,2)+.984375};gs("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);gs("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});gs("Circ",function(s){return-(ju(1-s*s)-1)});gs("Sine",function(s){return s===1?1:-Am(s*Tm)+1});gs("Back",uc("in"),uc("out"),uc());Yt.SteppedEase=Yt.steps=yi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,a=1-ce;return function(o){return((n*Vr(0,a,o)|0)+r)*i}}};Hs.ease=Yt["quad.out"];oi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Ic+=s+","+s+"Params,"});var Uc=function(t,e){this.id=Em++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Dc,this.set=e?e.getSetter:Xa},Hr=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Ws(this,+e.duration,1,1),this.data=e.data,me&&(this._ctx=me,me.data.push(this)),zr||di.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Ws(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(Xs(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Wa(this,i),!r._dp||r.parent||uf(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ji(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===ce||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),of(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Yu(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Yu(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?Gs(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-ce?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Ba(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-ce?0:this._rts,this.totalTime(Vr(-Math.abs(this._delay),this.totalDuration(),r),n!==!1),Ga(this),Fm(this)},t.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(Xs(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==ce&&(this._tTime-=ce)))),this):this._ps},t.startTime=function(i){if(arguments.length){this._start=i;var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&ji(n,this,i-this._delay),this}return this._start},t.endTime=function(i){return this._start+(pi(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ba(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=Im);var n=Ze;return Ze=i,Nc(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Ze=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Zu(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Zu(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Li(this,i),pi(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,pi(n)),this._dur||(this._zTime=-ce),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-ce:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-ce,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-ce)},t.eventCallback=function(i,n,r){var a=this.vars;return arguments.length>1?(n?(a[i]=n,r&&(a[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete a[i],this):a[i]},t.then=function(i){var n=this;return new Promise(function(r){var a=be(i)?i:cf,o=function(){var c=n.then;n.then=null,be(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=c),r(a),n.then=c};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?o():n._prom=o})},t.kill=function(){Dr(this)},s})();Mi(Hr.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-ce,_prom:0,_ps:!1,_rts:1});var Ye=(function(s){Qu(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=pi(i.sortChildren),Me&&ji(i.parent||Me,dn(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&ff(dn(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,a){return Ur(0,arguments,this),this},e.from=function(n,r,a){return Ur(1,arguments,this),this},e.fromTo=function(n,r,a,o){return Ur(2,arguments,this),this},e.set=function(n,r,a){return r.duration=0,r.parent=this,Fr(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ee(n,r,Li(this,a),1),this},e.call=function(n,r,a){return ji(this,Ee.delayedCall(0,n,r),a)},e.staggerTo=function(n,r,a,o,l,c,h){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=c,a.onCompleteParams=h,a.parent=this,new Ee(n,a,Li(this,l)),this},e.staggerFrom=function(n,r,a,o,l,c,h){return a.runBackwards=1,Fr(a).immediateRender=pi(a.immediateRender),this.staggerTo(n,r,a,o,l,c,h)},e.staggerFromTo=function(n,r,a,o,l,c,h,f){return o.startAt=a,Fr(o).immediateRender=pi(o.immediateRender),this.staggerTo(n,r,o,l,c,h,f)},e.render=function(n,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Ce(n),f=this._zTime<0!=n<0&&(this._initted||!c),u,d,p,g,m,_,y,b,v,S,T,x;if(this!==Me&&h>l&&n>=0&&(h=l),h!==this._tTime||a||f){if(o!==this._time&&c&&(h+=this._time-o,n+=this._time-o),u=h,v=this._start,b=this._ts,_=!b,f&&(c||(o=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,r,a);if(u=Ce(h%m),h===l?(g=this._repeat,u=c):(S=Ce(h/m),g=~~S,g&&g===S&&(u=c,g--),u>c&&(u=c)),S=Gs(this._tTime,m),!o&&this._tTime&&S!==g&&this._tTime-S*m-this._dur<=0&&(S=g),T&&g&1&&(u=c-u,x=1),g!==S&&!this._lock){var M=T&&S&1,E=M===(T&&g&1);if(g<S&&(M=!M),o=M?0:h%c?c:h,this._lock=1,this.render(o||(x?0:Ce(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&vi(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1),o&&o!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,E&&(this._lock=2,o=M?c:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this;Ef(this,x)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=km(this,Ce(o),Ce(u)),y&&(h-=u-(u=y._start))),this._tTime=h,this._time=u,this._act=!b,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,o=0),!o&&h&&!r&&!S&&(vi(this,"onStart"),this._tTime!==h))return this;if(u>=o&&n>=0)for(d=this._first;d;){if(p=d._next,(d._act||u>=d._start)&&d._ts&&y!==d){if(d.parent!==this)return this.render(n,r,a);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,r,a),u!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=-ce);break}}d=p}else{d=this._last;for(var R=n<0?n:u;d;){if(p=d._prev,(d._act||R<=d._end)&&d._ts&&y!==d){if(d.parent!==this)return this.render(n,r,a);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,r,a||Ze&&Nc(d)),u!==this._time||!this._ts&&!_){y=0,p&&(h+=this._zTime=R?-ce:ce);break}}d=p}}if(y&&!r&&(this.pause(),y.render(u>=o?0:-ce)._zTime=u>=o?1:-1,this._ts))return this._start=v,Ga(this),this.render(n,r,a);this._onUpdate&&!r&&vi(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&o)&&(v===this._start||Math.abs(b)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Bn(this,1),!r&&!(n<0&&!o)&&(h||o||!l)&&(vi(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var a=this;if(mn(r)||(r=Li(this,r,n)),!(n instanceof Hr)){if(ti(n))return n.forEach(function(o){return a.add(o,r)}),this;if(Ue(n))return this.addLabel(n,r);if(be(n))n=Ee.delayedCall(0,n);else return this}return this!==n?ji(this,n,r):this},e.getChildren=function(n,r,a,o){n===void 0&&(n=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-Di);for(var l=[],c=this._first;c;)c._start>=o&&(c instanceof Ee?r&&l.push(c):(a&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,a)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===n)return r[a]},e.remove=function(n){return Ue(n)?this.removeLabel(n):be(n)?this.killTweensOf(n):(n.parent===this&&Va(this,n),n===this._recent&&(this._recent=this._last),us(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Ce(di.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Li(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,a){var o=Ee.delayedCall(0,r||kr,a);return o.data="isPause",this._hasPause=1,ji(this,o,Li(this,n))},e.removePause=function(n){var r=this._first;for(n=Li(this,n);r;)r._start===n&&r.data==="isPause"&&Bn(r),r=r._next},e.killTweensOf=function(n,r,a){for(var o=this.getTweensOf(n,a),l=o.length;l--;)Fn!==o[l]&&o[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var a=[],o=Ni(n),l=this._first,c=mn(r),h;l;)l instanceof Ee?Lm(l._targets,o)&&(c?(!Fn||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(h=l.getTweensOf(o,r)).length&&a.push.apply(a,h),l=l._next;return a},e.tweenTo=function(n,r){r=r||{};var a=this,o=Li(a,n),l=r,c=l.startAt,h=l.onStart,f=l.onStartParams,u=l.immediateRender,d,p=Ee.to(a,Mi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale())||ce,onStart:function(){if(a.pause(),!d){var m=r.duration||Math.abs((o-(c&&"time"in c?c.time:a._time))/a.timeScale());p._dur!==m&&Ws(p,m,0,1).render(p._time,!0,!0),d=1}h&&h.apply(p,f||[])}},r));return u?p.render(0):p},e.tweenFromTo=function(n,r,a){return this.tweenTo(r,Mi({startAt:{time:Li(this,n)}},a))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),$u(this,Li(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),$u(this,Li(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+ce)},e.shiftChildren=function(n,r,a){a===void 0&&(a=0);for(var o=this._first,l=this.labels,c;o;)o._start>=a&&(o._start+=n,o._end+=n),o=o._next;if(r)for(c in l)l[c]>=a&&(l[c]+=n);return us(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),us(this)},e.totalDuration=function(n){var r=0,a=this,o=a._last,l=Di,c,h,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-n:n));if(a._dirty){for(f=a.parent;o;)c=o._prev,o._dirty&&o.totalDuration(),h=o._start,h>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,ji(a,o,h-o._delay,1)._lock=0):l=h,h<0&&o._ts&&(r-=h,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=h/a._ts,a._time-=h,a._tTime-=h),a.shiftChildren(-h,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=c;Ws(a,a===Me&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(n){if(Me._ts&&(of(Me,Ba(n,Me)),af=di.frame),di.frame>=Xu){Xu+=mi.autoSleep||120;var r=Me._first;if((!r||!r._ts)&&mi.autoSleep&&di._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||di.sleep()}}},t})(Hr);Mi(Ye.prototype,{_lock:0,_hasPause:0,_forcing:0});var eg=function(t,e,i,n,r,a,o){var l=new li(this._pt,t,e,0,1,Hc,null,r),c=0,h=0,f,u,d,p,g,m,_,y;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=qs(n)),a&&(y=[i,n],a(y,t,e),i=y[0],n=y[1]),u=i.match(oc)||[];f=oc.exec(n);)p=f[0],g=n.substring(c,f.index),d?d=(d+1)%5:g.substr(-5)==="rgba("&&(d=1),p!==u[h++]&&(m=parseFloat(u[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?ms(m,p)-m:parseFloat(p)-m,m:d&&d<4?Math.round:0},c=oc.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=o,(Rc.test(n)||_)&&(l.e=0),this._pt=l,l},Oc=function(t,e,i,n,r,a,o,l,c,h){be(n)&&(n=n(r||0,t,a));var f=t[e],u=i!=="get"?i:be(f)?c?t[e.indexOf("set")||!be(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():f,d=be(f)?c?ag:Pf:zc,p;if(Ue(n)&&(~n.indexOf("random(")&&(n=qs(n)),n.charAt(1)==="="&&(p=ms(u,n)+($e(u)||0),(p||p===0)&&(n=p))),!h||u!==n||bc)return!isNaN(u*n)&&n!==""?(p=new li(this._pt,t,e,+u||0,n-(u||0),typeof f=="boolean"?lg:If,0,d),c&&(p.fp=c),o&&p.modifier(o,this,t),this._pt=p):(!f&&!(e in t)&&Ha(e,n),eg.call(this,t,e,u,n,d,l||mi.stringFilter,c))},ig=function(t,e,i,n,r){if(be(t)&&(t=Or(t,r,e,i,n)),!tn(t)||t.style&&t.nodeType||ti(t)||tf(t))return Ue(t)?Or(t,r,e,i,n):t;var a={},o;for(o in t)a[o]=Or(t[o],r,e,i,n);return a},Bc=function(t,e,i,n,r,a){var o,l,c,h;if(fi[t]&&(o=new fi[t]).init(r,o.rawVars?e[t]:ig(e[t],n,r,a,i),i,n,a)!==!1&&(i._pt=l=new li(i._pt,r,t,0,1,o.render,o,0,o.priority),i!==zs))for(c=i._ptLookup[i._targets.indexOf(r)],h=o._props.length;h--;)c[o._props[h]]=l;return o},Fn,bc,kc=function s(t,e,i){var n=t.vars,r=n.ease,a=n.startAt,o=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,f=n.yoyoEase,u=n.keyframes,d=n.autoRevert,p=t._dur,g=t._startAt,m=t._targets,_=t.parent,y=_&&_.data==="nested"?_.vars.targets:m,b=t._overwrite==="auto"&&!Tc,v=t.timeline,S,T,x,M,E,R,I,L,F,P,B,z,k;if(v&&(!u||!r)&&(r="none"),t._ease=fs(r,Hs.ease),t._yEase=f?Tf(fs(f===!0?r:f,Hs.ease)):0,f&&t._yoyo&&!t._repeat&&(f=t._yEase,t._yEase=t._ease,t._ease=f),t._from=!v&&!!n.runBackwards,!v||u&&!n.stagger){if(L=m[0]?On(m[0]).harness:0,z=L&&n[L.prop],S=Oa(n,Pc),g&&(g._zTime<0&&g.progress(1),e<0&&h&&o&&!d?g.render(-1,!0):g.revert(h&&p?La:Pm),g._lazy=0),a){if(Bn(t._startAt=Ee.set(m,Mi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&pi(l),startAt:null,delay:0,onUpdate:c&&function(){return vi(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ze||!o&&!d)&&t._startAt.revert(La),o&&p&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&p&&!g){if(e&&(o=!1),x=Mi({overwrite:!1,data:"isFromStart",lazy:o&&!g&&pi(l),immediateRender:o,stagger:0,parent:_},S),z&&(x[L.prop]=z),Bn(t._startAt=Ee.set(m,x)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(Ze?t._startAt.revert(La):t._startAt.render(-1,!0)),t._zTime=e,!o)s(t._startAt,ce,ce);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&pi(l)||l&&!p,T=0;T<m.length;T++){if(E=m[T],I=E._gsap||Lc(m)[T]._gsap,t._ptLookup[T]=P={},_c[I.id]&&Un.length&&Ua(),B=y===m?T:y.indexOf(E),L&&(F=new L).init(E,z||S,t,B,y)!==!1&&(t._pt=M=new li(t._pt,E,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(Q){P[Q]=M}),F.priority&&(R=1)),!L||z)for(x in S)fi[x]&&(F=Bc(x,S,t,B,E,y))?F.priority&&(R=1):P[x]=M=Oc.call(t,E,x,"get",S[x],B,y,0,n.stringFilter);t._op&&t._op[T]&&t.kill(E,t._op[T]),b&&t._pt&&(Fn=t,Me.killTweensOf(E,P,t.globalTime(e)),k=!t.parent,Fn=0),t._pt&&l&&(_c[I.id]=1)}R&&Gc(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!k,u&&e<=0&&v.render(Di,!0,!0)},ng=function(t,e,i,n,r,a,o,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,f,u,d;if(!c)for(c=t._ptCache[e]=[],u=t._ptLookup,d=t._targets.length;d--;){if(h=u[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return bc=1,t.vars[e]="+=0",kc(t,o),bc=0,l?Br(e+" not eligible for reset"):1;c.push(h)}for(d=c.length;d--;)f=c[d],h=f._pt||f,h.s=(n||n===0)&&!r?n:h.s+(n||0)+a*h.c,h.c=i-h.s,f.e&&(f.e=we(i)+$e(f.e)),f.b&&(f.b=h.s+$e(f.b))},sg=function(t,e){var i=t[0]?On(t[0]).harness:0,n=i&&i.aliases,r,a,o,l;if(!n)return e;r=Vs({},e);for(a in n)if(a in r)for(l=n[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},rg=function(t,e,i,n){var r=e.ease||n||"power1.inOut",a,o;if(ti(e))o=i[t]||(i[t]=[]),e.forEach(function(l,c){return o.push({t:c/(e.length-1)*100,v:l,e:r})});else for(a in e)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:e[a],e:r})},Or=function(t,e,i,n,r){return be(t)?t.call(e,i,n,r):Ue(t)&&~t.indexOf("random(")?qs(t):t},Rf=Ic+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",Cf={};oi(Rf+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Cf[s]=1});var Ee=(function(s){Qu(t,s);function t(i,n,r,a){var o;typeof n=="number"&&(r.duration=n,n=r,r=null),o=s.call(this,a?n:Fr(n))||this;var l=o.vars,c=l.duration,h=l.delay,f=l.immediateRender,u=l.stagger,d=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=l.yoyoEase,y=n.parent||Me,b=(ti(i)||tf(i)?mn(i[0]):"length"in n)?[i]:Ni(i),v,S,T,x,M,E,R,I;if(o._targets=b.length?Lc(b):Br("GSAP target "+i+" not found. https://gsap.com",!mi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,p||u||Ia(c)||Ia(h)){if(n=o.vars,v=o.timeline=new Ye({data:"nested",defaults:g||{},targets:y&&y.data==="nested"?y.vars.targets:b}),v.kill(),v.parent=v._dp=dn(o),v._start=0,u||Ia(c)||Ia(h)){if(x=b.length,R=u&&gf(u),tn(u))for(M in u)~Rf.indexOf(M)&&(I||(I={}),I[M]=u[M]);for(S=0;S<x;S++)T=Oa(n,Cf),T.stagger=0,_&&(T.yoyoEase=_),I&&Vs(T,I),E=b[S],T.duration=+Or(c,dn(o),S,E,b),T.delay=(+Or(h,dn(o),S,E,b)||0)-o._delay,!u&&x===1&&T.delay&&(o._delay=h=T.delay,o._start+=h,T.delay=0),v.to(E,T,R?R(S,E,b):0),v._ease=Yt.none;v.duration()?c=h=0:o.timeline=0}else if(p){Fr(Mi(v.vars.defaults,{ease:"none"})),v._ease=fs(p.ease||n.ease||"none");var L=0,F,P,B;if(ti(p))p.forEach(function(z){return v.to(b,z,">")}),v.duration();else{T={};for(M in p)M==="ease"||M==="easeEach"||rg(M,p[M],T,p.easeEach);for(M in T)for(F=T[M].sort(function(z,k){return z.t-k.t}),L=0,S=0;S<F.length;S++)P=F[S],B={ease:P.e,duration:(P.t-(S?F[S-1].t:0))/100*c},B[M]=P.v,v.to(b,B,L),L+=B.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||o.duration(c=v.duration())}else o.timeline=0;return d===!0&&!Tc&&(Fn=dn(o),Me.killTweensOf(b),Fn=0),ji(y,dn(o),r),n.reversed&&o.reverse(),n.paused&&o.paused(!0),(f||!c&&!p&&o._start===Ce(y._time)&&pi(f)&&Um(dn(o))&&y.data!=="nested")&&(o._tTime=-ce,o.render(Math.max(0,-h)||0)),m&&ff(dn(o),m),o}var e=t.prototype;return e.render=function(n,r,a){var o=this._time,l=this._tDur,c=this._dur,h=n<0,f=n>l-ce&&!h?l:n<ce?0:n,u,d,p,g,m,_,y,b,v;if(!c)Bm(this,n,r,a);else if(f!==this._tTime||!n||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(u=f,b=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+n,r,a);if(u=Ce(f%g),f===l?(p=this._repeat,u=c):(m=Ce(f/g),p=~~m,p&&p===m?(u=c,p--):u>c&&(u=c)),_=this._yoyo&&p&1,_&&(v=this._yEase,u=c-u),m=Gs(this._tTime,g),u===o&&!a&&this._initted&&p===m)return this._tTime=f,this;p!==m&&(b&&this._yEase&&Ef(b,_),this.vars.repeatRefresh&&!_&&!this._lock&&u!==g&&this._initted&&(this._lock=a=1,this.render(Ce(g*p),!0).invalidate()._lock=0))}if(!this._initted){if(df(this,h?n:u,a,r,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,r,a)}if(this._tTime=f,this._time=u,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=y=(v||this._ease)(u/c),this._from&&(this.ratio=y=1-y),!o&&f&&!r&&!m&&(vi(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(y,d.d),d=d._next;b&&b.render(n<0?n:b._dur*b._ease(u/this._dur),r,a)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&xc(this,n,r,a),vi(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&vi(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(h&&!this._onUpdate&&xc(this,n,!0,!0),(n||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Bn(this,1),!r&&!(h&&!o)&&(f||o||_)&&(vi(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,a,o,l){zr||di.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||kc(this,c),h=this._ease(c/this._dur),ng(this,n,r,a,o,h,c,l)?this.resetTo(n,r,a,o,1):(Wa(this,0),this.parent||hf(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Dr(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Ze),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Fn&&Fn.vars.overwrite!==!0)._first||Dr(this),this.parent&&a!==this.timeline.totalDuration()&&Ws(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=n?Ni(n):o,c=this._ptLookup,h=this._pt,f,u,d,p,g,m,_;if((!r||r==="all")&&Nm(o,l))return r==="all"&&(this._pt=0),Dr(this);for(f=this._op=this._op||[],r!=="all"&&(Ue(r)&&(g={},oi(r,function(y){return g[y]=1}),r=g),r=sg(o,r)),_=o.length;_--;)if(~l.indexOf(o[_])){u=c[_],r==="all"?(f[_]=r,p=u,d={}):(d=f[_]=f[_]||{},p=r);for(g in p)m=u&&u[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Va(this,m,"_pt"),delete u[g]),d!=="all"&&(d[g]=1)}return this._initted&&!this._pt&&h&&Dr(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return Ur(1,arguments)},t.delayedCall=function(n,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(n,r,a){return Ur(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,a){return Me.killTweensOf(n,r,a)},t})(Hr);Mi(Ee.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});oi("staggerTo,staggerFrom,staggerFromTo",function(s){Ee[s]=function(){var t=new Ye,e=yc.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var zc=function(t,e,i){return t[e]=i},Pf=function(t,e,i){return t[e](i)},ag=function(t,e,i,n){return t[e](n.fp,i)},og=function(t,e,i){return t.setAttribute(e,i)},Xa=function(t,e){return be(t[e])?Pf:za(t[e])&&t.setAttribute?og:zc},If=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},lg=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Hc=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},Vc=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},cg=function(t,e,i,n){for(var r=this._pt,a;r;)a=r._next,r.p===n&&r.modifier(t,e,i),r=a},hg=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?Va(this,e,"_pt"):e.dep||(i=1),e=n;return!i},ug=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},Gc=function(t){for(var e=t._pt,i,n,r,a;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:a)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:a=e,e=i}t._pt=r},li=(function(){function s(e,i,n,r,a,o,l,c,h){this.t=i,this.s=r,this.c=a,this.p=n,this.r=o||If,this.d=l||this,this.set=c||zc,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=ug,this.m=i,this.mt=r,this.tween=n},s})();oi(Ic+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(s){return Pc[s]=1});yi.TweenMax=yi.TweenLite=Ee;yi.TimelineLite=yi.TimelineMax=Ye;Me=new Ye({sortChildren:!1,defaults:Hs,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});mi.stringFilter=Fc;var ds=[],Na={},fg=[],Ku=0,dg=0,fc=function(t){return(Na[t]||fg).map(function(e){return e()})},wc=function(){var t=Date.now(),e=[];t-Ku>2&&(fc("matchMediaInit"),ds.forEach(function(i){var n=i.queries,r=i.conditions,a,o,l,c;for(o in n)a=Qi.matchMedia(n[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,c=1);c&&(i.revert(),l&&e.push(i))}),fc("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),Ku=t,fc("matchMedia"))},Lf=(function(){function s(e,i){this.selector=i&&Mc(i),this.data=[],this._r=[],this.isReverted=!1,this.id=dg++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){be(i)&&(r=n,n=i,i=be);var a=this,o=function(){var c=me,h=a.selector,f;return c&&c!==a&&c.data.push(a),r&&(a.selector=Mc(r)),me=a,f=n.apply(a,arguments),be(f)&&a._r.push(f),me=c,a.selector=h,a.isReverted=!1,f};return a.last=o,i===be?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},t.ignore=function(i){var n=me;me=null,i(this),me=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof Ee&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var o=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return o.splice(o.indexOf(h),1)}));for(o.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,f){return f.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof Ye?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ee)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),n)for(var a=ds.length;a--;)ds[a].id===this.id&&ds.splice(a,1)},t.revert=function(i){this.kill(i||{})},s})(),pg=(function(){function s(e){this.contexts=[],this.scope=e,me&&me.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){tn(i)||(i={matches:i});var a=new Lf(0,r||this.scope),o=a.conditions={},l,c,h;me&&!a.selector&&(a.selector=me.selector),this.contexts.push(a),n=a.add("onMatch",n),a.queries=i;for(c in i)c==="all"?h=1:(l=Qi.matchMedia(i[c]),l&&(ds.indexOf(a)<0&&ds.push(a),(o[c]=l.matches)&&(h=1),l.addListener?l.addListener(wc):l.addEventListener("change",wc)));return h&&n(a,function(f){return a.add(null,f)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),ka={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return Sf(n)})},timeline:function(t){return new Ye(t)},getTweensOf:function(t,e){return Me.getTweensOf(t,e)},getProperty:function(t,e,i,n){Ue(t)&&(t=Ni(t)[0]);var r=On(t||{}).get,a=i?cf:lf;return i==="native"&&(i=""),t&&(e?a((fi[e]&&fi[e].get||r)(t,e,i,n)):function(o,l,c){return a((fi[o]&&fi[o].get||r)(t,o,l,c))})},quickSetter:function(t,e,i){if(t=Ni(t),t.length>1){var n=t.map(function(h){return ei.quickSetter(h,e,i)}),r=n.length;return function(h){for(var f=r;f--;)n[f](h)}}t=t[0]||{};var a=fi[e],o=On(t),l=o.harness&&(o.harness.aliases||{})[e]||e,c=a?function(h){var f=new a;zs._pt=0,f.init(t,i?h+i:h,zs,0,[t]),f.render(1,f),zs._pt&&Vc(1,zs)}:o.set(t,l);return a?c:function(h){return c(t,l,i?h+i:h,o,1)}},quickTo:function(t,e,i){var n,r=ei.to(t,Mi((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),a=function(l,c,h){return r.resetTo(e,l,c,h)};return a.tween=r,a},isTweening:function(t){return Me.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=fs(t.ease,Hs.ease)),qu(Hs,t||{})},config:function(t){return qu(mi,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,a=t.extendTimeline;(n||"").split(",").forEach(function(o){return o&&!fi[o]&&!yi[o]&&Br(e+" effect requires "+o+" plugin.")}),lc[e]=function(o,l,c){return i(Ni(o),Mi(l||{},r),c)},a&&(Ye.prototype[e]=function(o,l,c){return this.add(lc[e](o,tn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Yt[t]=fs(e)},parseEase:function(t,e){return arguments.length?fs(t,e):Yt},getById:function(t){return Me.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new Ye(t),n,r;for(i.smoothChildTiming=pi(t.smoothChildTiming),Me.remove(i),i._dp=0,i._time=i._tTime=Me._time,n=Me._first;n;)r=n._next,(e||!(!n._dur&&n instanceof Ee&&n.vars.onComplete===n._targets[0]))&&ji(i,n,n._start-n._delay),n=r;return ji(Me,i,0),i},context:function(t,e){return t?new Lf(t,e):me},matchMedia:function(t){return new pg(t)},matchMediaRefresh:function(){return ds.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||wc()},addEventListener:function(t,e){var i=Na[t]||(Na[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Na[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:qm,wrapYoyo:Ym,distribute:gf,random:xf,snap:_f,normalize:Xm,getUnit:$e,clamp:Hm,splitColor:bf,toArray:Ni,selector:Mc,mapRange:yf,pipe:Gm,unitize:Wm,interpolate:Zm,shuffle:mf},install:sf,effects:lc,ticker:di,updateRoot:Ye.updateRoot,plugins:fi,globalTimeline:Me,core:{PropTween:li,globals:rf,Tween:Ee,Timeline:Ye,Animation:Hr,getCache:On,_removeLinkedListItem:Va,reverting:function(){return Ze},context:function(t){return t&&me&&(me.data.push(t),t._ctx=me),me},suppressOverwrites:function(t){return Tc=t}}};oi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return ka[s]=Ee[s]});di.add(Ye.updateRoot);zs=ka.to({},{duration:0});var mg=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},gg=function(t,e){var i=t._targets,n,r,a;for(n in e)for(r=i.length;r--;)a=t._ptLookup[r][n],a&&(a=a.d)&&(a._pt&&(a=mg(a,n)),a&&a.modifier&&a.modifier(e[n],t,i[r],n))},dc=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,a){a._onInit=function(o){var l,c;if(Ue(r)&&(l={},oi(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}gg(o,r)}}}},ei=ka.registerPlugin({name:"attr",init:function(t,e,i,n,r){var a,o,l;this.tween=i;for(a in e)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",e[a],n,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,e){for(var i=e._pt;i;)Ze?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},dc("roundProps",Sc),dc("modifiers"),dc("snap",_f))||ka;Ee.version=Ye.version=ei.version="3.13.0";nf=1;Ec()&&Xs();var _g=Yt.Power0,xg=Yt.Power1,vg=Yt.Power2,yg=Yt.Power3,Mg=Yt.Power4,Sg=Yt.Linear,bg=Yt.Quad,wg=Yt.Cubic,Tg=Yt.Quart,Eg=Yt.Quint,Ag=Yt.Strong,Rg=Yt.Elastic,Cg=Yt.Back,Pg=Yt.SteppedEase,Ig=Yt.Bounce,Lg=Yt.Sine,Dg=Yt.Expo,Ng=Yt.Circ;var Df,zn,Zs,$c,ys,Fg,Nf,Jc,Ug=function(){return typeof window<"u"},_n={},vs=180/Math.PI,$s=Math.PI/180,Ys=Math.atan2,Ff=1e8,Kc=/([A-Z])/g,Og=/(left|right|width|margin|padding|x)/i,Bg=/[\s,\(]\S/,en={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Xc=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},kg=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},zg=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},Hg=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},Gf=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},Wf=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},Vg=function(t,e,i){return t.style[e]=i},Gg=function(t,e,i){return t.style.setProperty(e,i)},Wg=function(t,e,i){return t._gsap[e]=i},Xg=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},qg=function(t,e,i,n,r){var a=t._gsap;a.scaleX=a.scaleY=i,a.renderTransform(r,a)},Yg=function(t,e,i,n,r){var a=t._gsap;a[e]=i,a.renderTransform(r,a)},Se="transform",gi=Se+"Origin",Zg=function s(t,e){var i=this,n=this.target,r=n.style,a=n._gsap;if(t in _n&&r){if(this.tfm=this.tfm||{},t!=="transform")t=en[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=gn(n,o)}):this.tfm[t]=a.x?a[t]:gn(n,t),t===gi&&(this.tfm.zOrigin=a.zOrigin);else return en.transform.split(",").forEach(function(o){return s.call(i,o,e)});if(this.props.indexOf(Se)>=0)return;a.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(gi,e,"")),t=Se}(r||e)&&this.props.push(t,e,r[t])},Xf=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},$g=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Kc,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)n[a]=this.tfm[a];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Jc(),(!r||!r.isStart)&&!i[Se]&&(Xf(i),n.zOrigin&&i[gi]&&(i[gi]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},qf=function(t,e){var i={target:t,props:[],revert:$g,save:Zg};return t._gsap||ei.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},Yf,qc=function(t,e){var i=zn.createElementNS?zn.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):zn.createElement(t);return i&&i.style?i:zn.createElement(t)},Fi=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(Kc,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,Js(e)||e,1)||""},Uf="O,Moz,ms,Ms,Webkit".split(","),Js=function(t,e,i){var n=e||ys,r=n.style,a=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(Uf[a]+t in r););return a<0?null:(a===3?"ms":a>=0?Uf[a]:"")+t},Yc=function(){Ug()&&window.document&&(Df=window,zn=Df.document,Zs=zn.documentElement,ys=qc("div")||{style:{}},Fg=qc("div"),Se=Js(Se),gi=Se+"Origin",ys.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Yf=!!Js("perspective"),Jc=ei.core.reverting,$c=1)},Of=function(t){var e=t.ownerSVGElement,i=qc("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),Zs.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),Zs.removeChild(i),r},Bf=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},Zf=function(t){var e,i;try{e=t.getBBox()}catch{e=Of(t),i=1}return e&&(e.width||e.height)||i||(e=Of(t)),e&&!e.width&&!e.x&&!e.y?{x:+Bf(t,["x","cx","x1"])||0,y:+Bf(t,["y","cy","y1"])||0,width:0,height:0}:e},$f=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Zf(t))},Ms=function(t,e){if(e){var i=t.style,n;e in _n&&e!==gi&&(e=Se),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(Kc,"-$1").toLowerCase())):i.removeAttribute(e)}},Hn=function(t,e,i,n,r,a){var o=new li(t._pt,e,i,0,1,a?Wf:Gf);return t._pt=o,o.b=n,o.e=r,t._props.push(i),o},kf={deg:1,rad:1,turn:1},Jg={grid:1,flex:1},Vn=function s(t,e,i,n){var r=parseFloat(i)||0,a=(i+"").trim().substr((r+"").length)||"px",o=ys.style,l=Og.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),f=100,u=n==="px",d=n==="%",p,g,m,_;if(n===a||!r||kf[n]||kf[a])return r;if(a!=="px"&&!u&&(r=s(t,e,i,"px")),_=t.getCTM&&$f(t),(d||a==="%")&&(_n[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],we(d?r/p*f:r/100*p);if(o[l?"width":"height"]=f+(u?a:n),g=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(g=(t.ownerSVGElement||{}).parentNode),(!g||g===zn||!g.appendChild)&&(g=zn.body),m=g._gsap,m&&d&&m.width&&l&&m.time===di.time&&!m.uncache)return we(r/m.width*f);if(d&&(e==="height"||e==="width")){var y=t.style[e];t.style[e]=f+n,p=t[h],y?t.style[e]=y:Ms(t,e)}else(d||a==="%")&&!Jg[Fi(g,"display")]&&(o.position=Fi(t,"position")),g===t&&(o.position="static"),g.appendChild(ys),p=ys[h],g.removeChild(ys),o.position="absolute";return l&&d&&(m=On(g),m.time=di.time,m.width=g[h]),we(u?p*r/f:p&&r?f/p*r:0)},gn=function(t,e,i,n){var r;return $c||Yc(),e in en&&e!=="transform"&&(e=en[e],~e.indexOf(",")&&(e=e.split(",")[0])),_n[e]&&e!=="transform"?(r=Xr(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Ya(Fi(t,gi))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=qa[e]&&qa[e](t,e,i)||Fi(t,e)||Dc(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Vn(t,e,r,i)+i:r},Kg=function(t,e,i,n){if(!i||i==="none"){var r=Js(e,t,1),a=r&&Fi(t,r,1);a&&a!==i?(e=r,i=a):e==="borderColor"&&(i=Fi(t,"borderTopColor"))}var o=new li(this._pt,t.style,e,0,1,Hc),l=0,c=0,h,f,u,d,p,g,m,_,y,b,v,S;if(o.b=i,o.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Fi(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(g=t.style[e],t.style[e]=n,n=Fi(t,e)||n,g?t.style[e]=g:Ms(t,e)),h=[i,n],Fc(h),i=h[0],n=h[1],u=i.match(ps)||[],S=n.match(ps)||[],S.length){for(;f=ps.exec(n);)m=f[0],y=n.substring(l,f.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(g=u[c++]||"")&&(d=parseFloat(g)||0,v=g.substr((d+"").length),m.charAt(1)==="="&&(m=ms(d,m)+v),_=parseFloat(m),b=m.substr((_+"").length),l=ps.lastIndex-b.length,b||(b=b||mi.units[e]||v,l===n.length&&(n+=b,o.e+=b)),v!==b&&(d=Vn(t,e,g,b)||0),o._pt={_next:o._pt,p:y||c===1?y:",",s:d,c:_-d,m:p&&p<4||e==="zIndex"?Math.round:0});o.c=l<n.length?n.substring(l,n.length):""}else o.r=e==="display"&&n==="none"?Wf:Gf;return Rc.test(n)&&(o.e=0),this._pt=o,o},zf={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Qg=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=zf[i]||i,e[1]=zf[n]||n,e.join(" ")},jg=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,a=i._gsap,o,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)o=r[c],_n[o]&&(l=1,o=o==="transformOrigin"?gi:Se),Ms(i,o);l&&(Ms(i,Se),a&&(a.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Xr(i,1),a.uncache=1,Xf(n)))}},qa={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var a=t._pt=new li(t._pt,e,i,0,0,jg);return a.u=n,a.pr=-10,a.tween=r,t._props.push(i),1}}},Wr=[1,0,0,1,0,0],Jf={},Kf=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Hf=function(t){var e=Fi(t,Se);return Kf(e)?Wr:e.substr(7).match(Ac).map(we)},Qc=function(t,e){var i=t._gsap||On(t),n=t.style,r=Hf(t),a,o,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Wr:r):(r===Wr&&!t.offsetParent&&t!==Zs&&!i.svg&&(l=n.display,n.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,o=t.nextElementSibling,Zs.appendChild(t)),r=Hf(t),l?n.display=l:Ms(t,"display"),c&&(o?a.insertBefore(t,o):a?a.appendChild(t):Zs.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Zc=function(t,e,i,n,r,a){var o=t._gsap,l=r||Qc(t,!0),c=o.xOrigin||0,h=o.yOrigin||0,f=o.xOffset||0,u=o.yOffset||0,d=l[0],p=l[1],g=l[2],m=l[3],_=l[4],y=l[5],b=e.split(" "),v=parseFloat(b[0])||0,S=parseFloat(b[1])||0,T,x,M,E;i?l!==Wr&&(x=d*m-p*g)&&(M=v*(m/x)+S*(-g/x)+(g*y-m*_)/x,E=v*(-p/x)+S*(d/x)-(d*y-p*_)/x,v=M,S=E):(T=Zf(t),v=T.x+(~b[0].indexOf("%")?v/100*T.width:v),S=T.y+(~(b[1]||b[0]).indexOf("%")?S/100*T.height:S)),n||n!==!1&&o.smooth?(_=v-c,y=S-h,o.xOffset=f+(_*d+y*g)-_,o.yOffset=u+(_*p+y*m)-y):o.xOffset=o.yOffset=0,o.xOrigin=v,o.yOrigin=S,o.smooth=!!n,o.origin=e,o.originIsAbsolute=!!i,t.style[gi]="0px 0px",a&&(Hn(a,o,"xOrigin",c,v),Hn(a,o,"yOrigin",h,S),Hn(a,o,"xOffset",f,o.xOffset),Hn(a,o,"yOffset",u,o.yOffset)),t.setAttribute("data-svg-origin",v+" "+S)},Xr=function(t,e){var i=t._gsap||new Uc(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,a="px",o="deg",l=getComputedStyle(t),c=Fi(t,gi)||"0",h,f,u,d,p,g,m,_,y,b,v,S,T,x,M,E,R,I,L,F,P,B,z,k,Q,G,Z,tt,ht,Et,q,st;return h=f=u=g=m=_=y=b=v=0,d=p=1,i.svg=!!(t.getCTM&&$f(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Se]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Se]!=="none"?l[Se]:"")),n.scale=n.rotate=n.translate="none"),x=Qc(t,i.svg),i.svg&&(i.uncache?(Q=t.getBBox(),c=i.xOrigin-Q.x+"px "+(i.yOrigin-Q.y)+"px",k=""):k=!e&&t.getAttribute("data-svg-origin"),Zc(t,k||c,!!k||i.originIsAbsolute,i.smooth!==!1,x)),S=i.xOrigin||0,T=i.yOrigin||0,x!==Wr&&(I=x[0],L=x[1],F=x[2],P=x[3],h=B=x[4],f=z=x[5],x.length===6?(d=Math.sqrt(I*I+L*L),p=Math.sqrt(P*P+F*F),g=I||L?Ys(L,I)*vs:0,y=F||P?Ys(F,P)*vs+g:0,y&&(p*=Math.abs(Math.cos(y*$s))),i.svg&&(h-=S-(S*I+T*F),f-=T-(S*L+T*P))):(st=x[6],Et=x[7],Z=x[8],tt=x[9],ht=x[10],q=x[11],h=x[12],f=x[13],u=x[14],M=Ys(st,ht),m=M*vs,M&&(E=Math.cos(-M),R=Math.sin(-M),k=B*E+Z*R,Q=z*E+tt*R,G=st*E+ht*R,Z=B*-R+Z*E,tt=z*-R+tt*E,ht=st*-R+ht*E,q=Et*-R+q*E,B=k,z=Q,st=G),M=Ys(-F,ht),_=M*vs,M&&(E=Math.cos(-M),R=Math.sin(-M),k=I*E-Z*R,Q=L*E-tt*R,G=F*E-ht*R,q=P*R+q*E,I=k,L=Q,F=G),M=Ys(L,I),g=M*vs,M&&(E=Math.cos(M),R=Math.sin(M),k=I*E+L*R,Q=B*E+z*R,L=L*E-I*R,z=z*E-B*R,I=k,B=Q),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),d=we(Math.sqrt(I*I+L*L+F*F)),p=we(Math.sqrt(z*z+st*st)),M=Ys(B,z),y=Math.abs(M)>2e-4?M*vs:0,v=q?1/(q<0?-q:q):0),i.svg&&(k=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!Kf(Fi(t,Se)),k&&t.setAttribute("transform",k))),Math.abs(y)>90&&Math.abs(y)<270&&(r?(d*=-1,y+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+a,i.y=f-((i.yPercent=f&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+a,i.z=u+a,i.scaleX=we(d),i.scaleY=we(p),i.rotation=we(g)+o,i.rotationX=we(m)+o,i.rotationY=we(_)+o,i.skewX=y+o,i.skewY=b+o,i.transformPerspective=v+a,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[gi]=Ya(c)),i.xOffset=i.yOffset=0,i.force3D=mi.force3D,i.renderTransform=i.svg?e0:Yf?Qf:t0,i.uncache=0,i},Ya=function(t){return(t=t.split(" "))[0]+" "+t[1]},Wc=function(t,e,i){var n=$e(e);return we(parseFloat(e)+parseFloat(Vn(t,"x",i+"px",n)))+n},t0=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Qf(t,e)},_s="0deg",Gr="0px",xs=") ",Qf=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.z,c=i.rotation,h=i.rotationY,f=i.rotationX,u=i.skewX,d=i.skewY,p=i.scaleX,g=i.scaleY,m=i.transformPerspective,_=i.force3D,y=i.target,b=i.zOrigin,v="",S=_==="auto"&&t&&t!==1||_===!0;if(b&&(f!==_s||h!==_s)){var T=parseFloat(h)*$s,x=Math.sin(T),M=Math.cos(T),E;T=parseFloat(f)*$s,E=Math.cos(T),a=Wc(y,a,x*E*-b),o=Wc(y,o,-Math.sin(T)*-b),l=Wc(y,l,M*E*-b+b)}m!==Gr&&(v+="perspective("+m+xs),(n||r)&&(v+="translate("+n+"%, "+r+"%) "),(S||a!==Gr||o!==Gr||l!==Gr)&&(v+=l!==Gr||S?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+xs),c!==_s&&(v+="rotate("+c+xs),h!==_s&&(v+="rotateY("+h+xs),f!==_s&&(v+="rotateX("+f+xs),(u!==_s||d!==_s)&&(v+="skew("+u+", "+d+xs),(p!==1||g!==1)&&(v+="scale("+p+", "+g+xs),y.style[Se]=v||"translate(0, 0)"},e0=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.rotation,c=i.skewX,h=i.skewY,f=i.scaleX,u=i.scaleY,d=i.target,p=i.xOrigin,g=i.yOrigin,m=i.xOffset,_=i.yOffset,y=i.forceCSS,b=parseFloat(a),v=parseFloat(o),S,T,x,M,E;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=$s,c*=$s,S=Math.cos(l)*f,T=Math.sin(l)*f,x=Math.sin(l-c)*-u,M=Math.cos(l-c)*u,c&&(h*=$s,E=Math.tan(c-h),E=Math.sqrt(1+E*E),x*=E,M*=E,h&&(E=Math.tan(h),E=Math.sqrt(1+E*E),S*=E,T*=E)),S=we(S),T=we(T),x=we(x),M=we(M)):(S=f,M=u,T=x=0),(b&&!~(a+"").indexOf("px")||v&&!~(o+"").indexOf("px"))&&(b=Vn(d,"x",a,"px"),v=Vn(d,"y",o,"px")),(p||g||m||_)&&(b=we(b+p-(p*S+g*x)+m),v=we(v+g-(p*T+g*M)+_)),(n||r)&&(E=d.getBBox(),b=we(b+n/100*E.width),v=we(v+r/100*E.height)),E="matrix("+S+","+T+","+x+","+M+","+b+","+v+")",d.setAttribute("transform",E),y&&(d.style[Se]=E)},i0=function(t,e,i,n,r){var a=360,o=Ue(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?vs:1),c=l-n,h=n+c+"deg",f,u;return o&&(f=r.split("_")[1],f==="short"&&(c%=a,c!==c%(a/2)&&(c+=c<0?a:-a)),f==="cw"&&c<0?c=(c+a*Ff)%a-~~(c/a)*a:f==="ccw"&&c>0&&(c=(c-a*Ff)%a-~~(c/a)*a)),t._pt=u=new li(t._pt,e,i,n,c,kg),u.e=h,u.u="deg",t._props.push(i),u},Vf=function(t,e){for(var i in e)t[i]=e[i];return t},n0=function(t,e,i){var n=Vf({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,c,h,f,u,d,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),a[Se]=e,o=Xr(i,1),Ms(i,Se),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Se],a[Se]=e,o=Xr(i,1),a[Se]=c);for(l in _n)c=n[l],h=o[l],c!==h&&r.indexOf(l)<0&&(d=$e(c),p=$e(h),f=d!==p?Vn(i,l,c,p):parseFloat(c),u=parseFloat(h),t._pt=new li(t._pt,o,l,f,u-f,Xc),t._pt.u=p||0,t._props.push(l));Vf(o,n)};oi("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",a=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(o){return t<2?s+o:"border"+o+s});qa[t>1?"border"+s:s]=function(o,l,c,h,f){var u,d;if(arguments.length<4)return u=a.map(function(p){return gn(o,p,c)}),d=u.join(" "),d.split(u[0]).length===5?u[0]:d;u=(h+"").split(" "),d={},a.forEach(function(p,g){return d[p]=u[g]=u[g]||u[(g-1)/2|0]}),o.init(l,d,f)}});var jc={name:"css",register:Yc,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var a=this._props,o=t.style,l=i.vars.startAt,c,h,f,u,d,p,g,m,_,y,b,v,S,T,x,M;$c||Yc(),this.styles=this.styles||qf(t),M=this.styles.props,this.tween=i;for(g in e)if(g!=="autoRound"&&(h=e[g],!(fi[g]&&Bc(g,e,i,n,t,r)))){if(d=typeof h,p=qa[g],d==="function"&&(h=h.call(i,n,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=qs(h)),p)p(this,t,g,h,i)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(g)+"").trim(),h+="",pn.lastIndex=0,pn.test(c)||(m=$e(c),_=$e(h)),_?m!==_&&(c=Vn(t,g,c,_)+_):m&&(h+=m),this.add(o,"setProperty",c,h,n,r,0,0,g),a.push(g),M.push(g,0,o[g]);else if(d!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,n,t,r):l[g],Ue(c)&&~c.indexOf("random(")&&(c=qs(c)),$e(c+"")||c==="auto"||(c+=mi.units[g]||$e(gn(t,g))||""),(c+"").charAt(1)==="="&&(c=gn(t,g))):c=gn(t,g),u=parseFloat(c),y=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),f=parseFloat(h),g in en&&(g==="autoAlpha"&&(u===1&&gn(t,"visibility")==="hidden"&&f&&(u=0),M.push("visibility",0,o.visibility),Hn(this,o,"visibility",u?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=en[g],~g.indexOf(",")&&(g=g.split(",")[0]))),b=g in _n,b){if(this.styles.save(g),d==="string"&&h.substring(0,6)==="var(--"&&(h=Fi(t,h.substring(4,h.indexOf(")"))),f=parseFloat(h)),v||(S=t._gsap,S.renderTransform&&!e.parseTransform||Xr(t,e.parseTransform),T=e.smoothOrigin!==!1&&S.smooth,v=this._pt=new li(this._pt,o,Se,0,1,S.renderTransform,S,0,-1),v.dep=1),g==="scale")this._pt=new li(this._pt,S,"scaleY",S.scaleY,(y?ms(S.scaleY,y+f):f)-S.scaleY||0,Xc),this._pt.u=0,a.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(gi,0,o[gi]),h=Qg(h),S.svg?Zc(t,h,0,T,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==S.zOrigin&&Hn(this,S,"zOrigin",S.zOrigin,_),Hn(this,o,g,Ya(c),Ya(h)));continue}else if(g==="svgOrigin"){Zc(t,h,1,T,0,this);continue}else if(g in Jf){i0(this,S,g,u,y?ms(u,y+h):h);continue}else if(g==="smoothOrigin"){Hn(this,S,"smooth",S.smooth,h);continue}else if(g==="force3D"){S[g]=h;continue}else if(g==="transform"){n0(this,h,t);continue}}else g in o||(g=Js(g)||g);if(b||(f||f===0)&&(u||u===0)&&!Bg.test(h)&&g in o)m=(c+"").substr((u+"").length),f||(f=0),_=$e(h)||(g in mi.units?mi.units[g]:m),m!==_&&(u=Vn(t,g,c,_)),this._pt=new li(this._pt,b?S:o,g,u,(y?ms(u,y+f):f)-u,!b&&(_==="px"||g==="zIndex")&&e.autoRound!==!1?Hg:Xc),this._pt.u=_||0,m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=zg);else if(g in o)Kg.call(this,t,g,c,y?y+h:h);else if(g in t)this.add(t,g,c||t[g],y?y+h:h,n,r);else if(g!=="parseTransform"){Ha(g,h);continue}b||(g in o?M.push(g,0,o[g]):typeof t[g]=="function"?M.push(g,2,t[g]()):M.push(g,1,c||t[g])),a.push(g)}}x&&Gc(this)},render:function(t,e){if(e.tween._time||!Jc())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:gn,aliases:en,getSetter:function(t,e,i){var n=en[e];return n&&n.indexOf(",")<0&&(e=n),e in _n&&e!==gi&&(t._gsap.x||gn(t,"x"))?i&&Nf===i?e==="scale"?Xg:Wg:(Nf=i||{})&&(e==="scale"?qg:Yg):t.style&&!za(t.style[e])?Vg:~e.indexOf("-")?Gg:Xa(t,e)},core:{_removeProperty:Ms,_getMatrix:Qc}};ei.utils.checkPrefix=Js;ei.core.getStyleSaver=qf;(function(s,t,e,i){var n=oi(s+","+t+","+e,function(r){_n[r]=1});oi(t,function(r){mi.units[r]="deg",Jf[r]=1}),en[n[13]]=s+","+t,oi(i,function(r){var a=r.split(":");en[a[1]]=n[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");oi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){mi.units[s]="px"});ei.registerPlugin(jc);var xn=ei.registerPlugin(jc)||ei,DS=xn.core.Tween;var jf=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,Za=()=>!(jf&&jf.matches);function td(s){if(!s)return!1;let t=s.getBoundingClientRect();return t.width>2&&t.height>2}function s0(s){if(!Za()||!td(s))return;let t=s.querySelector(".storyPage, .plate")||s;xn.killTweensOf(t),xn.fromTo(t,{rotateY:-7,x:-22,opacity:.55,transformPerspective:1100,transformOrigin:"0% 50%"},{rotateY:0,x:0,opacity:1,duration:.3,ease:"power2.out",clearProps:"transform,opacity,transformOrigin"})}function r0(s){!Za()||!td(s)||(xn.killTweensOf(s),xn.fromTo(s,{clipPath:"inset(0 100% 0 0)",opacity:.2},{clipPath:"inset(0 0% 0 0)",opacity:1,duration:.3,ease:"power2.out",clearProps:"clipPath,opacity"}))}var Ks=null;function a0({top:s,bot:t}={}){if(ed(),!(!Za()||!s||!t)){Ks=xn.timeline(),Ks.fromTo([s,t],{scaleY:0},{scaleY:1,duration:.5,ease:"power2.out",transformOrigin:(e,i)=>i===s?"50% 0%":"50% 100%",stagger:.06},0);for(let e of[4,14])Ks.to([s,t],{scaleY:1.22,duration:.12,ease:"power2.in",yoyo:!0,repeat:1},e)}}function ed(){Ks&&(Ks.kill(),Ks=null)}window.__motion={pageTurn:s0,logoReveal:r0,endingBeats:a0,stopEnding:ed,get reduced(){return!Za()},get gsap(){return xn.version},lib:xn};var Ld=0,Ih=1,Dd=2;var Rn=1,Nd=2,Sr=3,cn=0,Oe=1,De=2,Cn=0,es=1,br=2,Lh=3,Dh=4,Fd=5;var Us=100,Ud=101,Od=102,Bd=103,kd=104,zd=200,Hd=201,Vd=202,Gd=203,Nh=204,Fh=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,$d=211,Jd=212,Kd=213,Qd=214,So=0,bo=1,wo=2,fr=3,To=4,Eo=5,Ao=6,Ro=7,Uh=0,jd=1,tp=2,_i=0,Oh=1,Bh=2,kh=3,zh=4,Hh=5,Vh=6,Gh=7;var Wh=300,Os=301,wr=302,Tr=303,tl=304,$n=1e3,wi=1001,Co=1002,We=1003,ep=1004;var ga=1005;var ge=1006,el=1007;var qi=1008;var xi=1009,Xh=1010,qh=1011,Er=1012,il=1013,Yi=1014,Zi=1015,Ke=1016,nl=1017,sl=1018,Bs=1020,Yh=35902,Zh=35899,$h=1021,Jh=1022,$i=1023,Tn=1026,Pn=1027,Kh=1028,rl=1029,is=1030,al=1031;var ol=1033,_a=33776,xa=33777,va=33778,ya=33779,ll=35840,cl=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,Ma=37490,_l=37491,xl=37808,vl=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Il=37821,Ll=36492,Dl=36494,Nl=36495,Fl=36283,Ul=36284,Sa=36285,Ol=36286;var jr=2300,Po=2301,yo=2302,Mh=2303,Sh=2400,bh=2401,wh=2402;var ip=3200;var Bl=0,np=1,Ji="",ne="srgb",sn="srgb-linear",ta="linear",jt="srgb";var Mo=7680;var sp=519,rp=512,ap=513,op=514,Qh=515,lp=516,cp=517,jh=518,tu=519,hp=35044,ns=35048;var eu="300 es",Oi=2e3,dr=2001;function o0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function l0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function up(){let s=ea("canvas");return s.style.display="block",s}var id={},pr=null;function iu(...s){let t="THREE."+s.shift();pr?pr("log",t,...s):console.log(t,...s)}function fp(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ct(...s){s=fp(s);let t="THREE."+s.shift();if(pr)pr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=fp(s);let t="THREE."+s.shift();if(pr)pr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Es(...s){let t=s.join(" ");t in id||(id[t]=!0,Ct(...s))}function dp(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var pp={[So]:So,[wo]:Ao,[To]:To,[fr]:Eo,[bo]:bo,[Ao]:wo,[Ro]:Ro,[Eo]:fr},rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,Kr=Math.PI/180,As=180/Math.PI;function Ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[s&255]+ii[s>>8&255]+ii[s>>16&255]+ii[s>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Gt(s,t,e){return Math.max(t,Math.min(e,s))}function nu(s,t){return(s%t+t)%t}function c0(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function h0(s,t,e){return s!==t?(e-s)/(t-s):0}function Qr(s,t,e){return(1-e)*s+e*t}function u0(s,t,e,i){return Qr(s,t,1-Math.exp(-e*i))}function f0(s,t=1){return t-Math.abs(nu(s,t*2)-t)}function d0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function p0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function m0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function g0(s,t){return s+Math.random()*(t-s)}function _0(s){return s*(.5-Math.random())}function x0(s){s!==void 0&&(nd=s);let t=nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function v0(s){return s*Kr}function y0(s){return s*As}function M0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function S0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function su(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function b0(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*f,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*f,o*c);break;case"ZXZ":s.set(l*f,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*d,o*h,o*c);break;default:Ct("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function ru(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(s,t){if(t.constructor===Float32Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gp(s,t){if(t.constructor===Float32Array)return s;let e=ru(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ss={DEG2RAD:Kr,RAD2DEG:As,generateUUID:Ar,clamp:Gt,euclideanModulo:nu,mapLinear:c0,inverseLerp:h0,lerp:Qr,damp:u0,pingpong:f0,smoothstep:d0,smootherstep:p0,randInt:m0,randFloat:g0,randFloatSpread:_0,seededRandom:x0,degToRad:v0,radToDeg:y0,isPowerOfTwo:M0,ceilPowerOfTwo:S0,floorPowerOfTwo:su,setQuaternionFromProperEuler:b0,normalize:gp,denormalize:mp},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ci=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(f!==g||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*g;m<0&&(u=-u,d=-d,p=-p,g=-g,m=-m);let _=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);_=Math.sin(_*y)/b,o=Math.sin(o*y)/b,l=l*_+u*o,c=c*_+d*o,h=h*_+p*o,f=f*_+g*o}else{l=l*_+u*o,c=c*_+d*o,h=h*_+p*o,f=f*_+g*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Ct("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Gt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Gt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new U,sd=new ci,Lt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],g=n[0],m=n[3],_=n[6],y=n[1],b=n[4],v=n[7],S=n[2],T=n[5],x=n[8];return r[0]=a*g+o*y+l*S,r[3]=a*m+o*b+l*T,r[6]=a*_+o*v+l*x,r[1]=c*g+h*y+f*S,r[4]=c*m+h*b+f*T,r[7]=c*_+h*v+f*x,r[2]=u*g+d*y+p*S,r[5]=u*m+d*b+p*T,r[8]=u*_+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(n*c-h*i)*g,t[2]=(o*i-n*a)*g,t[3]=u*g,t[4]=(h*e-n*l)*g,t[5]=(n*r-o*e)*g,t[6]=d*g,t[7]=(i*l-c*e)*g,t[8]=(a*e-i*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eh.makeScale(t,e)),this}rotate(t){return Es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return Es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new Lt,rd=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ad=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){let s={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(n.r=wn(n.r),n.g=wn(n.g),n.b=wn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(n.r=ur(n.r),n.g=ur(n.g),n.b=ur(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ji?ta:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[sn]:{primaries:t,whitePoint:i,transfer:ta,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:t,whitePoint:i,transfer:jt,toXYZ:rd,fromXYZ:ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),s}var qt=w0();function wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ur(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Qs,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qs===void 0&&(Qs=ea("canvas")),Qs.width=t.width,Qs.height=t.height;let n=Qs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Qs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=wn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(wn(e[i]/255)*255):e[i]=wn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},T0=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ih(n[a].image)):r.push(ih(n[a]))}else r=ih(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ih(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Io.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ct("Texture: Unable to serialize Texture."),{})}var E0=0,nh=new U,hi=class s extends rn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=wi,n=wi,r=ge,a=qi,o=$i,l=xi,c=s.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Ar(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nh).x}get height(){return this.source.getSize(nh).y}get depth(){return this.source.getSize(nh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ct(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ct(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $n:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $n:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=Wh;hi.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,v=(d+1)/2,S=(_+1)/2,T=(h+u)/4,x=(f+g)/4,M=(p+m)/4;return b>v&&b>S?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=T/i,r=x/i):v>S?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=T/n,r=M/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=x/r,n=M/r),this.set(i,n,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-g)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Gt(this.x,t.x,e.x),this.y=Gt(this.y,t.y,e.y),this.z=Gt(this.z,t.z,e.z),this.w=Gt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Gt(this.x,t,e),this.y=Gt(this.y,t,e),this.z=Gt(this.z,t,e),this.w=Gt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Lo=class extends rn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new hi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ie=class extends Lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ia=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Do=class extends hi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=We,this.minFilter=We,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Bt=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,f,u,d,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,u,d,p,g,m)}set(t,e,i,n,r,a,o,l,c,h,f,u,d,p,g,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=n,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=u,_[3]=d,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/js.setFromMatrixColumn(t,0).length(),r=1/js.setFromMatrixColumn(t,1).length(),a=1/js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(A0,t,R0)}lookAt(t,e,i){let n=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Gn.crossVectors(i,Si),Gn.lengthSq()===0&&(Math.abs(i.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Gn.crossVectors(i,Si)),Gn.normalize(),$a.crossVectors(Si,Gn),n[0]=Gn.x,n[4]=$a.x,n[8]=Si.x,n[1]=Gn.y,n[5]=$a.y,n[9]=Si.y,n[2]=Gn.z,n[6]=$a.z,n[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],g=i[6],m=i[10],_=i[14],y=i[3],b=i[7],v=i[11],S=i[15],T=n[0],x=n[4],M=n[8],E=n[12],R=n[1],I=n[5],L=n[9],F=n[13],P=n[2],B=n[6],z=n[10],k=n[14],Q=n[3],G=n[7],Z=n[11],tt=n[15];return r[0]=a*T+o*R+l*P+c*Q,r[4]=a*x+o*I+l*B+c*G,r[8]=a*M+o*L+l*z+c*Z,r[12]=a*E+o*F+l*k+c*tt,r[1]=h*T+f*R+u*P+d*Q,r[5]=h*x+f*I+u*B+d*G,r[9]=h*M+f*L+u*z+d*Z,r[13]=h*E+f*F+u*k+d*tt,r[2]=p*T+g*R+m*P+_*Q,r[6]=p*x+g*I+m*B+_*G,r[10]=p*M+g*L+m*z+_*Z,r[14]=p*E+g*F+m*k+_*tt,r[3]=y*T+b*R+v*P+S*Q,r[7]=y*x+b*I+v*B+S*G,r[11]=y*M+b*L+v*z+S*Z,r[15]=y*E+b*F+v*k+S*tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],m=t[11],_=t[15],y=l*d-c*u,b=o*d-c*f,v=o*u-l*f,S=a*d-c*h,T=a*u-l*h,x=a*f-o*h;return e*(g*y-m*b+_*v)-i*(p*y-m*S+_*T)+n*(p*b-g*S+_*x)-r*(p*v-g*T+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],m=t[14],_=t[15],y=e*o-i*a,b=e*l-n*a,v=e*c-r*a,S=i*l-n*o,T=i*c-r*o,x=n*c-r*l,M=h*g-f*p,E=h*m-u*p,R=h*_-d*p,I=f*m-u*g,L=f*_-d*g,F=u*_-d*m,P=y*F-b*L+v*I+S*R-T*E+x*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*F-l*L+c*I)*B,t[1]=(n*L-i*F-r*I)*B,t[2]=(g*x-m*T+_*S)*B,t[3]=(u*T-f*x-d*S)*B,t[4]=(l*R-a*F-c*E)*B,t[5]=(e*F-n*R+r*E)*B,t[6]=(m*v-p*x-_*b)*B,t[7]=(h*x-u*v+d*b)*B,t[8]=(a*L-o*R+c*M)*B,t[9]=(i*R-e*L-r*M)*B,t[10]=(p*T-g*v+_*y)*B,t[11]=(f*v-h*T-d*y)*B,t[12]=(o*E-a*I-l*M)*B,t[13]=(e*I-i*E+n*M)*B,t[14]=(g*b-p*S-m*y)*B,t[15]=(h*S-f*b+u*y)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,g=a*h,m=a*f,_=o*f,y=l*c,b=l*h,v=l*f,S=i.x,T=i.y,x=i.z;return n[0]=(1-(g+_))*S,n[1]=(d+v)*S,n[2]=(p-b)*S,n[3]=0,n[4]=(d-v)*T,n[5]=(1-(u+_))*T,n[6]=(m+y)*T,n[7]=0,n[8]=(p+b)*x,n[9]=(m-y)*x,n[10]=(1-(u+g))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=js.set(n[0],n[1],n[2]).length(),o=js.set(n[4],n[5],n[6]).length(),l=js.set(n[8],n[9],n[10]).length();r<0&&(a=-a),zi.copy(this);let c=1/a,h=1/o,f=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=f,zi.elements[9]*=f,zi.elements[10]*=f,e.setFromRotationMatrix(zi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Oi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,g;if(l)p=r/(a-r),g=a*r/(a-r);else if(o===Oi)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===dr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Oi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,g;if(l)p=1/(a-r),g=a/(a-r);else if(o===Oi)p=-2/(a-r),g=-(a+r)/(a-r);else if(o===dr)p=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},js=new U,zi=new Bt,A0=new U(0,0,0),R0=new U(1,1,1),Gn=new U,$a=new U,Si=new U,od=new Bt,ld=new ci,Wi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return od.makeRotationFromQuaternion(t),this.setFromRotationMatrix(od,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},C0=0,cd=new U,tr=new ci,vn=new Bt,Ja=new U,qr=new U,P0=new U,I0=new ci,hd=new U(1,0,0),ud=new U(0,1,0),fd=new U(0,0,1),dd={type:"added"},L0={type:"removed"},er={type:"childadded",child:null},sh={type:"childremoved",child:null},Le=class s extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new Wi,i=new ci,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Lt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(fd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ja.copy(t):Ja.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(qr,Ja,this.up):vn.lookAt(Ja,qr,this.up),this.quaternion.setFromRotationMatrix(vn),n&&(vn.extractRotation(n.matrixWorld),tr.setFromRotationMatrix(vn),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dd),er.child=t,this.dispatchEvent(er),er.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(L0),sh.child=t,this.dispatchEvent(sh),sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dd),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,P0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,I0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new U(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,i),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function rh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,qt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=qt.workingColorSpace){if(t=nu(t,1),e=Gt(e,0,1),i=Gt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=rh(a,r,t+1/3),this.g=rh(a,r,t),this.b=rh(a,r,t-1/3)}return qt.colorSpaceToWorking(this,n),this}setStyle(t,e=ne){function i(r){r!==void 0&&parseFloat(r)<1&&Ct("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ct("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ct("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){let i=_p[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ct("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wn(t.r),this.g=wn(t.g),this.b=wn(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return qt.workingToColorSpace(ni.copy(this),t),Math.round(Gt(ni.r*255,0,255))*65536+Math.round(Gt(ni.g*255,0,255))*256+Math.round(Gt(ni.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.workingToColorSpace(ni.copy(this),e);let i=ni.r,n=ni.g,r=ni.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=ne){qt.workingToColorSpace(ni.copy(this),t);let e=ni.r,i=ni.g,n=ni.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(Ka);let i=Qr(Wn.h,Ka.h,e),n=Qr(Wn.s,Ka.s,e),r=Qr(Wn.l,Ka.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new vt;vt.NAMES=_p;var sa=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new vt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ra=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new U,yn=new U,ah=new U,Mn=new U,ir=new U,nr=new U,pd=new U,oh=new U,lh=new U,ch=new U,hh=new _e,uh=new _e,fh=new _e,Zn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Hi.subVectors(t,e),n.cross(Hi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Hi.subVectors(n,e),yn.subVectors(i,e),ah.subVectors(t,e);let a=Hi.dot(Hi),o=Hi.dot(yn),l=Hi.dot(ah),c=yn.dot(yn),h=yn.dot(ah),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return hh.setScalar(0),uh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(t,e),uh.fromBufferAttribute(t,i),fh.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(uh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(t,e,i,n){return Hi.subVectors(i,e),yn.subVectors(t,e),Hi.cross(yn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Hi.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ir.subVectors(n,i),nr.subVectors(r,i),oh.subVectors(t,i);let l=ir.dot(oh),c=nr.dot(oh);if(l<=0&&c<=0)return e.copy(i);lh.subVectors(t,n);let h=ir.dot(lh),f=nr.dot(lh);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ir,a);ch.subVectors(t,r);let d=ir.dot(ch),p=nr.dot(ch);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(nr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return pd.subVectors(r,n),o=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(pd,o);let _=1/(m+g+u);return a=g*_,o=u*_,e.copy(i).addScaledVector(ir,a).addScaledVector(nr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xe=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vi):Vi.fromBufferAttribute(r,a),Vi.applyMatrix4(t.matrixWorld),this.expandByPoint(Vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qa.copy(i.boundingBox)),Qa.applyMatrix4(t.matrixWorld),this.union(Qa)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vi),Vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yr),ja.subVectors(this.max,Yr),sr.subVectors(t.a,Yr),rr.subVectors(t.b,Yr),ar.subVectors(t.c,Yr),Xn.subVectors(rr,sr),qn.subVectors(ar,rr),Ss.subVectors(sr,ar);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-Ss.z,Ss.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,Ss.z,0,-Ss.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-Ss.y,Ss.x,0];return!dh(e,sr,rr,ar,ja)||(e=[1,0,0,0,1,0,0,0,1],!dh(e,sr,rr,ar,ja))?!1:(to.crossVectors(Xn,qn),e=[to.x,to.y,to.z],dh(e,sr,rr,ar,ja))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sn=[new U,new U,new U,new U,new U,new U,new U,new U],Vi=new U,Qa=new xe,sr=new U,rr=new U,ar=new U,Xn=new U,qn=new U,Ss=new U,Yr=new U,ja=new U,to=new U,bs=new U;function dh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){bs.fromArray(s,r);let o=n.x*Math.abs(bs.x)+n.y*Math.abs(bs.y)+n.z*Math.abs(bs.z),l=t.dot(bs),c=e.dot(bs),h=i.dot(bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new U,eo=new Nt,N0=0,Jt=class extends rn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=hp,this.updateRanges=[],this.gpuType=Zi,this.version=0,this._normalizationScale=t!==void 0?ru(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eo.fromBufferAttribute(this,e),eo.applyMatrix3(t),this.setXY(e,eo.x,eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var aa=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oa=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Vt=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},F0=new xe,Zr=new U,ph=new U,an=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):F0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zr.subVectors(t,this.center);let e=Zr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Zr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ph.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zr.copy(t.center).add(ph)),this.expandByPoint(Zr.copy(t.center).sub(ph))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},U0=0,Ui=new Bt,mh=new Le,or=new U,bi=new xe,$r=new xe,Ge=new U,se=class s extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(o0(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return mh.lookAt(t),mh.updateMatrix(),this.applyMatrix4(mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(bi.min,$r.min),bi.expandByPoint(Ge),Ge.addVectors(bi.max,$r.max),bi.expandByPoint(Ge)):(bi.expandByPoint($r.min),bi.expandByPoint($r.max))}bi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(or.fromBufferAttribute(t,c),Ge.add(or)),n=Math.max(n,i.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)o[E]=new U,l[E]=new U;let h=new U,f=new U,u=new U,d=new Nt,p=new Nt,g=new Nt,m=new U,_=new U;function y(E,R,I){c[E]=c[R]=c[I]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,I),f.sub(h),u.sub(h),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(f).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),_.copy(u).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(L),o[E].add(m),o[R].add(m),o[I].add(m),l[E].add(_),l[R].add(_),l[I].add(_))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,R=b.length;E<R;++E){let I=b[E],L=I.start,F=I.count;for(let P=L,B=L+F;P<B;P+=3)y(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new U,S=new U,T=new U,x=new U;function M(E){T.fromBufferAttribute(n,E),x.copy(T);let R=o[E];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),S.crossVectors(x,R);let L=S.dot(l[E])<0?-1:1;a.setXYZW(E,v.x,v.y,v.z,L)}for(let E=0,R=i.count;E<R;++E)c[E]&&M(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let _=0;_<h;_++)u[p++]=c[d++]}return new Jt(u,h,f)}if(this.index===null)return Ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gh=new U,O0=new U,B0=new Lt,Gi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=gh.subVectors(i,e).cross(O0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(gh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||B0.getNormalMatrix(t),n=this.coplanarPoint(gh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},k0=0,on=class extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=es,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ct(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ct(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Gi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bn=new U,_h=new U,io=new U,no=new U,_r=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){_h.copy(t).add(e).multiplyScalar(.5),io.copy(e).sub(t).normalize(),no.copy(this.origin).sub(_h);let r=t.distanceTo(e)*.5,a=-this.direction.dot(io),o=no.dot(this.direction),l=-no.dot(io),c=no.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(_h).addScaledVector(io,u),d}intersectSphere(t,e){if(t.radius<0)return null;bn.subVectors(t.center,this.origin);let i=bn.dot(this.direction),n=bn.dot(bn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,g=e.y-a.y,m=e.z-a.z,_=i.x-a.x,y=i.y-a.y,b=i.z-a.z,v=Math.abs(l),S=Math.abs(c),T=Math.abs(h),x,M,E,R,I,L,F,P,B,z,k,Q;if(v>=S&&v>=T?(E=l,L=f,B=p,Q=_,l>=0?(x=c,M=h,R=u,I=d,F=g,P=m,z=y,k=b):(x=h,M=c,R=d,I=u,F=m,P=g,z=b,k=y)):S>=T?(E=c,L=u,B=g,Q=y,c>=0?(x=h,M=l,R=d,I=f,F=m,P=p,z=b,k=_):(x=l,M=h,R=f,I=d,F=p,P=m,z=_,k=b)):(E=h,L=d,B=m,Q=b,h>=0?(x=l,M=c,R=f,I=u,F=p,P=g,z=_,k=y):(x=c,M=l,R=u,I=f,F=g,P=p,z=y,k=_)),E===0)return null;let G=x/E,Z=M/E,tt=1/E,ht=R-G*L,Et=I-Z*L,q=F-G*B,st=P-Z*B,xt=z-G*Q,bt=k-Z*Q,dt=xt*st-bt*q,It=ht*bt-Et*xt,ae=q*Et-st*ht;if(n){if(dt<0||It<0||ae<0)return null}else if((dt<0||It<0||ae<0)&&(dt>0||It>0||ae>0))return null;let At=dt+It+ae;if(At===0)return null;let Zt=tt*(dt*L+It*B+ae*Q);return(At>0?Zt<0:Zt>0)?null:this.at(Zt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},md=new Bt,ws=new _r,so=new an,gd=new U,ro=new U,ao=new U,oo=new U,xh=new U,lo=new U,_d=new U,co=new U,te=class extends Le{constructor(t=new se,e=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(xh.fromBufferAttribute(f,t),a?lo.addScaledVector(xh,h):lo.addScaledVector(xh.sub(e),h))}e.add(lo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),so.copy(i.boundingSphere),so.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(so.containsPoint(ws.origin)===!1&&(ws.intersectSphere(so,gd)===null||ws.origin.distanceToSquared(gd)>(t.far-t.near)**2))&&(md.copy(r).invert(),ws.copy(t.ray).applyMatrix4(md),!(i.boundingBox!==null&&ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=b;v<S;v+=3){let T=o.getX(v),x=o.getX(v+1),M=o.getX(v+2);n=ho(this,_,t,i,c,h,f,T,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let y=o.getX(m),b=o.getX(m+1),v=o.getX(m+2);n=ho(this,a,t,i,c,h,f,y,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let m=u[p],_=a[m.materialIndex],y=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=b;v<S;v+=3){let T=v,x=v+1,M=v+2;n=ho(this,_,t,i,c,h,f,T,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=p,_=g;m<_;m+=3){let y=m,b=m+1,v=m+2;n=ho(this,a,t,i,c,h,f,y,b,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function z0(s,t,e,i,n,r,a,o){let l;if(t.side===Oe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===cn,o),l===null)return null;co.copy(o),co.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(co);return c<e.near||c>e.far?null:{distance:c,point:co.clone(),object:s}}function ho(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ro),s.getVertexPosition(l,ao),s.getVertexPosition(c,oo);let h=z0(s,t,e,i,ro,ao,oo,_d);if(h){let f=new U;Zn.getBarycoord(_d,ro,ao,oo,f),n&&(h.uv=Zn.getInterpolatedAttribute(n,o,l,c,f,new Nt)),r&&(h.uv1=Zn.getInterpolatedAttribute(r,o,l,c,f,new Nt)),a&&(h.normal=Zn.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Zn.getNormal(ro,ao,oo,u.normal),h.face=u,h.barycoord=f}return h}var No=class extends hi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=We,h=We,f,u){super(null,a,o,l,c,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ts=new an,H0=new Nt(.5,.5),uo=new U,Jn=class{constructor(t=new Gi,e=new Gi,i=new Gi,n=new Gi,r=new Gi,a=new Gi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Oi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],g=r[9],m=r[10],_=r[11],y=r[12],b=r[13],v=r[14],S=r[15];if(n[0].setComponents(c-a,d-h,_-p,S-y).normalize(),n[1].setComponents(c+a,d+h,_+p,S+y).normalize(),n[2].setComponents(c+o,d+f,_+g,S+b).normalize(),n[3].setComponents(c-o,d-f,_-g,S-b).normalize(),i)n[4].setComponents(l,u,m,v).normalize(),n[5].setComponents(c-l,d-u,_-m,S-v).normalize();else if(n[4].setComponents(c-l,d-u,_-m,S-v).normalize(),e===Oi)n[5].setComponents(c+l,d+u,_+m,S+v).normalize();else if(e===dr)n[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=H0.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(uo.x=n.normal.x>0?t.max.x:t.min.x,uo.y=n.normal.y>0?t.max.y:t.min.y,uo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new Bt,Fo=class s{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Jn),i[n].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Jn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var xr=class extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Uo=new U,Oo=new U,vd=new Bt,Jr=new _r,fo=new an,vh=new U,yd=new U,Bo=class extends Le{constructor(t=new se,e=new xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Uo.fromBufferAttribute(e,n-1),Oo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Uo.distanceTo(Oo);t.setAttribute("lineDistance",new Vt(i,1))}else Ct("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fo.copy(i.boundingSphere),fo.applyMatrix4(n),fo.radius+=r,t.ray.intersectsSphere(fo)===!1)return;vd.copy(n).invert(),Jr.copy(t.ray).applyMatrix4(vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let _=h.getX(g),y=h.getX(g+1),b=po(this,t,Jr,l,_,y,g);b&&e.push(b)}if(this.isLineLoop){let g=h.getX(p-1),m=h.getX(d),_=po(this,t,Jr,l,g,m,p-1);_&&e.push(_)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,m=p-1;g<m;g+=c){let _=po(this,t,Jr,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=po(this,t,Jr,l,p-1,d,p-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function po(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Uo.fromBufferAttribute(o,n),Oo.fromBufferAttribute(o,r),e.distanceSqToSegment(Uo,Oo,vh,yd)>i)return;vh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vh);if(!(c<t.near||c>t.far))return{distance:c,point:yd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Md=new U,Sd=new U,la=class extends Bo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Md.fromBufferAttribute(e,n),Sd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Md.distanceTo(Sd);t.setAttribute("lineDistance",new Vt(i,1))}else Ct("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ko=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bd=new Bt,Th=new _r,mo=new an,go=new U,Rs=class extends Le{constructor(t=new se,e=new ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(n),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;bd.copy(n).invert(),Th.copy(t.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let m=c.getX(p);go.fromBufferAttribute(f,m),wd(go,m,l,n,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)go.fromBufferAttribute(f,p),wd(go,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(s,t,e,i,n,r,a){let o=Th.distanceSqToPoint(s);if(o<e){let l=new U;Th.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ca=class extends hi{constructor(t=[],e=Os,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends hi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends hi{constructor(t,e,i=Yi,n,r,a,o=We,l=We,c,h=Tn,f=1){if(h!==Tn&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends Xi{constructor(t,e=Yi,i=Os,n,r,a=We,o=We,l,c=Tn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ua=class extends hi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class s extends se{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(f,2));function p(g,m,_,y,b,v,S,T,x,M,E){let R=v/x,I=S/M,L=v/2,F=S/2,P=T/2,B=x+1,z=M+1,k=0,Q=0,G=new U;for(let Z=0;Z<z;Z++){let tt=Z*I-F;for(let ht=0;ht<B;ht++){let Et=ht*R-L;G[g]=Et*y,G[m]=tt*b,G[_]=P,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[_]=T>0?1:-1,h.push(G.x,G.y,G.z),f.push(ht/x),f.push(1-Z/M),k+=1}}for(let Z=0;Z<M;Z++)for(let tt=0;tt<x;tt++){let ht=u+tt+B*Z,Et=u+tt+B*(Z+1),q=u+(tt+1)+B*(Z+1),st=u+(tt+1)+B*Z;l.push(ht,Et,st),l.push(Et,q,st),Q+=6}o.addGroup(d,Q,E),d+=Q,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var fa=class s extends se{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(o,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cs=class s extends se{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],m=i/2,_=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(d,2));function y(){let v=new U,S=new U,T=0,x=(e-t)/i;for(let M=0;M<=r;M++){let E=[],R=M/r,I=R*(e-t)+t;for(let L=0;L<=n;L++){let F=L/n,P=F*l+o,B=Math.sin(P),z=Math.cos(P);S.x=I*B,S.y=-R*i+m,S.z=I*z,f.push(S.x,S.y,S.z),v.set(B,x,z).normalize(),u.push(v.x,v.y,v.z),d.push(F,1-R),E.push(p++)}g.push(E)}for(let M=0;M<n;M++)for(let E=0;E<r;E++){let R=g[E][M],I=g[E+1][M],L=g[E+1][M+1],F=g[E][M+1];(t>0||E!==0)&&(h.push(R,I,F),T+=3),(e>0||E!==r-1)&&(h.push(I,L,F),T+=3)}c.addGroup(_,T,0),_+=T}function b(v){let S=p,T=new Nt,x=new U,M=0,E=v===!0?t:e,R=v===!0?1:-1;for(let L=1;L<=n;L++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let L=0;L<=n;L++){let P=L/n*l+o,B=Math.cos(P),z=Math.sin(P);x.x=E*z,x.y=m*R,x.z=E*B,f.push(x.x,x.y,x.z),u.push(0,R,0),T.x=B*.5+.5,T.y=z*.5*R+.5,d.push(T.x,T.y),p++}for(let L=0;L<n;L++){let F=S+L,P=I+L;v===!0?h.push(P,P+1,F):h.push(P+1,P,F),M+=3}c.addGroup(_,M,v===!0?1:2),_+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var An=class s extends se{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let y=_*u-a;for(let b=0;b<c;b++){let v=b*f-r;p.push(v,-y,0),g.push(0,0,1),m.push(b/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<o;y++){let b=y+c*_,v=y+c*(_+1),S=y+1+c*(_+1),T=y+1+c*_;d.push(b,v,T),d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class s extends se{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,d=[],p=[],g=[],m=[];for(let _=0;_<=i;_++){let y=[],b=_/i,v=a+b*o,S=t*Math.cos(v),T=Math.sqrt(t*t-S*S),x=0;_===0&&a===0?x=.5/e:_===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let E=M/e,R=n+E*r;f.x=-T*Math.cos(R),f.y=S,f.z=T*Math.sin(R),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(E+x,1-b),y.push(c++)}h.push(y)}for(let _=0;_<i;_++)for(let y=0;y<e;y++){let b=h[_][y+1],v=h[_][y],S=h[_+1][y],T=h[_+1][y+1];(_!==0||a>0)&&d.push(b,v,T),(_!==i-1||l<Math.PI)&&d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(g,3)),this.setAttribute("uv",new Vt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ks(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Td(n))n.isRenderTargetTexture?(Ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Td(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ri(s){let t={};for(let e=0;e<s.length;e++){let i=ks(s[e]);for(let n in i)t[n]=i[n]}return t}function Td(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function V0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function au(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var kl={clone:ks,merge:ri},G0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ie=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new vt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Lt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},zo=class extends ie{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},si=class extends on{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ps=class extends si{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ho=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function _o(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sh,endingEnd:Sh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case bh:r=t,o=2*e-i;break;case wh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bh:a=t,l=2*i-e;break;case wh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),g=p*p,m=g*p,_=-u*m+2*u*g-u*p,y=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*g+.5*p,v=d*m-d*g;for(let S=0;S!==o;++S)r[S]=_*a[h+S]+y*a[c+S]+b*a[l+S]+v*a[f+S];return r}},Wo=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Xo=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Kn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),g=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*g+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let g=a[c+p],m=a[l+p],_=d*u+p*2,y=f[_],b=f[_+1],v=t*u+p*2,S=h[v],T=h[v+1],x=q0(i,e,y,S,n);r[p]=xp(x,g,b,T,m)}return r}};function xp(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function X0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function q0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=xp(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=X0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),_o(t.settings)&&(i.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case Mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ct("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return Mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;_o(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;_o(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&l0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===yo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,_o(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ed(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Ad(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=Po;var Qn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=jr;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Yo.prototype.ValueTypeName="color";var Zo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Zo.prototype.ValueTypeName="number";var $o=class extends Kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},da=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends Ti{constructor(t,e,i){super(t,e,i)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=jr;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Jo.prototype.ValueTypeName="vector";var Ko=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vp=new Ko,Qo=class{constructor(t){this.manager=t!==void 0?t:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ls=class extends Is{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},yh=new Bt,Rd=new U,Cd=new U,yr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jn,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Rd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rd),Cd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(yh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(yh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xo=new U,vo=new ci,nn=new U,pa=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xo,vo,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(xo,vo,nn),nn.x===1&&nn.y===1&&nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xo,vo,nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yn=new U,Pd=new Nt,Id=new Nt,Je=class extends pa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=As*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return As*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Pd,Id),e.subVectors(Id,Pd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Eh=class extends yr{constructor(){super(new Je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=As*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ds=class extends Is{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Eh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Ah=class extends yr{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0}},Ns=class extends Is{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fs=class extends pa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rh=class extends yr{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ts=class extends Is{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new Rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var cr=-90,hr=1,Mr=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Je(cr,hr,t,e);n.layers=this.layers,this.add(n);let r=new Je(cr,hr,t,e);r.layers=this.layers,this.add(r);let a=new Je(cr,hr,t,e);a.layers=this.layers,this.add(a);let o=new Je(cr,hr,t,e);o.layers=this.layers,this.add(o);let l=new Je(cr,hr,t,e);l.layers=this.layers,this.add(l);let c=new Je(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=g,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jo=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Y0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Y0(){this._document.hidden===!1&&this.reset()}var ou="\\[\\]\\.:\\/",Z0=new RegExp("["+ou+"]","g"),lu="[^"+ou+"]",$0="[^"+ou.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",lu),K0=/(WCOD+)?/.source.replace("WCOD",$0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),t_=new RegExp("^"+J0+K0+Q0+j0+"$"),e_=["material","materials","bones","map"],Ch=class{constructor(t,e,i){let n=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=t_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);e_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ch;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var US=new Float32Array(1);var Ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function cu(s,t,e,i){let n=i_(i);switch(e){case $h:return s*t;case Kh:return s*t/n.components*n.byteLength;case rl:return s*t/n.components*n.byteLength;case is:return s*t*2/n.components*n.byteLength;case al:return s*t*2/n.components*n.byteLength;case Jh:return s*t*3/n.components*n.byteLength;case $i:return s*t*4/n.components*n.byteLength;case ol:return s*t*4/n.components*n.byteLength;case _a:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case va:case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cl:case ul:return Math.max(s,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(s,8)*Math.max(t,8)/2;case fl:case dl:case ml:case gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case pl:case Ma:case _l:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Nl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Fl:case Ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case Ol:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function i_(s){switch(s){case xi:case Xh:return{byteLength:1,components:1};case Er:case qh:case Ke:return{byteLength:2,components:1};case nl:case sl:return{byteLength:2,components:4};case Yi:case il:case Zi:return{byteLength:4,components:1};case Yh:case Zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Hp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function s_(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var r_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,a_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,o_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,f_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,d_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,p_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,__=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,x_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,v_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,T_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,E_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,C_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N_="gl_FragColor = linearToOutputTexel( gl_FragColor );",F_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,k_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,H_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,J_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ix=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nx=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,px=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ox=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Hx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Gx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,uv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,dv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_v=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,bv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ev=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Cv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Iv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Dv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Uv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ov=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:r_,alphahash_pars_fragment:a_,alphamap_fragment:o_,alphamap_pars_fragment:l_,alphatest_fragment:c_,alphatest_pars_fragment:h_,aomap_fragment:u_,aomap_pars_fragment:f_,batching_pars_vertex:d_,batching_vertex:p_,begin_vertex:m_,beginnormal_vertex:g_,bsdfs:__,iridescence_fragment:x_,bumpmap_pars_fragment:v_,clipping_planes_fragment:y_,clipping_planes_pars_fragment:M_,clipping_planes_pars_vertex:S_,clipping_planes_vertex:b_,color_fragment:w_,color_pars_fragment:T_,color_pars_vertex:E_,color_vertex:A_,common:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:P_,displacementmap_vertex:I_,emissivemap_fragment:L_,emissivemap_pars_fragment:D_,colorspace_fragment:N_,colorspace_pars_fragment:F_,envmap_fragment:U_,envmap_common_pars_fragment:O_,envmap_pars_fragment:B_,envmap_pars_vertex:k_,envmap_physical_pars_fragment:J_,envmap_vertex:z_,fog_vertex:H_,fog_pars_vertex:V_,fog_fragment:G_,fog_pars_fragment:W_,gradientmap_pars_fragment:X_,lightmap_pars_fragment:q_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:Z_,lights_pars_begin:$_,lights_toon_fragment:K_,lights_toon_pars_fragment:Q_,lights_phong_fragment:j_,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:ix,lights_fragment_begin:nx,lights_fragment_maps:sx,lights_fragment_end:rx,lightprobes_pars_fragment:ax,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:fx,map_particle_fragment:dx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:_x,morphcolor_vertex:xx,morphnormal_vertex:vx,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:bx,normal_pars_fragment:wx,normal_pars_vertex:Tx,normal_vertex:Ex,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Cx,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Ix,opaque_fragment:Lx,packing:Dx,premultiplied_alpha_fragment:Nx,project_vertex:Fx,dithering_fragment:Ux,dithering_pars_fragment:Ox,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:zx,shadowmap_pars_vertex:Hx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Gx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:Zx,specularmap_pars_fragment:$x,tonemapping_fragment:Jx,tonemapping_pars_fragment:Kx,transmission_fragment:Qx,transmission_pars_fragment:jx,uv_pars_fragment:tv,uv_pars_vertex:ev,uv_vertex:iv,worldpos_vertex:nv,background_vert:sv,background_frag:rv,backgroundCube_vert:av,backgroundCube_frag:ov,cube_vert:lv,cube_frag:cv,depth_vert:hv,depth_frag:uv,distance_vert:fv,distance_frag:dv,equirect_vert:pv,equirect_frag:mv,linedashed_vert:gv,linedashed_frag:_v,meshbasic_vert:xv,meshbasic_frag:vv,meshlambert_vert:yv,meshlambert_frag:Mv,meshmatcap_vert:Sv,meshmatcap_frag:bv,meshnormal_vert:wv,meshnormal_frag:Tv,meshphong_vert:Ev,meshphong_frag:Av,meshphysical_vert:Rv,meshphysical_frag:Cv,meshtoon_vert:Pv,meshtoon_frag:Iv,points_vert:Lv,points_frag:Dv,shadow_vert:Nv,shadow_frag:Fv,sprite_vert:Uv,sprite_frag:Ov},gt={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},un={basic:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:ri([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:ri([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:ri([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:ri([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:ri([gt.points,gt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:ri([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:ri([gt.common,gt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:ri([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:ri([gt.sprite,gt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:ri([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:ri([gt.lights,gt.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};un.physical={uniforms:ri([un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var zl={r:0,b:0,g:0},Bv=new Bt,Vp=new Lt;Vp.set(-1,0,0,0,1,0,0,0,1);function kv(s,t,e,i,n,r){let a=new vt(0),o=n===!0?0:1,l,c,h=null,f=0,u=null;function d(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let v=y.backgroundBlurriness>0;b=t.get(b,v)}return b}function p(y){let b=!1,v=d(y);v===null?m(a,o):v&&v.isColor&&(m(v,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,b){let v=d(b);v&&v.isCubeTexture?(c===void 0&&(c=new te(new En(1,1,1),new ie({name:"BackgroundCubeMaterial",uniforms:ks(un.backgroundCube.uniforms),vertexShader:un.backgroundCube.vertexShader,fragmentShader:un.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vp),c.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,(h!==v||f!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new te(new An(2,2),new ie({name:"BackgroundMaterial",uniforms:ks(un.background.uniforms),vertexShader:un.background.vertexShader,fragmentShader:un.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(v.colorSpace)!==jt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(zl,au(s)),e.buffers.color.setClear(zl.r,zl.g,zl.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:p,addToRenderList:g,dispose:_}}function zv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(I,L,F,P,B){let z=!1,k=f(I,P,F,L);r!==k&&(r=k,c(r.object)),z=d(I,P,F,B),z&&p(I,P,F,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(I,L,F,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function f(I,L,F,P){let B=P.wireframe===!0,z=i[L.id];z===void 0&&(z={},i[L.id]=z);let k=I.isInstancedMesh===!0?I.id:0,Q=z[k];Q===void 0&&(Q={},z[k]=Q);let G=Q[F.id];G===void 0&&(G={},Q[F.id]=G);let Z=G[B];return Z===void 0&&(Z=u(l()),G[B]=Z),Z}function u(I){let L=[],F=[],P=[];for(let B=0;B<e;B++)L[B]=0,F[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,L,F,P){let B=r.attributes,z=L.attributes,k=0,Q=F.getAttributes();for(let G in Q)if(Q[G].location>=0){let tt=B[G],ht=z[G];if(ht===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),tt===void 0||tt.attribute!==ht||ht&&tt.data!==ht.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(I,L,F,P){let B={},z=L.attributes,k=0,Q=F.getAttributes();for(let G in Q)if(Q[G].location>=0){let tt=z[G];tt===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(tt=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(tt=I.instanceColor));let ht={};ht.attribute=tt,tt&&tt.data&&(ht.data=tt.data),B[G]=ht,k++}r.attributes=B,r.attributesNum=k,r.index=P}function g(){let I=r.newAttributes;for(let L=0,F=I.length;L<F;L++)I[L]=0}function m(I){_(I,0)}function _(I,L){let F=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;F[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),B[I]!==L&&(s.vertexAttribDivisor(I,L),B[I]=L)}function y(){let I=r.newAttributes,L=r.enabledAttributes;for(let F=0,P=L.length;F<P;F++)L[F]!==I[F]&&(s.disableVertexAttribArray(F),L[F]=0)}function b(I,L,F,P,B,z,k){k===!0?s.vertexAttribIPointer(I,L,F,B,z):s.vertexAttribPointer(I,L,F,P,B,z)}function v(I,L,F,P){g();let B=P.attributes,z=F.getAttributes(),k=L.defaultAttributeValues;for(let Q in z){let G=z[Q];if(G.location>=0){let Z=B[Q];if(Z===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(Z=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(Z=I.instanceColor)),Z!==void 0){let tt=Z.normalized,ht=Z.itemSize,Et=t.get(Z);if(Et===void 0)continue;let q=Et.buffer,st=Et.type,xt=Et.bytesPerElement,bt=st===s.INT||st===s.UNSIGNED_INT||Z.gpuType===il;if(Z.isInterleavedBufferAttribute){let dt=Z.data,It=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,ae=Z.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let At=0;At<G.locationSize;At++)_(G.location+At,dt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let At=0;At<G.locationSize;At++)m(G.location+At);s.bindBuffer(s.ARRAY_BUFFER,q);for(let At=0;At<G.locationSize;At++)b(G.location+At,ht/G.locationSize,st,tt,It*xt,(ae+ht/G.locationSize*At)*xt,bt)}else{if(Z.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)_(G.location+dt,Z.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let dt=0;dt<G.locationSize;dt++)m(G.location+dt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let dt=0;dt<G.locationSize;dt++)b(G.location+dt,ht/G.locationSize,st,tt,ht*xt,ht/G.locationSize*dt*xt,bt)}}else if(k!==void 0){let tt=k[Q];if(tt!==void 0)switch(tt.length){case 2:s.vertexAttrib2fv(G.location,tt);break;case 3:s.vertexAttrib3fv(G.location,tt);break;case 4:s.vertexAttrib4fv(G.location,tt);break;default:s.vertexAttrib1fv(G.location,tt)}}}}y()}function S(){E();for(let I in i){let L=i[I];for(let F in L){let P=L[F];for(let B in P){let z=P[B];for(let k in z)h(z[k].object),delete z[k];delete P[B]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let L=i[I.id];for(let F in L){let P=L[F];for(let B in P){let z=P[B];for(let k in z)h(z[k].object),delete z[k];delete P[B]}}delete i[I.id]}function x(I){for(let L in i){let F=i[L];for(let P in F){let B=F[P];if(B[I.id]===void 0)continue;let z=B[I.id];for(let k in z)h(z[k].object),delete z[k];delete B[I.id]}}}function M(I){for(let L in i){let F=i[L],P=I.isInstancedMesh===!0?I.id:0,B=F[P];if(B!==void 0){for(let z in B){let k=B[z];for(let Q in k)h(k[Q].object),delete k[Q];delete B[z]}delete F[P],Object.keys(F).length===0&&delete i[L]}}}function E(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function Hv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Vv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==$i&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==Zi&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ct("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:v,maxSamples:S,samples:T}}function Gv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Gi,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,_=s.get(f);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:i,b=y*4,v=_.clippingState||null;l.value=v,v=h(p,u,b,d);for(let S=0;S!==b;++S)v[S]=e[S];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=d+g*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<_)&&(m=new Float32Array(_));for(let b=0,v=d;b!==g;++b,v+=4)a.copy(f[b]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}var Ta=class extends Ie{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new ca(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new En(5,5,5),r=new ie({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Cn});r.uniforms.tEquirect.value=e;let a=new te(n,r),o=e.minFilter;return e.minFilter===qi&&(e.minFilter=ge),new Mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},yp=256,Wv=3,Xv=20,Gp=256,Wp=16,qv=3,Yv=new U,Zv=new vt,Cr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Mr(1,10,null),this._boxMesh=new te(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Yv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(Zv));let m=new Mr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=g,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yp,su(t))}_fromTexture(t,e){t.mapping===Os||t.mapping===wr?this._setSize(t.image.length===0?yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Mp(t,!1,!1),i=Math.log2(t)-Wv;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Os||t.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$v(),this._integrationMaterial=Jv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Wp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-qv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Mp(s,t,e){return new Ta(s,{minFilter:qi,generateMipmaps:t,type:Ke,colorSpace:sn,depthBuffer:e})}function Ea(s,t,e){return new ie({name:s,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:e,side:Oe,blending:Cn,depthTest:!1,depthWrite:!1})}function $v(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jv(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wp}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kv(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sp(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bp(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Tr||d===tl)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let g=new Ta(p.height);return g.fromEquirectangularTexture(s,u),t.set(u,g),u.addEventListener("dispose",c),o(g.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Tr||d===tl,g=d===Os||d===wr;if(p||g){let m=e.get(u),_=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==_)return i===null&&(i=new Cr(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||g&&y&&l(y)?(i===null&&(i=new Cr(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Tr?u.mapping=Os:d===tl&&(u.mapping=wr),u}function l(u){let d=0,p=6;for(let g=0;g<p;g++)u[g]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function jv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Es("WebGLRenderer: "+i+" extension not supported."),n}}}function ty(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let g=r.get(p);g&&(t.remove(g),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,g){return n[g.id]!==void 0||(g.addEventListener("dispose",o),n[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)t.update(g[m],s.ARRAY_BUFFER)}function f(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let y=g!==null?g.array.length:m.array.length/3-1,b=m.count>=65535?oa:aa,v=new b(Math.ceil(y/3)*6,1),S=v.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,E=0;M<y;M+=3){let R=x[M+0],I=x[M+1],L=x[M+2];S[E++]=R,S[E++]=I,S[E++]=I,S[E++]=L,S[E++]=L,S[E++]=R}}else{_=m.version;for(let x=0,M=0;x<y;x+=3){let E=x+0,R=x+1,I=x+2;S[M++]=E,S[M++]=R,S[M++]=R,S[M++]=I,S[M++]=I,S[M++]=E}}v.version=_;let T=r.get(p);T&&t.remove(T),r.set(p,v)}function u(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in n){let g=n[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function ey(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let g=0;for(let m=0;m<d;m++)g+=u[m];e.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function iy(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function ny(s,t,e){let i=new WeakMap,n=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let E=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),g===!0&&(b=3);let v=o.attributes.position.count*b,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*S*4*f),x=new ia(T,v,S,f);x.type=Zi,x.needsUpdate=!0;let M=b*4;for(let R=0;R<f;R++){let I=m[R],L=_[R],F=y[R],P=v*S*4*R;for(let B=0;B<I.count;B++){let z=B*M;d===!0&&(n.fromBufferAttribute(I,B),T[P+z+0]=n.x,T[P+z+1]=n.y,T[P+z+2]=n.z,T[P+z+3]=0),p===!0&&(n.fromBufferAttribute(L,B),T[P+z+4]=n.x,T[P+z+5]=n.y,T[P+z+6]=n.z,T[P+z+7]=0),g===!0&&(n.fromBufferAttribute(F,B),T[P+z+8]=n.x,T[P+z+9]=n.y,T[P+z+10]=n.z,T[P+z+11]=F.itemSize===4?n.w:1)}}u={count:f,texture:x,size:new Nt(v,S)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function sy(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var ry={[Oh]:"LINEAR_TONE_MAPPING",[Bh]:"REINHARD_TONE_MAPPING",[kh]:"CINEON_TONE_MAPPING",[zh]:"ACES_FILMIC_TONE_MAPPING",[Vh]:"AGX_TONE_MAPPING",[Gh]:"NEUTRAL_TONE_MAPPING",[Hh]:"CUSTOM_TONE_MAPPING"};function ay(s,t,e,i,n,r){let a=new Ie(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new se;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new te(h,f),d=new Fs(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,y=null,b=[],v=!1;this.setSize=function(S,T){a.setSize(S,T),o!==null&&o.setSize(S,T),l!==null&&l.setSize(S,T);for(let x=0;x<b.length;x++){let M=b[x];M.setSize&&M.setSize(S,T)}},this.setEffects=function(S){b=S,v=b.length>0&&b[0].isRenderPass===!0;let T=a.width,x=a.height;b.length>0&&o===null&&(o=new Ie(T,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ie(T,x,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&b.some(E=>E.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Xi(T,x),r===!0&&(c.format=Pn,c.type=Bs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let E=0;E<b.length;E++){let R=b[E];R.setSize&&R.setSize(T,x),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(S,T){if(m||S.toneMapping===_i&&b.length===0)return!1;if(y=T,T!==null){let x=T.width,M=T.height;(a.width!==x||a.height!==M)&&this.setSize(x,M)}return v===!1&&S.setRenderTarget(a),_=S.toneMapping,S.toneMapping=_i,!0},this.hasRenderPass=function(){return v},this.end=function(S,T){S.toneMapping=_,m=!0;let x=a,M=o;for(let E=0;E<b.length;E++){let R=b[E];R.enabled!==!1&&(R.render(S,M,x,T),R.needsSwap!==!1&&(x=M,M=M===o?l:o))}if(p!==S.outputColorSpace||g!==S.toneMapping){p=S.outputColorSpace,g=S.toneMapping,f.defines={},qt.getTransfer(p)===jt&&(f.defines.SRGB_TRANSFER="");let E=ry[g];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,S.setRenderTarget(y),S.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Xp=new hi,qp=new Xi(1,1),Yp=new ha(1),Zp=new ia,$p=new Do,Jp=new ca,wp=[],Tp=[],Ep=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function Pr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=wp[n];if(r===void 0&&(r=new Float32Array(n),wp[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Be(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ke(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Gl(s,t){let e=Tp[t];e===void 0&&(e=new Int32Array(t),Tp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function oy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2fv(this.addr,t),ke(e,t)}}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;s.uniform3fv(this.addr,t),ke(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4fv(this.addr,t),ke(e,t)}}function uy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Rp.set(i),s.uniformMatrix2fv(this.addr,!1,Rp),ke(e,i)}}function fy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Ap.set(i),s.uniformMatrix3fv(this.addr,!1,Ap),ke(e,i)}}function dy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Be(e,i))return;Ep.set(i),s.uniformMatrix4fv(this.addr,!1,Ep),ke(e,i)}}function py(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function my(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2iv(this.addr,t),ke(e,t)}}function gy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3iv(this.addr,t),ke(e,t)}}function _y(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4iv(this.addr,t),ke(e,t)}}function xy(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;s.uniform2uiv(this.addr,t),ke(e,t)}}function yy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;s.uniform3uiv(this.addr,t),ke(e,t)}}function My(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;s.uniform4uiv(this.addr,t),ke(e,t)}}function Wl(s){return s.version===0&&(s.compareFunction=tu,s.needsUpdate=!0),s}function Sy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wl(qp):r=Xp,e.setTexture2D(t||r,n)}function by(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||$p,n)}function wy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wl(Yp):r=Jp,e.setTextureCube(t||r,n)}function Ty(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Zp,n)}function Ey(s){switch(s){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return fy;case 35676:return dy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return vy;case 36295:return yy;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(s,t){s.uniform1fv(this.addr,t)}function Ry(s,t){let e=Pr(t,this.size,2);s.uniform2fv(this.addr,e)}function Cy(s,t){let e=Pr(t,this.size,3);s.uniform3fv(this.addr,e)}function Py(s,t){let e=Pr(t,this.size,4);s.uniform4fv(this.addr,e)}function Iy(s,t){let e=Pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ly(s,t){let e=Pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Dy(s,t){let e=Pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ny(s,t){s.uniform1iv(this.addr,t)}function Fy(s,t){s.uniform2iv(this.addr,t)}function Uy(s,t){s.uniform3iv(this.addr,t)}function Oy(s,t){s.uniform4iv(this.addr,t)}function By(s,t){s.uniform1uiv(this.addr,t)}function ky(s,t){s.uniform2uiv(this.addr,t)}function zy(s,t){s.uniform3uiv(this.addr,t)}function Hy(s,t){s.uniform4uiv(this.addr,t)}function Vy(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wl(qp):a=Xp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Gy(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||$p,r[a])}function Wy(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wl(Yp):a=Jp;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Xy(s,t,e){let i=this.cache,n=t.length,r=Gl(e,n);Be(i,r)||(s.uniform1iv(this.addr,r),ke(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Zp,r[a])}function qy(s){switch(s){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Fy;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return ky;case 36295:return zy;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}var fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qy(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function Cp(s,t){s.seq.push(t),s.map[t.id]=t}function Yy(s,t,e){let i=s.name,n=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),a=hu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Cp(e,c===void 0?new fu(o,s,t):new du(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new pu(o),Cp(e,f)),e=f}}}var Rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yy(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Pp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Zy=37297,$y=0;function Jy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ip=new Lt;function Ky(s){qt._getMatrix(Ip,qt.workingColorSpace,s);let t=`mat3( ${Ip.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(s)){case ta:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return Ct("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Jy(s.getShaderSource(t),o)}else return r}function Qy(s,t){let e=Ky(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jy={[Oh]:"Linear",[Bh]:"Reinhard",[kh]:"Cineon",[zh]:"ACESFilmic",[Vh]:"AgX",[Gh]:"Neutral",[Hh]:"Custom"};function tM(s,t){let e=jy[t];return e===void 0?(Ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Hl=new U;function eM(){qt.getLuminanceCoefficients(Hl);let s=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function nM(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function sM(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function wa(s){return s!==""}function Dp(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Np(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(s){return s.replace(rM,aM)}function aM(s,t){let e=kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var oM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(s){return s.replace(oM,lM)}function lM(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Up(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cM={[Rn]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function hM(s){return cM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uM={[wr]:"ENVMAP_MODE_REFRACTION"};function fM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":uM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dM={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function pM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":dM[s.combine]||"ENVMAP_BLENDING_NONE"}function mM(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fM(e),f=pM(e),u=iM(e),d=nM(r),p=n.createProgram(),g,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(g=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[Up(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?kt.tonemapping_pars_fragment:"",e.toneMapping!==_i?tM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Qy("linearToOutputTexel",e.outputColorSpace),eM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),a=mu(a),a=Dp(a,e),a=Np(a,e),o=mu(o),o=Dp(o,e),o=Np(o,e),a=Fp(a),o=Fp(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+a,b=_+m+o,v=Pp(n,n.VERTEX_SHADER,y),S=Pp(n,n.FRAGMENT_SHADER,b);n.attachShader(p,v),n.attachShader(p,S),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(v)||"",F=n.getShaderInfoLog(S)||"",P=I.trim(),B=L.trim(),z=F.trim(),k=!0,Q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,v,S);else{let G=Lp(n,v,"vertex"),Z=Lp(n,S,"fragment");Dt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+G+`
`+Z)}else P!==""?Ct("WebGLProgram: Program Info Log:",P):(B===""||z==="")&&(Q=!1);Q&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:B,prefix:g},fragmentShader:{log:z,prefix:m}})}n.deleteShader(v),n.deleteShader(S),x=new Rr(n,p),M=sM(n,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=n.getProgramParameter(p,Zy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$y++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var gM=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _u(t),e.set(t,i)),i}},_u=class{constructor(t){this.id=gM++,this.code=t,this.usedTimes=0}};function _M(s){return s===is||s===Ma||s===Sa}function xM(s,t,e,i,n,r){let a=new na,o=new gu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,E,R,I,L){let F=R.fog,P=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||B,z),Q=u[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ct("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,tt=Z!==void 0?Z.length:0,ht=0;P.morphAttributes.position!==void 0&&(ht=1),P.morphAttributes.normal!==void 0&&(ht=2),P.morphAttributes.color!==void 0&&(ht=3);let Et,q,st,xt;if(Q){let mt=un[Q];Et=mt.vertexShader,q=mt.fragmentShader}else{Et=x.vertexShader,q=x.fragmentShader;let mt=o.getVertexShaderStage(x),ee=o.getFragmentShaderStage(x);o.update(x,mt,ee),st=mt.id,xt=ee.id}let bt=s.getRenderTarget(),dt=s.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,ae=I.isBatchedMesh===!0,At=!!x.map,Zt=!!x.matcap,Kt=!!k,Ft=Kt&&k.isPMREMTexture===!0,Te=!!x.aoMap,Ne=!!x.lightMap,ui=!!x.bumpMap&&x.wireframe===!1,ve=!!x.normalMap,Ki=!!x.displacementMap,ze=!!x.emissiveMap,Ri=!!x.metalnessMap,Ci=!!x.roughnessMap,Pi=x.anisotropy>0,O=x.clearcoat>0,Ii=x.diffuseRoughness>0,de=x.dispersion>0,pe=x.retroreflectivity>0,pt=x.iridescence>0,Fe=x.sheen>0,Pt=x.transmission>0,Ut=Pi&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,w=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,et=Ii&&!!x.diffuseRoughnessMap,j=pt&&!!x.iridescenceMap,rt=pt&&!!x.iridescenceThicknessMap,ut=Fe&&!!x.sheenColorMap,$=Fe&&!!x.sheenRoughnessMap,J=!!x.specularMap,ot=!!x.specularColorMap,D=!!x.specularIntensityMap,K=Pt&&!!x.transmissionMap,Y=Pt&&!!x.thicknessMap,lt=!!x.gradientMap,nt=!!x.alphaMap,at=x.alphaTest>0,Tt=!!x.alphaHash,Ht=!!x.extensions,it=_i;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(it=s.toneMapping);let Rt=Ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,zt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:q,defines:x.defines,customVertexShaderID:st,customFragmentShaderID:xt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:ae,batchingColor:ae&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:bt===null?s.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:qt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:At,matcap:Zt,envMap:Kt,envMapMode:Kt&&k.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?Rt.length-1:null,envMapSize:Ft?Rt[0].width:null,aoMap:Te,lightMap:Ne,bumpMap:ui,normalMap:ve,displacementMap:Ki,emissiveMap:ze,normalMapObjectSpace:ve&&x.normalMapType===np,normalMapTangentSpace:ve&&x.normalMapType===Bl,packedNormalMap:ve&&x.normalMapType===Bl&&_M(x.normalMap.format),metalnessMap:Ri,roughnessMap:Ci,anisotropy:Pi,anisotropyMap:Ut,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:Ii,diffuseRoughnessMap:et,dispersion:de,retroreflection:pe,iridescence:pt,iridescenceMap:j,iridescenceThicknessMap:rt,sheen:Fe,sheenColorMap:ut,sheenRoughnessMap:$,specularMap:J,specularColorMap:ot,specularIntensityMap:D,transmission:Pt,transmissionMap:K,thicknessMap:Y,gradientMap:lt,opaque:x.transparent===!1&&x.blending===es&&x.alphaToCoverage===!1,alphaMap:nt,alphaTest:at,alphaHash:Tt,combine:x.combine,mapUv:At&&d(x.map.channel),aoMapUv:Te&&d(x.aoMap.channel),lightMapUv:Ne&&d(x.lightMap.channel),bumpMapUv:ui&&d(x.bumpMap.channel),normalMapUv:ve&&d(x.normalMap.channel),displacementMapUv:Ki&&d(x.displacementMap.channel),emissiveMapUv:ze&&d(x.emissiveMap.channel),metalnessMapUv:Ri&&d(x.metalnessMap.channel),roughnessMapUv:Ci&&d(x.roughnessMap.channel),anisotropyMapUv:Ut&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:D&&d(x.specularIntensityMap.channel),transmissionMapUv:K&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:nt&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ve||Pi),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(At||nt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:ht,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(mt=>mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&E.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:At&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===jt,decodeVideoTextureEmissive:ze&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===De,flipSided:x.side===Oe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ht&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&x.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let E in x.defines)M.push(E),M.push(x.defines[E]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=u[x.type],E;if(M){let R=un[M];E=kl.clone(R.uniforms)}else E=x.uniforms;return E}function b(x,M){let E=h.get(M);return E!==void 0?++E.usedTimes:(E=new mM(s,M,x,n),c.push(E),h.set(M,E)),E}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:T}}function vM(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function yM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Op(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,g,m,_){let y=s[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},s[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=g,y.renderOrder=u.renderOrder,y.z=m,y.group=_),t++,y}function l(u,d,p,g,m,_,y){y.reversedDepth===!0&&(m=-m);let b=o(u,d,p,g,m,_);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(u,d,p,g,m,_){let y=o(u,d,p,g,m,_);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||yM),i.length>1&&i.sort(d||Op),n.length>1&&n.sort(d||Op)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function MM(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Bp,s.set(i,[a])):n>=r.length?(a=new Bp,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function SM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new vt};break;case"SpotLight":e={position:new U,direction:new U,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function bM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var wM=0;function TM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function EM(s){let t=new SM,e=bM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new Bt,a=new Bt;function o(c){let h=0,f=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let d=0,p=0,g=0,m=0,_=0,y=0,b=0,v=0,S=0,T=0,x=0,M=0,E=0,R=0;c.sort(TM);for(let L=0,F=c.length;L<F;L++){let P=c[L],B=P.color,z=P.intensity,k=P.distance,Q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===is?Q=P.shadow.map.texture:Q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*z,f+=B.g*z,u+=B.b*z;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],z);R++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,tt=e.get(P);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[p]=tt,i.sunShadowMap[p]=Q;let ht=Z.getViewportCount();for(let Et=0;Et<ht;Et++)i.sunShadowMatrix[g+Et]=Z.getMatrix(Et),i.sunShadowCascade[g+Et]=Z._cascadeData[Et];g+=ht,p++}i.sun[d]=G,d++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,tt=e.get(P);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,i.directionalShadow[m]=tt,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=G,m++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(B).multiplyScalar(z),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[y]=G;let Z=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,Z.updateMatrices(P),P.castShadow&&E++),i.spotLightMatrix[y]=Z.matrix,P.castShadow){let tt=e.get(P);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,i.spotShadow[y]=tt,i.spotShadowMap[y]=Q,x++}y++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(B).multiplyScalar(z),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=G,b++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let Z=P.shadow,tt=e.get(P);tt.shadowIntensity=Z.intensity,tt.shadowBias=Z.bias,tt.shadowNormalBias=Z.normalBias,tt.shadowRadius=Z.radius,tt.shadowMapSize=Z.mapSize,tt.shadowCameraNear=Z.camera.near,tt.shadowCameraFar=Z.camera.far,i.pointShadow[_]=tt,i.pointShadowMap[_]=Q,i.pointShadowMatrix[_]=P.shadow.matrix,T++}i.point[_]=G,_++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(z),G.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[v]=G,v++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==_||I.spotLength!==y||I.rectAreaLength!==b||I.hemiLength!==v||I.numSunShadows!==p||I.numDirectionalShadows!==S||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==M||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=b,i.point.length=_,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=g,i.sunShadowCascade.length=g,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.sunLength=d,I.directionalLength=m,I.pointLength=_,I.spotLength=y,I.rectAreaLength=b,I.hemiLength=v,I.numSunShadows=p,I.numDirectionalShadows=S,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=M,I.numLightProbes=R,i.version=wM++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let v=c[y];if(v.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(_),f++}else if(v.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(_),u++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(_),p++}else if(v.isRectAreaLight){let S=i.rectArea[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let S=i.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(_),d++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:i}}function kp(s){let t=new EM(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function AM(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new kp(s),t.set(n,[o])):r>=a.length?(o=new kp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var RM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,CM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,PM=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],IM=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],zp=new Bt,ba=new U,uu=new U;function LM(s,t,e){let i=new Jn,n=new Nt,r=new Nt,a=new _e,o=new Ho,l=new Vo,c={},h=e.maxTextureSize,f={[cn]:Oe,[Oe]:cn,[De]:De},u=new ie({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:RM,fragmentShader:CM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new se;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new te(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rn;let _=this.type;this.render=function(T,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Nd&&(Ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rn);let E=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Cn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=_!==this.type;F&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=T.length;P<B;P++){let z=T[P],k=z.shadow;if(k===void 0){Ct("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let Q=k.getFrameExtents();n.multiply(Q),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,k.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Sr){if(z.isPointLight){Ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ie(n.x,n.y,{format:is,type:Ke,minFilter:ge,magFilter:ge,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Xi(n.x,n.y,Zi),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Tn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We}else z.isPointLight?(k.map=new Ta(n.x),k.map.depthTexture=new ha(n.x,Yi)):(k.map=new Ie(n.x,n.y),k.map.depthTexture=new Xi(n.x,n.y,Yi)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Tn,this.type===Rn?(k.map.depthTexture.compareFunction=G?jh:Qh,k.map.depthTexture.minFilter=ge,k.map.depthTexture.magFilter=ge):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=We,k.map.depthTexture.magFilter=We);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let Z=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,M);let tt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let ht=0;ht<Z;ht++){let Et=k.getCamera(ht);if(z.isPointLight){let q=k.camera,st=k.matrix,xt=z.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),ba.setFromMatrixPosition(z.matrixWorld),q.position.copy(ba),uu.copy(q.position),uu.add(PM[ht]),q.up.copy(IM[ht]),q.lookAt(uu),q.updateMatrixWorld(),st.makeTranslation(-ba.x,-ba.y,-ba.z),zp.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(zp,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ht),s.clear();else{ht===0&&(s.setRenderTarget(k.map),s.clear());let q=k.getViewport(ht);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}i=k.getFrustum(ht),v(x,M,Et,z,tt,this.type)}k.isPointLightShadow!==!0&&this.type===Sr&&y(k,M),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(E,R,I)};function y(T,x){let M=t.update(g);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ie(n.x,n.y,{format:is,type:Ke}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,M,u,g,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,M,d,g,null)}function b(T,x,M,E){let R=null,I=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=R.uuid,F=x.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let B=P[F];B===void 0&&(B=R.clone(),P[F]=B,x.addEventListener("dispose",S)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,E===Sr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=M}return R}function v(T,x,M,E,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Sr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=t.update(T),B=T.material;if(Array.isArray(B)){let z=P.groups;for(let k=0,Q=z.length;k<Q;k++){let G=z[k],Z=B[G.materialIndex];if(Z&&Z.visible){let tt=b(T,Z,E,I);T.onBeforeShadow(s,T,x,M,P,tt,G),s.renderBufferDirect(M,null,P,tt,T,G),T.onAfterShadow(s,T,x,M,P,tt,G)}}}else if(B.visible){let z=b(T,B,E,I);T.onBeforeShadow(s,T,x,M,P,z,null),s.renderBufferDirect(M,null,P,z,T,null),T.onAfterShadow(s,T,x,M,P,z,null)}}let F=T.children;for(let P=0,B=F.length;P<B;P++)v(F[P],x,M,E,R,I)}function S(T){T.target.removeEventListener("dispose",S);for(let M in c){let E=c[M],R=T.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function DM(s,t){function e(){let D=!1,K=new _e,Y=null,lt=new _e(0,0,0,0);return{setMask:function(nt){Y!==nt&&!D&&(s.colorMask(nt,nt,nt,nt),Y=nt)},setLocked:function(nt){D=nt},setClear:function(nt,at,Tt,Ht,it){it===!0&&(nt*=Ht,at*=Ht,Tt*=Ht),K.set(nt,at,Tt,Ht),lt.equals(K)===!1&&(s.clearColor(nt,at,Tt,Ht),lt.copy(K))},reset:function(){D=!1,Y=null,lt.set(-1,0,0,0)}}}function i(){let D=!1,K=!1,Y=null,lt=null,nt=null;return{setReversed:function(at){if(K!==at){let Tt=t.get("EXT_clip_control");at?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),K=at;let Ht=nt;nt=null,this.setClear(Ht)}},getReversed:function(){return K},setTest:function(at){at?dt(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(at){Y!==at&&!D&&(s.depthMask(at),Y=at)},setFunc:function(at){if(K&&(at=pp[at]),lt!==at){switch(at){case So:s.depthFunc(s.NEVER);break;case bo:s.depthFunc(s.ALWAYS);break;case wo:s.depthFunc(s.LESS);break;case fr:s.depthFunc(s.LEQUAL);break;case To:s.depthFunc(s.EQUAL);break;case Eo:s.depthFunc(s.GEQUAL);break;case Ao:s.depthFunc(s.GREATER);break;case Ro:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=at}},setLocked:function(at){D=at},setClear:function(at){nt!==at&&(nt=at,K&&(at=1-at),s.clearDepth(at))},reset:function(){D=!1,Y=null,lt=null,nt=null,K=!1}}}function n(){let D=!1,K=null,Y=null,lt=null,nt=null,at=null,Tt=null,Ht=null,it=null;return{setTest:function(Rt){D||(Rt?dt(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(Rt){K!==Rt&&!D&&(s.stencilMask(Rt),K=Rt)},setFunc:function(Rt,zt,mt){(Y!==Rt||lt!==zt||nt!==mt)&&(s.stencilFunc(Rt,zt,mt),Y=Rt,lt=zt,nt=mt)},setOp:function(Rt,zt,mt){(at!==Rt||Tt!==zt||Ht!==mt)&&(s.stencilOp(Rt,zt,mt),at=Rt,Tt=zt,Ht=mt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){it!==Rt&&(s.clearStencil(Rt),it=Rt)},reset:function(){D=!1,K=null,Y=null,lt=null,nt=null,at=null,Tt=null,Ht=null,it=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,S=null,T=null,x=null,M=new vt(0,0,0),E=0,R=!1,I=null,L=null,F=null,P=null,B=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Q>=2);let Z=null,tt={},ht=s.getParameter(s.SCISSOR_BOX),Et=s.getParameter(s.VIEWPORT),q=new _e().fromArray(ht),st=new _e().fromArray(Et);function xt(D,K,Y,lt){let nt=new Uint8Array(4),at=s.createTexture();s.bindTexture(D,at),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Tt=0;Tt<Y;Tt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,nt):s.texImage2D(K+Tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,nt);return at}let bt={};bt[s.TEXTURE_2D]=xt(s.TEXTURE_2D,s.TEXTURE_2D,1),bt[s.TEXTURE_CUBE_MAP]=xt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[s.TEXTURE_2D_ARRAY]=xt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),bt[s.TEXTURE_3D]=xt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(s.DEPTH_TEST),a.setFunc(fr),ui(!1),ve(Ih),dt(s.CULL_FACE),Te(Cn);function dt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function It(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function ae(D,K){return u[D]!==K?(s.bindFramebuffer(D,K),u[D]=K,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=K),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=K),!0):!1}function At(D,K){let Y=p,lt=!1;if(D){Y=d.get(K),Y===void 0&&(Y=[],d.set(K,Y));let nt=D.textures;if(Y.length!==nt.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let at=0,Tt=nt.length;at<Tt;at++)Y[at]=s.COLOR_ATTACHMENT0+at;Y.length=nt.length,lt=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,lt=!0);lt&&s.drawBuffers(Y)}function Zt(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let Kt={[Us]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[Od]:s.FUNC_REVERSE_SUBTRACT};Kt[Bd]=s.MIN,Kt[kd]=s.MAX;let Ft={[zd]:s.ZERO,[Hd]:s.ONE,[Vd]:s.SRC_COLOR,[Nh]:s.SRC_ALPHA,[Zd]:s.SRC_ALPHA_SATURATE,[qd]:s.DST_COLOR,[Wd]:s.DST_ALPHA,[Gd]:s.ONE_MINUS_SRC_COLOR,[Fh]:s.ONE_MINUS_SRC_ALPHA,[Yd]:s.ONE_MINUS_DST_COLOR,[Xd]:s.ONE_MINUS_DST_ALPHA,[$d]:s.CONSTANT_COLOR,[Jd]:s.ONE_MINUS_CONSTANT_COLOR,[Kd]:s.CONSTANT_ALPHA,[Qd]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(D,K,Y,lt,nt,at,Tt,Ht,it,Rt){if(D===Cn){m===!0&&(It(s.BLEND),m=!1);return}if(m===!1&&(dt(s.BLEND),m=!0),D!==Fd){if(D!==_||Rt!==R){if((y!==Us||S!==Us)&&(s.blendEquation(s.FUNC_ADD),y=Us,S=Us),Rt)switch(D){case es:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.ONE,s.ONE);break;case Lh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",D);break}else switch(D){case es:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Lh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",D);break}b=null,v=null,T=null,x=null,M.set(0,0,0),E=0,_=D,R=Rt}return}nt=nt||K,at=at||Y,Tt=Tt||lt,(K!==y||nt!==S)&&(s.blendEquationSeparate(Kt[K],Kt[nt]),y=K,S=nt),(Y!==b||lt!==v||at!==T||Tt!==x)&&(s.blendFuncSeparate(Ft[Y],Ft[lt],Ft[at],Ft[Tt]),b=Y,v=lt,T=at,x=Tt),(Ht.equals(M)===!1||it!==E)&&(s.blendColor(Ht.r,Ht.g,Ht.b,it),M.copy(Ht),E=it),_=D,R=!1}function Ne(D,K){D.side===De?It(s.CULL_FACE):dt(s.CULL_FACE);let Y=D.side===Oe;K&&(Y=!Y),ui(Y),D.blending===es&&D.transparent===!1?Te(Cn):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let lt=D.stencilWrite;o.setTest(lt),lt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ze(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function ui(D){I!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),I=D)}function ve(D){D!==Ld?(dt(s.CULL_FACE),D!==L&&(D===Ih?s.cullFace(s.BACK):D===Dd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),L=D}function Ki(D){D!==F&&(k&&s.lineWidth(D),F=D)}function ze(D,K,Y){D?(dt(s.POLYGON_OFFSET_FILL),(P!==K||B!==Y)&&(P=K,B=Y,a.getReversed()&&(K=-K,Y=-Y),s.polygonOffset(K,Y))):It(s.POLYGON_OFFSET_FILL)}function Ri(D){D?dt(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function Ci(D){D===void 0&&(D=s.TEXTURE0+z-1),Z!==D&&(s.activeTexture(D),Z=D)}function Pi(D,K,Y){Y===void 0&&(Z===null?Y=s.TEXTURE0+z-1:Y=Z);let lt=tt[Y];lt===void 0&&(lt={type:void 0,texture:void 0},tt[Y]=lt),(lt.type!==D||lt.texture!==K)&&(Z!==Y&&(s.activeTexture(Y),Z=Y),s.bindTexture(D,K||bt[D]),lt.type=D,lt.texture=K)}function O(){let D=tt[Z];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ii(){try{s.compressedTexImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function de(){try{s.compressedTexImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function pe(){try{s.texSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function pt(){try{s.texSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Fe(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Pt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function Ut(){try{s.texStorage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function C(){try{s.texStorage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function w(){try{s.texImage2D(...arguments)}catch(D){Dt("WebGLState:",D)}}function V(){try{s.texImage3D(...arguments)}catch(D){Dt("WebGLState:",D)}}function et(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function j(D,K){f[D]!==K&&(s.pixelStorei(D,K),f[D]=K)}function rt(D){q.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function ut(D){st.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),st.copy(D))}function $(D,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let lt=Y.get(D);lt===void 0&&(lt=s.getUniformBlockIndex(K,D.name),s.uniformBlockBinding(K,lt,lt),Y.set(D,lt))}function J(D,K,Y){let nt=c.get(K).get(D);l[nt]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,nt,Y),l[nt]=Y)}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},Z=null,tt={},u={},l={},d=new WeakMap,p=[],g=null,m=!1,_=null,y=null,b=null,v=null,S=null,T=null,x=null,M=new vt(0,0,0),E=0,R=!1,I=null,L=null,F=null,P=null,B=null,q.set(0,0,s.canvas.width,s.canvas.height),st.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:It,bindFramebuffer:ae,drawBuffers:At,useProgram:Zt,setBlending:Te,setMaterial:Ne,setFlipSided:ui,setCullFace:ve,setLineWidth:Ki,setPolygonOffset:ze,setScissorTest:Ri,activeTexture:Ci,bindTexture:Pi,unbindTexture:O,compressedTexImage2D:Ii,compressedTexImage3D:de,texImage2D:w,texImage3D:V,pixelStorei:j,getParameter:et,updateUBOMapping:$,uniformBlockBinding:J,texStorage2D:Ut,texStorage3D:C,texSubImage2D:pe,texSubImage3D:pt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Pt,scissor:rt,viewport:ut,reset:ot}}function NM(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,g=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,w){return m?new OffscreenCanvas(C,w):ea("canvas")}function y(C,w,V){let et=1,j=Ut(C);if((j.width>V||j.height>V)&&(et=V/Math.max(j.width,j.height)),et<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let rt=Math.floor(et*j.width),ut=Math.floor(et*j.height);u===void 0&&(u=_(rt,ut));let $=w?_(rt,ut):u;return $.width=rt,$.height=ut,$.getContext("2d").drawImage(C,0,0,rt,ut),Ct("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+rt+"x"+ut+")."),$}else return"data"in C&&Ct("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function b(C){return C.generateMipmaps}function v(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,w,V,et,j,rt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut;et&&(ut=t.get("EXT_texture_norm16"),ut||Ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=w;if(w===s.RED&&(V===s.FLOAT&&($=s.R32F),V===s.HALF_FLOAT&&($=s.R16F),V===s.UNSIGNED_BYTE&&($=s.R8),V===s.UNSIGNED_SHORT&&ut&&($=ut.R16_EXT),V===s.SHORT&&ut&&($=ut.R16_SNORM_EXT)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.R8UI),V===s.UNSIGNED_SHORT&&($=s.R16UI),V===s.UNSIGNED_INT&&($=s.R32UI),V===s.BYTE&&($=s.R8I),V===s.SHORT&&($=s.R16I),V===s.INT&&($=s.R32I)),w===s.RG&&(V===s.FLOAT&&($=s.RG32F),V===s.HALF_FLOAT&&($=s.RG16F),V===s.UNSIGNED_BYTE&&($=s.RG8),V===s.UNSIGNED_SHORT&&ut&&($=ut.RG16_EXT),V===s.SHORT&&ut&&($=ut.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RG8UI),V===s.UNSIGNED_SHORT&&($=s.RG16UI),V===s.UNSIGNED_INT&&($=s.RG32UI),V===s.BYTE&&($=s.RG8I),V===s.SHORT&&($=s.RG16I),V===s.INT&&($=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGB8UI),V===s.UNSIGNED_SHORT&&($=s.RGB16UI),V===s.UNSIGNED_INT&&($=s.RGB32UI),V===s.BYTE&&($=s.RGB8I),V===s.SHORT&&($=s.RGB16I),V===s.INT&&($=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&($=s.RGBA8UI),V===s.UNSIGNED_SHORT&&($=s.RGBA16UI),V===s.UNSIGNED_INT&&($=s.RGBA32UI),V===s.BYTE&&($=s.RGBA8I),V===s.SHORT&&($=s.RGBA16I),V===s.INT&&($=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_SHORT&&ut&&($=ut.RGB16_EXT),V===s.SHORT&&ut&&($=ut.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),w===s.RGBA){let J=rt?ta:qt.getTransfer(j);V===s.FLOAT&&($=s.RGBA32F),V===s.HALF_FLOAT&&($=s.RGBA16F),V===s.UNSIGNED_BYTE&&($=J===jt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ut&&($=ut.RGBA16_EXT),V===s.SHORT&&ut&&($=ut.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(C,w){let V;return C?w===null||w===Yi||w===Bs?V=s.DEPTH24_STENCIL8:w===Zi?V=s.DEPTH32F_STENCIL8:w===Er&&(V=s.DEPTH24_STENCIL8,Ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Bs?V=s.DEPTH_COMPONENT24:w===Zi?V=s.DEPTH_COMPONENT32F:w===Er&&(V=s.DEPTH_COMPONENT16),V}function M(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==We&&C.minFilter!==ge?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){let w=new WeakRef(C);i.get(C).__ref=w,p.add(w),g.register(C,w,w)}function R(C){let w=i.get(C).__ref;w!==void 0&&(p.delete(w),g.unregister(w))}function I(C){F(C.target)}function L(C){P(C.target)}function F(C){C.removeEventListener("dispose",I),R(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",L),R(C),Q(C)}function B(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):F(w))}p.clear(),f.clear()}function z(C){let w=i.get(C);if(w.__webglInit===void 0)return;let V=C.source,et=d.get(V);if(et){let j=et[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(C),Object.keys(et).length===0&&d.delete(V)}i.remove(C)}function k(C){let w=i.get(C);s.deleteTexture(w.__webglTexture);let V=C.source,et=d.get(V);delete et[w.__cacheKey],a.memory.textures--}function Q(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&F(V),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let rt=0;rt<w.__webglFramebuffer[j].length;rt++)s.deleteFramebuffer(w.__webglFramebuffer[j][rt]);else s.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)s.deleteFramebuffer(w.__webglFramebuffer[j]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let et=C.textures;for(let j=0,rt=et.length;j<rt;j++){let ut=i.get(et[j]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),i.remove(et[j])}i.remove(C)}let G=0;function Z(){G=0}function tt(){return G}function ht(C){G=C}function Et(){let C=G;return C>=n.maxTextures&&Ct("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,C}function q(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function st(C,w){let V=i.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let et=C.image;if(et===null)Ct("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(V,C,w);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function xt(C,w){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ne(V,C,w);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function bt(C,w){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ne(V,C,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function dt(C,w){let V=i.get(C);if(C.version>0&&V.__version!==C.version){ui(V,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let It={[$n]:s.REPEAT,[wi]:s.CLAMP_TO_EDGE,[Co]:s.MIRRORED_REPEAT},ae={[We]:s.NEAREST,[ep]:s.NEAREST_MIPMAP_NEAREST,[ga]:s.NEAREST_MIPMAP_LINEAR,[ge]:s.LINEAR,[el]:s.LINEAR_MIPMAP_NEAREST,[qi]:s.LINEAR_MIPMAP_LINEAR},At={[rp]:s.NEVER,[tu]:s.ALWAYS,[ap]:s.LESS,[Qh]:s.LEQUAL,[op]:s.EQUAL,[jh]:s.GEQUAL,[lp]:s.GREATER,[cp]:s.NOTEQUAL};function Zt(C,w){if(w.type===Zi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===ge||w.magFilter===el||w.magFilter===ga||w.magFilter===qi||w.minFilter===ge||w.minFilter===el||w.minFilter===ga||w.minFilter===qi)&&Ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,It[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,It[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,It[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ae[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ae[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,At[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===We||w.minFilter!==ga&&w.minFilter!==qi||w.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",I),E(w));let et=w.source,j=d.get(et);j===void 0&&(j={},d.set(et,j));let rt=q(w);if(rt!==C.__cacheKey){j[rt]===void 0&&(j[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[rt].usedTimes++;let ut=j[C.__cacheKey];ut!==void 0&&(j[C.__cacheKey].usedTimes--,ut.usedTimes===0&&k(w)),C.__cacheKey=rt,C.__webglTexture=j[rt].texture}return V}function Ft(C,w,V){return Math.floor(Math.floor(C/V)/w)}function Te(C,w,V,et){let rt=C.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,et,w.data);else{rt.sort((D,K)=>D.start-K.start);let ut=0;for(let D=1;D<rt.length;D++){let K=rt[ut],Y=rt[D],lt=K.start+K.count,nt=Ft(Y.start,w.width,4),at=Ft(K.start,w.width,4);Y.start<=lt+1&&nt===at&&Ft(Y.start+Y.count-1,w.width,4)===nt?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++ut,rt[ut]=Y)}rt.length=ut+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let D=0,K=rt.length;D<K;D++){let Y=rt[D],lt=Math.floor(Y.start/4),nt=Math.ceil(Y.count/4),at=lt%w.width,Tt=Math.floor(lt/w.width),Ht=nt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(s.TEXTURE_2D,0,at,Tt,Ht,it,V,et,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function Ne(C,w,V){let et=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(et=s.TEXTURE_3D);let j=Kt(C,w),rt=w.source;e.bindTexture(et,C.__webglTexture,s.TEXTURE0+V);let ut=i.get(rt);if(rt.version!==ut.__version||j===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let it=qt.getPrimaries(qt.workingColorSpace),Rt=w.colorSpace===Ji?null:qt.getPrimaries(w.colorSpace),zt=w.colorSpace===Ji||it===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let J=y(w.image,!1,n.maxTextureSize);J=Pt(w,J);let ot=r.convert(w.format,w.colorSpace),D=r.convert(w.type),K=T(w.internalFormat,ot,D,w.normalized,w.colorSpace,w.isVideoTexture);Zt(et,w);let Y,lt=w.mipmaps,nt=w.isVideoTexture!==!0,at=ut.__version===void 0||j===!0,Tt=rt.dataReady,Ht=M(w,J);if(w.isDepthTexture)K=x(w.format===Pn,w.type),at&&(nt?e.texStorage2D(s.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,ot,D,null));else if(w.isDataTexture)if(lt.length>0){nt&&at&&e.texStorage2D(s.TEXTURE_2D,Ht,K,lt[0].width,lt[0].height);for(let it=0,Rt=lt.length;it<Rt;it++)Y=lt[it],nt?Tt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,D,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,ot,D,Y.data);w.generateMipmaps=!1}else nt?(at&&e.texStorage2D(s.TEXTURE_2D,Ht,K,J.width,J.height),Tt&&Te(w,J,ot,D)):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,ot,D,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){nt&&at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,K,lt[0].width,lt[0].height,J.depth);for(let it=0,Rt=lt.length;it<Rt;it++)if(Y=lt[it],w.format!==$i)if(ot!==null)if(nt){if(Tt)if(w.layerUpdates.size>0){let zt=cu(Y.width,Y.height,w.format,w.type);for(let mt of w.layerUpdates){let ee=Y.data.subarray(mt*zt/Y.data.BYTES_PER_ELEMENT,(mt+1)*zt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,mt,Y.width,Y.height,1,ot,ee)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else nt?Tt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Y.width,Y.height,J.depth,ot,D,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,K,Y.width,Y.height,J.depth,0,ot,D,Y.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{nt&&at&&e.texStorage2D(s.TEXTURE_2D,Ht,K,lt[0].width,lt[0].height);for(let it=0,Rt=lt.length;it<Rt;it++)Y=lt[it],w.format!==$i?ot!==null?nt?Tt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,Y.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):nt?Tt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Y.width,Y.height,ot,D,Y.data):e.texImage2D(s.TEXTURE_2D,it,K,Y.width,Y.height,0,ot,D,Y.data)}else if(w.isDataArrayTexture)if(nt){if(at&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ht,K,J.width,J.height,J.depth),Tt)if(w.layerUpdates.size>0){let it=cu(J.width,J.height,w.format,w.type);for(let Rt of w.layerUpdates){let zt=J.data.subarray(Rt*it/J.data.BYTES_PER_ELEMENT,(Rt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Rt,J.width,J.height,1,ot,D,zt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,D,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ot,D,J.data);else if(w.isData3DTexture)nt?(at&&e.texStorage3D(s.TEXTURE_3D,Ht,K,J.width,J.height,J.depth),Tt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,D,J.data)):e.texImage3D(s.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ot,D,J.data);else if(w.isFramebufferTexture){if(at)if(nt)e.texStorage2D(s.TEXTURE_2D,Ht,K,J.width,J.height);else{let it=J.width,Rt=J.height;for(let zt=0;zt<Ht;zt++)e.texImage2D(s.TEXTURE_2D,zt,K,it,Rt,0,ot,D,null),it>>=1,Rt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let it=s.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),J.parentNode!==it){it.appendChild(J),f.add(w),it.onpaint=Rt=>{let zt=Rt.changedElements;for(let mt of f)zt.includes(mt.image)&&(mt.needsUpdate=!0)},it.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let zt=s.RGBA,mt=s.RGBA,ee=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,zt,mt,ee,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(nt&&at){let it=Ut(lt[0]);e.texStorage2D(s.TEXTURE_2D,Ht,K,it.width,it.height)}for(let it=0,Rt=lt.length;it<Rt;it++)Y=lt[it],nt?Tt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ot,D,Y):e.texImage2D(s.TEXTURE_2D,it,K,ot,D,Y);w.generateMipmaps=!1}else if(nt){if(at){let it=Ut(J);e.texStorage2D(s.TEXTURE_2D,Ht,K,it.width,it.height)}Tt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,D,J)}else e.texImage2D(s.TEXTURE_2D,0,K,ot,D,J);b(w)&&w.mipmapsAutoUpdate===!0&&v(et),ut.__version=rt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ui(C,w,V){if(w.image.length!==6)return;let et=Kt(C,w),j=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+V);let rt=i.get(j);if(j.version!==rt.__version||et===!0){e.activeTexture(s.TEXTURE0+V);let ut=qt.getPrimaries(qt.workingColorSpace),$=w.colorSpace===Ji?null:qt.getPrimaries(w.colorSpace),J=w.colorSpace===Ji||ut===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,K=[];for(let mt=0;mt<6;mt++)!ot&&!D?K[mt]=y(w.image[mt],!0,n.maxCubemapSize):K[mt]=D?w.image[mt].image:w.image[mt],K[mt]=Pt(w,K[mt]);let Y=K[0],lt=r.convert(w.format,w.colorSpace),nt=r.convert(w.type),at=T(w.internalFormat,lt,nt,w.normalized,w.colorSpace),Tt=w.isVideoTexture!==!0,Ht=rt.__version===void 0||et===!0,it=j.dataReady,Rt=M(w,Y);Zt(s.TEXTURE_CUBE_MAP,w);let zt;if(w.isDepthTexture){if(at=x(w.format===Pn,w.type),Ht)if(Tt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,at,Y.width,Y.height);else for(let mt=0;mt<6;mt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,Y.width,Y.height,0,lt,nt,null)}else if(ot){Tt&&Ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,at,Y.width,Y.height);for(let mt=0;mt<6;mt++){zt=K[mt].mipmaps;for(let ee=0;ee<zt.length;ee++){let He=zt[ee];w.format!==$i?lt!==null?Tt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,He.width,He.height,lt,He.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,at,He.width,He.height,0,He.data):Ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,0,0,He.width,He.height,lt,nt,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee,at,He.width,He.height,0,lt,nt,He.data)}}}else{if(zt=w.mipmaps,Tt&&Ht){zt.length>0&&Rt++;let mt=Ut(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,at,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(D){Tt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,K[mt].width,K[mt].height,lt,nt,K[mt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,K[mt].width,K[mt].height,0,lt,nt,K[mt].data);for(let ee=0;ee<zt.length;ee++){let Dn=zt[ee].image[mt].image;Tt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,Dn.width,Dn.height,lt,nt,Dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,at,Dn.width,Dn.height,0,lt,nt,Dn.data)}}else{Tt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,lt,nt,K[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,at,lt,nt,K[mt]);for(let ee=0;ee<zt.length;ee++){let He=zt[ee];Tt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,0,0,lt,nt,He.image[mt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ee+1,at,lt,nt,He.image[mt])}}}b(w)&&w.mipmapsAutoUpdate===!0&&v(s.TEXTURE_CUBE_MAP),rt.__version=j.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ve(C,w,V,et,j,rt){let ut=r.convert(V.format,V.colorSpace),$=r.convert(V.type),J=T(V.internalFormat,ut,$,V.normalized,V.colorSpace),ot=i.get(w),D=i.get(V);if(D.__renderTarget=w,!ot.__hasExternalTextures){let K=Math.max(1,w.width>>rt),Y=Math.max(1,w.height>>rt);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,rt,J,K,Y,w.depth,0,ut,$,null):e.texImage2D(j,rt,J,K,Y,0,ut,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,j,D.__webglTexture,0,pe(w)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,j,D.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ki(C,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let et=w.depthTexture,j=et&&et.isDepthTexture?et.type:null,rt=x(w.stencilBuffer,j),ut=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(w),rt,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(w),rt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,rt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,C)}else{let et=w.textures;for(let j=0;j<et.length;j++){let rt=et[j],ut=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),J=T(rt.internalFormat,ut,$,rt.normalized,rt.colorSpace);pt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe(w),J,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe(w),J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ze(C,w,V){let et=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(w.depthTexture);j.__renderTarget=w;let rt=et?w.depthTexture.image[0]:w.depthTexture.image;(!j.__webglTexture||rt.width!==w.width||rt.height!==w.height)&&(rt.width=w.width,rt.height=w.height,w.depthTexture.needsUpdate=!0),et?dt(w.depthTexture,0):st(w.depthTexture,0);let ut=j.__webglTexture,$=pe(w),J=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ot=w.depthTexture.format===Pn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===Tn)pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,ut,0);else if(w.depthTexture.format===Pn)pt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,J,ut,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ot,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ri(C){let w=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let et=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),et){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,et.removeEventListener("dispose",j)};et.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=et}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let et=0;et<6;et++)ze(w.__webglFramebuffer[et],C,et);else C.texture.mipmaps.length>0?ze(w.__webglFramebuffer[0],C,0):ze(w.__webglFramebuffer,C,0);else if(V){w.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[et]),w.__webglDepthbuffer[et]===void 0)w.__webglDepthbuffer[et]=s.createRenderbuffer(),Ki(w.__webglDepthbuffer[et],C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ki(w.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ci(C,w,V){let et=i.get(C);w!==void 0&&ve(et.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ri(C)}function Pi(C){let w=C.texture,V=i.get(C),et=i.get(w);C.addEventListener("dispose",L),E(C);let j=C.textures,rt=C.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=w.version,a.memory.textures++),rt){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(w.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let J=0;J<w.mipmaps.length;J++)V.__webglFramebuffer[$][J]=s.createFramebuffer()}else V.__webglFramebuffer[$]=s.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<w.mipmaps.length;$++)V.__webglFramebuffer[$]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ut)for(let $=0,J=j.length;$<J;$++){let ot=i.get(j[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let J=j[$];V.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let ot=r.convert(J.format,J.colorSpace),D=r.convert(J.type),K=T(J.internalFormat,ot,D,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=pe(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,K,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,V.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Ki(V.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,w);for(let $=0;$<6;$++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ve(V.__webglFramebuffer[$][J],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ve(V.__webglFramebuffer[$],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);b(w)?v(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let $=0,J=j.length;$<J;$++){let ot=j[$],D=i.get(ot),K=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,D.__webglTexture),Zt(K,ot),ve(V.__webglFramebuffer,C,ot,s.COLOR_ATTACHMENT0+$,K,0),b(ot)&&v(K)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),Zt($,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)ve(V.__webglFramebuffer[J],C,w,s.COLOR_ATTACHMENT0,$,J);else ve(V.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,$,0);b(w)?v($):w.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Ri(C)}function O(C){let w=C.textures;for(let V=0,et=w.length;V<et;V++){let j=w[V];if(b(j)&&j.mipmapsAutoUpdate===!0){let rt=S(C),ut=i.get(j).__webglTexture;e.bindTexture(rt,ut),v(rt),e.unbindTexture()}}}let Ii=[];function de(C){if(C.samples>0){if(pt(C)===!1){let w=C.textures,V=C.width,et=C.height,j=s.COLOR_BUFFER_BIT,rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=i.get(C),$=w.length>1;if($)for(let ot=0;ot<w.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ot=0;ot<w.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let D=i.get(w[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,V,et,0,0,V,et,j,s.NEAREST),l===!0&&(Ii.length=0,Ii.push(s.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ii.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ii))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<w.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ut.__webglColorRenderbuffer[ot]);let D=i.get(w[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function pe(C){return Math.min(n.maxSamples,C.samples)}function pt(C){let w=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fe(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Pt(C,w){let V=C.colorSpace,et=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==sn&&V!==Ji&&(qt.getTransfer(V)===jt?(et!==$i||j!==xi)&&Ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",V)),w}function Ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Et,this.resetTextureUnits=Z,this.getTextureUnits=tt,this.setTextureUnits=ht,this.setTexture2D=st,this.setTexture2DArray=xt,this.setTexture3D=bt,this.setTextureCube=dt,this.rebindTextures=Ci,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Ri,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=pt,this.dispose=B}function FM(s,t){function e(i,n=Ji){let r,a=qt.getTransfer(n);if(i===xi)return s.UNSIGNED_BYTE;if(i===nl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===sl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xh)return s.BYTE;if(i===qh)return s.SHORT;if(i===Er)return s.UNSIGNED_SHORT;if(i===il)return s.INT;if(i===Yi)return s.UNSIGNED_INT;if(i===Zi)return s.FLOAT;if(i===Ke)return s.HALF_FLOAT;if(i===$h)return s.ALPHA;if(i===Jh)return s.RGB;if(i===$i)return s.RGBA;if(i===Tn)return s.DEPTH_COMPONENT;if(i===Pn)return s.DEPTH_STENCIL;if(i===Kh)return s.RED;if(i===rl)return s.RED_INTEGER;if(i===is)return s.RG;if(i===al)return s.RG_INTEGER;if(i===ol)return s.RGBA_INTEGER;if(i===_a||i===xa||i===va||i===ya)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ll||i===cl||i===hl||i===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===dl||i===pl||i===ml||i===gl||i===Ma||i===_l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fl||i===dl)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===pl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return r.COMPRESSED_R11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===xl||i===vl||i===yl||i===Ml||i===Sl||i===bl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl||i===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===xl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ml)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pl)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Il)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ll||i===Dl||i===Nl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ll)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fl||i===Ul||i===Sa||i===Ol)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var UM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ie({vertexShader:UM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vu=class extends rn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",m=new xu,_={},y=e.getContextAttributes(),b=null,v=null,S=[],T=[],x=new Nt,M=null,E=null,R=new Je;R.viewport=new _e;let I=new Je;I.viewport=new _e;let L=[R,I],F=new jo,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let st=S[q];return st===void 0&&(st=new gr,S[q]=st),st.getTargetRaySpace()},this.getControllerGrip=function(q){let st=S[q];return st===void 0&&(st=new gr,S[q]=st),st.getGripSpace()},this.getHand=function(q){let st=S[q];return st===void 0&&(st=new gr,S[q]=st),st.getHandSpace()};function z(q){let st=T.indexOf(q.inputSource);if(st===-1)return;let xt=S[st];xt!==void 0&&(xt.update(q.inputSource,q.frame,c||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){n.removeEventListener("select",z),n.removeEventListener("selectstart",z),n.removeEventListener("selectend",z),n.removeEventListener("squeeze",z),n.removeEventListener("squeezestart",z),n.removeEventListener("squeezeend",z),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",Q);for(let q=0;q<S.length;q++){let st=T[q];st!==null&&(T[q]=null,S[q].disconnect(st))}P=null,B=null,m.reset();for(let q in _)delete _[q];if(t.setRenderTarget(b),d=null,u=null,f=null,n=null,v=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),E!==null){let q=E.camera;q.fov=E.fov,q.zoom=E.zoom,q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",z),n.addEventListener("selectstart",z),n.addEventListener("selectend",z),n.addEventListener("squeeze",z),n.addEventListener("squeezestart",z),n.addEventListener("squeezeend",z),n.addEventListener("end",k),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,bt=null,dt=null;y.depth&&(dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?Pn:Tn,bt=y.stencil?Bs:Yi);let It={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(It),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Ie(u.textureWidth,u.textureHeight,{format:$i,type:xi,depthTexture:new Xi(u.textureWidth,u.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,xt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Ie(d.framebufferWidth,d.framebufferHeight,{format:$i,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Et.setContext(n),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(q){for(let st=0;st<q.removed.length;st++){let xt=q.removed[st],bt=T.indexOf(xt);bt>=0&&(T[bt]=null,S[bt].disconnect(xt))}for(let st=0;st<q.added.length;st++){let xt=q.added[st],bt=T.indexOf(xt);if(bt===-1){for(let It=0;It<S.length;It++)if(It>=T.length){T.push(xt),bt=It;break}else if(T[It]===null){T[It]=xt,bt=It;break}if(bt===-1)break}let dt=S[bt];dt&&dt.connect(xt)}}function G(q,st){st===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(st.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let st=q.near,xt=q.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(xt=m.depthFar)),F.near=I.near=R.near=st,F.far=I.far=R.far=xt,(P!==F.near||B!==F.far)&&(n.updateRenderState({depthNear:F.near,depthFar:F.far}),P=F.near,B=F.far),F.layers.mask=q.layers.mask|6,R.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;let bt=q.parent,dt=F.cameras;G(F,bt);for(let It=0;It<dt.length;It++)G(dt[It],bt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),E===null&&q.isPerspectiveCamera&&(E={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,F,bt)};function Z(q,st,xt){xt===null?q.matrix.copy(st.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(st.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(st.projectionMatrix),q.projectionMatrixInverse.copy(st.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=As*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return _[q]};let tt=null;function ht(q,st){if(h=st.getViewerPose(c||a),p=st,h!==null){let xt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let bt=!1;xt.length!==F.cameras.length&&(F.cameras.length=0,bt=!0);for(let At=0;At<xt.length;At++){let Zt=xt[At],Kt=null;if(d!==null)Kt=d.getViewport(Zt);else{let Te=f.getViewSubImage(u,Zt);Kt=Te.viewport,At===0&&(t.setRenderTargetTextures(v,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(v))}let Ft=L[At];Ft===void 0&&(Ft=new Je,Ft.layers.enable(At),Ft.viewport=new _e,L[At]=Ft),Ft.matrix.fromArray(Zt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Zt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),At===0&&(F.matrix.copy(Ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),bt===!0&&F.cameras.push(Ft)}let dt=n.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&g){f=i.getBinding();let At=f.getDepthInformation(xt[0]);At&&At.isValid&&At.texture&&m.init(At,n.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),f=i.getBinding();for(let At=0;At<xt.length;At++){let Zt=xt[At].camera;if(Zt){let Kt=_[Zt];Kt||(Kt=new ua,_[Zt]=Kt);let Ft=f.getCameraImage(Zt);Kt.sourceTexture=Ft}}}}for(let xt=0;xt<S.length;xt++){let bt=T[xt],dt=S[xt];bt!==null&&dt!==void 0&&dt.update(bt,st,c||a)}tt&&tt(q,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),p=null}let Et=new Hp;Et.setAnimationLoop(ht),this.setAnimationLoop=function(q){tt=q},this.dispose=function(){}}},BM=new Bt,Kp=new Lt;Kp.set(-1,0,0,0,1,0,0,0,1);function kM(s,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function i(m,_){_.color.getRGB(m.fogColor.value,au(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function n(m,_,y,b,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),u(m,_),_.isMeshPhysicalMaterial&&d(m,_,v)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,y,b):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Oe&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Oe&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let y=t.get(_),b=y.envMap,v=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(BM.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Kp),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,y,b){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*y,m.scale.value=b*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function u(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function d(m,_,y){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Oe&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let y=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function zM(s,t,e,i){let n={},r={};function a(y,b){let v=b.program;i.uniformBlockBinding(y,v,n[y.id])}function o(y,b){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let S=b.program;i.updateUBOMapping(y,S);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let b=s.createBuffer(),v=y.__size,S=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,v,S),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(y){let b=n[y.id],v=y.uniforms,S=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let T=0,x=v.length;T<x;T++){let M=v[T];if(Array.isArray(M))for(let E=0,R=M.length;E<R;E++)h(M[E],T,E,S);else h(M,T,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,b,v,S){if(u(y,b,v,S)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let E=0;E<x.length;E++){let R=x[E],I=g(R,!0);f(R,y.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,y.__data)}}function f(y,b,v){typeof y=="number"||typeof y=="boolean"?b[v]=y:y.isMatrix3?(b[v]=y.elements[0],b[v+1]=y.elements[1],b[v+2]=y.elements[2],b[v+3]=0,b[v+4]=y.elements[3],b[v+5]=y.elements[4],b[v+6]=y.elements[5],b[v+7]=0,b[v+8]=y.elements[6],b[v+9]=y.elements[7],b[v+10]=y.elements[8],b[v+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-v),v):y.toArray(b,v)}function u(y,b,v,S){let T=y.value,x=b+"_"+v;if(Array.isArray(T)){S[x]===void 0&&(S[x]=[]);let M=S[x],E=!1;for(let R=0;R<T.length;R++)d(T[R],M,R)===!0&&(E=!0);return E}return d(T,S,x)}function d(y,b,v){if(b[v]===void 0)return typeof y=="number"||typeof y=="boolean"?b[v]=y:ArrayBuffer.isView(y)?b[v]=y.slice():b[v]=y.clone(),!0;{let S=b[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let b=y.uniforms,v=0,S=16;for(let x=0,M=b.length;x<M;x++){let E=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,I=E.length;R<I;R++){let L=E[R],F=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(b[x])||Array.isArray(L.value),B=v;for(let k=0,Q=F.length;k<Q;k++){let G=F[k],Z=g(G,P),tt=v%S,ht=tt%Z.boundary,Et=tt+ht;v+=ht,Et!==0&&S-Et<Z.storage&&(v+=S-Et),k===0&&(B=v),v+=Z.storage}let z=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new z((v-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let T=v%S;return T>0&&(v+=S-T),y.__size=v,y.__cache={},this}function g(y,b){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ct("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let b=y.target;b.removeEventListener("dispose",m),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function _(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:_}}var HM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hn=null;function VM(){return hn===null&&(hn=new No(HM,16,16,is,Ke),hn.name="DFG_LUT",hn.minFilter=ge,hn.magFilter=ge,hn.wrapS=wi,hn.wrapT=wi,hn.generateMipmaps=!1,hn.needsUpdate=!0),hn}var Vl=class{constructor(t={}){let{canvas:e=up(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=d,m=new Set([ol,al,rl]),_=new Set([xi,Yi,Er,Bs,nl,sl]),y=new Uint32Array(4),b=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},S=null,T=null,x=[],M=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,L=null,F=null,P=null,B=null;this._outputColorSpace=ne;let z=0,k=0,Q=null,G=-1,Z=null,tt=new _e,ht=new _e,Et=null,q=new vt(0),st=0,xt=e.width,bt=e.height,dt=1,It=null,ae=null,At=new _e(0,0,xt,bt),Zt=new _e(0,0,xt,bt),Kt=!1,Ft=new Jn,Te=new Fo,Ne=!1,ui=!1,ve=new Bt,Ki=new U,ze=new _e,Ri={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ci=!1;function Pi(){return Q===null?dt:1}let O=i;function Ii(A,N){return e.getContext(A,N)}let de,pe,pt,Fe,Pt,Ut,C,w,V,et,j,rt,ut,$,J,ot,D,K,Y,lt,nt,at,Tt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Rt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),O===null){let N="webgl2";if(O=Ii(N,A),O===null)throw Ii(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(A){throw e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Dt("WebGLRenderer: "+A.message),A}function Ht(){de=new jv(O),de.init(),nt=new FM(O,de),pe=new Vv(O,de,t,nt),pt=new DM(O,de),pe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),F=O.createFramebuffer(),P=O.createFramebuffer(),B=O.createFramebuffer(),Fe=new iy(O),Pt=new vM,Ut=new NM(O,de,pt,Pt,pe,nt,Fe),C=new Qv(R),w=new s_(O),at=new zv(O,w),V=new ty(O,w,Fe,at),et=new sy(O,V,w,at,Fe),K=new ny(O,pe,Ut),J=new Gv(Pt),j=new xM(R,C,de,pe,at,J),rt=new kM(R,Pt),ut=new MM,$=new AM(de),D=new kv(R,C,pt,et,p,l),ot=new LM(R,et,pe),Tt=new zM(O,Fe,pe,pt),Y=new Hv(O,de,Fe),lt=new ey(O,de,Fe),Fe.programs=j.programs,R.capabilities=pe,R.extensions=de,R.properties=Pt,R.renderLists=ut,R.shadowMap=ot,R.state=pt,R.info=Fe}g!==xi&&(E=new ay(g,e.width,e.height,o,n,r));let it=new vu(R,O);this.xr=it,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){A!==void 0&&(dt=A,this.setSize(xt,bt,!1))},this.getSize=function(A){return A.set(xt,bt)},this.setSize=function(A,N,X=!0){if(it.isPresenting){Ct("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,bt=N,e.width=Math.floor(A*dt),e.height=Math.floor(N*dt),X===!0&&(e.style.width=A+"px",e.style.height=N+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,A,N)},this.getDrawingBufferSize=function(A){return A.set(xt*dt,bt*dt).floor()},this.setDrawingBufferSize=function(A,N,X){xt=A,bt=N,dt=X,e.width=Math.floor(A*X),e.height=Math.floor(N*X),this.setViewport(0,0,A,N)},this.setEffects=function(A){if(g===xi){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let N=0;N<A.length;N++)if(A[N].isOutputPass===!0){Ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(tt)},this.getViewport=function(A){return A.copy(At)},this.setViewport=function(A,N,X,H){A.isVector4?At.set(A.x,A.y,A.z,A.w):At.set(A,N,X,H),pt.viewport(tt.copy(At).multiplyScalar(Pi()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,N,X,H){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,N,X,H),pt.scissor(ht.copy(Zt).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(A){pt.setScissorTest(Kt=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){ae=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,N=!0,X=!0){let H=0;if(A){let W=!1;if(Q!==null){let ft=Q.texture.format;W=m.has(ft)}if(W){let ft=Q.texture.type,yt=_.has(ft),ct=D.getClearColor(),_t=D.getClearAlpha(),wt=ct.r,Ot=ct.g,Wt=ct.b;yt?(y[0]=wt,y[1]=Ot,y[2]=Wt,y[3]=_t,O.clearBufferuiv(O.COLOR,0,y)):(b[0]=wt,b[1]=Ot,b[2]=Wt,b[3]=_t,O.clearBufferiv(O.COLOR,0,b))}else H|=O.COLOR_BUFFER_BIT}N&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Rt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),D.dispose(),ut.dispose(),$.dispose(),Ut.dispose(),Pt.dispose(),C.dispose(),et.dispose(),V.dispose(),at.dispose(),Tt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",Fu),it.removeEventListener("sessionend",Uu),ls.stop()};function Rt(A){A.preventDefault(),iu("WebGLRenderer: Context Lost."),I=!0}function zt(){iu("WebGLRenderer: Context Restored."),I=!1;let A=Fe.autoReset,N=ot.enabled,X=ot.autoUpdate,H=ot.needsUpdate,W=ot.type;Ht(),Fe.autoReset=A,ot.enabled=N,ot.autoUpdate=X,ot.needsUpdate=H,ot.type=W}function mt(A){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ee(A){let N=A.target;N.removeEventListener("dispose",ee),He(N)}function He(A){Dn(A),Pt.remove(A)}function Dn(A){let N=Pt.get(A).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),A.isShaderMaterial&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,N,X,H,W,ft){N===null&&(N=Ri);let yt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ct=Sm(A,N,X,H,W);pt.setMaterial(H,yt);let _t=X.index,wt=1;if(H.wireframe===!0){if(_t=V.getWireframeAttribute(X),_t===void 0)return;wt=2}let Ot=X.drawRange,Wt=X.attributes.position,Mt=Ot.start*wt,Xt=(Ot.start+Ot.count)*wt;ft!==null&&(Mt=Math.max(Mt,ft.start*wt),Xt=Math.min(Xt,(ft.start+ft.count)*wt)),_t!==null?(Mt=Math.max(Mt,0),Xt=Math.min(Xt,_t.count)):Wt!=null&&(Mt=Math.max(Mt,0),Xt=Math.min(Xt,Wt.count));let Re=Xt-Mt;if(Re<0||Re===1/0)return;at.setup(W,H,ct,X,_t);let he,oe=Y;if(_t!==null&&(he=w.get(_t),oe=lt,oe.setIndex(he)),W.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*Pi()),oe.setMode(O.LINES)):oe.setMode(O.TRIANGLES);else if(W.isLine){let Qe=H.linewidth;Qe===void 0&&(Qe=1),pt.setLineWidth(Qe*Pi()),W.isLineSegments?oe.setMode(O.LINES):W.isLineLoop?oe.setMode(O.LINE_LOOP):oe.setMode(O.LINE_STRIP)}else W.isPoints?oe.setMode(O.POINTS):W.isSprite&&oe.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(de.get("WEBGL_multi_draw"))oe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Qe=W._multiDrawStarts,St=W._multiDrawCounts,ai=W._multiDrawCount,Qt=_t?w.get(_t).bytesPerElement:1,cs=Pt.get(H).currentProgram.getUniforms();for(let je=0;je<ai;je++)cs.setValue(O,"_gl_DrawID",je),oe.render(Qe[je]/Qt,St[je])}else if(W.isInstancedMesh)oe.renderInstances(Mt,Re,W.count);else if(X.isInstancedBufferGeometry){let Qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,St=Math.min(X.instanceCount,Qe);oe.renderInstances(Mt,Re,St)}else oe.render(Mt,Re)};function Nu(A,N,X,H){L!==null&&A.isNodeMaterial&&L.setObject(H,A),Ne===!0&&J.setState(A,X,!1),A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=Oe,A.needsUpdate=!0,Lr(A,N,H),A.side=cn,A.needsUpdate=!0,Lr(A,N,H),A.side=De):Lr(A,N,H)}this.compile=function(A,N,X=null){X===null&&(X=A),L!==null&&L.renderStart(A,N,X),T=$.get(X),T.init(N),M.push(T),X.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(N.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),ui=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,ui),Ne===!0&&J.setGlobalState(this.clippingPlanes,N),L!==null&&ot.render(T.state.shadowsArray,X,N);let H=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){let ct=ft[yt];Nu(ct,X,N,W),H.add(ct)}else Nu(ft,X,N,W),H.add(ft)}),T=M.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(A,N,X=null){let H=this.compile(A,N,X);return new Promise(W=>{function ft(){if(H.forEach(function(yt){let _t=Pt.get(yt).currentProgram;(_t===void 0||_t.isReady())&&H.delete(yt)}),H.size===0){W(A);return}setTimeout(ft,10)}de.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let rc=null;function ym(A){rc&&rc(A)}function Fu(){ls.stop()}function Uu(){ls.start()}let ls=new Hp;ls.setAnimationLoop(ym),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(A){rc=A,it.setAnimationLoop(A),A===null?ls.stop():ls.start()},it.addEventListener("sessionstart",Fu),it.addEventListener("sessionend",Uu),this.render=function(A,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,N);let X=it.enabled===!0&&it.isPresenting===!0,H=E!==null&&(Q===null||X)&&E.begin(R,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,N,Q),T=$.get(A,M.length),T.init(N),T.state.textureUnits=Ut.getTextureUnits(),M.push(T),ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Te.setFromArrayCamera(N):Ft.setFromProjectionMatrix(ve,Oi,N.reversedDepth),ui=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,ui),S=ut.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&ac(yt,N,-1/0,R.sortObjects)}ac(A,N,0,R.sortObjects),S.finish(),L!==null&&L.updateLights(T.state.lightsArray),R.sortObjects===!0&&S.sort(It,ae),Ci=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ci&&D.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&J.beginShadows();let W=T.state.shadowsArray;if(ot.render(W,A,N),Ne===!0&&J.endShadows(),(H&&E.hasRenderPass())===!1){let yt=S.opaque,ct=S.transmissive;if(T.setupLights(),N.isArrayCamera){let _t=N.cameras;if(ct.length>0)for(let wt=0,Ot=_t.length;wt<Ot;wt++){let Wt=_t[wt];Bu(yt,ct,A,Wt)}Ci&&D.render(A);for(let wt=0,Ot=_t.length;wt<Ot;wt++){let Wt=_t[wt];Ou(S,A,Wt,Wt.viewport)}}else ct.length>0&&Bu(yt,ct,A,N),Ci&&D.render(A),Ou(S,A,N)}Q!==null&&k===0&&(Ut.updateMultisampleRenderTarget(Q),Ut.updateRenderTargetMipmap(Q)),H&&E.end(R),A.isScene===!0&&A.onAfterRender(R,A,N),at.resetDefaultState(),G=-1,Z=null,M.pop(),M.length>0?(T=M[M.length-1],Ut.setTextureUnits(T.state.textureUnits),Ne===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,L!==null&&L.renderEnd()};function ac(A,N,X,H){if(A.visible===!1)return;if(A.layers.test(N.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(N);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let yt=N.isArrayCamera?Te:Ft;if(!A.frustumCulled||A.intersectsFrustum(yt)){H&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ve);let ct=et.update(A),_t=A.material;_t.visible&&S.push(A,ct,_t,X,ze.z,null,N)}}else if(A.isMesh||A.isLine||A.isPoints){let yt=N.isArrayCamera?Te:Ft;if(!A.frustumCulled||A.intersectsFrustum(yt)){let ct=et.update(A),_t=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),ze.copy(ct.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(ve)),Array.isArray(_t)){let wt=ct.groups;for(let Ot=0,Wt=wt.length;Ot<Wt;Ot++){let Mt=wt[Ot],Xt=_t[Mt.materialIndex];Xt&&Xt.visible&&S.push(A,ct,Xt,X,ze.z,Mt,N)}}else _t.visible&&S.push(A,ct,_t,X,ze.z,null,N)}}}let ft=A.children;for(let yt=0,ct=ft.length;yt<ct;yt++)ac(ft[yt],N,X,H)}function Ou(A,N,X,H){let{opaque:W,transmissive:ft,transparent:yt}=A;T.setupLightsView(X),Ne===!0&&J.setGlobalState(R.clippingPlanes,X),H&&pt.viewport(tt.copy(H)),W.length>0&&Ca(W,N,X),ft.length>0&&Ca(ft,N,X),yt.length>0&&Ca(yt,N,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Bu(A,N,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Mt=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ie(1,1,{generateMipmaps:!0,type:Mt?Ke:xi,minFilter:qi,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qt.workingColorSpace})}let ft=T.state.transmissionRenderTarget[H.id],yt=H.viewport||tt;ft.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let ct=R.getRenderTarget(),_t=R.getActiveCubeFace(),wt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor(q),st=R.getClearAlpha(),st<1&&R.setClearColor(16777215,.5),R.clear(),Ci&&D.render(X);let Ot=R.toneMapping;R.toneMapping=_i;let Wt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),Ne===!0&&J.setGlobalState(R.clippingPlanes,H),Ca(A,X,H),Ut.updateMultisampleRenderTarget(ft),Ut.updateRenderTargetMipmap(ft),de.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Xt=0,Re=N.length;Xt<Re;Xt++){let he=N[Xt],{object:oe,geometry:Qe,material:St,group:ai}=he;if(St.side===De&&oe.layers.test(H.layers)){let Qt=St.side;St.side=Oe,St.needsUpdate=!0,ku(oe,X,H,Qe,St,ai),St.side=Qt,St.needsUpdate=!0,Mt=!0}}Mt===!0&&(Ut.updateMultisampleRenderTarget(ft),Ut.updateRenderTargetMipmap(ft))}R.setRenderTarget(ct,_t,wt),R.setClearColor(q,st),Wt!==void 0&&(H.viewport=Wt),R.toneMapping=Ot}function Ca(A,N,X){let H=N.isScene===!0?N.overrideMaterial:null;for(let W=0,ft=A.length;W<ft;W++){let yt=A[W],{object:ct,geometry:_t,group:wt}=yt,Ot=yt.material;Ot.allowOverride===!0&&H!==null&&(Ot=H),ct.layers.test(X.layers)&&ku(ct,N,X,_t,Ot,wt)}}function ku(A,N,X,H,W,ft){L!==null&&W.isNodeMaterial&&L.setObject(A,W),A.onBeforeRender(R,N,X,H,W,ft),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(R,N,X,H,A,ft),W.transparent===!0&&W.side===De&&W.forceSinglePass===!1?(W.side=Oe,W.needsUpdate=!0,R.renderBufferDirect(X,N,H,W,A,ft),W.side=cn,W.needsUpdate=!0,R.renderBufferDirect(X,N,H,W,A,ft),W.side=De):R.renderBufferDirect(X,N,H,W,A,ft),A.onAfterRender(R,N,X,H,W,ft)}function zu(A){let N=0;for(let X of A)X.texture!==null&&N++;return N}function Lr(A,N,X){N.isScene!==!0&&(N=Ri);let H=Pt.get(A),W=T.state.lights,ft=T.state.shadowsArray,yt=W.state.version,ct=j.getParameters(A,W.state,ft,N,X,T.state.lightProbeGridArray),_t=j.getProgramCacheKey(ct),wt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=C.get(A.envMap||H.environment,Ot),H.envMapRotation=H.environment!==null&&A.envMap===null?N.environmentRotation:A.envMapRotation,wt===void 0&&(A.addEventListener("dispose",ee),wt=new Map,H.programs=wt,H.programVariants=new Map);let Wt=wt.get(_t);if(Wt!==void 0){if(H.currentProgram===Wt&&H.lightsStateVersion===yt)return Vu(A,ct),Wt}else ct.uniforms=j.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,X,ct),A.onBeforeCompile(ct,R),Wt=j.acquireProgram(ct,_t),wt.set(_t,Wt),H.uniforms=ct.uniforms;let Mt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Mt.clippingPlanes=J.uniform),Vu(A,ct),H.needsLights=wm(A),H.lightsStateVersion=yt,H.needsLights&&(Mt.ambientLightColor.value=W.state.ambient,Mt.lightProbe.value=W.state.probe,Mt.sunLights.value=W.state.sun,Mt.sunLightShadows.value=W.state.sunShadow,Mt.directionalLights.value=W.state.directional,Mt.directionalLightShadows.value=W.state.directionalShadow,Mt.spotLights.value=W.state.spot,Mt.spotLightShadows.value=W.state.spotShadow,Mt.rectAreaLights.value=W.state.rectArea,Mt.ltc_1.value=W.state.rectAreaLTC1,Mt.ltc_2.value=W.state.rectAreaLTC2,Mt.pointLights.value=W.state.point,Mt.pointLightShadows.value=W.state.pointShadow,Mt.hemisphereLights.value=W.state.hemi,Mt.sunShadowMatrix.value=W.state.sunShadowMatrix,Mt.sunShadowCascade.value=W.state.sunShadowCascade,Mt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Mt.spotLightMatrix.value=W.state.spotLightMatrix,Mt.spotLightMap.value=W.state.spotLightMap,Mt.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=zu(T.state.lightProbeGridArray),H.currentProgram=Wt,H.uniformsList=null,Wt}function Mm(A,N,X,H,W){let ft=Pt.get(A),yt=ft.currentProgram.id+","+H+","+W,ct=ft.programVariants.get(yt);return ct===void 0?(ct=Lr(A,N,X),ft.programVariants.set(yt,ct)):(ft.currentProgram=ct,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=W),ct}function Hu(A){if(A.uniformsList===null){let N=A.currentProgram.getUniforms();A.uniformsList=Rr.seqWithValue(N.seq,A.uniforms)}return A.uniformsList}function Vu(A,N){let X=Pt.get(A);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Sm(A,N,X,H,W){N.isScene!==!0&&(N=Ri),Ut.resetTextureUnits();let ft=N.fog,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,ct=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:qt.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,wt=C.get(H.envMap||yt,_t),Ot=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Mt=!!X.morphAttributes.position,Xt=!!X.morphAttributes.normal,Re=!!X.morphAttributes.color,he=_i;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(he=R.toneMapping);let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qe=oe!==void 0?oe.length:0,St=Pt.get(H),ai=T.state.lights;if(Ne===!0&&(ui===!0||A!==Z)){let ye=A===Z&&H.id===G;J.setState(H,A,ye)}let Qt=!1,cs=!1;H.version===St.__version?St.needsLights&&St.lightsStateVersion!==ai.state.version||W.isBatchedMesh&&St.batching===!1||!W.isBatchedMesh&&St.batching===!0||W.isBatchedMesh&&St.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&St.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&St.instancing===!1||!W.isInstancedMesh&&St.instancing===!0||W.isSkinnedMesh&&St.skinning===!1||!W.isSkinnedMesh&&St.skinning===!0||W.isInstancedMesh&&St.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&St.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&St.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&St.instancingMorph===!1&&W.morphTexture!==null||St.envMap!==wt||H.fog===!0&&St.fog!==ft||St.numClippingPlanes!==void 0&&(St.numClippingPlanes!==J.numPlanes||St.numIntersection!==J.numIntersection)||St.vertexAlphas!==Ot||St.vertexTangents!==Wt||St.morphTargets!==Mt||St.morphNormals!==Xt||St.morphColors!==Re||St.morphTargetsCount!==Qe||St.numLightProbeGrids!==zu(T.state.lightProbeGridArray)?Qt=!0:(St.outputColorSpace!==ct||St.toneMapping!==he)&&(cs=!0):(Qt=!0,St.__version=H.version);let je=St.currentProgram;(Qt===!0||cs===!0)&&(je=cs===!0?Mm(H,N,W,ct,he):Lr(H,N,W),L&&H.isNodeMaterial&&L.onUpdateProgram(H,je,St));let Pa=!1,Nn=!1,hs=!1,$t=je.getUniforms(),qe=St.uniforms;if(pt.useProgram(je.program)&&(Pa=!0,Nn=!0,hs=!0),H.id!==G&&(G=H.id,Nn=!0),Pa||Z!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),$t.setValue(O,"projectionMatrix",A.projectionMatrix),$t.setValue(O,"viewMatrix",A.matrixWorldInverse);let Ve=$t.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,Ki.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&$t.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&$t.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Nn=!0,hs=!0)}if(St.needsLights&&(ai.state.sunShadowMap.length>0&&$t.setValue(O,"sunShadowMap",ai.state.sunShadowMap,Ut),ai.state.directionalShadowMap.length>0&&$t.setValue(O,"directionalShadowMap",ai.state.directionalShadowMap,Ut),ai.state.spotShadowMap.length>0&&$t.setValue(O,"spotShadowMap",ai.state.spotShadowMap,Ut),ai.state.pointShadowMap.length>0&&$t.setValue(O,"pointShadowMap",ai.state.pointShadowMap,Ut)),W.isSkinnedMesh){$t.setOptional(O,W,"bindMatrix"),$t.setOptional(O,W,"bindMatrixInverse");let ye=W.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),$t.setValue(O,"boneTexture",ye.boneTexture,Ut))}W.isBatchedMesh&&($t.setOptional(O,W,"batchingTexture"),$t.setValue(O,"batchingTexture",W._matricesTexture,Ut),$t.setOptional(O,W,"batchingIdTexture"),$t.setValue(O,"batchingIdTexture",W._indirectTexture,Ut),$t.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&$t.setValue(O,"batchingColorTexture",W._colorsTexture,Ut));let ki=X.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&K.update(W,X,je),(Nn||St.receiveShadow!==W.receiveShadow)&&(St.receiveShadow=W.receiveShadow,$t.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(qe.envMapIntensity.value=N.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=VM()),Nn){if($t.setValue(O,"toneMappingExposure",R.toneMappingExposure),St.needsLights&&bm(qe,hs),ft&&H.fog===!0&&rt.refreshFogUniforms(qe,ft),rt.refreshMaterialUniforms(qe,H,dt,bt,T.state.transmissionRenderTarget[A.id]),St.needsLights&&St.numLightProbeGrids>0){let ye=v,Ve=0;for(let fn of T.state.lightProbeGridArray)fn.texture!==null&&(ye.textures[Ve]=fn.texture,ye.min[Ve]=fn.boundingBox.min,ye.max[Ve]=fn.boundingBox.max,ye.resolution[Ve]=fn.resolution,Ve++);for(let fn in ye)ye[fn].length=Ve;qe.probesSH.value=ye.textures,qe.probesMin.value=ye.min,qe.probesMax.value=ye.max,qe.probesResolution.value=ye.resolution}Rr.upload(O,Hu(St),qe,Ut)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Rr.upload(O,Hu(St),qe,Ut),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&$t.setValue(O,"center",W.center),$t.setValue(O,"modelViewMatrix",W.modelViewMatrix),$t.setValue(O,"normalMatrix",W.normalMatrix),$t.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let ye=H.uniformsGroups;for(let Ve=0,fn=ye.length;Ve<fn;Ve++){let Wu=ye[Ve];Tt.update(Wu,je),Tt.bind(Wu,je)}}return je}function bm(A,N){A.ambientLightColor.needsUpdate=N,A.lightProbe.needsUpdate=N,A.sunLights.needsUpdate=N,A.sunLightShadows.needsUpdate=N,A.directionalLights.needsUpdate=N,A.directionalLightShadows.needsUpdate=N,A.pointLights.needsUpdate=N,A.pointLightShadows.needsUpdate=N,A.spotLights.needsUpdate=N,A.spotLightShadows.needsUpdate=N,A.rectAreaLights.needsUpdate=N,A.hemisphereLights.needsUpdate=N}function wm(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,N,X){let H=Pt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Pt.get(A.texture).__webglTexture=N,Pt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,N){let X=Pt.get(A);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(A,N=0,X=0){Q=A,z=N,k=X;let H=null,W=!1,ft=!1;if(A){let ct=Pt.get(A);if(ct.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(O.FRAMEBUFFER,ct.__webglFramebuffer),tt.copy(A.viewport),ht.copy(A.scissor),Et=A.scissorTest,pt.viewport(tt),pt.scissor(ht),pt.setScissorTest(Et),G=-1;return}else if(ct.__webglFramebuffer===void 0)Ut.setupRenderTarget(A);else if(ct.__hasExternalTextures)Ut.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(ct.__boundDepthTexture!==Ot){if(Ot!==null&&Pt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ut.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let wt=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(wt[N])?H=wt[N][X]:H=wt[N],W=!0):A.samples>0&&Ut.useMultisampledRTT(A)===!1?H=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(wt)?H=wt[X]:H=wt,tt.copy(A.viewport),ht.copy(A.scissor),Et=A.scissorTest}else tt.copy(At).multiplyScalar(dt).floor(),ht.copy(Zt).multiplyScalar(dt).floor(),Et=Kt;if(X!==0&&(H=F),pt.bindFramebuffer(O.FRAMEBUFFER,H)&&pt.drawBuffers(A,H),pt.viewport(tt),pt.scissor(ht),pt.setScissorTest(Et),W){let ct=Pt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ct.__webglTexture,X)}else if(ft){let ct=N;for(let _t=0;_t<A.textures.length;_t++){let wt=Pt.get(A.textures[_t]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+_t,wt.__webglTexture,X,ct)}}else if(A!==null&&X!==0){let ct=Pt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,X)}G=-1};function Gu(A){let N=Pt.get(A);return(N.__readFormat!==A.format||N.__readType!==A.type)&&(N.__readFormat=A.format,N.__readType=A.type,N.__formatReadable=pe.textureFormatReadable(A.format),N.__typeReadable=pe.textureTypeReadable(A.type)),N}this.readRenderTargetPixels=function(A,N,X,H,W,ft,yt,ct=0){if(!(A&&A.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t){pt.bindFramebuffer(O.FRAMEBUFFER,_t);try{let wt=A.textures[ct],Ot=wt.format,Wt=wt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);let Mt=Gu(wt);if(Mt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=A.width-H&&X>=0&&X<=A.height-W&&O.readPixels(N,X,H,W,nt.convert(Ot),nt.convert(Wt),ft)}finally{let wt=Q!==null?Pt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(A,N,X,H,W,ft,yt,ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(_t=_t[yt],Array.isArray(_t)&&(_t=_t[0])),_t)if(N>=0&&N<=A.width-H&&X>=0&&X<=A.height-W){pt.bindFramebuffer(O.FRAMEBUFFER,_t);let wt=A.textures[ct],Ot=wt.format,Wt=wt.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ct);let Mt=Gu(wt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.bufferData(O.PIXEL_PACK_BUFFER,ft.byteLength,O.STREAM_READ),O.readPixels(N,X,H,W,nt.convert(Ot),nt.convert(Wt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Re=Q!==null?Pt.get(Q).__webglFramebuffer:null;pt.bindFramebuffer(O.FRAMEBUFFER,Re);let he=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await dp(O,he,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Xt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ft),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Xt),O.deleteSync(he),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,N=null,X=0){let H=Math.pow(2,-X),W=Math.floor(A.image.width*H),ft=Math.floor(A.image.height*H),yt=N!==null?N.x:0,ct=N!==null?N.y:0;Ut.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,yt,ct,W,ft),pt.unbindTexture()},this.copyTextureToTexture=function(A,N,X=null,H=null,W=0,ft=0){let yt,ct,_t,wt,Ot,Wt,Mt,Xt,Re,he=A.isCompressedTexture?A.mipmaps[ft]:A.image;if(X!==null)yt=X.max.x-X.min.x,ct=X.max.y-X.min.y,_t=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Ot=X.min.y,Wt=X.isBox3?X.min.z:0;else{let $t=Math.pow(2,-W);yt=Math.floor(he.width*$t),ct=Math.floor(he.height*$t),A.isDataArrayTexture?_t=he.depth:A.isData3DTexture?_t=Math.floor(he.depth*$t):_t=1,wt=0,Ot=0,Wt=0}H!==null?(Mt=H.x,Xt=H.y,Re=H.z):(Mt=0,Xt=0,Re=0);let oe=nt.convert(N.format),Qe=nt.convert(N.type),St;N.isData3DTexture?(Ut.setTexture3D(N,0),St=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ut.setTexture2DArray(N,0),St=O.TEXTURE_2D_ARRAY):(Ut.setTexture2D(N,0),St=O.TEXTURE_2D),pt.activeTexture(O.TEXTURE0),pt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),pt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),pt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let ai=pt.getParameter(O.UNPACK_ROW_LENGTH),Qt=pt.getParameter(O.UNPACK_IMAGE_HEIGHT),cs=pt.getParameter(O.UNPACK_SKIP_PIXELS),je=pt.getParameter(O.UNPACK_SKIP_ROWS),Pa=pt.getParameter(O.UNPACK_SKIP_IMAGES);pt.pixelStorei(O.UNPACK_ROW_LENGTH,he.width),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he.height),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),pt.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Wt);let Nn=A.isDataArrayTexture||A.isData3DTexture,hs=N.isDataArrayTexture||N.isData3DTexture;if(A.isDepthTexture){let $t=Pt.get(A),qe=Pt.get(N),ki=Pt.get($t.__renderTarget),ye=Pt.get(qe.__renderTarget);pt.bindFramebuffer(O.READ_FRAMEBUFFER,ki.__webglFramebuffer),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ve=0;Ve<_t;Ve++)Nn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(A).__webglTexture,W,Wt+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.get(N).__webglTexture,ft,Re+Ve)),O.blitFramebuffer(wt,Ot,wt+yt,Ot+ct,Mt,Xt,Mt+yt,Xt+ct,O.DEPTH_BUFFER_BIT,O.NEAREST);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Pt.has(A)){let $t=Pt.get(A),qe=Pt.get(N);pt.bindFramebuffer(O.READ_FRAMEBUFFER,P),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let ki=0;ki<_t;ki++)Nn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$t.__webglTexture,W,Wt+ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$t.__webglTexture,W),hs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,qe.__webglTexture,ft,Re+ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,qe.__webglTexture,ft),W!==0?O.blitFramebuffer(wt,Ot,wt+yt,Ot+ct,Mt,Xt,Mt+yt,Xt+ct,O.COLOR_BUFFER_BIT,O.NEAREST):hs?O.copyTexSubImage3D(St,ft,Mt,Xt,Re+ki,wt,Ot,yt,ct):O.copyTexSubImage2D(St,ft,Mt,Xt,wt,Ot,yt,ct);pt.bindFramebuffer(O.READ_FRAMEBUFFER,null),pt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else hs?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(St,ft,Mt,Xt,Re,yt,ct,_t,oe,Qe,he.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(St,ft,Mt,Xt,Re,yt,ct,_t,oe,he.data):O.texSubImage3D(St,ft,Mt,Xt,Re,yt,ct,_t,oe,Qe,he):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ft,Mt,Xt,yt,ct,oe,Qe,he.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ft,Mt,Xt,he.width,he.height,oe,he.data):O.texSubImage2D(O.TEXTURE_2D,ft,Mt,Xt,yt,ct,oe,Qe,he);pt.pixelStorei(O.UNPACK_ROW_LENGTH,ai),pt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),pt.pixelStorei(O.UNPACK_SKIP_PIXELS,cs),pt.pixelStorei(O.UNPACK_SKIP_ROWS,je),pt.pixelStorei(O.UNPACK_SKIP_IMAGES,Pa),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(St),pt.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&Ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ut.setTextureCube(A,0):A.isData3DTexture?Ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ut.setTexture2DArray(A,0):Ut.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){z=0,k=0,Q=null,pt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var Qp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ei=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},GM=new Fs(-1,1,1,-1,0,1),yu=class extends se{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}},WM=new yu,Ai=class{constructor(t){this._mesh=new te(WM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,GM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xl=class extends Ei{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ie?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=kl.clone(t.uniforms),this.material=new ie({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ai(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},ql=class extends Ei{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Yl=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Nt);this._width=i.width,this._height=i.height,e=new Ie(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ke}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xl(Qp),this.copyPass.material.blending=Cn,this.timer=new ma}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(a instanceof Aa?i=!0:a instanceof ql&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var rs=`
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,Mu=`
  uniform sampler2D tDepth;
  uniform float cameraNear;
  uniform float cameraFar;
  float viewDistance(vec2 uv){
    float d = texture2D(tDepth, uv).x;
    float z = d * 2.0 - 1.0;
    return (2.0 * cameraNear * cameraFar) / (cameraFar + cameraNear - z * (cameraFar - cameraNear));
  }
  /* Focus band, not a bare thin lens: the play field around the truck must
   * stay sharp so DOF never hides an obstacle (BUILD-PLAN §0.1). CoC grows
   * linearly only outside [focus*0.85, focus+0.35 m]. */
  float focusNear(){ return focus * 0.85; }
  float focusFar(){ return focus + 0.35; }
  float cocPx(float dist){
    float lo = focusNear(), hi = focusFar();
    float d = (dist < lo) ? (lo - dist) : ((dist > hi) ? (dist - hi) : 0.0);
    return clamp(d * cocScale, 0.0, maxCoc);
  }
`,Su=class extends Ei{constructor(t,e){super(),this.scene=t,this.camera=e,this.needsSwap=!0,this.rt=null,this.copyMat=new ie({uniforms:{tDiffuse:{value:null}},vertexShader:rs,fragmentShader:`
        uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ gl_FragColor = texture2D(tDiffuse, vUv); }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new Ai(this.copyMat)}setSize(t,e){this.rt&&(this.rt.dispose(),this.rt=null);let i=new Ie(t,e,{type:Ke,minFilter:ge,magFilter:ge,depthBuffer:!0,stencilBuffer:!1});i.texture.name="lv03-scene-hdr",i.depthTexture=new Xi(t,e),i.depthTexture.name="lv03-scene-depth",this.rt=i}render(t,e){t.setRenderTarget(this.rt),t.clear(),t.render(this.scene,this.camera),this.copyMat.uniforms.tDiffuse.value=this.rt.texture,t.setRenderTarget(this.renderToScreen?null:e),t.clear(),this.quad.render(t)}},bu=class extends Ei{constructor(){super(),this.needsSwap=!0,this.scale=.5,this.strength=.35,this.threshold=2.5,this.knee=1.2,this.cap=14,this._w=1,this._h=1,this.rtA=null,this.rtB=null,this.highMat=new ie({uniforms:{tDiffuse:{value:null},threshold:{value:2.5},knee:{value:1.2},cap:{value:14}},vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform float threshold;
        uniform float knee;
        uniform float cap;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float w = smoothstep(threshold, threshold + knee, l);
          vec3 b = c * w;
          float m = max(max(b.r, b.g), b.b);
          if (m > cap) b *= cap / m;
          gl_FragColor = vec4(b, 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blurMat=new ie({uniforms:{tDiffuse:{value:null},dir:{value:new Nt(1/640,0)}},vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform vec2 dir;
        varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb * 0.2270270;
          c += (texture2D(tDiffuse, vUv + dir * 1.3846154).rgb
              + texture2D(tDiffuse, vUv - dir * 1.3846154).rgb) * 0.3162162;
          c += (texture2D(tDiffuse, vUv + dir * 3.2307692).rgb
              + texture2D(tDiffuse, vUv - dir * 3.2307692).rgb) * 0.0702703;
          gl_FragColor = vec4(c, 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.compMat=new ie({uniforms:{tBase:{value:null},tBloom:{value:null},strength:{value:.35}},vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tBase;
        uniform sampler2D tBloom;
        uniform float strength;
        varying vec2 vUv;
        void main(){
          vec3 base = texture2D(tBase, vUv).rgb;
          vec3 bloom = texture2D(tBloom, vUv).rgb;
          gl_FragColor = vec4(base + bloom * strength, 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.highQuad=new Ai(this.highMat),this.blurQuad=new Ai(this.blurMat),this.compQuad=new Ai(this.compMat)}setSize(t,e){this._w=Math.max(1,t),this._h=Math.max(1,e),this._rebuild()}setScale(t){this.scale!==t&&(this.scale=t,this._rebuild())}_rebuild(){for(let n of[this.rtA,this.rtB])n&&n.dispose();let t=Math.max(1,Math.round(this._w*this.scale)),e=Math.max(1,Math.round(this._h*this.scale)),i={type:Ke,minFilter:ge,magFilter:ge,depthBuffer:!1,stencilBuffer:!1};this.rtA=new Ie(t,e,i),this.rtB=new Ie(t,e,i),this._bw=t,this._bh=e,this._texel=new Nt(1/t,1/e)}sync(){this.highMat.uniforms.threshold.value=this.threshold,this.highMat.uniforms.knee.value=this.knee,this.highMat.uniforms.cap.value=this.cap,this.compMat.uniforms.strength.value=this.strength}render(t,e,i){this.highMat.uniforms.tDiffuse.value=i.texture,t.setRenderTarget(this.rtA),t.clear(),this.highQuad.render(t);for(let n=0;n<2;n++)this.blurMat.uniforms.tDiffuse.value=this.rtA.texture,this.blurMat.uniforms.dir.value.set(this._texel.x*2.4,0),t.setRenderTarget(this.rtB),t.clear(),this.blurQuad.render(t),this.blurMat.uniforms.tDiffuse.value=this.rtB.texture,this.blurMat.uniforms.dir.value.set(0,this._texel.y*2.4),t.setRenderTarget(this.rtA),t.clear(),this.blurQuad.render(t);this.compMat.uniforms.tBase.value=i.texture,this.compMat.uniforms.tBloom.value=this.rtA.texture,t.setRenderTarget(this.renderToScreen?null:e),t.clear(),this.compQuad.render(t)}},wu=class extends Ei{constructor(t){super(),this.scenePass=t,this.needsSwap=!0,this.scale=1,this.debug=!1,this._w=1,this._h=1,this.blurRT=null,this.blurMat=new ie({uniforms:{tColor:{value:null},tDepth:{value:null},cameraNear:{value:.01},cameraFar:{value:100},focus:{value:1},cocScale:{value:4.6},maxCoc:{value:8},texel:{value:new Nt(1/1280,1/720)},radiusScale:{value:1}},vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tColor;
        uniform vec2 texel;
        uniform float radiusScale;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${Mu}
        void main(){
          float dist = viewDistance(vUv);
          float radius = cocPx(dist) * radiusScale;
          vec3 sum = texture2D(tColor, vUv).rgb;
          float wsum = 1.0;
          for (int i = 0; i < 16; i++) {
            float fi = float(i);
            float a = fi * 2.39996323;
            float r = sqrt((fi + 0.5) / 16.0) * radius;
            vec2 off = vec2(cos(a), sin(a)) * r * texel;
            sum += texture2D(tColor, vUv + off).rgb;
            wsum += 1.0;
          }
          gl_FragColor = vec4(sum / wsum, 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.compositeMat=new ie({uniforms:{tSharp:{value:null},tBlur:{value:null},tDepth:{value:null},cameraNear:{value:.01},cameraFar:{value:100},focus:{value:1},cocScale:{value:4.6},maxCoc:{value:8},debug:{value:0}},vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tSharp;
        uniform sampler2D tBlur;
        uniform float debug;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${Mu}
        void main(){
          float dist = viewDistance(vUv);
          float coc = cocPx(dist);
          if (debug > 0.5) {
            gl_FragColor = vec4(vec3(coc / maxCoc), 1.0);
            return;
          }
          vec3 sharp = texture2D(tSharp, vUv).rgb;
          vec3 blur = texture2D(tBlur, vUv).rgb;
          // In-focus (<=1 px) stays pixel-sharp; 1..2 px ramps into bokeh.
          float k = smoothstep(0.75, 1.75, coc);
          gl_FragColor = vec4(mix(sharp, blur, k), 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.blurQuad=new Ai(this.blurMat),this.compositeQuad=new Ai(this.compositeMat)}setSize(t,e){this._w=Math.max(1,t),this._h=Math.max(1,e),this._rebuild()}setScale(t){this.scale!==t&&(this.scale=t,this._rebuild())}_rebuild(){this.blurRT&&(this.blurRT.dispose(),this.blurRT=null);let t=Math.max(1,Math.round(this._w*this.scale)),e=Math.max(1,Math.round(this._h*this.scale));this.blurRT=new Ie(t,e,{type:Ke,minFilter:ge,magFilter:ge,depthBuffer:!1,stencilBuffer:!1}),this.blurMat.uniforms.texel.value.set(1/t,1/e)}sync(t,e,i,n){let r=this.scenePass.rt.depthTexture;for(let a of[this.blurMat.uniforms,this.compositeMat.uniforms])a.tDepth.value=r,a.cameraNear.value=t.near,a.cameraFar.value=t.far,a.focus.value=e,a.cocScale.value=i,a.maxCoc.value=n;this.blurMat.uniforms.radiusScale.value=this.scale,this.compositeMat.uniforms.debug.value=this.debug?1:0}render(t,e,i){this.blurMat.uniforms.tColor.value=i.texture,t.setRenderTarget(this.blurRT),t.clear(),this.blurQuad.render(t),this.compositeMat.uniforms.tSharp.value=i.texture,this.compositeMat.uniforms.tBlur.value=this.blurRT.texture,t.setRenderTarget(this.renderToScreen?null:e),t.clear(),this.compositeQuad.render(t)}},Tu=class extends Ei{constructor(){super(),this.needsSwap=!1,this.uniforms={tDiffuse:{value:null},uExposure:{value:1},uGrade:{value:1},uVignette:{value:.16},uGrain:{value:2/255},uLift:{value:.004},uTime:{value:0},uResolution:{value:new Nt(1280,720)},uDebug:{value:0}},this.material=new ie({uniforms:this.uniforms,vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform sampler2D tDiffuse;
        uniform float uExposure;
        uniform float uGrade;
        uniform float uVignette;
        uniform float uGrain;
        uniform float uLift;
        uniform float uTime;
        uniform vec2 uResolution;
        uniform float uDebug;
        varying vec2 vUv;

        vec3 acesFilm(vec3 x){
          return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
        }
        vec3 linearToSRGB(vec3 c){
          return mix(1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, 12.92 * c, step(c, vec3(0.0031308)));
        }
        float hash(vec2 p){
          return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
        }

        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          if (uDebug > 0.5) { gl_FragColor = vec4(c, 1.0); return; }

          c *= uExposure;
          c += uLift * uGrade * vec3(0.55, 0.75, 1.0); // cold shadow lift
          c = acesFilm(c);

          // Teal/amber split tone: shadows cool, highlights warm, mids clean.
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          vec3 tint = mix(vec3(0.94, 1.00, 1.06), vec3(1.04, 1.00, 0.95),
                          smoothstep(0.12, 0.62, l));
          c *= mix(vec3(1.0), tint, 0.55 * uGrade);

          // gentle S-curve; keeps the night readable (no crushed p5)
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.08 * uGrade);

          vec3 srgb = linearToSRGB(clamp(c, 0.0, 1.0));

          /* LV-07: chroma guard. The amber split-tone leaves a thin band of
           * lamp-lit surfaces at HSV S 0.90-0.93; the plan caps chroma at 0.9
           * (<= 0.5 % of pixels above it) and the NE delivery pose measured
           * 0.61 %. Folding only the last part of the chroma back onto the
           * pixel's own luma keeps the grade and the hue and leaves luma
           * untouched, so the histogram gates do not move. */
          float cmax = max(max(srgb.r, srgb.g), srgb.b);
          float cmin = min(min(srgb.r, srgb.g), srgb.b);
          float csat = (cmax - cmin) / max(cmax, 1e-4);
          float kLo = 0.86, kHi = 0.9;
          if (csat > kLo) {
            float target = mix(kLo, kHi, smoothstep(kLo, 1.0, csat));
            srgb = mix(vec3(dot(srgb, vec3(0.2126, 0.7152, 0.0722))), srgb, target / csat);
          }

          vec2 q = vUv - 0.5;
          q.x *= uResolution.x / max(uResolution.y, 1.0);
          float r = length(q) * 1.41421356;
          srgb *= 1.0 - uVignette * smoothstep(0.55, 1.05, r);

          // triangular grain at ~24 fps; sigma = amp/sqrt(6) <= 3/255
          float t = floor(uTime * 24.0);
          float g = hash(gl_FragCoord.xy + vec2(t * 61.7, t * 37.3))
                  + hash(gl_FragCoord.xy * 1.37 + vec2(t * 11.3, t * 53.1)) - 1.0;
          srgb += g * uGrain;

          gl_FragColor = vec4(srgb, 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new Ai(this.material)}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,t.setRenderTarget(this.renderToScreen?null:e),t.clear(),this.quad.render(t)}},Eu=class extends Ei{constructor(){super(),this.needsSwap=!1,this.uniforms={tDepth:{value:null},cameraNear:{value:.01},cameraFar:{value:100},focus:{value:1},cocScale:{value:4.6},maxCoc:{value:8}},this.material=new ie({uniforms:this.uniforms,vertexShader:rs,fragmentShader:`
        precision highp float;
        uniform float focus;
        uniform float cocScale;
        uniform float maxCoc;
        varying vec2 vUv;
        ${Mu}
        void main(){
          float d = viewDistance(vUv);
          float coc = cocPx(d);
          gl_FragColor = vec4(vec3(coc / maxCoc), 1.0);
        }
      `,depthTest:!1,depthWrite:!1,toneMapped:!1}),this.quad=new Ai(this.material)}sync(t,e,i,n,r){this.uniforms.tDepth.value=r,this.uniforms.cameraNear.value=t.near,this.uniforms.cameraFar.value=t.far,this.uniforms.focus.value=e,this.uniforms.cocScale.value=i,this.uniforms.maxCoc.value=n}render(t,e){t.setRenderTarget(this.renderToScreen?null:e),t.clear(),this.quad.render(t)}},Zl=class{constructor(t,e,i){this.renderer=t,this.scene=e,this.camera=i,this.enabled=!0,this.quality=2,this.exposure=.95,this.focus=1,this.focusTarget=1,this.focusRate=14,this.cocScale=4.6,this.maxCoc=8,this.debugCoc=!1,this.bloomEnabled=!0,this.dofEnabled=!0,this.grainEnabled=!0,this.vignetteStrength=.16,this.lift=.012,this.elapsed=0,this._sized=!1,this._w=1280,this._h=720,this.composer=new Yl(t),this.scenePass=new Su(e,i),this.bloom=new bu,this.dof=new wu(this.scenePass),this.final=new Tu,this.debugPass=new Eu,this.composer.addPass(this.scenePass),this.composer.addPass(this.bloom),this.composer.addPass(this.dof),this.composer.addPass(this.final),this.composer.addPass(this.debugPass)}setSize(t,e,i){this._w=Math.max(1,Math.round(t*i)),this._h=Math.max(1,Math.round(e*i)),this.composer.setPixelRatio(i),this.composer.setSize(t,e),this._sized=!0,this._applyTierSize()}setQuality(t){this.quality=Math.max(0,Math.min(2,t|0)),this._applyTierSize()}_applyTierSize(){if(!this._sized)return;let t=this.quality;this.bloom.enabled=this.bloomEnabled&&t>=1,this.dof.enabled=this.dofEnabled&&t>=1,this.dof.setScale(t>=2?1:.5),this.bloom.setScale(t>=2?.5:.34),this.bloom.setSize(this._w,this._h)}setFocus(t,e){let i=Math.max(0,Math.min(e||0,.1));this.focusTarget=t;let n=1-Math.exp(-this.focusRate*i);this.focus+=(t-this.focus)*n}sync(){this.dof.sync(this.camera,this.focus,this.cocScale,this.maxCoc),this.dof.debug=!1,this.dof.setScale(this.quality>=2?1:.5),this.dof.enabled=this.dofEnabled&&this.quality>=1,this.bloom.enabled=this.bloomEnabled&&this.quality>=1,this.bloom.sync(),this.debugPass.enabled=this.debugCoc,this.debugPass.sync(this.camera,this.focus,this.cocScale,this.maxCoc,this.scenePass.rt.depthTexture),this.final.uniforms.uExposure.value=this.exposure,this.final.uniforms.uGrade.value=1,this.final.uniforms.uLift.value=this.lift,this.final.uniforms.uVignette.value=this.vignetteStrength,this.final.uniforms.uGrain.value=this.grainEnabled?2/255:0,this.final.uniforms.uResolution.value.set(this._w,this._h),this.final.uniforms.uTime.value=this.elapsed,this.final.uniforms.uDebug.value=0}render(t){if(this.elapsed+=Math.max(0,Math.min(t||0,.1)),!this.enabled){this.renderer.render(this.scene,this.camera);return}this.sync(),this.composer.render(t)}setDebugCoc(t){this.debugCoc=!!t,this._applyTierSize()}info(){let t=this.bloom,e=this.dof;return{enabled:this.enabled,quality:this.quality,exposure:this.exposure,lift:this.lift,focus:+this.focus.toFixed(4),focusTarget:+this.focusTarget.toFixed(4),cocScale:this.cocScale,maxCoc:this.maxCoc,debugCoc:this.debugCoc,bloom:{enabled:t.enabled,strength:t.strength,threshold:t.threshold,knee:t.knee,resolution:t._bw?[t._bw,t._bh]:null},dof:{enabled:e.enabled,scale:e.scale,blurSize:e.blurRT?[e.blurRT.width,e.blurRT.height]:null},grain:2/255,vignette:this.vignetteStrength}}dispose(){this.composer.dispose()}};var ue=.05,XM="assets-v2/heroes/",qM="assets-v2/heroes/",jp=typeof window<"u"&&window.__v2AssetRoot?[window.__v2AssetRoot+"assets-v2/heroes/"]:[XM,qM],MT=new Bt().makeScale(ue,ue,ue),ST=new Bt().makeScale(1/ue,1/ue,1/ue),$l=new Bt,tm=new U,em=new ci,im=new Wi,YM={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},ZM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function Jl(s,t,e,i=!1){let n=s.accessors[e],r=s.bufferViews[n.bufferView]||{},a=(r.byteOffset||0)+(n.byteOffset||0),o=ZM[n.type]||1,l=n.componentType,c=YM[l],h=r.byteStride||o*c,f=n.normalized||i?new Float32Array(n.count*o):new Float32Array(n.count*o),u=!!(n.normalized||i),d=l===5121?255:l===5123?65535:l===5120?127:l===5122?32767:1;for(let p=0;p<n.count;p++){let g=a+p*h;for(let m=0;m<o;m++){let _=g+m*c,y;switch(l){case 5126:y=t.getFloat32(_,!0);break;case 5125:y=t.getUint32(_,!0);break;case 5123:y=t.getUint16(_,!0);break;case 5121:y=t.getUint8(_);break;case 5122:y=t.getInt16(_,!0);break;case 5120:y=t.getInt8(_);break;default:throw new Error("hero: componentType "+l)}u&&l!==5126&&(y=Math.max(l===5120||l===5122?-1:0,y/d)),f[p*o+m]=y}}return f}function $M(s){let t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("hero: bad GLB magic");let e=t.getUint32(8,!0),i=12,n=null,r=null;for(;i+8<=e;){let a=t.getUint32(i,!0),o=t.getUint32(i+4,!0);o===1313821514?n=JSON.parse(new TextDecoder().decode(new Uint8Array(s,i+8,a))):o===5130562&&(r=new DataView(s,i+8,a)),i+=8+a}if(!n||!r)throw new Error("hero: missing GLB chunk");return{json:n,bin:r}}function JM(s){if(s.matrix)return new Bt().fromArray(s.matrix);let t=s.translation||[0,0,0],e=s.rotation||[0,0,0,1],i=s.scale||[1,1,1];return new Bt().compose(new U(t[0],t[1],t[2]),new ci(e[0],e[1],e[2],e[3]),new U(i[0],i[1],i[2]))}function nm(s,t,e){let i=s.pbrMetallicRoughness||{},n=i.baseColorFactor||[1,1,1,1],r={color:new vt().setRGB(n[0],n[1],n[2],sn),metalness:i.metallicFactor!==void 0?i.metallicFactor:1,roughness:i.roughnessFactor!==void 0?i.roughnessFactor:1,vertexColors:t},a=s.emissiveFactor;if(a&&(a[0]||a[1]||a[2])){r.emissive=new vt().setRGB(a[0],a[1],a[2],sn);let c=(s.extensions||{}).KHR_materials_emissive_strength;r.emissiveIntensity=c&&c.emissiveStrength?c.emissiveStrength:1}let o=new Ps(r);o.name=s.name||"MAT_hero__default";let l=s.extensions||{};return l.KHR_materials_clearcoat&&(o.clearcoat=l.KHR_materials_clearcoat.clearcoatFactor||0,o.clearcoatRoughness=l.KHR_materials_clearcoat.clearcoatRoughnessFactor||.1),l.KHR_materials_sheen&&(o.sheen=l.KHR_materials_sheen.sheenColorFactor?new vt().setRGB(l.KHR_materials_sheen.sheenColorFactor[0],l.KHR_materials_sheen.sheenColorFactor[1],l.KHR_materials_sheen.sheenColorFactor[2],sn):.4,o.sheenRoughness=l.KHR_materials_sheen.sheenRoughnessFactor||.4),o.userData.hero=!0,sm(o,e),o}function sm(s,t){let e={value:t.rimStrength||0},i={value:new vt(.36,.62,.85)};s.userData.rimUniform=e,s.userData.rimColor=i,s.userData.heroRimApplied=!0,s.onBeforeCompile=n=>{n.uniforms.uHeroRim=e,n.uniforms.uHeroRimColor=i,n.fragmentShader=`uniform float uHeroRim;
uniform vec3 uHeroRimColor;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        if(uHeroRim > 0.001){
          float rf = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.6);
          totalEmissiveRadiance += uHeroRimColor * (rf * uHeroRim);
        }`)},s.needsUpdate=!0,t.rimMaterials.push({mat:s,u:e,c:i})}function KM(s,t,e,i={}){let n=(s.materials||[]).map((f,u)=>{let d=[];for(let g of s.meshes||[])for(let m of g.primitives||[])(m.material||0)===u&&d.push(m);let p=d.some(g=>g.attributes.COLOR_0!==void 0);return nm(f,p,e)}),r=new Map,a=new Ae;a.name="hero-root";let o=0,l=0,c=f=>{let u=s.nodes[f],d=new Ae;if(d.name=u.name||"node_"+f,u.matrix?d.applyMatrix4(JM(u)):(u.translation&&d.position.fromArray(u.translation),u.rotation&&d.quaternion.fromArray(u.rotation),u.scale&&d.scale.fromArray(u.scale)),u.mesh!==void 0){let p=s.meshes[u.mesh];for(let g of p.primitives||[]){let m=Jl(s,t,g.attributes.POSITION),_=new se;if(_.setAttribute("position",new Jt(m,3)),g.attributes.NORMAL!==void 0&&_.setAttribute("normal",new Jt(Jl(s,t,g.attributes.NORMAL),3)),g.attributes.COLOR_0!==void 0){let v=s.accessors[g.attributes.COLOR_0].type==="VEC4"?4:3,S=Jl(s,t,g.attributes.COLOR_0,!0);_.setAttribute("color",new Jt(S,v))}if(g.indices!==void 0){let v=Jl(s,t,g.indices),S=new Uint32Array(v.length);for(let T=0;T<v.length;T++)S[T]=v[T];_.setIndex(new Jt(S,1)),o+=v.length/3}else o+=m.length/9;_.getAttribute("normal")||_.computeVertexNormals(),_.computeBoundingSphere();let y=n[g.material||0]||nm({},!1,e),b=new te(_,y);b.name=(u.name||"mesh")+"_prim"+l,b.castShadow=!0,b.receiveShadow=!0,b.userData.hero=!0,d.add(b),l++}}r.set(d.name,d);for(let p of u.children||[])d.add(c(p));return d},h=new Ae;h.name="hero-content",i.yaw&&(h.rotation.y=ss.degToRad(i.yaw)),a.add(h);for(let f of s.scenes[s.scene||0].nodes)h.add(c(f));return a.userData.hero=!0,{root:a,nodes:r,tris:o,meshes:l,materials:n}}var Kl=class{constructor(t){this.view=t,this.ready=!1,this.error=null,this.templates=new Map,this.assets={},this.instances=[],this.byActor=new WeakMap,this.rimMaterials=[],this.rimStrength=0,this.outline=!1,this.outlinePx=1.6,this.shells=[],this.contactShadows=[],this.hidden=new Set,this.hiddenAll=!1,this.stats={heroDraws:0,heroTris:0,shells:0,contact:0},this._shadowTex=null,this._shadowMat=null,this._shellMat=null;let e=new URLSearchParams(location.search);this.rimStrength=e.get("rim")==="1"?.28:0,this.outline=e.get("outline")==="shell",this.outlinePx=e.get("outlinePx")?Number(e.get("outlinePx")):1.6,this.outline&&this.initShellMaterial()}async load(){try{let t=null;for(let e of jp)try{let i=new URL(e+"manifest.json",location.href),n=await fetch(i,{cache:"no-store"});if(n.ok){t=await n.json();break}}catch{}if(!t)throw new Error("hero: manifest not found");return this.manifest=t,await Promise.all(Object.entries(t.assets||{}).map(async([e,i])=>{let n=null;for(let o of jp)try{let l=new URL(o+i.file,location.href),c=await fetch(l,{cache:"no-store"});if(c.ok){n=await c.arrayBuffer();break}}catch{}if(!n)throw new Error("hero: missing "+i.file);let{json:r,bin:a}=$M(n);this.templates.set(e,KM(r,a,this,i)),this.assets[e]=i})),this.initShadows(),this.ready=!0,this.expose(),!0}catch(t){return this.error=String(t&&t.stack||t),console.error("[LOOK-V2] hero props failed:",t),this.expose(),!1}}expose(){window.__lv05={ready:this.ready,error:this.error,assets:this.assets,rim:this.rimStrength,outline:this.outline,outlinePx:this.outlinePx,shells:this.shells.length,stats:this.stats,manifest:this.manifest||null,setRim:(t,e=.28)=>this.setRim(t,e),setOutline:(t,e=this.outlinePx)=>this.setOutline(t,e),setVisibleAll:t=>this.setVisibleAll(t),setOnly:t=>{this.onlyAsset=t||null},setOnlyActor:t=>{this.onlyActor=t||null},setContact:t=>(this._shadowMat&&(this._shadowMat.opacity=t),this._shadowMat?this._shadowMat.opacity:0),boxes:()=>this.boxes(),contactAudit:()=>this.contactAudit(),ballCheck:()=>this.ballCheck(),heroTris:()=>{let t=0;for(let e of this.instances)e.root.visible&&e.root.traverse(i=>{i.isMesh&&i.userData.hero&&!i.userData.shell&&(t+=(i.geometry.index?i.geometry.index.count:i.geometry.attributes.position.count)/3)});return Math.round(t)}}}initShadows(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d"),i=e.createRadialGradient(64,64,4,64,64,62);i.addColorStop(0,"rgba(0,0,0,0.92)"),i.addColorStop(.45,"rgba(0,0,0,0.55)"),i.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=i,e.fillRect(0,0,128,128);let n=new Bi(t);n.colorSpace=Ji,this._shadowTex=n,this._shadowMat=new ln({map:n,color:0,transparent:!0,opacity:.62,depthWrite:!1,depthTest:!0,side:De}),this._shadowGeo=new An(1,1)}makeBlob(t,e,i,n,r=5){let a=new Ae,o=new te(this._shadowGeo,this._shadowMat);return o.rotation.x=-Math.PI/2,o.scale.set(t,e,1),o.renderOrder=r,o.frustumCulled=!0,a.add(o),a.rotation.y=n||0,a.position.y=i,a.userData.hero=!0,a.userData.blob=o,this.view.scene.add(a),this.contactShadows.push(a),a}initShellMaterial(){this._shellMat=new ie({uniforms:{uPx:{value:this.outlinePx},uScale:{value:2*Math.tan(ss.degToRad(25))/720},uColor:{value:new vt(.015,.02,.035)}},vertexShader:`
        uniform float uPx;
        uniform float uScale;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vec3 n = normalize(normalMatrix * normal);
          mv.xyz += n * (uPx * uScale * max(0.001, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform vec3 uColor;
        void main(){ gl_FragColor = vec4(uColor, 1.0); }`,side:Oe,depthWrite:!0,transparent:!1})}syncShellScale(){if(!this._shellMat)return;let t=this.view.camera,e=this.view.canvas.height/Math.max(1,this.view.renderer.getPixelRatio());this._shellMat.uniforms.uScale.value=2*Math.tan(ss.degToRad(t.fov)/2)/Math.max(1,e),this._shellMat.uniforms.uPx.value=this.outlinePx}addShellsFor(t){this.outline&&t.root.traverse(e=>{if(!e.isMesh||!e.userData.hero||e.userData.shell)return;let i=new te(e.geometry,this._shellMat);i.name=e.name+"_shell",i.userData.hero=!0,i.userData.shell=!0,i.castShadow=!1,i.receiveShadow=!1,i.renderOrder=(e.renderOrder||0)-1,e.parent.add(i),i.position.copy(e.position),i.quaternion.copy(e.quaternion),i.scale.copy(e.scale),i.matrixAutoUpdate=!0,this.shells.push(i)})}removeShells(){for(let t of this.shells)t.parent&&t.parent.remove(t);this.shells.length=0}setOutline(t,e=1.6){if(this.outline=!!t,this.outlinePx=e,this.removeShells(),this.outline){this._shellMat||this.initShellMaterial();for(let i of this.instances)this.addShellsFor(i)}this.expose()}setVisibleAll(t){this.hiddenAll=!t;for(let e of this.instances)e.root.visible=!!t&&e.root.visible,e.blob&&(e.blob.visible=!!t&&e.blob.visible);this.expose()}setRim(t,e=.28){this.rimStrength=t?e:0;for(let i of this.rimMaterials)i.u.value=this.rimStrength;this.expose()}boxes(){let t=this.view.camera,e=this.view.renderer.domElement,i=e.width,n=e.height,r={w:i,h:n},a=new xe,o=new U,l=h=>{let f=1/0,u=1/0,d=-1/0,p=-1/0,g=0;for(let v of h){if(!v.visible||(a.setFromObject(v),a.isEmpty()))continue;let S=!1;for(let T=0;T<8;T++)if(o.set(T&1?a.max.x:a.min.x,T&2?a.max.y:a.min.y,T&4?a.max.z:a.min.z).applyMatrix4(t.matrixWorldInverse),o.z>-.02){S=!0;break}if(!S){g++;for(let T=0;T<8;T++){o.set(T&1?a.max.x:a.min.x,T&2?a.max.y:a.min.y,T&4?a.max.z:a.min.z).project(t);let x=(o.x*.5+.5)*i,M=(-o.y*.5+.5)*n;f=Math.min(f,x),d=Math.max(d,x),u=Math.min(u,M),p=Math.max(p,M)}}}if(!g)return null;let m=Math.max(0,Math.min(i-1,Math.floor(f))),_=Math.max(0,Math.min(n-1,Math.floor(u))),y=Math.max(0,Math.min(i-1,Math.ceil(d))),b=Math.max(0,Math.min(n-1,Math.ceil(p)));return{x:m,y:_,w:Math.max(1,y-m),h:Math.max(1,b-_)}},c=h=>this.instances.filter(f=>f.kind===h&&f.root.visible);r.truck=l(c("car").map(h=>h.root)),r.train=l(c("train").map(h=>h.root)),r.obstacles={};for(let h of["roadblock","barrier","widewall","blockade","drums"]){let f=c("obstacle").filter(d=>d.assetName==="obstacle-"+h).map(d=>d.root),u=l(f);u&&(r.obstacles[h]={...u,instances:f.length})}r.rescues=l(c("rescue").map(h=>h.root)),r.list=[];for(let h of this.instances){if(h.kind!=="obstacle"&&h.kind!=="rescue"||!h.root.visible)continue;let f=l([h.root]);if(!f)continue;let u=t.position.distanceTo(h.root.getWorldPosition(new U));r.list.push({asset:h.assetName,kind:h.kind,rect:f,dist:+u.toFixed(3)})}return delete r.w,delete r.h,r.canvas={w:i,h:n},r}contactAudit(){let t=new U,e=[];for(let i of this.contactShadows){let n=i.userData.blob;!n||!i.visible||(i.getWorldPosition(t),e.push({x:+t.x.toFixed(4),y:+t.y.toFixed(4),z:+t.z.toFixed(4),w:+(n.scale.x*1).toFixed(4),d:+(n.scale.y*1).toFixed(4),opacity:n.material.opacity,visible:n.visible}))}return e}ballCheck(){let t=this.instances.find(l=>l.kind==="car"&&l.root.visible);if(!t)return null;let e=t.nodes.get("chain");if(!e)return null;let i=new U(0,-1.5*ue,0).applyMatrix4(e.matrixWorld),n=null;try{n=typeof ballDrawnPos=="function"?ballDrawnPos():null}catch{n=null}let r=this.view.lastState&&this.view.lastState.actors?this.view.lastState.actors.car:null,a=r?Math.hypot(i.x-r.pos[0]*ue,i.z-r.pos[2]*ue):null,o=null;return n&&(o=Math.hypot(i.x-n[0]*ue,i.y-n[1]*ue,i.z-n[2]*ue)),{hero:[+i.x.toFixed(4),+i.y.toFixed(4),+i.z.toFixed(4)],drawn:n?[+n[0].toFixed(4),+n[1].toFixed(4),+n[2].toFixed(4)]:null,deltaDrawn:o===null?null:+o.toFixed(4),hullDist:a===null?null:+a.toFixed(4)}}createInstance(t,e,i){let n=this.templates.get(t);if(!n)return null;let r=n.root.clone(!0);r.name="hero-"+t,r.userData.hero=!0,t==="train-wagon"&&r.traverse(l=>{if(!l.isMesh)return;let c=l.material;if(c&&/MAT_hero_body__tint/.test(c.name)){let h=c.clone();h.color.setHex(16777215,sn),h.vertexColors=!0,h.userData.hero=!0,sm(h,this),l.material=h}});let a=new Map;r.traverse(l=>{l.name&&a.set(l.name,l)});let o={assetName:t,actor:e,kind:i,root:r,nodes:a,tinted:t==="train-wagon"};return this.view.scene.add(r),this.instances.push(o),this.byActor.set(e,o),this.addShellsFor(o),o}setTint(t,e){t.tinted&&t.root.traverse(i=>{if(!i.isMesh)return;let n=i.material;n&&/MAT_hero_body__tint/.test(n.name)&&n.color.setHex(e,ne)})}applyLocal(t,e,i=!0){if(!(!t||!e)&&(t.position.set(e.pos[0]*ue,e.pos[1]*ue,e.pos[2]*ue),im.set(e.rot[0],e.rot[1],e.rot[2],"ZYX"),t.quaternion.setFromEuler(im),i)){let n=e.scl||[1,1,1];t.scale.set(n[0],n[1],n[2])}}applyWorld(t,e){if(!t||!e)return;let i=e.world;$l.fromArray(i),tm.setFromMatrixPosition($l).multiplyScalar(ue),em.setFromRotationMatrix($l);let n=$l.getMaxScaleOnAxis();t.position.copy(tm),t.quaternion.copy(em),t.scale.setScalar(n)}hiddenFor(t){let e=[],i=n=>{if(n){n.geo&&e.push(n);for(let r of n.children||[])i(r)}};if(t.kind==="car"||t.kind==="train"){let n=r=>{if(r){r.geo&&r!==t.locator&&e.push(r);for(let a of r.children||[])n(a)}};return n(t.node),e}if(t.kind==="obstacle"){let n=t.obj;if(n.kind==="blockade"&&n.layers){for(let r of n.layers)if(!r.down&&r.debris)for(let a of r.debris)i(a.m)}else if(n.kind==="widewall"&&n.sections){for(let r of n.sections)if(!r.down&&r.debris)for(let a of r.debris)i(a.m)}else if(n.standing&&n.debris)for(let r of n.debris)i(r.m);return e}return t.kind==="rescue"&&i(t.node),e}hideV1(t){let e=this.view.meshMap;for(let i of t){let n=e.get(i);n&&(n.visible=!1,n.castShadow=!1)}}sync(t){if(!this.ready)return;this.view.lastState=t;let e=t&&t.actors;if(!e)return;let i=this.view,n=new Set,r={n:0},a=()=>{let u=e.car,d=e.carObj;if(!u||!d||!d.root)return;let p=this.byActor.get(d);if(p||(p=this.createInstance("truck",d,"car")),!p)return;n.add(p),p.root.visible=!!e.carVisible,this.applyWorld(p.root,d.root),this.applyLocal(p.nodes.get("body"),d.body);let g=d.arm||{};this.applyLocal(p.nodes.get("arm_yaw"),g.yaw),this.applyLocal(p.nodes.get("arm_pitch"),g.pitch),this.applyLocal(p.nodes.get("chain"),g.chain),p.blob||(p.blob=this.makeBlob(3*ue,5.1*ue,.002,0,5));let m=typeof e.groundAt=="function"?e.groundAt(u.pos[0],u.pos[2]):u.pos[1];p.blob.visible=p.root.visible,p.blob.position.set(u.pos[0]*ue,m*ue+.0015,u.pos[2]*ue),p.blob.rotation.y=u.heading||0,this.hideV1(this.hiddenFor({kind:"car",node:d.root,locator:d.locator}))},o=()=>{let u=e.train||[];for(let d=0;d<u.length;d++){let p=u[d];if(!p||!p.root)continue;let g=this.byActor.get(p);if(!g&&(g=this.createInstance(d===0?"train-loco":"train-wagon",p,"train"),g&&d>0)){let _=[3055211,15755914,10190553];this.setTint(g,_[(d-1)%3]);let y=g.nodes.get("cargo");y&&(y.visible=d===3)}if(!g)continue;n.add(g),g.root.visible=!!e.trainVisible,this.applyWorld(g.root,p.root),this.applyLocal(g.nodes.get("body"),p.body),g.blob||(g.blob=this.makeBlob(2.9*ue,5.9*ue,0,0,5));let m=typeof e.groundAt=="function"?e.groundAt(p.x,p.z):p.root.pos[1];g.blob.visible=g.root.visible,g.blob.position.set(p.root.pos[0]*ue,m*ue+.0015,p.root.pos[2]*ue),g.blob.rotation.y=p.heading||0,this.hideV1(this.hiddenFor({kind:"train",node:p.root}))}},l=()=>{let u=e.obstacles||[],d=this.view.roomV2&&this.view.roomV2.entry&&this.view.roomV2.entry.heroes&&this.view.roomV2.entry.heroes.obstacles;for(let p of u){if(!p||!p.node)continue;let g=d&&d[p.kind]||"obstacle-"+p.kind,m=this.byActor.get(p);if(m||(m=this.createInstance(g,p,"obstacle")),!m)continue;n.add(m),this.applyWorld(m.root,p.node);let _=!!p.standing;if(m.root.visible=_,p.kind==="blockade"&&p.layers){let y=[["layer_top",p.layers[0]],["layer_mid",p.layers[1]],["layer_base",p.layers[2]]];for(let[b,v]of y){let S=m.nodes.get(b);S&&(S.visible=!!v&&!v.down)}m.root.visible=_||(p.layers||[]).some(b=>!b.down)}else if(p.kind==="widewall"&&p.sections){for(let y=0;y<3;y++){let b=m.nodes.get("section_"+y);b&&(b.visible=!(p.sections[y]&&p.sections[y].down))}m.root.visible=_||(p.sections||[]).some(y=>!y.down)}this.hideV1(this.hiddenFor({kind:"obstacle",obj:p}))}},c=()=>{let u=e.rescues||[];for(let d of u){if(!d||!d.node)continue;let p=this.byActor.get(d);if(p||(p=this.createInstance("rescue-toy",d,"rescue")),!p)continue;n.add(p),p.root.visible=!!d.node.visible&&!d.done,this.applyWorld(p.root,d.node);let g=p.nodes.get("toy");g&&d.toy&&(g.rotation.y=d.toy.rot[1]||0),this.hideV1(this.hiddenFor({kind:"rescue",node:d.node}))}};a(),o(),l(),c();for(let u of this.instances)n.has(u)||(u.root.visible=!1,u.blob&&(u.blob.visible=!1));if(this.onlyAsset)for(let u of this.instances)u.assetName!==this.onlyAsset&&(u.root.visible=!1,u.blob&&(u.blob.visible=!1));if(this.onlyActor)for(let u of this.instances)u.actor!==this.onlyActor&&(u.root.visible=!1,u.blob&&(u.blob.visible=!1));if(this.hiddenAll)for(let u of this.instances)u.root.visible=!1,u.blob&&(u.blob.visible=!1);let h=0,f=0;for(let u of this.instances)u.root.visible&&u.root.traverse(d=>{!d.isMesh||!d.visible||(h++,d.userData.shell||(f+=(d.geometry.index?d.geometry.index.count:d.geometry.attributes.position.count)/3))});this.stats.heroDraws=h,this.stats.heroTris=Math.round(f),this.stats.shells=this.shells.length,this.stats.contact=this.contactShadows.filter(u=>u.visible).length,window.__lv05&&(window.__lv05.stats.heroDraws=h,window.__lv05.stats.heroTris=Math.round(f),window.__lv05.stats.shells=this.shells.length,window.__lv05.stats.contact=this.stats.contact,window.__lv05.shells=this.shells.length),this.outline&&this.syncShellScale()}};var re=.05,rm=new Bt().makeScale(re,re,re),Au=new vt;function am(s,t,e,i){return i.setRGB(s,t,e,ne)}function Ql(s,t){return t.setHex(s>>>0,ne)}function QM(s){return s.steel?.28:typeof s.shine=="number"?ss.clamp(1-s.shine,.08,1):.75}var jl=class{constructor(t,e={}){this.canvas=t,this.cfg=typeof window<"u"&&window.__lookConfig||e.config||null,this.quality=2,this.contextLost=!1,this.renderer=new Vl({canvas:t,antialias:!0,preserveDrawingBuffer:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=ne,this.renderer.toneMapping=_i,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rn,this.renderer.info.autoReset=!1,this.gl=this.renderer.getContext(),this.scene=new ra,this.root=new Ae,this.root.name="game-mirror",this.scene.add(this.root),this.camera=new Je(50,1,.45*re,600*re),this.camera.rotation.order="XYZ",this.camera.layers.enable(0);let i=(this.cfg&&this.cfg.art&&this.cfg.art.shadowDist||55)*re;this.key=new ts(16777215,2.2),this.key.castShadow=!0,this.key.layers.set(0);let n=this.key.shadow;n.mapSize.set(2048,2048),n.camera.left=-i,n.camera.right=i,n.camera.top=i,n.camera.bottom=-i,n.camera.near=.05,n.camera.far=20,n.camera.updateProjectionMatrix(),n.bias=-5e-4,n.normalBias=.02,this.scene.add(this.key),this.scene.add(this.key.target),this.hemi=new Ls(16777215,16777215,1.35),this.hemi.layers.enable(1),this.scene.add(this.hemi),this.fog=new sa(0,500*re,1e3*re),this.scene.fog=this.fog,this.bg=new vt(0),this.scene.background=this.bg,this.desatUniform={value:0},this.meshMap=new Map,this.geoCache=new WeakMap,this.frame=0,this.renderMs=0,this._viewSim=new Bt,this._proj=new Float32Array(16),this._view=new Float32Array(16),this.initDust(),t.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.contextLost=!0},!1),t.addEventListener("webglcontextrestored",()=>{this.contextLost=!1},!1),this.onRenderRequest=null,this.post=new Zl(this.renderer,this.scene,this.camera),this.heroes=new Kl(this),this.heroes.load(),this._lastRenderAt=0,this._frameDts=[],this._autoChecked=!1,this.autoCap=2,this.resize()}resize(){let t=this.cfg&&this.cfg.quality,e=Math.min(window.devicePixelRatio||1,t&&t.pixelRatio&&t.pixelRatio[this.quality]||2);this.renderer.setPixelRatio(e),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.camera.aspect=this.canvas.width/Math.max(1,this.canvas.height),this.camera.updateProjectionMatrix(),this.post&&(this.post.setQuality(this.quality),this.post.setSize(window.innerWidth,window.innerHeight,e))}setQuality(t){t=Math.max(0,Math.min(2,t|0));let e=t!==this.quality;this.quality=t,e&&this.resize(),this.applyQuality()}applyQuality(){this.roomV2&&this.roomV2.rig&&this.roomV2.rig.setQuality&&this.roomV2.rig.setQuality(this.quality)}_autoTier(t){if(this._autoChecked||!t||(this._frameDts.push(t*1e3),this._frameDts.length<180))return;this._autoChecked=!0;let e=this._frameDts.slice().sort((n,r)=>n-r);e[e.length>>1]>20&&this.autoCap>0&&(this.autoCap-=1,this.setQuality(Math.min(this.quality,this.autoCap)))}getGeometry(t){let e=this.geoCache.get(t);if(e)return e;e=new se,e.setAttribute("position",new Jt(t.positions,3)),t.normals&&e.setAttribute("normal",new Jt(t.normals,3));let i=t.bounds||t.bb;if(i&&Number.isFinite(i.min[0])){e.boundingBox=new xe(new U(i.min[0],i.min[1],i.min[2]),new U(i.max[0],i.max[1],i.max[2]));let n=new U().addVectors(e.boundingBox.min,e.boundingBox.max).multiplyScalar(.5);e.boundingSphere=new an(n,e.boundingBox.max.distanceTo(n))}else e.computeBoundingBox(),e.computeBoundingSphere();return this.geoCache.set(t,e),e}ensureFloorUV(t,e){if(t.getAttribute("uv")||!e.floorMap)return;let i=e.floorMap,n=t.getAttribute("position"),r=new Float32Array(n.count*2),a=i[0]/(2*i[3]);for(let o=0;o<n.count;o++)r[o*2]=.5+(n.getX(o)-i[1])*a,r[o*2+1]=.5+(n.getZ(o)-i[2])*a;t.setAttribute("uv",new Jt(r,2))}createMaterial(t){let e=t.alpha!==void 0?t.alpha:1,i=new si({color:16777215,roughness:QM(t),metalness:t.steel?.65:0,transparent:e<1,opacity:e,depthWrite:e>=1,side:cn,polygonOffset:!!t.flatLayer,polygonOffsetFactor:t.flatLayer?-.05*t.flatLayer:0,polygonOffsetUnits:t.flatLayer?-2*t.flatLayer:0});return i.renderOrder=e<1?1e3:t.floorTex?-1:t.flatLayer||0,i.onBeforeCompile=n=>{n.uniforms.uDesat=this.desatUniform,n.fragmentShader=`uniform float uDesat;
`+n.fragmentShader.replace("#include <colorspace_fragment>",`#include <colorspace_fragment>
        if(uDesat>.001){ float g=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
          gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(vec3(g),vec3(.32,.5,.52)*g*1.7,.45),uDesat); }`)},i}syncMesh(t){let e=this.meshMap.get(t),i=t.geo;if(!e){let l=this.getGeometry(i);i.lines?(e=new la(l,new xr({color:16777215})),e.renderOrder=0):(e=new te(l,this.createMaterial(t)),t.floorTex&&this.ensureFloorUV(l,t)),e.matrixAutoUpdate=!1,e.frustumCulled=!0,e.userData.mesh=t,this.root.add(e),this.meshMap.set(t,e)}let n=e.material;n.map!==void 0&&(t.floorTex&&n.map!==t.floorTex&&(n.map=t.floorTex,n.needsUpdate=!0),n.map&&t.floorTex===void 0&&(n.map=null,n.needsUpdate=!0)),am(t.color[0],t.color[1],t.color[2],Au),n.color.copy(Au),n.emissive&&n.emissive.copy(Au).multiplyScalar(t.emissive||0);let r=t.alpha!==void 0?t.alpha:1;n.opacity!==void 0&&(n.opacity=r),n.transparent!==r<1&&(n.transparent=r<1,n.needsUpdate=!0),n.depthWrite=r>=1;let a=r<1?1e3:t.floorTex?-1:t.flatLayer||0;n.renderOrder!==a&&(n.renderOrder=a),e.castShadow=!!t.cast,e.receiveShadow=!!t.receive,e.layers.set(t.noSun?1:0);let o=!t.lookV2Hidden;if(o){for(let l=t.parent;l;l=l.parent)if(l.visible===!1){o=!1;break}}e.visible=o,e.matrix.fromArray(t.world),e.matrix.premultiply(rm),e.matrixWorldNeedsUpdate=!0}initDust(){let e=new se;e.setAttribute("position",new Jt(new Float32Array(600*3),3).setUsage(ns)),e.setAttribute("aSize",new Jt(new Float32Array(600),1).setUsage(ns)),e.setAttribute("aAlpha",new Jt(new Float32Array(600),1).setUsage(ns)),e.setAttribute("aColor",new Jt(new Float32Array(600*3),3).setUsage(ns)),e.setDrawRange(0,600);let i=new ie({uniforms:{uDesat:this.desatUniform},vertexShader:`
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        uniform float uDesat;
        varying float vA;
        varying vec3 vC;
        void main(){
          vA = aAlpha; vC = aColor;
          if(uDesat>.001){ float g=dot(vC,vec3(.299,.587,.114));
            vC=mix(vC,mix(vec3(g),vec3(.32,.5,.52)*g*1.7,.45),uDesat); }
          vec4 v = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * 11.0 / max(0.05, -v.z);
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        precision highp float;
        varying float vA;
        varying vec3 vC;
        void main(){
          vec2 q = gl_PointCoord - .5;
          float d = length(q);
          float a = smoothstep(.5,.12,d) * vA;
          if(a < .01) discard;
          gl_FragColor = vec4(vC, a);
        }`,transparent:!0,depthWrite:!1,depthTest:!0,blending:es});this.points=new Rs(e,i),this.points.scale.set(re,re,re),this.points.frustumCulled=!1,this.points.renderOrder=2e3,this.scene.add(this.points)}uploadParticles(t){let e=this.points.geometry,i=e.getAttribute("position"),n=e.getAttribute("aSize"),r=e.getAttribute("aAlpha"),a=e.getAttribute("aColor");i.array.set(t.pos),i.needsUpdate=!0,n.array.set(t.size),n.needsUpdate=!0,r.array.set(t.alpha),r.needsUpdate=!0,a.array.set(t.col),a.needsUpdate=!0}makeFloorTexture(t){let e=new Bi(t);return e.colorSpace=ne,e.flipY=!1,e.wrapS=wi,e.wrapT=wi,e.magFilter=ge,e.minFilter=qi,e.generateMipmaps=!0,e.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),e.needsUpdate=!0,e}render(t,e){if(!t)return typeof this.onRenderRequest=="function"?this.onRenderRequest():null;let i=performance.now(),n=i,r=this._lastRenderAt?Math.min((n-this._lastRenderAt)/1e3,.1):1/60;this._lastRenderAt=n,this.renderer.info.reset(),this.frame++;let a=t.quality!==void 0?t.quality:this.quality,o=Math.min(a,this.autoCap);o!==this.quality&&this.setQuality(o),this._autoTier(r),this.desatUniform.value=t.desat||0;let l=t.config||this.cfg||{},c=l.art||{},h=t.cam;if(this.camera.fov=ss.radToDeg(h.fovCur),this.camera.aspect=this.canvas.width/Math.max(1,this.canvas.height),this.camera.near=(l.camera&&l.camera.near||.45)*re,this.camera.far=(l.camera&&l.camera.far||600)*re,this.camera.updateProjectionMatrix(),this.camera.position.set(h.pos[0]*re,h.pos[1]*re,h.pos[2]*re),this.camera.up.set(0,1,0),this.camera.lookAt(h.look[0]*re,h.look[1]*re,h.look[2]*re),this.camera.updateMatrixWorld(),this.roomV2&&this.roomV2.ready){let L={x:this.camera.position.x,y:this.camera.position.y,z:this.camera.position.z},F=t.car&&t.car.pos?t.car.pos:h.pos,P={x:F[0]*re,y:F[1]*re,z:F[2]*re};this.roomV2.update(L,P,r)}let f=!!(this.roomV2&&this.roomV2.ready),u=t.palette||{};f||(u.sun!==void 0&&Ql(u.sun,this.key.color),u.skyMid!==void 0&&Ql(u.skyMid,this.hemi.color),u.wall!==void 0&&Ql(u.wall,this.hemi.groundColor));let d=c.sunDir||[-8,-10,-6],p=Math.hypot(d[0],d[1],d[2])||1,g=-d[0]/p,m=-d[1]/p,_=-d[2]/p,y=t.car&&t.car.pos?t.car.pos:[0,0,0],b=y[0]*re,v=y[1]*re,S=y[2]*re;this.key.position.set(b+g*6,v+m*6,S+_*6),this.key.target.position.set(b,v,S);let T=(c.shadowDist||55)*re,x=this.key.shadow.camera;x.right!==T&&(x.left=-T,x.right=T,x.top=T,x.bottom=-T,x.updateProjectionMatrix()),f||(t.auditVoid?this.bg.setRGB(1,0,1,ne):t.indoor&&t.wall?am(t.wall[0],t.wall[1],t.wall[2],this.bg):u.fog!==void 0&&Ql(u.fog,this.bg),this.fog.color.copy(this.bg),this.fog.near=(c.fogNear!==void 0?c.fogNear:55)*re,this.fog.far=(c.fogFar!==void 0?c.fogFar:260)*re);let M=new Set;if(e)for(let L=0;L<e.length;L++){let F=e[L];F.geo&&(this.syncMesh(F),M.add(F))}for(let[L,F]of this.meshMap)M.has(L)||(F.visible=!1);this.heroes.ready&&this.heroes.sync(t),t.dust&&this.uploadParticles(t.dust);let E=this.camera.position.distanceTo(new U(b,v+.05,S));this.post.setFocus(E,r),this.post.render(r),this._viewSim.multiplyMatrices(this.camera.matrixWorldInverse,rm),this._proj.set(this.camera.projectionMatrix.elements),this._view.set(this._viewSim.elements);let R=this.renderer.info,I=R.memory||{};return window.__lookStats={frame:this.frame,calls:R.render.calls,triangles:R.render.triangles,points:R.render.points,lines:R.render.lines||0,heroes:this.heroes.ready?{...this.heroes.stats}:null,renderMs:+(performance.now()-i).toFixed(3),post:this.post.info(),memory:{geometries:I.geometries||0,textures:I.textures||0,programs:(R.programs||[]).length}},window.__outlineCount=this.heroes.ready&&this.heroes.outline?this.heroes.shells.length:0,window.__outlinePx=this.heroes.ready&&this.heroes.outline?this.heroes.outlinePx:0,{proj:this._proj,view:this._view}}readPixels(t,e,i,n){let r=new Uint8Array(i*n*4),a=this.gl;return a.readPixels(t,e,i,n,a.RGBA,a.UNSIGNED_BYTE,r),r}};var jM=new Set(["wood_floor","plaster","fabric_sheet","fabric_blanket","carpet"]),tS=s=>jM.has(s)?1024:512,eS=new Set(["fabric_sheet","fabric_blanket","plush","plastic","metal_paint"]),Ru=new Map;function hm(){return Promise.resolve()}function um(){return[]}function iS(s){let t=/^MAT_([a-z_]+?)(?:__|$)/.exec(s||"");if(!t)return null;let e=t[1];if(e==="frame")return"wood_furniture";if(e==="rubber")return"door";for(let i of["wood_floor","wood_furniture","fabric_sheet","fabric_blanket","metal_paint","metal_raw","plaster","carpet","plush","plastic","rubber","door","emissive"])if(e===i||e.startsWith(i))return i;return e}function Ra(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function In(s,t){let e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d");t(i,s);let n=new Bi(e);return n.wrapS=n.wrapT=$n,n.colorSpace=ne,n.anisotropy=8,n.needsUpdate=!0,n}function Cu(s,t,e){let{rows:i,base:n,grain:r,seam:a}=e,o=Ra(e.seed||1);s.fillStyle=n,s.fillRect(0,0,t,t);let l=t/i;for(let c=0;c<i;c++){let h=c*l,f=.03+o()*.07;s.fillStyle=`rgba(96,66,38,${f.toFixed(3)})`,s.fillRect(0,h,t,l);let u=18+Math.floor(o()*14);for(let d=0;d<u;d++){let p=h+(d+.5)*l/u+(o()-.5)*(l/u)*.4;s.beginPath();let g=(o()-.5)*l*.06,m=o()*Math.PI*2;for(let _=0;_<=t;_+=16){let y=p+Math.sin(_/t*Math.PI*2+m)*g;_===0?s.moveTo(_,y):s.lineTo(_,y)}s.strokeStyle=`rgba(70,45,25,${(.03+o()*.07).toFixed(3)})`,s.lineWidth=.6+o()*1.3,s.stroke()}if(s.fillStyle=a,s.fillRect(0,h,t,Math.max(1,l*.02)),o()<.55){let d=o()*t,p=h+l*(.25+o()*.5),g=l*(.05+o()*.06);s.beginPath(),s.ellipse(d,p,g*2.2,g,0,0,Math.PI*2),s.strokeStyle="rgba(80,50,28,0.12)",s.lineWidth=1.2,s.stroke()}}for(let c=0;c<i;c++){let h=c*l,f=o()*t;s.fillStyle="rgba(52,32,18,0.16)",s.fillRect(f,h,Math.max(1,t*.0025),l)}}function nS(s,t){let e=Ra(7);s.fillStyle="#efe9df",s.fillRect(0,0,t,t);for(let i=0;i<140;i++){let n=e()*t,r=e()*t,a=t*(.06+e()*.18),o=s.createRadialGradient(n,r,0,n,r,a),l=e()<.55,c=.07+e()*.07;o.addColorStop(0,`rgba(${l?"146,132,114":"170,174,176"},${c.toFixed(3)})`),o.addColorStop(1,`rgba(${l?"146,132,114":"170,174,176"},0)`),s.fillStyle=o,s.beginPath(),s.arc(n,r,a,0,Math.PI*2),s.fill()}for(let i=0;i<46;i++){let n=e()*t,r=e()*t,a=t*(.04+e()*.12),o=t*(.01+e()*.03),l=(e()-.5)*.5;s.save(),s.translate(n,r),s.rotate(l),s.beginPath(),s.ellipse(0,0,a,o,0,0,Math.PI*2),s.fillStyle=`rgba(255,252,246,${(.012+e()*.02).toFixed(3)})`,s.fill(),s.beginPath(),s.ellipse(0,o*.9,a,o*.35,0,0,Math.PI*2),s.fillStyle=`rgba(120,108,94,${(.012+e()*.018).toFixed(3)})`,s.fill(),s.restore()}for(let i=0;i<900;i++){let n=e()*t,r=e()*t,a=.5+e()*1.4,o=e()<.6;s.fillStyle=`rgba(${o?"96,86,74":"255,253,248"},${(.03+e()*.05).toFixed(3)})`,s.beginPath(),s.arc(n,r,a,0,Math.PI*2),s.fill()}for(let i=0;i<5;i++){let n=e()*t,r=e()*t;s.beginPath(),s.moveTo(n,r);for(let a=0;a<12;a++)n+=(e()-.5)*t*.03,r+=t*.012,s.lineTo(n,r);s.strokeStyle="rgba(86,76,64,0.055)",s.lineWidth=.8,s.stroke()}}function Pu(s,t,e,i){let n=Ra(13);s.fillStyle=e,s.fillRect(0,0,t,t);for(let r=0;r<2400;r++){let a=n()*t,o=n()*t,l=2+n()*5;s.strokeStyle=`rgba(${n()<.5?"255,250,240":"60,55,48"},0.018)`,s.beginPath(),i?(s.moveTo(a,o),s.lineTo(a+l,o)):(s.moveTo(a,o),s.lineTo(a,o+l)),s.stroke()}if(i){s.globalAlpha=.035;for(let r=0;r<t;r+=4)s.fillStyle="#fff",s.fillRect(r,0,1,t);for(let r=0;r<t;r+=4)s.fillStyle="#000",s.fillRect(0,r,t,1);s.globalAlpha=1}}function sS(s,t){let e=Ra(23);s.fillStyle="#f4efe6",s.fillRect(0,0,t,t);for(let i=0;i<9e3;i++){let n=e()*t,r=e()*t;s.fillStyle=`rgba(${e()<.5?"255,255,250":"110,100,88"},0.05)`,s.fillRect(n,r,1.4,1.4)}}function rS(s,t,e,i){let n=Ra(31);s.fillStyle=e,s.fillRect(0,0,t,t);for(let r=0;r<i;r++)s.fillStyle=`rgba(255,255,255,${(n()*.02).toFixed(3)})`,s.fillRect(n()*t,n()*t,1,1)}function aS(s,t){let e=s+":"+t;if(Ru.has(e))return Ru.get(e);let i;switch(s){case"wood_floor":i=In(t,(n,r)=>Cu(n,r,{rows:5,base:"#f4ece0",seam:"rgba(58,38,22,0.22)",seed:3}));break;case"wood_furniture":i=In(t,(n,r)=>Cu(n,r,{rows:9,base:"#f5ecdf",seam:"rgba(58,38,22,0.12)",seed:11}));break;case"plaster":i=In(t,nS);break;case"fabric_sheet":i=In(t,(n,r)=>Pu(n,r,"#f4f1e8",!0));break;case"fabric_blanket":i=In(t,(n,r)=>Pu(n,r,"#f2efe8",!1));break;case"carpet":i=In(t,sS);break;case"plush":i=In(t,(n,r)=>Pu(n,r,"#f6f0e6",!0));break;case"door":i=In(t,(n,r)=>Cu(n,r,{rows:4,base:"#f0e7da",seam:"rgba(50,32,18,0.14)",seed:19}));break;default:i=In(t,(n,r)=>rS(n,r,s==="metal_raw"?"#e8e6e2":"#f6f2ea",800))}return Ru.set(e,i),i}function fm(s,t,e,i={}){let n=iS(s)||"plastic",r=tS(n);if(n==="emissive")return new si({name:s,color:new vt(1,.9,.75),roughness:.5,metalness:0,emissive:new vt(1,.72,.42),emissiveIntensity:6});let o={wood_floor:.4,plaster:.5,fabric_sheet:.78,fabric_blanket:.8,carpet:.7,wood_furniture:.72,door:.6}[n]||1,l={name:s,map:aS(n,r),color:new vt(t[0]*o,t[1]*o,t[2]*o),roughness:oS(n),metalness:n==="metal_raw"?.85:n==="metal_paint"?.2:0,vertexColors:!!i.vertexColors},c;return eS.has(n)?(c=new Ps(l),n==="fabric_blanket"&&(c.polygonOffset=!0,c.polygonOffsetFactor=-2,c.polygonOffsetUnits=-2),(n==="fabric_sheet"||n==="fabric_blanket"||n==="plush")&&(c.sheen=n==="plush"?.8:.35,c.sheenRoughness=n==="plush"?.4:.6,c.sheenColor=new vt(.85,.82,.78)),(n==="plastic"||n==="metal_paint")&&(c.clearcoat=n==="metal_paint"?.45:.3,c.clearcoatRoughness=.22)):c=new si(l),n==="metal_raw"&&(c.envMapIntensity=1),n==="plaster"&&uS(c,i.wallAmbient),e&&e.some(h=>h>0)&&(c.emissive=new vt(e[0],e[1],e[2]),c.emissiveIntensity=1.2),c}function oS(s){switch(s){case"wood_floor":return .62;case"wood_furniture":return .68;case"plaster":return .92;case"fabric_sheet":return .82;case"fabric_blanket":return .9;case"carpet":return .95;case"plush":return .88;case"plastic":return .42;case"metal_paint":return .4;case"metal_raw":return .42;case"door":return .72;default:return .75}}function lS(s){let t=document.createElement("canvas");t.width=128,t.height=64;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,64);i.addColorStop(0,"#0a1626"),i.addColorStop(.48,"#14243a"),i.addColorStop(.72,"#101820"),i.addColorStop(1,"#080a0d"),e.fillStyle=i,e.fillRect(0,0,128,64);let n=new Bi(t);n.mapping=Tr,n.colorSpace=ne;let r=new Cr(s),a=r.fromEquirectangular(n).texture;return n.dispose(),r.dispose(),a}var cS=`
  vec3 upW = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
  float dirVertMask = mix( 0.06, 1.0, smoothstep( 0.10, 0.65, abs( dot( geometryNormal, upW ) ) ) );
`,om="getDirectionalLightInfo( directionalLight, directLight );",lm="IncidentLight directLight;",hS=new U(.36,.456,.66),cm="#include <lights_fragment_end>";function uS(s,t){let e=hS.clone().multiplyScalar(Number.isFinite(t)?t:1);return s.onBeforeCompile=i=>{let n=kt.lights_fragment_begin.replace(lm,lm+cS).replace(om,om+" directLight.color *= dirVertMask;");if(i.fragmentShader.includes("#include <lights_fragment_begin>"))i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",n);else{s.userData.moonMask="anchor-missing",console.warn("plaster: lights_fragment_begin not found, moon mask not applied");return}if(!i.fragmentShader.includes("dirVertMask")){s.userData.moonMask="anchor-missing";return}i.uniforms.uWallAmbient={value:e},i.fragmentShader=`uniform vec3 uWallAmbient;
`+i.fragmentShader.replace(cm,`reflectedLight.indirectDiffuse += uWallAmbient * material.diffuseColor;
`+cm),s.userData.moonMask="applied",s.userData.wallUniform=!0,window.__plasterMoonMask=(window.__plasterMoonMask||0)+1},s.customProgramCacheKey=()=>"plaster-vertmask-v1",s}var tc=class{constructor(t,e,i,n){this.view=t,this.scene=t.scene,this.anchors=e;let r=i&&i.light||{},a=r.anchorSpace==="room"&&n?{x:n.x,y:n.y,z:n.z}:{x:0,y:0,z:0};this.group=new Ae,this.group.name="night-rig",this.scene.add(this.group);let o=t.renderer;o.toneMapping=_i,o.toneMappingExposure=1,o.shadowMap.type=Rn,o.shadowMap.enabled=!0,this.scene.environment=lS(o),this.scene.environmentIntensity=.25;let l=e.lamp||new U(1.13,.86,-1.7);this.lamp=new Ns(16756848,r.lampIntensity??6,r.lampDistance??4.4,2),this.lamp.position.copy(l).add(new U(a.x,a.y-.04,a.z+.08)),this.lamp.castShadow=!1,this.group.add(this.lamp),this.lampGlow=new Ns(16752720,r.lampGlow??1.2,.8,2),this.lampGlow.position.copy(l).add(new U(a.x,a.y+.08,a.z)),this.group.add(this.lampGlow),this.lampSpot=new Ds(16761738,r.lampSpot??4.5,r.lampSpotDistance??3,1.05,.85,1.6),this.lampSpot.position.copy(l).add(new U(a.x,a.y-.02,a.z)),this.lampSpot.target.position.copy(l).add(new U(a.x,a.y-2,a.z+.25)),this.lampSpot.castShadow=!1,this.lampSpot.shadow.mapSize.set(512,512),this.lampSpot.shadow.bias=-8e-4,this.lampSpot.shadow.normalBias=.02,this.lampSpot.shadow.camera.near=.1,this.lampSpot.shadow.camera.far=6,this.group.add(this.lampSpot,this.lampSpot.target);let c=e.window||new U(-.98,1.42,1.82),h=e.bed||new U(-.9,.3,-.75);this.moon=new ts(10469631,r.moonIntensity??2.5),this.moon.position.set(c.x+.55+a.x,c.y+1.15+a.y,c.z+2.6+a.z),this.moon.target.position.copy(h).add(new U(a.x,a.y,a.z)),this.moon.castShadow=!0,this.moon.shadow.mapSize.set(1024,1024);let f=r.moonShadowExtent??2.8;this.moon.shadow.camera.left=-f,this.moon.shadow.camera.right=f,this.moon.shadow.camera.top=f,this.moon.shadow.camera.bottom=-f,this.moon.shadow.camera.near=.1,this.moon.shadow.camera.far=9,this.moon.shadow.bias=-6e-4,this.moon.shadow.normalBias=.015,this.group.add(this.moon,this.moon.target),this.fill=new ts(9415116,r.fillIntensity??.18),this.fill.position.set(c.x+a.x,c.y+.8+a.y,c.z+1.2+a.z),this.fill.target.position.copy(h).add(new U(a.x,a.y,a.z)),this.group.add(this.fill,this.fill.target),this.hemi=new Ls(3031648,1314828,r.hemiIntensity??.42),this.group.add(this.hemi),this.bounce=new Ns(16760970,r.bounceIntensity??.3,2.6,2),this.bounce.position.set(l.x-.45+a.x,.2+a.y,l.z+.45+a.z),this.group.add(this.bounce),this.roomFill=new Ds(10466520,r.roomFillIntensity??1.8,r.roomFillDistance??6,1.05,1,1.2),this.roomFill.position.set(a.x,3+a.y,.2+a.z),this.roomFill.target.position.set(a.x,a.y,.2+a.z),this.roomFill.castShadow=!1,this.group.add(this.roomFill,this.roomFill.target),this.hero=new Ds(14082815,4.5,2.4,.5,.7,1.4),this.hero.castShadow=!1,this.group.add(this.hero,this.hero.target),this.baseLamp=this.lamp.intensity,this.baseGlow=this.lampGlow.intensity,this.baseSpot=this.lampSpot.intensity,this.shadeMat=null,this.shadeBase=6,this._flickerT=0,this.flicker={t:0,n:0,m:1},t.key.intensity=0,t.key.castShadow=!1,t.hemi.intensity=0,this.scene.fog.color.setRGB(.012,.02,.034,ne),this.scene.fog.near=2.6,this.scene.fog.far=14,this.scene.background=new vt().setRGB(.012,.02,.034,ne)}setQuality(t){this.moon.castShadow=t>=1,this.moon.shadow.mapSize.set(t>=2?2048:1024,t>=2?2048:1024),this.lampSpot.castShadow=t>=1}follow(t){this.hero&&(this.hero.position.set(t.x-.1,t.y+.7,t.z-.2),this.hero.target.position.set(t.x,t.y+.05,t.z))}update(t){this._flickerT+=Math.min(t||0,.1);let e=this._flickerT,i=Math.sin(e*Math.PI*2*.21)*.6+Math.sin(e*Math.PI*2*.57+1.7)*.3+Math.sin(e*Math.PI*2*1.13+.4)*.1,n=1+.015*i;this.lamp.intensity=this.baseLamp*n,this.lampGlow.intensity=this.baseGlow*n,this.lampSpot.intensity=this.baseSpot*n,this.shadeMat&&(this.shadeMat.emissiveIntensity=this.shadeBase*(1+.012*i)),this.flicker={t:+e.toFixed(4),n:+i.toFixed(5),m:+n.toFixed(6)}}flickerInfo(){return{base:{lamp:this.baseLamp,glow:this.baseGlow,spot:this.baseSpot},amplitudePct:1.5,peakToPeakPct:3,frequenciesHz:[.21,.57,1.13],current:this.flicker}}};var Ln=Math.PI*2,Xe=U;function as(s,t,e){return s<t?t:s>e?e:s}function ec(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function dm(s,t,e){let i=0,n=1/0;for(let r of["x","y","z"]){let a=s[r],o=t[r];if(Math.abs(o)<1e-9){if(a<e.min[r]||a>e.max[r])return 1/0}else{let l=(e.min[r]-a)/o,c=(e.max[r]-a)/o;if(l>c){let h=l;l=c,c=h}if(l>i&&(i=l),c<n&&(n=c),i>n)return 1/0}}return i>1e-6?i:1/0}function pm(s){let t=0,e=0;for(let c of s)t+=c.attributes.position.count,e+=c.index?c.index.count:c.attributes.position.count;let i=new Float32Array(t*3),n=new Float32Array(t*3),r=new Uint32Array(e),a=0,o=0;for(let c of s){i.set(c.attributes.position.array,a*3),c.attributes.normal&&n.set(c.attributes.normal.array,a*3);let h=c.index?c.index.array:null;if(h)for(let f=0;f<h.length;f++)r[o++]=h[f]+a;else for(let f=0;f<c.attributes.position.count;f++)r[o++]=f+a;a+=c.attributes.position.count}let l=new se;return l.setAttribute("position",new Jt(i,3)),l.setAttribute("normal",new Jt(n,3)),l.setIndex(new Jt(r,1)),l.computeBoundingSphere(),l}function fS(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#e7e4de",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=3)t.fillStyle="rgba(92,88,82,0.06)",t.fillRect(n,0,1,128);for(let n=0;n<128;n+=4)t.fillStyle="rgba(255,255,255,0.06)",t.fillRect(0,n,128,1);let e=ec(24301);for(let n=0;n<900;n++){let r=e()*128,a=e()*128;t.fillStyle=`rgba(70,66,60,${(.02+e()*.05).toFixed(3)})`,t.fillRect(r,a,1,1+e()*2)}let i=new Bi(s);return i.wrapS=i.wrapT=$n,i.colorSpace=ne,i.anisotropy=8,i.needsUpdate=!0,i}var dS=`
  attribute float aSize;
  attribute float aAlpha;
  attribute vec3 aColor;
  uniform float uFocal;
  varying float vA;
  varying vec3 vC;
  void main() {
    vA = aAlpha;
    vC = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = max(0.06, -mv.z);
    float nearFade = smoothstep(0.05, 0.22, dist);
    gl_PointSize = clamp(aSize * uFocal / dist, 1.0, 4.0);
    vA *= nearFade;
    gl_Position = projectionMatrix * mv;
  }`,pS=`
  precision highp float;
  varying float vA;
  varying vec3 vC;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d = length(q);
    float a = smoothstep(0.5, 0.08, d) * vA;
    if (a < 0.008) discard;
    gl_FragColor = vec4(vC * a, a);
  }`,mS=`
  attribute float aT;
  attribute float aPane;
  varying float vT;
  varying float vPane;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;
  void main() {
    vT = aT;
    vPane = aPane;
    vLocal = position;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = -mv.xyz;
    vN = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mv;
  }`,gS=`
  precision highp float;
  uniform float uTime;
  uniform float uStrength;
  uniform vec3 uColor;
  varying float vT;
  varying float vPane;
  varying vec3 vN;
  varying vec3 vV;
  varying vec3 vLocal;

  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash2(i);
    float b = hash2(i + vec2(1.0, 0.0));
    float c = hash2(i + vec2(0.0, 1.0));
    float d = hash2(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    // Thin-volume approximation: the chord through the prism is proportional
    // to |n.v|, so the beam is brightest through its body and vanishes at the
    // silhouette. Smoothed corner normals keep the four faces seamless.
    float ndv = abs(dot(normalize(vN), normalize(vV)));
    float body = pow(clamp(ndv, 0.0, 1.0), 1.35);
    float along = smoothstep(0.0, 0.055, vT) * (1.0 - smoothstep(0.58, 1.0, vT));
    float n1 = vnoise(vec2(vLocal.x * 2.1 + vLocal.y * 0.8, vLocal.z * 2.1 - uTime * 0.030));
    float n2 = vnoise(vec2(vLocal.z * 4.3 - uTime * 0.022, vLocal.y * 3.1 + 7.0));
    float grain = 0.64 + 0.22 * n1 + 0.14 * n2;
    float gain = 0.86 + 0.14 * sin(vPane * 2.1 + 1.3);
    float a = uStrength * body * along * grain * gain;
    gl_FragColor = vec4(uColor * a, a);
  }`,ic=class{constructor(t){this.room=t,this.view=t.view,this.group=new Ae,this.group.name="life-ambient",t.group.add(this.group),this.enabled=!0,this.time=0,this.boxes=t.nodeBoxes||new Map,this.cfg=t.entry&&t.entry.life||null,this.panes=this._windowPanes(),this.moonDir=this._moonDir(),this.shaftsInfo=[],this.curtains=[],this.plants=[],this._buildShafts(),this._buildDust(),this._buildCurtains(),this._buildPlants(),this._installHooks()}box(t){return this.boxes.get(t)||null}_windowPanes(){let t=this.box("window_left"),e=this.box("window_right"),i=this.box("window_sill"),n=this.box("window_top"),r=this.box("window_muntin_h"),a=this.box("window_muntin_v"),o=-1.55,l=-.35,c=1.02,h=1.82;t&&e&&(o=t.max.x,l=e.min.x),i&&n&&(c=i.max.y,h=n.min.y);let f=a?(a.min.x+a.max.x)/2:(o+l)/2,u=r?(r.min.y+r.max.y)/2:(c+h)/2,d=this.cfg&&this.cfg.windowZ||1.796,p=.006,g=.02;return[{x0:o+p,x1:f-g,y0:c+p,y1:u-g},{x0:f+g,x1:l-p,y0:c+p,y1:u-g},{x0:o+p,x1:f-g,y0:u+g,y1:h-p},{x0:f+g,x1:l-p,y0:u+g,y1:h-p}].map(_=>({..._,z:d}))}_moonDir(){let t=this.room.rig;return t&&t.moon?new Xe().subVectors(t.moon.target.position,t.moon.position).normalize():new Xe(-.18,-.72,-.67).normalize()}_paneLength(t){let e=this.moonDir,i=this.cfg&&this.cfg.floorBox,n=i?new xe(new Xe(i.minX,-1,i.minZ),new Xe(i.maxX,.02,i.maxZ)):new xe(new Xe(-2.4,-1,-2),new Xe(2.4,.02,2)),r=[],a=this.cfg&&this.cfg.occluders||["mattress","bed_frame","bed_headboard","toy_chest","toy_chest_lid"];for(let l of a){let c=this.box(l);c&&r.push(c)}let o=1/0;for(let[l,c]of[[t.x0,t.y0],[t.x1,t.y0],[t.x1,t.y1],[t.x0,t.y1]]){let h=new Xe(l,c,t.z),f=dm(h,e,n);f<o&&(o=f);for(let u of r){let d=dm(h,e,u);d<o&&(o=d)}}return Number.isFinite(o)||(o=2.4),as(o*.94,.85,3.2)}_buildShafts(){let t=[],e=[],i=[],n=[],r=this.moonDir,a=28;for(let l=0;l<this.panes.length;l++){let c=this.panes[l],h=this._paneLength(c),f=(c.x0+c.x1)/2,u=(c.y0+c.y1)/2,d=(c.x1-c.x0)/2,p=(c.y1-c.y0)/2,g=[],m=[];for(let b=0;b<a;b++){let v=b/a*Ln,S=Math.cos(v),T=Math.sin(v),x=Math.sign(S)*Math.pow(Math.abs(S),.5),M=Math.sign(T)*Math.pow(Math.abs(T),.5),E=new Xe(f+d*x,u+p*M,c.z);g.push(E),m.push(E.clone().addScaledVector(r,h))}let _=[];for(let b=0;b<a;b++){let v=g[(b+a-1)%a],S=g[(b+1)%a],T=new Xe().subVectors(S,v);_.push(new Xe().crossVectors(T,r).normalize())}for(let b=0;b<a;b++){let v=(b+1)%a,S=[[g[b],_[b],0],[g[v],_[v],0],[m[v],_[v],1],[g[b],_[b],0],[m[v],_[v],1],[m[b],_[b],1]];for(let[T,x,M]of S)t.push(T.x,T.y,T.z),e.push(x.x,x.y,x.z),i.push(M),n.push(l)}let y=new xe;for(let b of[...g,...m])y.expandByPoint(b);this.shaftsInfo.push({pane:l,rect:c,length:+h.toFixed(3),box:y})}let o=new se;o.setAttribute("position",new Vt(t,3)),o.setAttribute("normal",new Vt(e,3)),o.setAttribute("aT",new Vt(i,1)),o.setAttribute("aPane",new Vt(n,1)),o.computeBoundingSphere(),this.shaftMat=new ie({uniforms:{uTime:{value:0},uStrength:{value:.26},uColor:{value:new vt(.56,.69,1)}},vertexShader:mS,fragmentShader:gS,transparent:!0,depthWrite:!1,depthTest:!0,blending:br,side:De,toneMapped:!1}),this.shaftMesh=new te(o,this.shaftMat),this.shaftMesh.name="moon-shafts",this.shaftMesh.renderOrder=1500,this.shaftMesh.frustumCulled=!1,this.shaftMesh.castShadow=!1,this.shaftMesh.receiveShadow=!1,this.group.add(this.shaftMesh)}_buildDust(){let t=ec(5002800),e=200,i=280,n=e+i,r=new Float32Array(n*3),a=new Float32Array(n),o=new Float32Array(n),l=new Float32Array(n*3),c=new Float32Array(n),h=new Float32Array(n),f=new Float32Array(n),u=new Uint8Array(n),d=new Int8Array(n),p=new Float32Array(n*3),g=this.room.anchors.lamp.clone(),m=new Xe(g.x,g.y-.06,g.z),_=.36,y=.3,b=.36,v=0,S=0;for(;v<e&&S++<2e4;){let M,E,R;do M=t()*2-1,E=t()*2-1,R=t()*2-1;while(M*M+E*E+R*R>1);let I=m.x+M*_,L=m.y+E*y,F=m.z+R*b;if(L<.6||L>.99||F>1.762||F<.95)continue;r[v*3]=I,r[v*3+1]=L,r[v*3+2]=F,p.set([I,L,F],v*3),u[v]=0,d[v]=-1,a[v]=.008+t()*.006,o[v]=.34+t()*.34;let P=.55+t()*.3;l[v*3]=1*P,l[v*3+1]=.8*P,l[v*3+2]=.52*P,c[v]=t()*Ln,h[v]=.004+t()*.006,f[v]=.22+t()*.45,v++}let T=this.panes.reduce((M,E)=>M+(E.x1-E.x0)*(E.y1-E.y0),0);for(S=0;v<n&&S++<2e4;){let M=t()*T,E=0,R=0;for(let Et=0;Et<this.panes.length;Et++){let q=this.panes[Et];if(E+=(q.x1-q.x0)*(q.y1-q.y0),M<=E){R=Et;break}}let I=this.panes[R],L=this.shaftsInfo[R].length,F=.02+t()*.96,P=.02+t()*.96,B=.03+Math.pow(t(),1.25)*.91,z=I.x0+(I.x1-I.x0)*F,k=I.y0+(I.y1-I.y0)*P,Q=this.moonDir,G=z+Q.x*L*B+(t()-.5)*.012,Z=k+Q.y*L*B+(t()-.5)*.012,tt=I.z+Q.z*L*B+(t()-.5)*.012;if(Z<.08)continue;r[v*3]=G,r[v*3+1]=Z,r[v*3+2]=tt,p.set([G,Z,tt],v*3),u[v]=1,d[v]=R,a[v]=.006+t()*.007,o[v]=.3+t()*.32;let ht=.5+t()*.32;l[v*3]=.68*ht,l[v*3+1]=.8*ht,l[v*3+2]=1*ht,c[v]=t()*Ln,h[v]=.003+t()*.006,f[v]=.18+t()*.4,v++}let x=new se;x.setAttribute("position",new Jt(p,3).setUsage(ns)),x.setAttribute("aSize",new Jt(a,1)),x.setAttribute("aAlpha",new Jt(o,1)),x.setAttribute("aColor",new Jt(l,3)),x.setDrawRange(0,v),this.dustMat=new ie({uniforms:{uFocal:{value:720}},vertexShader:dS,fragmentShader:pS,transparent:!0,depthWrite:!1,depthTest:!0,blending:br,toneMapped:!1}),this.dustPoints=new Rs(x,this.dustMat),this.dustPoints.name="life-dust",this.dustPoints.frustumCulled=!1,this.dustPoints.renderOrder=2e3,this.dustPoints.castShadow=!1,this.dustPoints.receiveShadow=!1,this.group.add(this.dustPoints),this.dust={n:v,base:r,phase:c,amp:h,speed:f,kind:u,pane:d,size:a,alpha:o,col:l},this.dustCount=v}_updateDust(){let t=this.dust,e=this.dustPoints.geometry.attributes.position,i=e.array,n=this.time;for(let r=0;r<t.n;r++){let a=t.speed[r],o=t.phase[r],l=t.amp[r],c=Math.sin(n*a+o)*l,h=Math.sin(n*a*.71+o*1.31)*l*.7,f=Math.cos(n*a*.83+o*.77)*l*.8;i[r*3]=t.base[r*3]+c,i[r*3+1]=t.base[r*3+1]+h,i[r*3+2]=t.base[r*3+2]+f}e.needsUpdate=!0}_makeCurtainPanel({width:t,height:e,centerX:i,topY:n,z:r,phase:a,period:o,amp:l,pleats:c,seed:h}){let p=new Float32Array(2673),g=new Float32Array(891*2),m=new Float32Array(891),_=[],y=ec(h);for(let x=0;x<=32;x++){let M=x/32;for(let E=0;E<=26;E++){let R=E/26,I=-t/2+t*R,L=-e*M,F=Math.sin(R*Ln*c+a)*.011+Math.sin(R*Ln*c*2.7+1.31)*.0035+(y()-.5)*.0012,P=x*27+E;p[P*3]=I,p[P*3+1]=L,p[P*3+2]=F,m[P]=F,g[P*2]=R*2,g[P*2+1]=M*4}}for(let x=0;x<32;x++)for(let M=0;M<26;M++){let E=x*27+M,R=E+1,I=E+26+1,L=I+1;_.push(E,I,R,R,I,L)}let b=new se;b.setAttribute("position",new Jt(p,3)),b.setAttribute("uv",new Jt(g,2)),b.setIndex(_),b.computeVertexNormals(),b.computeBoundingSphere();let v=new te(b,this.curtainMat);v.name="curtain-panel",v.position.set(i,n,r),v.castShadow=!0,v.receiveShadow=!0,v.frustumCulled=!1,this.group.add(v);let S=864+Math.floor(26/2);return{mesh:v,geo:b,restZ:m,nv:891,phase:a,period:o,amp:l,markerIdx:S,cols:27,rows:32,lastMean:0,lastMax:0,lastMin:0,lastMarker:0,sample(){let x=b.attributes.position.array,M=0,E=-1/0,R=1/0;for(let F=0;F<891;F++){let P=x[F*3+2]-m[F];M+=P,P>E&&(E=P),P<R&&(R=P)}let I=M/891,L=x[S*3+2]-m[S];return this.lastMean=I,this.lastMax=E,this.lastMin=R,this.lastMarker=L,{mean:I,max:E,min:R,marker:L,peakToPeak:E-R}}}}_buildCurtains(){let t=this.box("window_top"),e=(t?t.max.y:1.88)+.07,i=fS();this.curtainMat=new si({name:"curtain-fabric",color:7045011,map:i,bumpMap:i,bumpScale:.0016,roughness:.95,metalness:0,side:De}),this.curtainMat.shadowSide=De;let n=this.cfg&&this.cfg.curtains;n&&n.length?n.forEach((m,_)=>this.curtains.push(this._makeCurtainPanel({width:m.width||.26,height:m.height||1,centerX:m.x,topY:e,z:m.z||1.744,phase:m.phase||0,period:m.period||5.4,amp:.0098,pleats:m.pleats||4.4,seed:49313+_}))):(this.curtains.push(this._makeCurtainPanel({width:.26,height:1,centerX:-1.785,topY:e,z:1.744,phase:.4,period:5,amp:.0098,pleats:4.5,seed:49313})),this.curtains.push(this._makeCurtainPanel({width:.26,height:1,centerX:-.095,topY:e,z:1.744,phase:2.1,period:5.6,amp:.0098,pleats:4.2,seed:49314})));let r=this.curtains.map(m=>m.mesh.position.z),a=this.curtains.map(m=>m.mesh.position.x),o=r[0]||1.75,l=Math.min(...a)-.17,c=Math.max(...a)+.17,h=c-l,f=new Cs(.009,.009,h,10,1,!1);f.rotateZ(Math.PI/2),f.translate((l+c)/2,e+.008,o);let u=new vr(.018,10,8);u.translate(l,e+.008,o);let d=new vr(.018,10,8);d.translate(c,e+.008,o);let p=pm([f,u,d]);this.rodMat=new si({color:2826522,roughness:.52,metalness:.35});let g=new te(p,this.rodMat);g.name="curtain-rod",g.castShadow=!0,g.receiveShadow=!0,this.group.add(g),this.rodMesh=g}_updateCurtains(){let t=this.time;for(let e of this.curtains){let i=e.geo.attributes.position,n=i.array,r=e.restZ;for(let a=0;a<e.nv;a++){let o=Math.floor(a/e.cols)/e.rows,l=a%e.cols/(e.cols-1),c=.06+.94*Math.pow(o,1.55),h=e.amp*c*Math.sin(Ln*t/e.period+e.phase+l*1.9);n[a*3+2]=r[a]+h}i.needsUpdate=!0,e.sample()}}_makeLeafGeometry(t,{height:e,spread:i,width:n,blades:r,cBase:a,cTip:o}){let l=[],c=[],h=[],f=0,u=new vt(a),d=new vt(o),p=new vt;for(let m=0;m<r;m++){let _=m*2.399963+(t()-.5)*.5,y=Math.cos(_),b=Math.sin(_),v=e*(.62+t()*.48),S=i*(.55+t()*.55),T=n*(.7+t()*.55),x=6;for(let M=0;M<=x;M++){let E=M/x,R=S*Math.pow(E,1.12),I=v*(E-.14*E*E),L=T*Math.pow(1-E,.72)*(.55+.45*(1-E)),F=y*R,P=b*R,B=-b*L,z=y*L;if(l.push(F+B,I,P+z),l.push(F-B,I,P-z),p.copy(u).lerp(d,Math.pow(E,.8)),c.push(p.r,p.g,p.b,p.r,p.g,p.b),M<x){let k=f+M*2;h.push(k,k+1,k+2,k+1,k+3,k+2)}}f+=(x+1)*2}let g=new se;return g.setAttribute("position",new Vt(l,3)),g.setAttribute("color",new Vt(c,3)),g.setIndex(h),g.computeVertexNormals(),g.computeBoundingSphere(),g}_makePlant({x:t,y:e,z:i,scale:n,seed:r,potR:a,potH:o,leafH:l,spread:c,blades:h}){let f=ec(r),u=new Ae;u.name="plant",u.position.set(t,e,i),this.group.add(u);let d=new Cs(a,a*.8,o,14,1,!1);d.translate(0,o/2,0);let p=new Cs(a*1.06,a*1.06,o*.14,14,1,!1);p.translate(0,o-o*.07,0);let g=pm([d,p]),m=new te(g,this.potMat);m.name="plant-pot",m.castShadow=!0,m.receiveShadow=!0,u.add(m);let _=this._makeLeafGeometry(f,{height:l,spread:c,width:l*.18,blades:h,cBase:2641966,cTip:7314520}),y=new te(_,this.leafMat);y.name="plant-leaves",y.position.y=o,y.castShadow=!0,y.receiveShadow=!0,u.add(y);let b={group:u,potMesh:m,leaves:y,scale:n,seed:r,phase:f()*Ln,periodZ:6.4+f()*1.1,periodX:7.7+f()*1.2,support:new Set,lastSwayDeg:0};return this.plants.push(b),b}_buildPlants(){this.potMat=new si({color:8145462,roughness:.88,metalness:0}),this.leafMat=new si({vertexColors:!0,roughness:.82,metalness:0,side:De});let t=this.cfg&&this.cfg.plants;if(t&&t.length){t.forEach((n,r)=>{let a=this._makePlant({x:n.x,y:n.y,z:n.z,scale:n.scale||1,seed:37281+r,potR:n.potR||.055,potH:n.potH||.08,leafH:n.leafH||.2,spread:n.spread||.1,blades:n.blades||10});for(let o of n.support||[])a.support.add(o)});return}this._makePlant({x:1.4,y:.592,z:1.66,scale:1,seed:37281,potR:.058,potH:.085,leafH:.22,spread:.105,blades:11}).support.add("desk_top");let i=this._makePlant({x:1.15,y:.382,z:.35,scale:.72,seed:37282,potR:.042,potH:.062,leafH:.155,spread:.075,blades:9});i.support.add("toy_chest_lid"),i.support.add("toy_chest")}_updatePlants(){let t=this.time;for(let e of this.plants){let i=.02*Math.sin(Ln*t/e.periodZ+e.phase),n=.014*Math.sin(Ln*t/e.periodX+e.phase*1.37);e.leaves.rotation.z=i,e.leaves.rotation.x=n,e.lastSwayDeg=+(Math.hypot(i,n)*180/Math.PI).toFixed(3)}}update(t){if(t=as(t||1/60,0,.1),this.time+=t,!this.enabled)return;this._updateDust(),this._updateCurtains(),this._updatePlants(),this.shaftMat.uniforms.uTime.value=this.time,this.shaftMat.uniforms.uStrength.value=.26*(1+.05*Math.sin(this.time*.134));let e=this.view.camera,i=this.view.canvas.height*.5/Math.tan(e.fov*Math.PI/180*.5);this.dustMat.uniforms.uFocal.value=i}_project(t,e){let i=t.clone().project(e),n=window.innerWidth,r=window.innerHeight;return{x:(i.x*.5+.5)*n,y:(.5-i.y*.5)*r,z:i.z,behind:i.z>1||i.z<-1}}_projectBox(t,e){let i=[];for(let f of[t.min.x,t.max.x])for(let u of[t.min.y,t.max.y])for(let d of[t.min.z,t.max.z])i.push(this._project(new Xe(f,u,d),e));let n=i.filter(f=>!f.behind);if(!n.length)return null;let r=n.map(f=>f.x),a=n.map(f=>f.y),o=Math.min(...r),l=Math.max(...r),c=Math.min(...a),h=Math.max(...a);return o=as(o,0,window.innerWidth),l=as(l,0,window.innerWidth),c=as(c,0,window.innerHeight),h=as(h,0,window.innerHeight),{x:+o.toFixed(1),y:+c.toFixed(1),w:+(l-o).toFixed(1),h:+(h-c).toFixed(1)}}_worldBox(t){return this.room.group?(this.room.group.updateMatrixWorld(!0),t.clone().applyMatrix4(this.room.group.matrixWorld)):t.clone()}_dustScreenBounds(){let t=this.view.camera,e=1/0,i=-1/0,n=1/0,r=-1/0,o=this.dustPoints.geometry.attributes.position.array,l=this.dust,c=0,h=1/0,f=this.dustMat.uniforms.uFocal.value;for(let u=0;u<l.n;u++){let d=new Xe(o[u*3],o[u*3+1],o[u*3+2]).applyMatrix4(this.room.group.matrixWorld),p=t.position.distanceTo(d),g=as(l.size[u]*f/Math.max(.06,p),1,4);g>c&&(c=g),g<h&&(h=g);let m=this._project(d,t);m.behind||(e=Math.min(e,m.x-g/2),i=Math.max(i,m.x+g/2),n=Math.min(n,m.y-g/2),r=Math.max(r,m.y+g/2))}return Number.isFinite(e)?{bbox:{x:+e.toFixed(1),y:+n.toFixed(1),w:+(i-e).toFixed(1),h:+(r-n).toFixed(1)},maxPx:+c.toFixed(2),minPx:+h.toFixed(2)}:null}dustAudit(){let t=this.view.camera,e=this.dust,i=this.dustPoints.geometry.attributes.position.array,n=window.innerWidth,r=window.innerHeight,a=new Float32Array(n*r),o=this.dustMat.uniforms.uFocal.value,l=0,c=0,h=0,f=1/0,u=[0,0],d=[],p=[0,0];for(let v=0;v<e.n;v++){p[e.kind[v]]++;let S=new Xe(i[v*3],i[v*3+1],i[v*3+2]),T=S.clone().applyMatrix4(this.room.group.matrixWorld),x=t.position.distanceTo(T),M=as(e.size[v]*o/Math.max(.06,x),1,4);M>h&&(h=M),M<f&&(f=M);let E=this._project(T,t);if(!E.behind&&E.x>-8&&E.x<n+8&&E.y>-8&&E.y<r+8){c++;let R=M/2,I=Math.max(0,Math.floor(E.x-R)),L=Math.min(n-1,Math.ceil(E.x+R)),F=Math.max(0,Math.floor(E.y-R)),P=Math.min(r-1,Math.ceil(E.y+R));for(let B=F;B<=P;B++){let z=B+.5-E.y;for(let k=I;k<=L;k++){let Q=k+.5-E.x;Q*Q+z*z<=R*R&&(a[B*n+k]+=1)}}}this._insideVolume(S,e.kind[v],e.pane[v])||(l++,u[e.kind[v]]++,d.length<6&&d.push({kind:e.kind[v],pane:e.pane[v],p:[+S.x.toFixed(3),+S.y.toFixed(3),+S.z.toFixed(3)]}))}let g=new Float64Array(32),m=0,_=0,y=0;for(let v=0;v<a.length;v++){let S=a[v];S>0&&(m+=S,_++,S>y&&(y=S),g[Math.min(31,Math.round(S))]++)}let b=0;if(_){let v=_*.99,S=0;for(let T=1;T<g.length;T++)if(S+=g[T],S>=v){b=T;break}}return{n:e.n,byKind:{lamp:p[0],moon:p[1]},rendered:c,outsideVolume:l,outsideByKind:{lamp:u[0],moon:u[1]},outsideSamples:d,maxPointPx:+h.toFixed(2),minPointPx:+f.toFixed(2),overdraw:{screenPixels:n*r,coveredPixels:_,coveredFraction:+(_/(n*r)).toFixed(5),totalFragments:Math.round(m),meanOverCoveredPx:_?+(m/_).toFixed(3):0,p99OverCoveredPx:b,maxLocal:y,screenAverage:+(m/(n*r)).toFixed(5)},visibleInLightOnly:l===0}}_insideVolume(t,e,i){if(e===0){let l=this.room.anchors.lamp,c=l.x,h=l.y-.06,f=l.z,u=(t.x-c)/.4,d=(t.y-h)/.34,p=(t.z-f)/.4;return u*u+d*d+p*p>1.25?!1:t.y>=.585&&t.y<=1.01&&t.z<=1.775}let n=this.panes[i];if(!n)return!1;let r=this.shaftsInfo[i]?this.shaftsInfo[i].length:2,a=(t.z-n.z)/this.moonDir.z;if(a<-.02||a>r+.03)return!1;let o=t.clone().addScaledVector(this.moonDir,-a);return o.x>=n.x0-.04&&o.x<=n.x1+.04&&o.y>=n.y0-.04&&o.y<=n.y1+.04}shaftAudit(){return{count:this.shaftsInfo.length,enabled:this.shaftMesh.visible,panes:this.shaftsInfo.map(t=>({pane:t.pane,rect:{x0:+t.rect.x0.toFixed(3),x1:+t.rect.x1.toFixed(3),y0:+t.rect.y0.toFixed(3),y1:+t.rect.y1.toFixed(3)},length:t.length})),direction:this.moonDir.toArray().map(t=>+t.toFixed(4)),strength:this.shaftMat.uniforms.uStrength.value,triangles:56*this.shaftsInfo.length}}curtainAudit(){return{count:this.curtains.length,panels:this.curtains.map((t,e)=>{let i=t.sample();return{index:e,period:t.period,amp:t.amp,current:{mean:+i.mean.toFixed(5),max:+i.max.toFixed(5),min:+i.min.toFixed(5),marker:+i.marker.toFixed(5),peakToPeak:+i.peakToPeak.toFixed(5)}}})}}clearanceAudit(){this.room.group.updateMatrixWorld(!0),this.group.updateMatrixWorld(!0);let t=[];for(let[r,a]of this.boxes)/^(wall_|skirt_|window_|floor_|plank_)/.test(r)||t.push({name:r,box:this._worldBox(a)});let e=[],i=(r,a,o)=>{a.updateWorldMatrix(!0,!1),a.geometry.computeBoundingBox();let l=a.geometry.boundingBox.clone().applyMatrix4(a.matrixWorld),c=[],h=1/0;for(let f of t)if(!(o&&o.has(f.name)))if(l.intersectsBox(f.box)){let u=Math.min(Math.min(l.max.x,f.box.max.x)-Math.max(l.min.x,f.box.min.x),Math.min(l.max.y,f.box.max.y)-Math.max(l.min.y,f.box.min.y),Math.min(l.max.z,f.box.max.z)-Math.max(l.min.z,f.box.min.z));c.push({name:f.name,penetration:+u.toFixed(4)})}else{let u=Math.max(0,f.box.min.x-l.max.x,l.min.x-f.box.max.x),d=Math.max(0,f.box.min.y-l.max.y,l.min.y-f.box.max.y),p=Math.max(0,f.box.min.z-l.max.z,l.min.z-f.box.max.z),g=Math.max(u,d,p);g<h&&(h=g)}e.push({object:r,intersections:c,minGap:+h.toFixed(4)})};this.curtains.forEach((r,a)=>i("curtain-"+a,r.mesh,new Set)),this.plants.forEach((r,a)=>{i("plant-"+a+"-pot",r.potMesh,r.support),i("plant-"+a+"-leaves",r.leaves,r.support)});let n=e.reduce((r,a)=>r+a.intersections.length,0);return{objects:e.length,intersections:n,detail:e}}screenAudit(){let t=this.view.camera,e={shafts:null,dust:null,curtains:null,plants:null,lamp:null,window:null,panes:[]},i=new xe;for(let l of this.shaftsInfo)i.union(l.box);i.isEmpty()||(e.shafts=this._projectBox(this._worldBox(i),t));for(let l of this.shaftsInfo){let c=this._projectBox(this._worldBox(l.box),t);c&&e.panes.push(c)}let n=this._dustScreenBounds();e.dust=n?n.bbox:null,e.dustMaxPx=n?n.maxPx:null;let r=new xe;for(let l of this.curtains)l.mesh.geometry.computeBoundingBox(),r.union(l.mesh.geometry.boundingBox.clone().applyMatrix4(l.mesh.matrixWorld));r.isEmpty()||(e.curtains=this._projectBox(r,t));let a=new xe;for(let l of this.plants)for(let c of[l.potMesh,l.leaves])c.geometry.computeBoundingBox(),a.union(c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld));a.isEmpty()||(e.plants=this._projectBox(a,t));let o=this.room.anchors.lamp;if(e.lamp=this._projectBox(this._worldBox(new xe(new Xe(o.x-.4,.55,o.z-.4),new Xe(o.x+.4,1.05,o.z+.4))),t),this.panes.length){let l=new xe(new Xe(this.panes[0].x0,this.panes[2].y0,this.panes[0].z-.02),new Xe(this.panes[1].x1,this.panes[2].y1,this.panes[0].z+.02));e.window=this._projectBox(this._worldBox(l),t)}return e}summary(){return{dust:{count:this.dustCount,maxPx:4,kinds:{lamp:200,moon:280}},shafts:{count:this.shaftsInfo.length,triangles:56*this.shaftsInfo.length},curtains:{count:this.curtains.length,periods:this.curtains.map(t=>t.period),ampPeak:.0098},plants:{count:this.plants.length},draws:2+this.curtains.length+1+this.plants.length*2}}setEnabled(t){return this.enabled=!!t,this.group.visible=this.enabled,this.enabled}setDust(t){return this.dustPoints.visible=!!t,this.dustPoints.visible}setShafts(t){return this.shaftMesh.visible=!!t,this.shaftMesh.visible}setCurtains(t){for(let e of this.curtains)e.mesh.visible=!!t;return this.rodMesh.visible=!!t,!!t}setPlants(t){for(let e of this.plants)e.group.visible=!!t;return!!t}_installHooks(){let t=this;window.__lv04={get enabled(){return t.enabled},stats:()=>t.summary(),particles:()=>t.dustAudit(),shafts:()=>t.shaftAudit(),curtain:()=>t.curtainAudit(),clearance:()=>t.clearanceAudit(),screen:()=>t.screenAudit(),flicker:()=>t.room.rig.flickerInfo(),setEnabled:e=>t.setEnabled(e),setDust:e=>t.setDust(e),setShafts:e=>t.setShafts(e),setCurtains:e=>t.setCurtains(e),setPlants:e=>t.setPlants(e)}}};var Iu=17*.05;function _S(s,t){let e=Object.entries(s.attributes).map(([c,h])=>({name:c,itemSize:h.itemSize,data:Array.from(h.array)})),i=e.find(c=>c.name==="position"),n=e.map(c=>({name:c.name,itemSize:c.itemSize,data:[]})),r=new Array(i.data.length/3);for(let c=0;c<r.length;c++)r[c]=e.map(h=>h.data.slice(c*h.itemSize,(c+1)*h.itemSize));let a=c=>{for(let h=0;h<c.length;h++)n[h].data.push(...c[h])},o=(c,h)=>Math.hypot(c[0]-h[0],c[1]-h[1],c[2]-h[2]),l=(c,h,f,u)=>{let d=o(c[0],h[0]),p=o(h[0],f[0]),g=o(f[0],c[0]);if(Math.max(d,p,g)<=t||u>=5){a(c),a(h),a(f);return}let _=c,y=h,b=f,v=d,S=p,T=g;S>=v&&S>=T?(_=h,y=f,b=c):T>=v&&T>=S&&(_=f,y=c,b=h);let x=_.map((M,E)=>M.map((R,I)=>(R+y[E][I])*.5));l(_,x,b,u+1),l(x,y,b,u+1)};for(let c=0;c<r.length;c+=3)l(r[c],r[c+1],r[c+2],0);for(let c of n)s.setAttribute(c.name,new Vt(c.data,c.itemSize));return s}var Lu=s=>{let t=Math.min(1,Math.max(0,s));return t*t*(3-2*t)};function xS(s,t,e){let i=s.getAttribute("position"),n=new Float32Array(i.count*3),r=t==="left"||t==="right",a=r?e.min.z:e.min.x,o=r?e.max.z:e.max.x;for(let l=0;l<i.count;l++){let c=i.getX(l),h=i.getY(l),f=i.getZ(l),u=r?f:c,d=Math.min(u-a,o-u),p=.58+.42*Lu(h/.34),g=1-.3*Lu((h-1.4)/.8),m=.66+.34*Lu(d/.7),_=1+.03*(Math.sin(u*1.9+h*3.1)+Math.sin(h*5.3+u*.7))*.5,y=Math.min(1,Math.max(.3,p*g*m*_));n[l*3]=y,n[l*3+1]=y,n[l*3+2]=y}s.setAttribute("color",new Vt(n,3))}var vS=/^wall_(front|back|left|right)$/,yS=/^skirt_(front|back|left|right)$/;function MS(s,t,e){let i=/wood_floor/.test(e),n=/carpet/.test(e),r=null;if(t.startsWith("wall_")?r=t.slice(5):t.startsWith("skirt_")&&(r=t.slice(6)),!i&&!n&&!r)return;let a=s.getAttribute("position"),o=s.getAttribute("uv");for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),f=a.getZ(l);if(i)o.setXY(l,c/2,f/.5);else if(n)o.setXY(l,c/.9,f/.9);else{let u=r==="left"||r==="right"?f:c;o.setXY(l,u/2,h/2)}}o.needsUpdate=!0}function SS(s){let t=new DataView(s);if(t.getUint32(0,!0)!==1179937895)throw new Error("room: bad GLB magic");let e=t.getUint32(8,!0),i=12,n=null,r=null;for(;i+8<=e;){let a=t.getUint32(i,!0),o=t.getUint32(i+4,!0);o===1313821514?n=JSON.parse(new TextDecoder().decode(new Uint8Array(s,i+8,a))):o===5130562&&(r=new DataView(s,i+8,a)),i+=8+a}if(!n||!r)throw new Error("room: missing GLB chunk");return{json:n,bin:r}}var bS={5120:1,5121:1,5122:2,5123:2,5125:4,5126:4},wS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function nc(s,t,e){let i=s.accessors[e],n=s.bufferViews[i.bufferView]||{},r=(n.byteOffset||0)+(i.byteOffset||0),a=wS[i.type]||1,o=i.componentType,l=bS[o],c=n.byteStride||a*l,h=new Float32Array(i.count*a);for(let f=0;f<i.count;f++){let u=r+f*c;for(let d=0;d<a;d++){let p=u+d*l,g;switch(o){case 5126:g=t.getFloat32(p,!0);break;case 5125:g=t.getUint32(p,!0);break;case 5123:g=t.getUint16(p,!0);break;case 5121:g=t.getUint8(p);break;case 5122:g=t.getInt16(p,!0);break;case 5120:g=t.getInt8(p);break;default:throw new Error("room: componentType "+o)}h[f*a+d]=g}}return h}function TS(s){if(s.matrix)return new Bt().fromArray(s.matrix);let t=s.translation||[0,0,0],e=s.rotation||[0,0,0,1],i=s.scale||[1,1,1];return new Bt().compose(new U(t[0],t[1],t[2]),new ci(e[0],e[1],e[2],e[3]),new U(i[0],i[1],i[2]))}var sc=class{constructor(t,e){this.view=t,this.entry=e||null,this.id=e&&e.id||"toy-bedroom",this.ready=!1,this.active=!1,this.group=new Ae,this.group.name="room-v2:"+this.id,this.group.position.set(0,0,Iu),this.group.visible=!1,t.scene.add(this.group),this.walls={},this.skirts={},this.inner=null,this.anchors={},this.stats=null,this.rig=null}activate(t){this.active=!!t,this.group.visible=!!t,this.rig&&this.rig.group&&(this.rig.group.visible=!!t)}async load(t){let{json:e,bin:i}=SS(t),n=new Map,r=new Map,a=new Bt,o=new Bt,l=(E,R,I,L,F,P,B)=>{let z=n.get(E);z||(z={matName:R,positions:[],normals:[],uvs:[],tris:0},n.set(E,z));for(let k of[F,P,B])z.positions.push(I[k*3],I[k*3+1],I[k*3+2]),z.uvs.push(L?L[k*2]:0,L?L[k*2+1]:0);z.tris++},c=(E,R)=>{let I=TS(E),L=new Bt().multiplyMatrices(R,I),F=E.name||"";if(E.mesh!==void 0){let P=e.meshes[E.mesh],B=new xe;for(let z of P.primitives){let Q=(e.materials[z.material||0]||{}).name||"MAT_plastic__default",G=nc(e,i,z.attributes.POSITION),Z=z.attributes.NORMAL!==void 0?nc(e,i,z.attributes.NORMAL):null,tt=z.attributes.TEXCOORD_0!==void 0?nc(e,i,z.attributes.TEXCOORD_0):null,ht=z.indices!==void 0?nc(e,i,z.indices):null,Et=ht?ht.length:G.length/3,q=new Lt().getNormalMatrix(L),st=new U,xt=vS.test(F)||yS.test(F)?F:"mat:"+Q;for(let bt=0;bt<Et;bt+=3){let dt=ht?ht[bt]:bt,It=ht?ht[bt+1]:bt+1,ae=ht?ht[bt+2]:bt+2,At=new U(G[dt*3],G[dt*3+1],G[dt*3+2]).applyMatrix4(L),Zt=new U(G[It*3],G[It*3+1],G[It*3+2]).applyMatrix4(L),Kt=new U(G[ae*3],G[ae*3+1],G[ae*3+2]).applyMatrix4(L);B.expandByPoint(At),B.expandByPoint(Zt),B.expandByPoint(Kt);let Ft=n.get(xt);if(Ft||(Ft={matName:Q,positions:[],normals:[],uvs:[],tris:0},n.set(xt,Ft)),Ft.positions.push(At.x,At.y,At.z,Zt.x,Zt.y,Zt.z,Kt.x,Kt.y,Kt.z),Z)for(let Te of[dt,It,ae])st.set(Z[Te*3],Z[Te*3+1],Z[Te*3+2]).applyMatrix3(q).normalize(),Ft.normals.push(st.x,st.y,st.z);tt?Ft.uvs.push(tt[dt*2],tt[dt*2+1],tt[It*2],tt[It*2+1],tt[ae*2],tt[ae*2+1]):Ft.uvs.push(0,0,1,0,0,1),Ft.tris++}}r.has(F)||r.set(F,B)}for(let P of E.children||[])c(e.nodes[P],L)},h=e.scenes[e.scene||0].nodes,f=new Bt;for(let E of h)c(e.nodes[E],f);this.nodeBoxes=r;let u=0;for(let[E,R]of n){let I=new se;I.setAttribute("position",new Vt(R.positions,3)),I.setAttribute("uv",new Vt(R.uvs,2)),MS(I,E,R.matName),R.normals.length===R.positions.length?I.setAttribute("normal",new Vt(R.normals,3)):I.computeVertexNormals(),I.computeBoundingSphere();let L=(e.materials||[]).find(Z=>Z.name===R.matName)||{},P=(L.pbrMetallicRoughness||{}).baseColorFactor||[.8,.8,.8,1],B=E.startsWith("wall_")?E.slice(5):E.startsWith("skirt_")?E.slice(6):null,z=E.startsWith("wall_")&&B,k=!1;if(z){I.computeBoundingBox();let Z=I.boundingBox;_S(I,.35),xS(I,B,Z),I.computeBoundingSphere(),k=!0}let Q=fm(R.matName,P,L.emissiveFactor,{vertexColors:k,wallAmbient:this.entry&&this.entry.light?this.entry.light.wallAmbient:void 0}),G=new te(I,Q);G.name=E,G.castShadow=E==="wall_back"||!/^(wall_|skirt_)/.test(E),G.receiveShadow=!0,this.group.add(G),u+=R.tris,B&&E.startsWith("wall_")&&(this.walls[B]=G),B&&E.startsWith("skirt_")&&(this.skirts[B]=G),E==="wall_back"&&(this._backWall=G)}let d=null;for(let E of["front","back","left","right"]){let R=this.walls[E];if(!R)continue;R.geometry.computeBoundingBox();let I=R.geometry.boundingBox;d=d||{minX:-9,maxX:9,minZ:-9,maxZ:9},E==="left"&&(d.minX=I.max.x),E==="right"&&(d.maxX=I.min.x),E==="front"&&(d.minZ=I.max.z),E==="back"&&(d.maxZ=I.min.z)}this.inner=d,this.outer=d?{minX:d.minX-.12,maxX:d.maxX+.12,minZ:d.minZ-.12,maxZ:d.maxZ+.12}:{minX:-2.32,maxX:2.32,minZ:-1.92,maxZ:1.92};let p=E=>{let R=r.get(E);return R?R.getCenter(new U):null},g=this.entry&&this.entry.anchors||{},m=(E,R)=>new U((E&&E[0])!==void 0?E[0]:R[0],(E&&E[1])!==void 0?E[1]:R[1],(E&&E[2])!==void 0?E[2]:R[2]),_=g.lamp&&g.lamp.node||"lamp_shade",y=g.lamp&&g.lamp.offset||[0,0,0],b=p(_)||m(g.lampFallback,[1.13,.86,-1.7]),v=g.focus||"mattress",S=p(v)||m(g.focusFallback,[-1,.15,.8]),T=new xe;for(let E of g.windowNodes||["window_left","window_muntin_h","window_right","window_sill"]){let R=r.get(E);R&&T.union(R)}let x=T.isEmpty()?m(g.windowFallback,[-.98,1.9,1.86]):T.getCenter(new U);this.anchors={lamp:b.clone().add(new U(y[0],y[1],y[2])),bed:S.clone().add(new U(0,.05,0)),window:x},this.buildDiorama(),await hm();for(let E of um())try{this.view.renderer.initTexture(E)}catch{}try{this.view.renderer.compile(this.view.scene,this.view.camera)}catch{}this.rig=new tc(this.view,this.anchors,this.entry,this.group.position);let M=this.group.getObjectByName("mat:MAT_emissive__lamp");return M&&M.material&&(this.rig.shadeMat=M.material,this.rig.shadeBase=M.material.emissiveIntensity||6),this.life=new ic(this),this.ready=!0,this.stats={ready:!0,tris:u,draws:this.group.children.length,materials:n.size,walls:Object.keys(this.walls),life:this.life.summary(),inner:d,anchors:{lamp:this.anchors.lamp.toArray().map(E=>+E.toFixed(3)),bed:this.anchors.bed.toArray().map(E=>+E.toFixed(3)),window:this.anchors.window.toArray().map(E=>+E.toFixed(3))}},window.__v2RoomsInfo=window.__v2RoomsInfo||{},window.__v2RoomsInfo[this.id]=this.stats,window.__v2RoomInfo=this.stats,this.stats}buildDiorama(){let t=this.outer,e=.7,i=-.1,n=0,r=n-i,a=new si({color:2759184,roughness:.72,metalness:0}),o=(g,m,_,y)=>{if(m-g<.01||y-_<.01)return;let b=new te(new En(m-g,r,y-_),a);b.position.set((g+m)/2,i+r/2,(_+y)/2),b.receiveShadow=!0,this.group.add(b)};o(t.minX-e,t.maxX+e,t.maxZ-.02,t.maxZ+e),o(t.minX-e,t.maxX+e,t.minZ-e,t.minZ+.02),o(t.minX-e,t.minX+.02,t.minZ,t.maxZ),o(t.maxX-.02,t.maxX+e,t.minZ,t.maxZ);let l=new ln({color:726048,side:Oe}),c=6,h=(g,m,_,y)=>{let b=new te(new En(m-g,c,y-_),l);b.position.set((g+m)/2,c/2-.1,(_+y)/2),this.group.add(b)};h(t.minX-e-.1,t.maxX+e+.1,t.maxZ+e,t.maxZ+e+.1),h(t.minX-e-.1,t.maxX+e+.1,t.minZ-e-.1,t.minZ-e),h(t.minX-e-.1,t.minX-e,t.minZ-e,t.maxZ+e),h(t.maxX+e,t.maxX+e+.1,t.minZ-e,t.maxZ+e);let f=this.anchors.window||new U(-.95,1.85,-1.86),u=(this.outer?this.outer.maxZ:1.92)+.2,d=new te(new An(3.2,2.4),new ln({color:925240,side:De}));d.position.set(f.x,f.y-.05,u),this.group.add(d);let p=new te(new fa(.22,44),new ln({color:new vt(8,7.6,7),side:De}));p.position.set(f.x+.12,f.y+.18,u-.02),this.group.add(p)}update(t,e,i){if(!this.ready||!this.inner)return;this.rig&&(this.rig.follow(e),this.rig.update(i)),this.life&&this.life.update(i);let n=this.inner,r=t.x,a=t.z-Iu,o=e.x,l=e.z-Iu,c=[],h=(d,p)=>{p>0&&p<1&&c.push({side:d,t:p})};if(r<n.minX&&o>n.minX){let d=(n.minX-r)/(o-r),p=a+(l-a)*d;p>=n.minZ&&p<=n.maxZ&&h("left",d)}if(r>n.maxX&&o<n.maxX){let d=(n.maxX-r)/(o-r),p=a+(l-a)*d;p>=n.minZ&&p<=n.maxZ&&h("right",d)}if(a<n.minZ&&o!==r&&l>n.minZ){let d=(n.minZ-a)/(l-a),p=r+(o-r)*d;p>=n.minX&&p<=n.maxX&&h("front",d)}if(a>n.maxZ&&l<n.maxZ){let d=(n.maxZ-a)/(l-a),p=r+(o-r)*d;p>=n.minX&&p<=n.maxX&&h("back",d)}c.sort((d,p)=>d.t-p.t);let f=c.length?c[0].side:null;if(f===this._cutSide)return;this._cutSide=f;for(let d in this.walls)this.walls[d].visible=d!==f;for(let d in this.skirts)this.skirts[d].visible=d!==f;let u=window.__cutStats||(window.__cutStats={frames:0,sideCounts:{},changes:0});u.changes=(u.changes||0)+1}};var mm={"toy-bedroom":{schema:1,id:"toy-bedroom",name:"Toy Bedroom",levelId:"toy-bedroom",look:"bedroom",group:"bedroom",status:"built",collision:{path:"assets/rooms/toy-bedroom.glb",units:"decimetres",scale:2,note:"frozen v1 GLB: parity oracle for the collision manifest and heights"},visual:{path:"assets-v2/rooms/toy-bedroom-v2.glb",units:"metres"},thumb:"assets/rooms/thumbs/toy-bedroom-v2.webp",anchors:{lamp:{node:"lamp_shade",offset:[-.02,.02,0]},lampFallback:[1.13,.86,-1.7],focus:"mattress",focusFallback:[-1,.15,.8],windowNodes:["window_left","window_muntin_h","window_right","window_sill"],windowFallback:[-.98,1.9,1.86]},manifest:{solids:[{id:"bed",label:"bed (frame+headboard+mattress+blanket+pillows)",patterns:["^bed_frame$","^bed_headboard$","^mattress$","^blanket$","^pillow_[ab]$"]},{id:"desk",label:"desk (top+legs)",patterns:["^desk_top$","^desk_leg_\\d+$"]},{id:"toy_chest",label:"toy chest (body+lid)",patterns:["^toy_chest$","^toy_chest_lid$"]}],overhead:[{id:"shelf",label:"wall shelf (boards+box+books)",patterns:["^shelf_board_\\d+$","^shelf_box$","^book_\\d+_\\d+$"],reason:"wall-mounted: bottom 20.55 u, above the 4.64 u truck; a floor footprint would be a phantom collider"}],decor:[{id:"duck",patterns:["^duck_"],reason:"small toy: walk-through by design"},{id:"blocks",patterns:["^block_\\d+$"],reason:"small toy blocks: walk-through by design"},{id:"ring",patterns:["^Torus"],reason:"toy ring: walk-through by design"},{id:"lamp",patterns:["^lamp_"],reason:"desk lamp above truck height: decor"},{id:"pencil_cup",patterns:["^pencil_cup$"],reason:"desk prop: decor"},{id:"depot",patterns:["^depot_arch$","^depot_post_\\d+$","^depot_frame_.*$","^depot_recess$"],reason:"track portal/wall decor; the train passes through it and the truck never crosses it"},{id:"track",patterns:["^rail($|_)","^sleeper","^track_bumper$"],reason:"track hardware: the train rides it and the truck drives over it"},{id:"architecture",patterns:["^wall_","^skirt_","^plank_","^floor_base$","^rug"],reason:"room shell/floor: contained by the wall clamp"}]},life:null,budget:{glbBytes:1359620,totalBytesLimit:12582912}},"toy-playroom":{schema:1,id:"toy-playroom",name:"Toy Playroom",levelId:"dust-crossing",look:"playroom",group:"playroom",status:"built",collision:{path:"assets-v2/rooms/toy-playroom-v2.glb",units:"metres",scale:20,note:"one metres GLB serves both the visual room and the engine collision manifest"},visual:{path:"assets-v2/rooms/toy-playroom-v2.glb",units:"metres"},thumb:"assets/rooms/thumbs/toy-playroom-v2.webp",anchors:{lamp:{node:"lamp_shade",offset:[0,.02,0]},lampFallback:[2.52,1.52,-1.95],focus:"toy_chest",focusFallback:[-1.55,.2,-1.15],windowNodes:["window_left","window_muntin_h","window_right","window_sill"],windowFallback:[-.65,1.45,-2.35]},manifest:{solids:[{id:"toy_shelf",label:"toy shelf (case+boards+bins)",patterns:["^toy_shelf$","^toy_shelf_board_\\d+$","^toy_bin_\\d+$"]},{id:"toy_chest",label:"toy chest (body+lid)",patterns:["^toy_chest$","^toy_chest_lid$","^toy_chest_handle$","^toy_chest_panel$"]},{id:"play_table",label:"play table (top+legs)",patterns:["^play_table_top$","^play_table_leg_\\d+$"]},{id:"toy_bin_big",label:"big toy bin (body+lid)",patterns:["^toy_bin_big$","^toy_bin_big_lid$"]},{id:"bean_bag",label:"bean bag",patterns:["^bean_bag$"]}],overhead:[],decor:[{id:"wall_art",patterns:["^art_"],reason:"framed picture on the wall: decor"},{id:"blocks",patterns:["^block_\\d+$"],reason:"toy blocks: walk-through by design"},{id:"ball",patterns:["^ball$","^ball_cap$"],reason:"toy ball: walk-through by design"},{id:"teddy",patterns:["^teddy"],reason:"plush toy: walk-through by design"},{id:"toy_cars",patterns:["^toy_car_\\d+$","^toy_car_\\d+_wheel_\\d+$"],reason:"die-cast toys: walk-through by design"},{id:"toy_train",patterns:["^toy_train_"],reason:"shelf display toy: decor"},{id:"crayons",patterns:["^crayon_\\d+$"],reason:"crayons: walk-through by design"},{id:"lamp",patterns:["^lamp_"],reason:"floor lamp above truck height: decor"},{id:"curtain",patterns:["^curtain_"],reason:"window dressing: decor"},{id:"window",patterns:["^window_"],reason:"window frame/sill/muntins: architecture"},{id:"depot",patterns:["^depot_arch$","^depot_post_\\d+$","^depot_frame_.*$"],reason:"track portal decor; the train passes through it"},{id:"track",patterns:["^rail($|_)","^sleeper","^track_bumper$"],reason:"track hardware: the train rides it and the truck drives over it"},{id:"architecture",patterns:["^wall_","^skirt_","^plank_","^floor_base$","^rug"],reason:"room shell/floor: contained by the wall clamp"}]},life:{windowZ:2.896,curtains:[{x:-1.6,width:.3,z:2.845,phase:.4,period:5},{x:.28,width:.3,z:2.845,phase:2.1,period:5.6}],plants:[{x:1.62,y:.465,z:-1.22,scale:1,potR:.07,potH:.1,leafH:.26,spread:.12,blades:12,support:["play_table_top"]},{x:-2.55,y:0,z:-.55,scale:.9,potR:.06,potH:.085,leafH:.21,spread:.1,blades:10,support:[]}],floorBox:{minX:-3.1,maxX:3.1,minZ:-3.1,maxZ:3.1},occluders:["toy_chest","toy_chest_lid","play_table_top","bean_bag","toy_shelf"]},light:{lampIntensity:8.2,lampDistance:7.2,lampGlow:2,lampSpot:6,moonIntensity:3.2,moonShadowExtent:3.8,fillIntensity:2.4,fillDistance:8,hemiIntensity:.5,bounceIntensity:.5,roomFillIntensity:1.9,roomFillDistance:8,wallAmbient:.78,anchorSpace:"room"},budget:{glbBytes:22e5,totalBytesLimit:12582912},heroes:{obstacles:{barrier:"obstacle-play-drum"}}}};var os={};function Du(s){return{id:s.id,label:s.label||null,reason:s.reason||null,patterns:(s.patterns||[]).map(t=>new RegExp(t))}}for(let[s,t]of Object.entries(mm)){let e=JSON.parse(JSON.stringify(t));e.id=t.id||s,e.manifest={solids:(t.manifest&&t.manifest.solids||[]).map(Du),overhead:(t.manifest&&t.manifest.overhead||[]).map(Du),decor:(t.manifest&&t.manifest.decor||[]).map(Du)},os[s]=Object.freeze(e)}var gm=Object.freeze(Object.values(os));function _m(s){return os[s]||null}function xm(s){return s&&(os[s.room]||os[s.id]||os["toy-"+s.look])||null}function vm(s){if(!s)return[];let t=[],e=s.collision&&s.collision.path,i=s.visual&&s.visual.path;return e&&t.push(e),i&&i!==e&&t.push(i),t}try{window.__rooms={rooms:os,list:gm,byId:_m,forLevel:xm,assets:vm};let s=new jl(document.getElementById("gl"));window.__v2RoomFactory=t=>new sc(s,t),window.__v2Room=null,s.onRenderRequest=()=>window.render(),window.__lookView=s,window.__resolveLookView&&window.__resolveLookView(s)}catch(s){window.__lookError=String(s&&s.stack||s),window.__rejectLookView&&window.__rejectLookView(s),console.error("[LOOK-V2] three backend failed to start:",s)}})();
