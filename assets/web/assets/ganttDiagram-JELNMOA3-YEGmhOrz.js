import{_ as c,g as Oe,s as We,q as Pe,p as Ne,a as Ve,b as ze,c as ut,d as bt,e as Re,l as st,k as He,j as Be,y as je,u as qe}from"./mermaid.core-DEQkcfkp.js";import{I as Ht,J as Bt,ag as he,ah as Xe,ai as me,aj as ke,ak as ye,al as It,am as Ue,an as Ze,ao as Ge,ap as Ke,l as Je,A as X,aq as ne,ar as ie,as as Qe,at as tn,au as en,av as nn,aw as rn,ax as sn,ay as an,az as re,aA as se,aB as ae,aC as oe,aD as ce,aE as on}from"./index-BVsL1vPj.js";var ge={exports:{}};(function(t,e){(function(i,s){t.exports=s()})(Bt,(function(){var i={LTS:"h:mm:ss A",LT:"h:mm A",L:"MM/DD/YYYY",LL:"MMMM D, YYYY",LLL:"MMMM D, YYYY h:mm A",LLLL:"dddd, MMMM D, YYYY h:mm A"},s=/(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|YYYY|YY?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g,a=/\d\d/,d=/\d\d?/,g=/\d*[^-_:/,()\s\d]+/,D={},L=function(h){return(h=+h)+(h>68?1900:2e3)},S=function(h){return function(A){this[h]=+A}},C=[/[+-]\d\d:?(\d\d)?|Z/,function(h){(this.zone||(this.zone={})).offset=(function(A){if(!A||A==="Z")return 0;var F=A.match(/([+-]|\d\d)/g),O=60*F[1]+(+F[2]||0);return O===0?0:F[0]==="+"?-O:O})(h)}],W=function(h){var A=D[h];return A&&(A.indexOf?A:A.s.concat(A.f))},M=function(h,A){var F,O=D.meridiem;if(O){for(var V=1;V<=24;V+=1)if(h.indexOf(O(V,0,A))>-1){F=V>12;break}}else F=h===(A?"pm":"PM");return F},w={A:[g,function(h){this.afternoon=M(h,!1)}],a:[g,function(h){this.afternoon=M(h,!0)}],S:[/\d/,function(h){this.milliseconds=100*+h}],SS:[a,function(h){this.milliseconds=10*+h}],SSS:[/\d{3}/,function(h){this.milliseconds=+h}],s:[d,S("seconds")],ss:[d,S("seconds")],m:[d,S("minutes")],mm:[d,S("minutes")],H:[d,S("hours")],h:[d,S("hours")],HH:[d,S("hours")],hh:[d,S("hours")],D:[d,S("day")],DD:[a,S("day")],Do:[g,function(h){var A=D.ordinal,F=h.match(/\d+/);if(this.day=F[0],A)for(var O=1;O<=31;O+=1)A(O).replace(/\[|\]/g,"")===h&&(this.day=O)}],M:[d,S("month")],MM:[a,S("month")],MMM:[g,function(h){var A=W("months"),F=(W("monthsShort")||A.map((function(O){return O.slice(0,3)}))).indexOf(h)+1;if(F<1)throw new Error;this.month=F%12||F}],MMMM:[g,function(h){var A=W("months").indexOf(h)+1;if(A<1)throw new Error;this.month=A%12||A}],Y:[/[+-]?\d+/,S("year")],YY:[a,function(h){this.year=L(h)}],YYYY:[/\d{4}/,S("year")],Z:C,ZZ:C};function z(h){var A,F;A=h,F=D&&D.formats;for(var O=(h=A.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g,(function(u,b,v){var k=v&&v.toUpperCase();return b||F[v]||i[v]||F[k].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g,(function(m,o,l){return o||l.slice(1)}))}))).match(s),V=O.length,R=0;R<V;R+=1){var H=O[R],E=w[H],p=E&&E[0],f=E&&E[1];O[R]=f?{regex:p,parser:f}:H.replace(/^\[|\]$/g,"")}return function(u){for(var b={},v=0,k=0;v<V;v+=1){var m=O[v];if(typeof m=="string")k+=m.length;else{var o=m.regex,l=m.parser,T=u.slice(k),y=o.exec(T)[0];l.call(b,y),u=u.replace(y,"")}}return(function(x){var r=x.afternoon;if(r!==void 0){var P=x.hours;r?P<12&&(x.hours+=12):P===12&&(x.hours=0),delete x.afternoon}})(b),b}}return function(h,A,F){F.p.customParseFormat=!0,h&&h.parseTwoDigitYear&&(L=h.parseTwoDigitYear);var O=A.prototype,V=O.parse;O.parse=function(R){var H=R.date,E=R.utc,p=R.args;this.$u=E;var f=p[1];if(typeof f=="string"){var u=p[2]===!0,b=p[3]===!0,v=u||b,k=p[2];b&&(k=p[2]),D=this.$locale(),!u&&k&&(D=F.Ls[k]),this.$d=(function(T,y,x){try{if(["x","X"].indexOf(y)>-1)return new Date((y==="X"?1e3:1)*T);var r=z(y)(T),P=r.year,n=r.month,_=r.day,N=r.hours,$=r.minutes,Y=r.seconds,j=r.milliseconds,I=r.zone,U=new Date,tt=_||(P||n?1:U.getDate()),rt=P||U.getFullYear(),ot=0;P&&!n||(ot=n>0?n-1:U.getMonth());var mt=N||0,ct=$||0,q=Y||0,K=j||0;return I?new Date(Date.UTC(rt,ot,tt,mt,ct,q,K+60*I.offset*1e3)):x?new Date(Date.UTC(rt,ot,tt,mt,ct,q,K)):new Date(rt,ot,tt,mt,ct,q,K)}catch{return new Date("")}})(H,f,E),this.init(),k&&k!==!0&&(this.$L=this.locale(k).$L),v&&H!=this.format(f)&&(this.$d=new Date("")),D={}}else if(f instanceof Array)for(var m=f.length,o=1;o<=m;o+=1){p[1]=f[o-1];var l=F.apply(this,p);if(l.isValid()){this.$d=l.$d,this.$L=l.$L,this.init();break}o===m&&(this.$d=new Date(""))}else V.call(this,R)}}}))})(ge);var cn=ge.exports;const ln=Ht(cn),un=Math.PI/180,dn=180/Math.PI,Dt=18,pe=.96422,ve=1,be=.82521,Te=4/29,dt=6/29,xe=3*dt*dt,fn=dt*dt*dt;function we(t){if(t instanceof Q)return new Q(t.l,t.a,t.b,t.opacity);if(t instanceof it)return _e(t);t instanceof he||(t=Xe(t));var e=Lt(t.r),i=Lt(t.g),s=Lt(t.b),a=At((.2225045*e+.7168786*i+.0606169*s)/ve),d,g;return e===i&&i===s?d=g=a:(d=At((.4360747*e+.3850649*i+.1430804*s)/pe),g=At((.0139322*e+.0971045*i+.7141733*s)/be)),new Q(116*a-16,500*(d-a),200*(a-g),t.opacity)}function hn(t,e,i,s){return arguments.length===1?we(t):new Q(t,e,i,s??1)}function Q(t,e,i,s){this.l=+t,this.a=+e,this.b=+i,this.opacity=+s}me(Q,hn,ke(ye,{brighter(t){return new Q(this.l+Dt*(t??1),this.a,this.b,this.opacity)},darker(t){return new Q(this.l-Dt*(t??1),this.a,this.b,this.opacity)},rgb(){var t=(this.l+16)/116,e=isNaN(this.a)?t:t+this.a/500,i=isNaN(this.b)?t:t-this.b/200;return e=pe*Ft(e),t=ve*Ft(t),i=be*Ft(i),new he(Yt(3.1338561*e-1.6168667*t-.4906146*i),Yt(-.9787684*e+1.9161415*t+.033454*i),Yt(.0719453*e-.2289914*t+1.4052427*i),this.opacity)}}));function At(t){return t>fn?Math.pow(t,1/3):t/xe+Te}function Ft(t){return t>dt?t*t*t:xe*(t-Te)}function Yt(t){return 255*(t<=.0031308?12.92*t:1.055*Math.pow(t,1/2.4)-.055)}function Lt(t){return(t/=255)<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}function mn(t){if(t instanceof it)return new it(t.h,t.c,t.l,t.opacity);if(t instanceof Q||(t=we(t)),t.a===0&&t.b===0)return new it(NaN,0<t.l&&t.l<100?0:NaN,t.l,t.opacity);var e=Math.atan2(t.b,t.a)*dn;return new it(e<0?e+360:e,Math.sqrt(t.a*t.a+t.b*t.b),t.l,t.opacity)}function Wt(t,e,i,s){return arguments.length===1?mn(t):new it(t,e,i,s??1)}function it(t,e,i,s){this.h=+t,this.c=+e,this.l=+i,this.opacity=+s}function _e(t){if(isNaN(t.h))return new Q(t.l,0,0,t.opacity);var e=t.h*un;return new Q(t.l,Math.cos(e)*t.c,Math.sin(e)*t.c,t.opacity)}me(it,Wt,ke(ye,{brighter(t){return new it(this.h,this.c,this.l+Dt*(t??1),this.opacity)},darker(t){return new it(this.h,this.c,this.l-Dt*(t??1),this.opacity)},rgb(){return _e(this).rgb()}}));function kn(t){return function(e,i){var s=t((e=Wt(e)).h,(i=Wt(i)).h),a=It(e.c,i.c),d=It(e.l,i.l),g=It(e.opacity,i.opacity);return function(D){return e.h=s(D),e.c=a(D),e.l=d(D),e.opacity=g(D),e+""}}}const yn=kn(Ue);function gn(t){return t}var xt=1,$t=2,Pt=3,Tt=4,le=1e-6;function pn(t){return"translate("+t+",0)"}function vn(t){return"translate(0,"+t+")"}function bn(t){return e=>+t(e)}function Tn(t,e){return e=Math.max(0,t.bandwidth()-e*2)/2,t.round()&&(e=Math.round(e)),i=>+t(i)+e}function xn(){return!this.__axis}function De(t,e){var i=[],s=null,a=null,d=6,g=6,D=3,L=typeof window<"u"&&window.devicePixelRatio>1?0:.5,S=t===xt||t===Tt?-1:1,C=t===Tt||t===$t?"x":"y",W=t===xt||t===Pt?pn:vn;function M(w){var z=s??(e.ticks?e.ticks.apply(e,i):e.domain()),h=a??(e.tickFormat?e.tickFormat.apply(e,i):gn),A=Math.max(d,0)+D,F=e.range(),O=+F[0]+L,V=+F[F.length-1]+L,R=(e.bandwidth?Tn:bn)(e.copy(),L),H=w.selection?w.selection():w,E=H.selectAll(".domain").data([null]),p=H.selectAll(".tick").data(z,e).order(),f=p.exit(),u=p.enter().append("g").attr("class","tick"),b=p.select("line"),v=p.select("text");E=E.merge(E.enter().insert("path",".tick").attr("class","domain").attr("stroke","currentColor")),p=p.merge(u),b=b.merge(u.append("line").attr("stroke","currentColor").attr(C+"2",S*d)),v=v.merge(u.append("text").attr("fill","currentColor").attr(C,S*A).attr("dy",t===xt?"0em":t===Pt?"0.71em":"0.32em")),w!==H&&(E=E.transition(w),p=p.transition(w),b=b.transition(w),v=v.transition(w),f=f.transition(w).attr("opacity",le).attr("transform",function(k){return isFinite(k=R(k))?W(k+L):this.getAttribute("transform")}),u.attr("opacity",le).attr("transform",function(k){var m=this.parentNode.__axis;return W((m&&isFinite(m=m(k))?m:R(k))+L)})),f.remove(),E.attr("d",t===Tt||t===$t?g?"M"+S*g+","+O+"H"+L+"V"+V+"H"+S*g:"M"+L+","+O+"V"+V:g?"M"+O+","+S*g+"V"+L+"H"+V+"V"+S*g:"M"+O+","+L+"H"+V),p.attr("opacity",1).attr("transform",function(k){return W(R(k)+L)}),b.attr(C+"2",S*d),v.attr(C,S*A).text(h),H.filter(xn).attr("fill","none").attr("font-size",10).attr("font-family","sans-serif").attr("text-anchor",t===$t?"start":t===Tt?"end":"middle"),H.each(function(){this.__axis=R})}return M.scale=function(w){return arguments.length?(e=w,M):e},M.ticks=function(){return i=Array.from(arguments),M},M.tickArguments=function(w){return arguments.length?(i=w==null?[]:Array.from(w),M):i.slice()},M.tickValues=function(w){return arguments.length?(s=w==null?null:Array.from(w),M):s&&s.slice()},M.tickFormat=function(w){return arguments.length?(a=w,M):a},M.tickSize=function(w){return arguments.length?(d=g=+w,M):d},M.tickSizeInner=function(w){return arguments.length?(d=+w,M):d},M.tickSizeOuter=function(w){return arguments.length?(g=+w,M):g},M.tickPadding=function(w){return arguments.length?(D=+w,M):D},M.offset=function(w){return arguments.length?(L=+w,M):L},M}function wn(t){return De(xt,t)}function _n(t){return De(Pt,t)}var Se={exports:{}};(function(t,e){(function(i,s){t.exports=s()})(Bt,(function(){var i="day";return function(s,a,d){var g=function(S){return S.add(4-S.isoWeekday(),i)},D=a.prototype;D.isoWeekYear=function(){return g(this).year()},D.isoWeek=function(S){if(!this.$utils().u(S))return this.add(7*(S-this.isoWeek()),i);var C,W,M,w,z=g(this),h=(C=this.isoWeekYear(),W=this.$u,M=(W?d.utc:d)().year(C).startOf("year"),w=4-M.isoWeekday(),M.isoWeekday()>4&&(w+=7),M.add(w,i));return z.diff(h,"week")+1},D.isoWeekday=function(S){return this.$utils().u(S)?this.day()||7:this.day(this.day()%7?S:S-7)};var L=D.startOf;D.startOf=function(S,C){var W=this.$utils(),M=!!W.u(C)||C;return W.p(S)==="isoweek"?M?this.date(this.date()-(this.isoWeekday()-1)).startOf("day"):this.date(this.date()-1-(this.isoWeekday()-1)+7).endOf("day"):L.bind(this)(S,C)}}}))})(Se);var Dn=Se.exports;const Sn=Ht(Dn);var Me={exports:{}};(function(t,e){(function(i,s){t.exports=s()})(Bt,(function(){var i,s,a=1e3,d=6e4,g=36e5,D=864e5,L=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,S=31536e6,C=2628e6,W=/^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/,M={years:S,months:C,days:D,hours:g,minutes:d,seconds:a,milliseconds:1,weeks:6048e5},w=function(E){return E instanceof R},z=function(E,p,f){return new R(E,f,p.$l)},h=function(E){return s.p(E)+"s"},A=function(E){return E<0},F=function(E){return A(E)?Math.ceil(E):Math.floor(E)},O=function(E){return Math.abs(E)},V=function(E,p){return E?A(E)?{negative:!0,format:""+O(E)+p}:{negative:!1,format:""+E+p}:{negative:!1,format:""}},R=(function(){function E(f,u,b){var v=this;if(this.$d={},this.$l=b,f===void 0&&(this.$ms=0,this.parseFromMilliseconds()),u)return z(f*M[h(u)],this);if(typeof f=="number")return this.$ms=f,this.parseFromMilliseconds(),this;if(typeof f=="object")return Object.keys(f).forEach((function(o){v.$d[h(o)]=f[o]})),this.calMilliseconds(),this;if(typeof f=="string"){var k=f.match(W);if(k){var m=k.slice(2).map((function(o){return o!=null?Number(o):0}));return this.$d.years=m[0],this.$d.months=m[1],this.$d.weeks=m[2],this.$d.days=m[3],this.$d.hours=m[4],this.$d.minutes=m[5],this.$d.seconds=m[6],this.calMilliseconds(),this}}return this}var p=E.prototype;return p.calMilliseconds=function(){var f=this;this.$ms=Object.keys(this.$d).reduce((function(u,b){return u+(f.$d[b]||0)*M[b]}),0)},p.parseFromMilliseconds=function(){var f=this.$ms;this.$d.years=F(f/S),f%=S,this.$d.months=F(f/C),f%=C,this.$d.days=F(f/D),f%=D,this.$d.hours=F(f/g),f%=g,this.$d.minutes=F(f/d),f%=d,this.$d.seconds=F(f/a),f%=a,this.$d.milliseconds=f},p.toISOString=function(){var f=V(this.$d.years,"Y"),u=V(this.$d.months,"M"),b=+this.$d.days||0;this.$d.weeks&&(b+=7*this.$d.weeks);var v=V(b,"D"),k=V(this.$d.hours,"H"),m=V(this.$d.minutes,"M"),o=this.$d.seconds||0;this.$d.milliseconds&&(o+=this.$d.milliseconds/1e3,o=Math.round(1e3*o)/1e3);var l=V(o,"S"),T=f.negative||u.negative||v.negative||k.negative||m.negative||l.negative,y=k.format||m.format||l.format?"T":"",x=(T?"-":"")+"P"+f.format+u.format+v.format+y+k.format+m.format+l.format;return x==="P"||x==="-P"?"P0D":x},p.toJSON=function(){return this.toISOString()},p.format=function(f){var u=f||"YYYY-MM-DDTHH:mm:ss",b={Y:this.$d.years,YY:s.s(this.$d.years,2,"0"),YYYY:s.s(this.$d.years,4,"0"),M:this.$d.months,MM:s.s(this.$d.months,2,"0"),D:this.$d.days,DD:s.s(this.$d.days,2,"0"),H:this.$d.hours,HH:s.s(this.$d.hours,2,"0"),m:this.$d.minutes,mm:s.s(this.$d.minutes,2,"0"),s:this.$d.seconds,ss:s.s(this.$d.seconds,2,"0"),SSS:s.s(this.$d.milliseconds,3,"0")};return u.replace(L,(function(v,k){return k||String(b[v])}))},p.as=function(f){return this.$ms/M[h(f)]},p.get=function(f){var u=this.$ms,b=h(f);return b==="milliseconds"?u%=1e3:u=b==="weeks"?F(u/M[b]):this.$d[b],u||0},p.add=function(f,u,b){var v;return v=u?f*M[h(u)]:w(f)?f.$ms:z(f,this).$ms,z(this.$ms+v*(b?-1:1),this)},p.subtract=function(f,u){return this.add(f,u,!0)},p.locale=function(f){var u=this.clone();return u.$l=f,u},p.clone=function(){return z(this.$ms,this)},p.humanize=function(f){return i().add(this.$ms,"ms").locale(this.$l).fromNow(!f)},p.valueOf=function(){return this.asMilliseconds()},p.milliseconds=function(){return this.get("milliseconds")},p.asMilliseconds=function(){return this.as("milliseconds")},p.seconds=function(){return this.get("seconds")},p.asSeconds=function(){return this.as("seconds")},p.minutes=function(){return this.get("minutes")},p.asMinutes=function(){return this.as("minutes")},p.hours=function(){return this.get("hours")},p.asHours=function(){return this.as("hours")},p.days=function(){return this.get("days")},p.asDays=function(){return this.as("days")},p.weeks=function(){return this.get("weeks")},p.asWeeks=function(){return this.as("weeks")},p.months=function(){return this.get("months")},p.asMonths=function(){return this.as("months")},p.years=function(){return this.get("years")},p.asYears=function(){return this.as("years")},E})(),H=function(E,p,f){return E.add(p.years()*f,"y").add(p.months()*f,"M").add(p.days()*f,"d").add(p.hours()*f,"h").add(p.minutes()*f,"m").add(p.seconds()*f,"s").add(p.milliseconds()*f,"ms")};return function(E,p,f){i=f,s=f().$utils(),f.duration=function(v,k){var m=f.locale();return z(v,{$l:m},k)},f.isDuration=w;var u=p.prototype.add,b=p.prototype.subtract;p.prototype.add=function(v,k){return w(v)?H(this,v,1):u.bind(this)(v,k)},p.prototype.subtract=function(v,k){return w(v)?H(this,v,-1):b.bind(this)(v,k)}}}))})(Me);var Mn=Me.exports;const Cn=Ht(Mn);var Nt=(function(){var t=c(function(m,o,l,T){for(l=l||{},T=m.length;T--;l[m[T]]=o);return l},"o"),e=[6,8,10,12,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28,29,30,31,33,35,36,38,40],i=[1,26],s=[1,27],a=[1,28],d=[1,29],g=[1,30],D=[1,31],L=[1,32],S=[1,33],C=[1,34],W=[1,9],M=[1,10],w=[1,11],z=[1,12],h=[1,13],A=[1,14],F=[1,15],O=[1,16],V=[1,19],R=[1,20],H=[1,21],E=[1,22],p=[1,23],f=[1,25],u=[1,35],b={trace:c(function(){},"trace"),yy:{},symbols_:{error:2,start:3,gantt:4,document:5,EOF:6,line:7,SPACE:8,statement:9,NL:10,weekday:11,weekday_monday:12,weekday_tuesday:13,weekday_wednesday:14,weekday_thursday:15,weekday_friday:16,weekday_saturday:17,weekday_sunday:18,weekend:19,weekend_friday:20,weekend_saturday:21,dateFormat:22,inclusiveEndDates:23,topAxis:24,axisFormat:25,tickInterval:26,excludes:27,includes:28,todayMarker:29,title:30,acc_title:31,acc_title_value:32,acc_descr:33,acc_descr_value:34,acc_descr_multiline_value:35,section:36,clickStatement:37,taskTxt:38,taskData:39,click:40,callbackname:41,callbackargs:42,href:43,clickStatementDebug:44,$accept:0,$end:1},terminals_:{2:"error",4:"gantt",6:"EOF",8:"SPACE",10:"NL",12:"weekday_monday",13:"weekday_tuesday",14:"weekday_wednesday",15:"weekday_thursday",16:"weekday_friday",17:"weekday_saturday",18:"weekday_sunday",20:"weekend_friday",21:"weekend_saturday",22:"dateFormat",23:"inclusiveEndDates",24:"topAxis",25:"axisFormat",26:"tickInterval",27:"excludes",28:"includes",29:"todayMarker",30:"title",31:"acc_title",32:"acc_title_value",33:"acc_descr",34:"acc_descr_value",35:"acc_descr_multiline_value",36:"section",38:"taskTxt",39:"taskData",40:"click",41:"callbackname",42:"callbackargs",43:"href"},productions_:[0,[3,3],[5,0],[5,2],[7,2],[7,1],[7,1],[7,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[11,1],[19,1],[19,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,1],[9,2],[9,2],[9,1],[9,1],[9,1],[9,2],[37,2],[37,3],[37,3],[37,4],[37,3],[37,4],[37,2],[44,2],[44,3],[44,3],[44,4],[44,3],[44,4],[44,2]],performAction:c(function(o,l,T,y,x,r,P){var n=r.length-1;switch(x){case 1:return r[n-1];case 2:this.$=[];break;case 3:r[n-1].push(r[n]),this.$=r[n-1];break;case 4:case 5:this.$=r[n];break;case 6:case 7:this.$=[];break;case 8:y.setWeekday("monday");break;case 9:y.setWeekday("tuesday");break;case 10:y.setWeekday("wednesday");break;case 11:y.setWeekday("thursday");break;case 12:y.setWeekday("friday");break;case 13:y.setWeekday("saturday");break;case 14:y.setWeekday("sunday");break;case 15:y.setWeekend("friday");break;case 16:y.setWeekend("saturday");break;case 17:y.setDateFormat(r[n].substr(11)),this.$=r[n].substr(11);break;case 18:y.enableInclusiveEndDates(),this.$=r[n].substr(18);break;case 19:y.TopAxis(),this.$=r[n].substr(8);break;case 20:y.setAxisFormat(r[n].substr(11)),this.$=r[n].substr(11);break;case 21:y.setTickInterval(r[n].substr(13)),this.$=r[n].substr(13);break;case 22:y.setExcludes(r[n].substr(9)),this.$=r[n].substr(9);break;case 23:y.setIncludes(r[n].substr(9)),this.$=r[n].substr(9);break;case 24:y.setTodayMarker(r[n].substr(12)),this.$=r[n].substr(12);break;case 27:y.setDiagramTitle(r[n].substr(6)),this.$=r[n].substr(6);break;case 28:this.$=r[n].trim(),y.setAccTitle(this.$);break;case 29:case 30:this.$=r[n].trim(),y.setAccDescription(this.$);break;case 31:y.addSection(r[n].substr(8)),this.$=r[n].substr(8);break;case 33:y.addTask(r[n-1],r[n]),this.$="task";break;case 34:this.$=r[n-1],y.setClickEvent(r[n-1],r[n],null);break;case 35:this.$=r[n-2],y.setClickEvent(r[n-2],r[n-1],r[n]);break;case 36:this.$=r[n-2],y.setClickEvent(r[n-2],r[n-1],null),y.setLink(r[n-2],r[n]);break;case 37:this.$=r[n-3],y.setClickEvent(r[n-3],r[n-2],r[n-1]),y.setLink(r[n-3],r[n]);break;case 38:this.$=r[n-2],y.setClickEvent(r[n-2],r[n],null),y.setLink(r[n-2],r[n-1]);break;case 39:this.$=r[n-3],y.setClickEvent(r[n-3],r[n-1],r[n]),y.setLink(r[n-3],r[n-2]);break;case 40:this.$=r[n-1],y.setLink(r[n-1],r[n]);break;case 41:case 47:this.$=r[n-1]+" "+r[n];break;case 42:case 43:case 45:this.$=r[n-2]+" "+r[n-1]+" "+r[n];break;case 44:case 46:this.$=r[n-3]+" "+r[n-2]+" "+r[n-1]+" "+r[n];break}},"anonymous"),table:[{3:1,4:[1,2]},{1:[3]},t(e,[2,2],{5:3}),{6:[1,4],7:5,8:[1,6],9:7,10:[1,8],11:17,12:i,13:s,14:a,15:d,16:g,17:D,18:L,19:18,20:S,21:C,22:W,23:M,24:w,25:z,26:h,27:A,28:F,29:O,30:V,31:R,33:H,35:E,36:p,37:24,38:f,40:u},t(e,[2,7],{1:[2,1]}),t(e,[2,3]),{9:36,11:17,12:i,13:s,14:a,15:d,16:g,17:D,18:L,19:18,20:S,21:C,22:W,23:M,24:w,25:z,26:h,27:A,28:F,29:O,30:V,31:R,33:H,35:E,36:p,37:24,38:f,40:u},t(e,[2,5]),t(e,[2,6]),t(e,[2,17]),t(e,[2,18]),t(e,[2,19]),t(e,[2,20]),t(e,[2,21]),t(e,[2,22]),t(e,[2,23]),t(e,[2,24]),t(e,[2,25]),t(e,[2,26]),t(e,[2,27]),{32:[1,37]},{34:[1,38]},t(e,[2,30]),t(e,[2,31]),t(e,[2,32]),{39:[1,39]},t(e,[2,8]),t(e,[2,9]),t(e,[2,10]),t(e,[2,11]),t(e,[2,12]),t(e,[2,13]),t(e,[2,14]),t(e,[2,15]),t(e,[2,16]),{41:[1,40],43:[1,41]},t(e,[2,4]),t(e,[2,28]),t(e,[2,29]),t(e,[2,33]),t(e,[2,34],{42:[1,42],43:[1,43]}),t(e,[2,40],{41:[1,44]}),t(e,[2,35],{43:[1,45]}),t(e,[2,36]),t(e,[2,38],{42:[1,46]}),t(e,[2,37]),t(e,[2,39])],defaultActions:{},parseError:c(function(o,l){if(l.recoverable)this.trace(o);else{var T=new Error(o);throw T.hash=l,T}},"parseError"),parse:c(function(o){var l=this,T=[0],y=[],x=[null],r=[],P=this.table,n="",_=0,N=0,$=2,Y=1,j=r.slice.call(arguments,1),I=Object.create(this.lexer),U={yy:{}};for(var tt in this.yy)Object.prototype.hasOwnProperty.call(this.yy,tt)&&(U.yy[tt]=this.yy[tt]);I.setInput(o,U.yy),U.yy.lexer=I,U.yy.parser=this,typeof I.yylloc>"u"&&(I.yylloc={});var rt=I.yylloc;r.push(rt);var ot=I.options&&I.options.ranges;typeof U.yy.parseError=="function"?this.parseError=U.yy.parseError:this.parseError=Object.getPrototypeOf(this).parseError;function mt(G){T.length=T.length-2*G,x.length=x.length-G,r.length=r.length-G}c(mt,"popStack");function ct(){var G;return G=y.pop()||I.lex()||Y,typeof G!="number"&&(G instanceof Array&&(y=G,G=y.pop()),G=l.symbols_[G]||G),G}c(ct,"lex");for(var q,K,Z,Ct,lt={},pt,et,ee,vt;;){if(K=T[T.length-1],this.defaultActions[K]?Z=this.defaultActions[K]:((q===null||typeof q>"u")&&(q=ct()),Z=P[K]&&P[K][q]),typeof Z>"u"||!Z.length||!Z[0]){var Et="";vt=[];for(pt in P[K])this.terminals_[pt]&&pt>$&&vt.push("'"+this.terminals_[pt]+"'");I.showPosition?Et="Parse error on line "+(_+1)+`:
`+I.showPosition()+`
Expecting `+vt.join(", ")+", got '"+(this.terminals_[q]||q)+"'":Et="Parse error on line "+(_+1)+": Unexpected "+(q==Y?"end of input":"'"+(this.terminals_[q]||q)+"'"),this.parseError(Et,{text:I.match,token:this.terminals_[q]||q,line:I.yylineno,loc:rt,expected:vt})}if(Z[0]instanceof Array&&Z.length>1)throw new Error("Parse Error: multiple actions possible at state: "+K+", token: "+q);switch(Z[0]){case 1:T.push(q),x.push(I.yytext),r.push(I.yylloc),T.push(Z[1]),q=null,N=I.yyleng,n=I.yytext,_=I.yylineno,rt=I.yylloc;break;case 2:if(et=this.productions_[Z[1]][1],lt.$=x[x.length-et],lt._$={first_line:r[r.length-(et||1)].first_line,last_line:r[r.length-1].last_line,first_column:r[r.length-(et||1)].first_column,last_column:r[r.length-1].last_column},ot&&(lt._$.range=[r[r.length-(et||1)].range[0],r[r.length-1].range[1]]),Ct=this.performAction.apply(lt,[n,N,_,U.yy,Z[1],x,r].concat(j)),typeof Ct<"u")return Ct;et&&(T=T.slice(0,-1*et*2),x=x.slice(0,-1*et),r=r.slice(0,-1*et)),T.push(this.productions_[Z[1]][0]),x.push(lt.$),r.push(lt._$),ee=P[T[T.length-2]][T[T.length-1]],T.push(ee);break;case 3:return!0}}return!0},"parse")},v=(function(){var m={EOF:1,parseError:c(function(l,T){if(this.yy.parser)this.yy.parser.parseError(l,T);else throw new Error(l)},"parseError"),setInput:c(function(o,l){return this.yy=l||this.yy||{},this._input=o,this._more=this._backtrack=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},"setInput"),input:c(function(){var o=this._input[0];this.yytext+=o,this.yyleng++,this.offset++,this.match+=o,this.matched+=o;var l=o.match(/(?:\r\n?|\n).*/g);return l?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),o},"input"),unput:c(function(o){var l=o.length,T=o.split(/(?:\r\n?|\n)/g);this._input=o+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-l),this.offset-=l;var y=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),T.length-1&&(this.yylineno-=T.length-1);var x=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:T?(T.length===y.length?this.yylloc.first_column:0)+y[y.length-T.length].length-T[0].length:this.yylloc.first_column-l},this.options.ranges&&(this.yylloc.range=[x[0],x[0]+this.yyleng-l]),this.yyleng=this.yytext.length,this},"unput"),more:c(function(){return this._more=!0,this},"more"),reject:c(function(){if(this.options.backtrack_lexer)this._backtrack=!0;else return this.parseError("Lexical error on line "+(this.yylineno+1)+`. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
`+this.showPosition(),{text:"",token:null,line:this.yylineno});return this},"reject"),less:c(function(o){this.unput(this.match.slice(o))},"less"),pastInput:c(function(){var o=this.matched.substr(0,this.matched.length-this.match.length);return(o.length>20?"...":"")+o.substr(-20).replace(/\n/g,"")},"pastInput"),upcomingInput:c(function(){var o=this.match;return o.length<20&&(o+=this._input.substr(0,20-o.length)),(o.substr(0,20)+(o.length>20?"...":"")).replace(/\n/g,"")},"upcomingInput"),showPosition:c(function(){var o=this.pastInput(),l=new Array(o.length+1).join("-");return o+this.upcomingInput()+`
`+l+"^"},"showPosition"),test_match:c(function(o,l){var T,y,x;if(this.options.backtrack_lexer&&(x={yylineno:this.yylineno,yylloc:{first_line:this.yylloc.first_line,last_line:this.last_line,first_column:this.yylloc.first_column,last_column:this.yylloc.last_column},yytext:this.yytext,match:this.match,matches:this.matches,matched:this.matched,yyleng:this.yyleng,offset:this.offset,_more:this._more,_input:this._input,yy:this.yy,conditionStack:this.conditionStack.slice(0),done:this.done},this.options.ranges&&(x.yylloc.range=this.yylloc.range.slice(0))),y=o[0].match(/(?:\r\n?|\n).*/g),y&&(this.yylineno+=y.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:y?y[y.length-1].length-y[y.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+o[0].length},this.yytext+=o[0],this.match+=o[0],this.matches=o,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._backtrack=!1,this._input=this._input.slice(o[0].length),this.matched+=o[0],T=this.performAction.call(this,this.yy,this,l,this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),T)return T;if(this._backtrack){for(var r in x)this[r]=x[r];return!1}return!1},"test_match"),next:c(function(){if(this.done)return this.EOF;this._input||(this.done=!0);var o,l,T,y;this._more||(this.yytext="",this.match="");for(var x=this._currentRules(),r=0;r<x.length;r++)if(T=this._input.match(this.rules[x[r]]),T&&(!l||T[0].length>l[0].length)){if(l=T,y=r,this.options.backtrack_lexer){if(o=this.test_match(T,x[r]),o!==!1)return o;if(this._backtrack){l=!1;continue}else return!1}else if(!this.options.flex)break}return l?(o=this.test_match(l,x[y]),o!==!1?o:!1):this._input===""?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+`. Unrecognized text.
`+this.showPosition(),{text:"",token:null,line:this.yylineno})},"next"),lex:c(function(){var l=this.next();return l||this.lex()},"lex"),begin:c(function(l){this.conditionStack.push(l)},"begin"),popState:c(function(){var l=this.conditionStack.length-1;return l>0?this.conditionStack.pop():this.conditionStack[0]},"popState"),_currentRules:c(function(){return this.conditionStack.length&&this.conditionStack[this.conditionStack.length-1]?this.conditions[this.conditionStack[this.conditionStack.length-1]].rules:this.conditions.INITIAL.rules},"_currentRules"),topState:c(function(l){return l=this.conditionStack.length-1-Math.abs(l||0),l>=0?this.conditionStack[l]:"INITIAL"},"topState"),pushState:c(function(l){this.begin(l)},"pushState"),stateStackSize:c(function(){return this.conditionStack.length},"stateStackSize"),options:{"case-insensitive":!0},performAction:c(function(l,T,y,x){switch(y){case 0:return this.begin("open_directive"),"open_directive";case 1:return this.begin("acc_title"),31;case 2:return this.popState(),"acc_title_value";case 3:return this.begin("acc_descr"),33;case 4:return this.popState(),"acc_descr_value";case 5:this.begin("acc_descr_multiline");break;case 6:this.popState();break;case 7:return"acc_descr_multiline_value";case 8:break;case 9:break;case 10:break;case 11:return 10;case 12:break;case 13:break;case 14:this.begin("href");break;case 15:this.popState();break;case 16:return 43;case 17:this.begin("callbackname");break;case 18:this.popState();break;case 19:this.popState(),this.begin("callbackargs");break;case 20:return 41;case 21:this.popState();break;case 22:return 42;case 23:this.begin("click");break;case 24:this.popState();break;case 25:return 40;case 26:return 4;case 27:return 22;case 28:return 23;case 29:return 24;case 30:return 25;case 31:return 26;case 32:return 28;case 33:return 27;case 34:return 29;case 35:return 12;case 36:return 13;case 37:return 14;case 38:return 15;case 39:return 16;case 40:return 17;case 41:return 18;case 42:return 20;case 43:return 21;case 44:return"date";case 45:return 30;case 46:return"accDescription";case 47:return 36;case 48:return 38;case 49:return 39;case 50:return":";case 51:return 6;case 52:return"INVALID"}},"anonymous"),rules:[/^(?:%%\{)/i,/^(?:accTitle\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*:\s*)/i,/^(?:(?!\n||)*[^\n]*)/i,/^(?:accDescr\s*\{\s*)/i,/^(?:[\}])/i,/^(?:[^\}]*)/i,/^(?:%%(?!\{)*[^\n]*)/i,/^(?:[^\}]%%*[^\n]*)/i,/^(?:%%*[^\n]*[\n]*)/i,/^(?:[\n]+)/i,/^(?:\s+)/i,/^(?:%[^\n]*)/i,/^(?:href[\s]+["])/i,/^(?:["])/i,/^(?:[^"]*)/i,/^(?:call[\s]+)/i,/^(?:\([\s]*\))/i,/^(?:\()/i,/^(?:[^(]*)/i,/^(?:\))/i,/^(?:[^)]*)/i,/^(?:click[\s]+)/i,/^(?:[\s\n])/i,/^(?:[^\s\n]*)/i,/^(?:gantt\b)/i,/^(?:dateFormat\s[^#\n;]+)/i,/^(?:inclusiveEndDates\b)/i,/^(?:topAxis\b)/i,/^(?:axisFormat\s[^#\n;]+)/i,/^(?:tickInterval\s[^#\n;]+)/i,/^(?:includes\s[^#\n;]+)/i,/^(?:excludes\s[^#\n;]+)/i,/^(?:todayMarker\s[^\n;]+)/i,/^(?:weekday\s+monday\b)/i,/^(?:weekday\s+tuesday\b)/i,/^(?:weekday\s+wednesday\b)/i,/^(?:weekday\s+thursday\b)/i,/^(?:weekday\s+friday\b)/i,/^(?:weekday\s+saturday\b)/i,/^(?:weekday\s+sunday\b)/i,/^(?:weekend\s+friday\b)/i,/^(?:weekend\s+saturday\b)/i,/^(?:\d\d\d\d-\d\d-\d\d\b)/i,/^(?:title\s[^\n]+)/i,/^(?:accDescription\s[^#\n;]+)/i,/^(?:section\s[^\n]+)/i,/^(?:[^:\n]+)/i,/^(?::[^#\n;]+)/i,/^(?::)/i,/^(?:$)/i,/^(?:.)/i],conditions:{acc_descr_multiline:{rules:[6,7],inclusive:!1},acc_descr:{rules:[4],inclusive:!1},acc_title:{rules:[2],inclusive:!1},callbackargs:{rules:[21,22],inclusive:!1},callbackname:{rules:[18,19,20],inclusive:!1},href:{rules:[15,16],inclusive:!1},click:{rules:[24,25],inclusive:!1},INITIAL:{rules:[0,1,3,5,8,9,10,11,12,13,14,17,23,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52],inclusive:!0}}};return m})();b.lexer=v;function k(){this.yy={}}return c(k,"Parser"),k.prototype=b,b.Parser=k,new k})();Nt.parser=Nt;var En=Nt;X.extend(Sn);X.extend(ln);X.extend(on);var ue={friday:5,saturday:6},J="",jt="",qt=void 0,Xt="",kt=[],yt=[],Ut=new Map,Zt=[],St=[],ht="",Gt="",Ce=["active","done","crit","milestone","vert"],Kt=[],gt=!1,Jt=!1,Qt="sunday",Mt="saturday",Vt=0,In=c(function(){Zt=[],St=[],ht="",Kt=[],wt=0,Rt=void 0,_t=void 0,B=[],J="",jt="",Gt="",qt=void 0,Xt="",kt=[],yt=[],gt=!1,Jt=!1,Vt=0,Ut=new Map,je(),Qt="sunday",Mt="saturday"},"clear"),An=c(function(t){jt=t},"setAxisFormat"),Fn=c(function(){return jt},"getAxisFormat"),Yn=c(function(t){qt=t},"setTickInterval"),Ln=c(function(){return qt},"getTickInterval"),$n=c(function(t){Xt=t},"setTodayMarker"),On=c(function(){return Xt},"getTodayMarker"),Wn=c(function(t){J=t},"setDateFormat"),Pn=c(function(){gt=!0},"enableInclusiveEndDates"),Nn=c(function(){return gt},"endDatesAreInclusive"),Vn=c(function(){Jt=!0},"enableTopAxis"),zn=c(function(){return Jt},"topAxisEnabled"),Rn=c(function(t){Gt=t},"setDisplayMode"),Hn=c(function(){return Gt},"getDisplayMode"),Bn=c(function(){return J},"getDateFormat"),jn=c(function(t){kt=t.toLowerCase().split(/[\s,]+/)},"setIncludes"),qn=c(function(){return kt},"getIncludes"),Xn=c(function(t){yt=t.toLowerCase().split(/[\s,]+/)},"setExcludes"),Un=c(function(){return yt},"getExcludes"),Zn=c(function(){return Ut},"getLinks"),Gn=c(function(t){ht=t,Zt.push(t)},"addSection"),Kn=c(function(){return Zt},"getSections"),Jn=c(function(){let t=de();const e=10;let i=0;for(;!t&&i<e;)t=de(),i++;return St=B,St},"getTasks"),Ee=c(function(t,e,i,s){const a=t.format(e.trim()),d=t.format("YYYY-MM-DD");return s.includes(a)||s.includes(d)?!1:i.includes("weekends")&&(t.isoWeekday()===ue[Mt]||t.isoWeekday()===ue[Mt]+1)||i.includes(t.format("dddd").toLowerCase())?!0:i.includes(a)||i.includes(d)},"isInvalidDate"),Qn=c(function(t){Qt=t},"setWeekday"),ti=c(function(){return Qt},"getWeekday"),ei=c(function(t){Mt=t},"setWeekend"),Ie=c(function(t,e,i,s){if(!i.length||t.manualEndTime)return;let a;t.startTime instanceof Date?a=X(t.startTime):a=X(t.startTime,e,!0),a=a.add(1,"d");let d;t.endTime instanceof Date?d=X(t.endTime):d=X(t.endTime,e,!0);const[g,D]=ni(a,d,e,i,s);t.endTime=g.toDate(),t.renderEndTime=D},"checkTaskDates"),ni=c(function(t,e,i,s,a){let d=!1,g=null;for(;t<=e;)d||(g=e.toDate()),d=Ee(t,i,s,a),d&&(e=e.add(1,"d")),t=t.add(1,"d");return[e,g]},"fixTaskDates"),zt=c(function(t,e,i){if(i=i.trim(),c(D=>{const L=D.trim();return L==="x"||L==="X"},"isTimestampFormat")(e)&&/^\d+$/.test(i))return new Date(Number(i));const d=/^after\s+(?<ids>[\d\w- ]+)/.exec(i);if(d!==null){let D=null;for(const S of d.groups.ids.split(" ")){let C=at(S);C!==void 0&&(!D||C.endTime>D.endTime)&&(D=C)}if(D)return D.endTime;const L=new Date;return L.setHours(0,0,0,0),L}let g=X(i,e.trim(),!0);if(g.isValid())return g.toDate();{st.debug("Invalid date:"+i),st.debug("With date format:"+e.trim());const D=new Date(i);if(D===void 0||isNaN(D.getTime())||D.getFullYear()<-1e4||D.getFullYear()>1e4)throw new Error("Invalid date:"+i);return D}},"getStartDate"),Ae=c(function(t){const e=/^(\d+(?:\.\d+)?)([Mdhmswy]|ms)$/.exec(t.trim());return e!==null?[Number.parseFloat(e[1]),e[2]]:[NaN,"ms"]},"parseDuration"),Fe=c(function(t,e,i,s=!1){i=i.trim();const d=/^until\s+(?<ids>[\d\w- ]+)/.exec(i);if(d!==null){let C=null;for(const M of d.groups.ids.split(" ")){let w=at(M);w!==void 0&&(!C||w.startTime<C.startTime)&&(C=w)}if(C)return C.startTime;const W=new Date;return W.setHours(0,0,0,0),W}let g=X(i,e.trim(),!0);if(g.isValid())return s&&(g=g.add(1,"d")),g.toDate();let D=X(t);const[L,S]=Ae(i);if(!Number.isNaN(L)){const C=D.add(L,S);C.isValid()&&(D=C)}return D.toDate()},"getEndDate"),wt=0,ft=c(function(t){return t===void 0?(wt=wt+1,"task"+wt):t},"parseId"),ii=c(function(t,e){let i;e.substr(0,1)===":"?i=e.substr(1,e.length):i=e;const s=i.split(","),a={};te(s,a,Ce);for(let g=0;g<s.length;g++)s[g]=s[g].trim();let d="";switch(s.length){case 1:a.id=ft(),a.startTime=t.endTime,d=s[0];break;case 2:a.id=ft(),a.startTime=zt(void 0,J,s[0]),d=s[1];break;case 3:a.id=ft(s[0]),a.startTime=zt(void 0,J,s[1]),d=s[2];break}return d&&(a.endTime=Fe(a.startTime,J,d,gt),a.manualEndTime=X(d,"YYYY-MM-DD",!0).isValid(),Ie(a,J,yt,kt)),a},"compileData"),ri=c(function(t,e){let i;e.substr(0,1)===":"?i=e.substr(1,e.length):i=e;const s=i.split(","),a={};te(s,a,Ce);for(let d=0;d<s.length;d++)s[d]=s[d].trim();switch(s.length){case 1:a.id=ft(),a.startTime={type:"prevTaskEnd",id:t},a.endTime={data:s[0]};break;case 2:a.id=ft(),a.startTime={type:"getStartDate",startData:s[0]},a.endTime={data:s[1]};break;case 3:a.id=ft(s[0]),a.startTime={type:"getStartDate",startData:s[1]},a.endTime={data:s[2]};break}return a},"parseData"),Rt,_t,B=[],Ye={},si=c(function(t,e){const i={section:ht,type:ht,processed:!1,manualEndTime:!1,renderEndTime:null,raw:{data:e},task:t,classes:[]},s=ri(_t,e);i.raw.startTime=s.startTime,i.raw.endTime=s.endTime,i.id=s.id,i.prevTaskId=_t,i.active=s.active,i.done=s.done,i.crit=s.crit,i.milestone=s.milestone,i.vert=s.vert,i.order=Vt,Vt++;const a=B.push(i);_t=i.id,Ye[i.id]=a-1},"addTask"),at=c(function(t){const e=Ye[t];return B[e]},"findTaskById"),ai=c(function(t,e){const i={section:ht,type:ht,description:t,task:t,classes:[]},s=ii(Rt,e);i.startTime=s.startTime,i.endTime=s.endTime,i.id=s.id,i.active=s.active,i.done=s.done,i.crit=s.crit,i.milestone=s.milestone,i.vert=s.vert,Rt=i,St.push(i)},"addTaskOrg"),de=c(function(){const t=c(function(i){const s=B[i];let a="";switch(B[i].raw.startTime.type){case"prevTaskEnd":{const d=at(s.prevTaskId);s.startTime=d.endTime;break}case"getStartDate":a=zt(void 0,J,B[i].raw.startTime.startData),a&&(B[i].startTime=a);break}return B[i].startTime&&(B[i].endTime=Fe(B[i].startTime,J,B[i].raw.endTime.data,gt),B[i].endTime&&(B[i].processed=!0,B[i].manualEndTime=X(B[i].raw.endTime.data,"YYYY-MM-DD",!0).isValid(),Ie(B[i],J,yt,kt))),B[i].processed},"compileTask");let e=!0;for(const[i,s]of B.entries())t(i),e=e&&s.processed;return e},"compileTasks"),oi=c(function(t,e){let i=e;ut().securityLevel!=="loose"&&(i=Be(e)),t.split(",").forEach(function(s){at(s)!==void 0&&($e(s,()=>{window.open(i,"_self")}),Ut.set(s,i))}),Le(t,"clickable")},"setLink"),Le=c(function(t,e){t.split(",").forEach(function(i){let s=at(i);s!==void 0&&s.classes.push(e)})},"setClass"),ci=c(function(t,e,i){if(ut().securityLevel!=="loose"||e===void 0)return;let s=[];if(typeof i=="string"){s=i.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);for(let d=0;d<s.length;d++){let g=s[d].trim();g.startsWith('"')&&g.endsWith('"')&&(g=g.substr(1,g.length-2)),s[d]=g}}s.length===0&&s.push(t),at(t)!==void 0&&$e(t,()=>{qe.runFunc(e,...s)})},"setClickFun"),$e=c(function(t,e){Kt.push(function(){const i=document.querySelector(`[id="${t}"]`);i!==null&&i.addEventListener("click",function(){e()})},function(){const i=document.querySelector(`[id="${t}-text"]`);i!==null&&i.addEventListener("click",function(){e()})})},"pushFun"),li=c(function(t,e,i){t.split(",").forEach(function(s){ci(s,e,i)}),Le(t,"clickable")},"setClickEvent"),ui=c(function(t){Kt.forEach(function(e){e(t)})},"bindFunctions"),di={getConfig:c(()=>ut().gantt,"getConfig"),clear:In,setDateFormat:Wn,getDateFormat:Bn,enableInclusiveEndDates:Pn,endDatesAreInclusive:Nn,enableTopAxis:Vn,topAxisEnabled:zn,setAxisFormat:An,getAxisFormat:Fn,setTickInterval:Yn,getTickInterval:Ln,setTodayMarker:$n,getTodayMarker:On,setAccTitle:ze,getAccTitle:Ve,setDiagramTitle:Ne,getDiagramTitle:Pe,setDisplayMode:Rn,getDisplayMode:Hn,setAccDescription:We,getAccDescription:Oe,addSection:Gn,getSections:Kn,getTasks:Jn,addTask:si,findTaskById:at,addTaskOrg:ai,setIncludes:jn,getIncludes:qn,setExcludes:Xn,getExcludes:Un,setClickEvent:li,setLink:oi,getLinks:Zn,bindFunctions:ui,parseDuration:Ae,isInvalidDate:Ee,setWeekday:Qn,getWeekday:ti,setWeekend:ei};function te(t,e,i){let s=!0;for(;s;)s=!1,i.forEach(function(a){const d="^\\s*"+a+"\\s*$",g=new RegExp(d);t[0].match(g)&&(e[a]=!0,t.shift(1),s=!0)})}c(te,"getTaskTags");X.extend(Cn);var fi=c(function(){st.debug("Something is calling, setConf, remove the call")},"setConf"),fe={monday:an,tuesday:sn,wednesday:rn,thursday:nn,friday:en,saturday:tn,sunday:Qe},hi=c((t,e)=>{let i=[...t].map(()=>-1/0),s=[...t].sort((d,g)=>d.startTime-g.startTime||d.order-g.order),a=0;for(const d of s)for(let g=0;g<i.length;g++)if(d.startTime>=i[g]){i[g]=d.endTime,d.order=g+e,g>a&&(a=g);break}return a},"getMaxIntersections"),nt,Ot=1e4,mi=c(function(t,e,i,s){const a=ut().gantt,d=ut().securityLevel;let g;d==="sandbox"&&(g=bt("#i"+e));const D=d==="sandbox"?bt(g.nodes()[0].contentDocument.body):bt("body"),L=d==="sandbox"?g.nodes()[0].contentDocument:document,S=L.getElementById(e);nt=S.parentElement.offsetWidth,nt===void 0&&(nt=1200),a.useWidth!==void 0&&(nt=a.useWidth);const C=s.db.getTasks();let W=[];for(const u of C)W.push(u.type);W=f(W);const M={};let w=2*a.topPadding;if(s.db.getDisplayMode()==="compact"||a.displayMode==="compact"){const u={};for(const v of C)u[v.section]===void 0?u[v.section]=[v]:u[v.section].push(v);let b=0;for(const v of Object.keys(u)){const k=hi(u[v],b)+1;b+=k,w+=k*(a.barHeight+a.barGap),M[v]=k}}else{w+=C.length*(a.barHeight+a.barGap);for(const u of W)M[u]=C.filter(b=>b.type===u).length}S.setAttribute("viewBox","0 0 "+nt+" "+w);const z=D.select(`[id="${e}"]`),h=Ze().domain([Ge(C,function(u){return u.startTime}),Ke(C,function(u){return u.endTime})]).rangeRound([0,nt-a.leftPadding-a.rightPadding]);function A(u,b){const v=u.startTime,k=b.startTime;let m=0;return v>k?m=1:v<k&&(m=-1),m}c(A,"taskCompare"),C.sort(A),F(C,nt,w),Re(z,w,nt,a.useMaxWidth),z.append("text").text(s.db.getDiagramTitle()).attr("x",nt/2).attr("y",a.titleTopMargin).attr("class","titleText");function F(u,b,v){const k=a.barHeight,m=k+a.barGap,o=a.topPadding,l=a.leftPadding,T=Je().domain([0,W.length]).range(["#00B9FA","#F95002"]).interpolate(yn);V(m,o,l,b,v,u,s.db.getExcludes(),s.db.getIncludes()),H(l,o,b,v),O(u,m,o,l,k,T,b),E(m,o),p(l,o,b,v)}c(F,"makeGantt");function O(u,b,v,k,m,o,l){u.sort((n,_)=>n.vert===_.vert?0:n.vert?1:-1);const y=[...new Set(u.map(n=>n.order))].map(n=>u.find(_=>_.order===n));z.append("g").selectAll("rect").data(y).enter().append("rect").attr("x",0).attr("y",function(n,_){return _=n.order,_*b+v-2}).attr("width",function(){return l-a.rightPadding/2}).attr("height",b).attr("class",function(n){for(const[_,N]of W.entries())if(n.type===N)return"section section"+_%a.numberSectionStyles;return"section section0"}).enter();const x=z.append("g").selectAll("rect").data(u).enter(),r=s.db.getLinks();if(x.append("rect").attr("id",function(n){return n.id}).attr("rx",3).attr("ry",3).attr("x",function(n){return n.milestone?h(n.startTime)+k+.5*(h(n.endTime)-h(n.startTime))-.5*m:h(n.startTime)+k}).attr("y",function(n,_){return _=n.order,n.vert?a.gridLineStartPadding:_*b+v}).attr("width",function(n){return n.milestone?m:n.vert?.08*m:h(n.renderEndTime||n.endTime)-h(n.startTime)}).attr("height",function(n){return n.vert?C.length*(a.barHeight+a.barGap)+a.barHeight*2:m}).attr("transform-origin",function(n,_){return _=n.order,(h(n.startTime)+k+.5*(h(n.endTime)-h(n.startTime))).toString()+"px "+(_*b+v+.5*m).toString()+"px"}).attr("class",function(n){const _="task";let N="";n.classes.length>0&&(N=n.classes.join(" "));let $=0;for(const[j,I]of W.entries())n.type===I&&($=j%a.numberSectionStyles);let Y="";return n.active?n.crit?Y+=" activeCrit":Y=" active":n.done?n.crit?Y=" doneCrit":Y=" done":n.crit&&(Y+=" crit"),Y.length===0&&(Y=" task"),n.milestone&&(Y=" milestone "+Y),n.vert&&(Y=" vert "+Y),Y+=$,Y+=" "+N,_+Y}),x.append("text").attr("id",function(n){return n.id+"-text"}).text(function(n){return n.task}).attr("font-size",a.fontSize).attr("x",function(n){let _=h(n.startTime),N=h(n.renderEndTime||n.endTime);if(n.milestone&&(_+=.5*(h(n.endTime)-h(n.startTime))-.5*m,N=_+m),n.vert)return h(n.startTime)+k;const $=this.getBBox().width;return $>N-_?N+$+1.5*a.leftPadding>l?_+k-5:N+k+5:(N-_)/2+_+k}).attr("y",function(n,_){return n.vert?a.gridLineStartPadding+C.length*(a.barHeight+a.barGap)+60:(_=n.order,_*b+a.barHeight/2+(a.fontSize/2-2)+v)}).attr("text-height",m).attr("class",function(n){const _=h(n.startTime);let N=h(n.endTime);n.milestone&&(N=_+m);const $=this.getBBox().width;let Y="";n.classes.length>0&&(Y=n.classes.join(" "));let j=0;for(const[U,tt]of W.entries())n.type===tt&&(j=U%a.numberSectionStyles);let I="";return n.active&&(n.crit?I="activeCritText"+j:I="activeText"+j),n.done?n.crit?I=I+" doneCritText"+j:I=I+" doneText"+j:n.crit&&(I=I+" critText"+j),n.milestone&&(I+=" milestoneText"),n.vert&&(I+=" vertText"),$>N-_?N+$+1.5*a.leftPadding>l?Y+" taskTextOutsideLeft taskTextOutside"+j+" "+I:Y+" taskTextOutsideRight taskTextOutside"+j+" "+I+" width-"+$:Y+" taskText taskText"+j+" "+I+" width-"+$}),ut().securityLevel==="sandbox"){let n;n=bt("#i"+e);const _=n.nodes()[0].contentDocument;x.filter(function(N){return r.has(N.id)}).each(function(N){var $=_.querySelector("#"+N.id),Y=_.querySelector("#"+N.id+"-text");const j=$.parentNode;var I=_.createElement("a");I.setAttribute("xlink:href",r.get(N.id)),I.setAttribute("target","_top"),j.appendChild(I),I.appendChild($),I.appendChild(Y)})}}c(O,"drawRects");function V(u,b,v,k,m,o,l,T){if(l.length===0&&T.length===0)return;let y,x;for(const{startTime:$,endTime:Y}of o)(y===void 0||$<y)&&(y=$),(x===void 0||Y>x)&&(x=Y);if(!y||!x)return;if(X(x).diff(X(y),"year")>5){st.warn("The difference between the min and max time is more than 5 years. This will cause performance issues. Skipping drawing exclude days.");return}const r=s.db.getDateFormat(),P=[];let n=null,_=X(y);for(;_.valueOf()<=x;)s.db.isInvalidDate(_,r,l,T)?n?n.end=_:n={start:_,end:_}:n&&(P.push(n),n=null),_=_.add(1,"d");z.append("g").selectAll("rect").data(P).enter().append("rect").attr("id",$=>"exclude-"+$.start.format("YYYY-MM-DD")).attr("x",$=>h($.start.startOf("day"))+v).attr("y",a.gridLineStartPadding).attr("width",$=>h($.end.endOf("day"))-h($.start.startOf("day"))).attr("height",m-b-a.gridLineStartPadding).attr("transform-origin",function($,Y){return(h($.start)+v+.5*(h($.end)-h($.start))).toString()+"px "+(Y*u+.5*m).toString()+"px"}).attr("class","exclude-range")}c(V,"drawExcludeDays");function R(u,b,v,k){if(v<=0||u>b)return 1/0;const m=b-u,o=X.duration({[k??"day"]:v}).asMilliseconds();return o<=0?1/0:Math.ceil(m/o)}c(R,"getEstimatedTickCount");function H(u,b,v,k){const m=s.db.getDateFormat(),o=s.db.getAxisFormat();let l;o?l=o:m==="D"?l="%d":l=a.axisFormat??"%Y-%m-%d";let T=_n(h).tickSize(-k+b+a.gridLineStartPadding).tickFormat(ne(l));const x=/^([1-9]\d*)(millisecond|second|minute|hour|day|week|month)$/.exec(s.db.getTickInterval()||a.tickInterval);if(x!==null){const r=parseInt(x[1],10);if(isNaN(r)||r<=0)st.warn(`Invalid tick interval value: "${x[1]}". Skipping custom tick interval.`);else{const P=x[2],n=s.db.getWeekday()||a.weekday,_=h.domain(),N=_[0],$=_[1],Y=R(N,$,r,P);if(Y>Ot)st.warn(`The tick interval "${r}${P}" would generate ${Y} ticks, which exceeds the maximum allowed (${Ot}). This may indicate an invalid date or time range. Skipping custom tick interval.`);else switch(P){case"millisecond":T.ticks(ce.every(r));break;case"second":T.ticks(oe.every(r));break;case"minute":T.ticks(ae.every(r));break;case"hour":T.ticks(se.every(r));break;case"day":T.ticks(re.every(r));break;case"week":T.ticks(fe[n].every(r));break;case"month":T.ticks(ie.every(r));break}}}if(z.append("g").attr("class","grid").attr("transform","translate("+u+", "+(k-50)+")").call(T).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10).attr("dy","1em"),s.db.topAxisEnabled()||a.topAxis){let r=wn(h).tickSize(-k+b+a.gridLineStartPadding).tickFormat(ne(l));if(x!==null){const P=parseInt(x[1],10);if(isNaN(P)||P<=0)st.warn(`Invalid tick interval value: "${x[1]}". Skipping custom tick interval.`);else{const n=x[2],_=s.db.getWeekday()||a.weekday,N=h.domain(),$=N[0],Y=N[1];if(R($,Y,P,n)<=Ot)switch(n){case"millisecond":r.ticks(ce.every(P));break;case"second":r.ticks(oe.every(P));break;case"minute":r.ticks(ae.every(P));break;case"hour":r.ticks(se.every(P));break;case"day":r.ticks(re.every(P));break;case"week":r.ticks(fe[_].every(P));break;case"month":r.ticks(ie.every(P));break}}}z.append("g").attr("class","grid").attr("transform","translate("+u+", "+b+")").call(r).selectAll("text").style("text-anchor","middle").attr("fill","#000").attr("stroke","none").attr("font-size",10)}}c(H,"makeGrid");function E(u,b){let v=0;const k=Object.keys(M).map(m=>[m,M[m]]);z.append("g").selectAll("text").data(k).enter().append(function(m){const o=m[0].split(He.lineBreakRegex),l=-(o.length-1)/2,T=L.createElementNS("http://www.w3.org/2000/svg","text");T.setAttribute("dy",l+"em");for(const[y,x]of o.entries()){const r=L.createElementNS("http://www.w3.org/2000/svg","tspan");r.setAttribute("alignment-baseline","central"),r.setAttribute("x","10"),y>0&&r.setAttribute("dy","1em"),r.textContent=x,T.appendChild(r)}return T}).attr("x",10).attr("y",function(m,o){if(o>0)for(let l=0;l<o;l++)return v+=k[o-1][1],m[1]*u/2+v*u+b;else return m[1]*u/2+b}).attr("font-size",a.sectionFontSize).attr("class",function(m){for(const[o,l]of W.entries())if(m[0]===l)return"sectionTitle sectionTitle"+o%a.numberSectionStyles;return"sectionTitle"})}c(E,"vertLabels");function p(u,b,v,k){const m=s.db.getTodayMarker();if(m==="off")return;const o=z.append("g").attr("class","today"),l=new Date,T=o.append("line");T.attr("x1",h(l)+u).attr("x2",h(l)+u).attr("y1",a.titleTopMargin).attr("y2",k-a.titleTopMargin).attr("class","today"),m!==""&&T.attr("style",m.replace(/,/g,";"))}c(p,"drawToday");function f(u){const b={},v=[];for(let k=0,m=u.length;k<m;++k)Object.prototype.hasOwnProperty.call(b,u[k])||(b[u[k]]=!0,v.push(u[k]));return v}c(f,"checkUnique")},"draw"),ki={setConf:fi,draw:mi},yi=c(t=>`
  .mermaid-main-font {
        font-family: ${t.fontFamily};
  }

  .exclude-range {
    fill: ${t.excludeBkgColor};
  }

  .section {
    stroke: none;
    opacity: 0.2;
  }

  .section0 {
    fill: ${t.sectionBkgColor};
  }

  .section2 {
    fill: ${t.sectionBkgColor2};
  }

  .section1,
  .section3 {
    fill: ${t.altSectionBkgColor};
    opacity: 0.2;
  }

  .sectionTitle0 {
    fill: ${t.titleColor};
  }

  .sectionTitle1 {
    fill: ${t.titleColor};
  }

  .sectionTitle2 {
    fill: ${t.titleColor};
  }

  .sectionTitle3 {
    fill: ${t.titleColor};
  }

  .sectionTitle {
    text-anchor: start;
    font-family: ${t.fontFamily};
  }


  /* Grid and axis */

  .grid .tick {
    stroke: ${t.gridColor};
    opacity: 0.8;
    shape-rendering: crispEdges;
  }

  .grid .tick text {
    font-family: ${t.fontFamily};
    fill: ${t.textColor};
  }

  .grid path {
    stroke-width: 0;
  }


  /* Today line */

  .today {
    fill: none;
    stroke: ${t.todayLineColor};
    stroke-width: 2px;
  }


  /* Task styling */

  /* Default task */

  .task {
    stroke-width: 2;
  }

  .taskText {
    text-anchor: middle;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideRight {
    fill: ${t.taskTextDarkColor};
    text-anchor: start;
    font-family: ${t.fontFamily};
  }

  .taskTextOutsideLeft {
    fill: ${t.taskTextDarkColor};
    text-anchor: end;
  }


  /* Special case clickable */

  .task.clickable {
    cursor: pointer;
  }

  .taskText.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideLeft.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }

  .taskTextOutsideRight.clickable {
    cursor: pointer;
    fill: ${t.taskTextClickableColor} !important;
    font-weight: bold;
  }


  /* Specific task settings for the sections*/

  .taskText0,
  .taskText1,
  .taskText2,
  .taskText3 {
    fill: ${t.taskTextColor};
  }

  .task0,
  .task1,
  .task2,
  .task3 {
    fill: ${t.taskBkgColor};
    stroke: ${t.taskBorderColor};
  }

  .taskTextOutside0,
  .taskTextOutside2
  {
    fill: ${t.taskTextOutsideColor};
  }

  .taskTextOutside1,
  .taskTextOutside3 {
    fill: ${t.taskTextOutsideColor};
  }


  /* Active task */

  .active0,
  .active1,
  .active2,
  .active3 {
    fill: ${t.activeTaskBkgColor};
    stroke: ${t.activeTaskBorderColor};
  }

  .activeText0,
  .activeText1,
  .activeText2,
  .activeText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Completed task */

  .done0,
  .done1,
  .done2,
  .done3 {
    stroke: ${t.doneTaskBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
  }

  .doneText0,
  .doneText1,
  .doneText2,
  .doneText3 {
    fill: ${t.taskTextDarkColor} !important;
  }


  /* Tasks on the critical line */

  .crit0,
  .crit1,
  .crit2,
  .crit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.critBkgColor};
    stroke-width: 2;
  }

  .activeCrit0,
  .activeCrit1,
  .activeCrit2,
  .activeCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.activeTaskBkgColor};
    stroke-width: 2;
  }

  .doneCrit0,
  .doneCrit1,
  .doneCrit2,
  .doneCrit3 {
    stroke: ${t.critBorderColor};
    fill: ${t.doneTaskBkgColor};
    stroke-width: 2;
    cursor: pointer;
    shape-rendering: crispEdges;
  }

  .milestone {
    transform: rotate(45deg) scale(0.8,0.8);
  }

  .milestoneText {
    font-style: italic;
  }
  .doneCritText0,
  .doneCritText1,
  .doneCritText2,
  .doneCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .vert {
    stroke: ${t.vertLineColor};
  }

  .vertText {
    font-size: 15px;
    text-anchor: middle;
    fill: ${t.vertLineColor} !important;
  }

  .activeCritText0,
  .activeCritText1,
  .activeCritText2,
  .activeCritText3 {
    fill: ${t.taskTextDarkColor} !important;
  }

  .titleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.titleColor||t.textColor};
    font-family: ${t.fontFamily};
  }
`,"getStyles"),gi=yi,bi={parser:En,db:di,renderer:ki,styles:gi};export{bi as diagram};
