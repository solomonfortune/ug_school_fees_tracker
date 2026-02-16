(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function Cw(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var f0={exports:{}},Uc={},p0={exports:{}},xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sa=Symbol.for("react.element"),Aw=Symbol.for("react.portal"),Rw=Symbol.for("react.fragment"),Pw=Symbol.for("react.strict_mode"),jw=Symbol.for("react.profiler"),Nw=Symbol.for("react.provider"),Dw=Symbol.for("react.context"),Vw=Symbol.for("react.forward_ref"),Lw=Symbol.for("react.suspense"),Ow=Symbol.for("react.memo"),Mw=Symbol.for("react.lazy"),Tm=Symbol.iterator;function zw(t){return t===null||typeof t!="object"?null:(t=Tm&&t[Tm]||t["@@iterator"],typeof t=="function"?t:null)}var m0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g0=Object.assign,y0={};function Di(t,e,n){this.props=t,this.context=e,this.refs=y0,this.updater=n||m0}Di.prototype.isReactComponent={};Di.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Di.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function v0(){}v0.prototype=Di.prototype;function Gh(t,e,n){this.props=t,this.context=e,this.refs=y0,this.updater=n||m0}var Kh=Gh.prototype=new v0;Kh.constructor=Gh;g0(Kh,Di.prototype);Kh.isPureReactComponent=!0;var Im=Array.isArray,x0=Object.prototype.hasOwnProperty,Yh={current:null},_0={key:!0,ref:!0,__self:!0,__source:!0};function w0(t,e,n){var r,s={},i=null,a=null;if(e!=null)for(r in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(i=""+e.key),e)x0.call(e,r)&&!_0.hasOwnProperty(r)&&(s[r]=e[r]);var c=arguments.length-2;if(c===1)s.children=n;else if(1<c){for(var u=Array(c),d=0;d<c;d++)u[d]=arguments[d+2];s.children=u}if(t&&t.defaultProps)for(r in c=t.defaultProps,c)s[r]===void 0&&(s[r]=c[r]);return{$$typeof:Sa,type:t,key:i,ref:a,props:s,_owner:Yh.current}}function Fw(t,e){return{$$typeof:Sa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Qh(t){return typeof t=="object"&&t!==null&&t.$$typeof===Sa}function Uw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var km=/\/+/g;function zu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Uw(""+t.key):e.toString(36)}function El(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(i){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Sa:case Aw:a=!0}}if(a)return a=t,s=s(a),t=r===""?"."+zu(a,0):r,Im(s)?(n="",t!=null&&(n=t.replace(km,"$&/")+"/"),El(s,e,n,"",function(d){return d})):s!=null&&(Qh(s)&&(s=Fw(s,n+(!s.key||a&&a.key===s.key?"":(""+s.key).replace(km,"$&/")+"/")+t)),e.push(s)),1;if(a=0,r=r===""?".":r+":",Im(t))for(var c=0;c<t.length;c++){i=t[c];var u=r+zu(i,c);a+=El(i,e,n,u,s)}else if(u=zw(t),typeof u=="function")for(t=u.call(t),c=0;!(i=t.next()).done;)i=i.value,u=r+zu(i,c++),a+=El(i,e,n,u,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Ja(t,e,n){if(t==null)return t;var r=[],s=0;return El(t,r,"","",function(i){return e.call(n,i,s++)}),r}function Bw(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Dt={current:null},bl={transition:null},Ww={ReactCurrentDispatcher:Dt,ReactCurrentBatchConfig:bl,ReactCurrentOwner:Yh};function S0(){throw Error("act(...) is not supported in production builds of React.")}xe.Children={map:Ja,forEach:function(t,e,n){Ja(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Ja(t,function(){e++}),e},toArray:function(t){return Ja(t,function(e){return e})||[]},only:function(t){if(!Qh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};xe.Component=Di;xe.Fragment=Rw;xe.Profiler=jw;xe.PureComponent=Gh;xe.StrictMode=Pw;xe.Suspense=Lw;xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ww;xe.act=S0;xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=g0({},t.props),s=t.key,i=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,a=Yh.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var c=t.type.defaultProps;for(u in e)x0.call(e,u)&&!_0.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&c!==void 0?c[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){c=Array(u);for(var d=0;d<u;d++)c[d]=arguments[d+2];r.children=c}return{$$typeof:Sa,type:t.type,key:s,ref:i,props:r,_owner:a}};xe.createContext=function(t){return t={$$typeof:Dw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Nw,_context:t},t.Consumer=t};xe.createElement=w0;xe.createFactory=function(t){var e=w0.bind(null,t);return e.type=t,e};xe.createRef=function(){return{current:null}};xe.forwardRef=function(t){return{$$typeof:Vw,render:t}};xe.isValidElement=Qh;xe.lazy=function(t){return{$$typeof:Mw,_payload:{_status:-1,_result:t},_init:Bw}};xe.memo=function(t,e){return{$$typeof:Ow,type:t,compare:e===void 0?null:e}};xe.startTransition=function(t){var e=bl.transition;bl.transition={};try{t()}finally{bl.transition=e}};xe.unstable_act=S0;xe.useCallback=function(t,e){return Dt.current.useCallback(t,e)};xe.useContext=function(t){return Dt.current.useContext(t)};xe.useDebugValue=function(){};xe.useDeferredValue=function(t){return Dt.current.useDeferredValue(t)};xe.useEffect=function(t,e){return Dt.current.useEffect(t,e)};xe.useId=function(){return Dt.current.useId()};xe.useImperativeHandle=function(t,e,n){return Dt.current.useImperativeHandle(t,e,n)};xe.useInsertionEffect=function(t,e){return Dt.current.useInsertionEffect(t,e)};xe.useLayoutEffect=function(t,e){return Dt.current.useLayoutEffect(t,e)};xe.useMemo=function(t,e){return Dt.current.useMemo(t,e)};xe.useReducer=function(t,e,n){return Dt.current.useReducer(t,e,n)};xe.useRef=function(t){return Dt.current.useRef(t)};xe.useState=function(t){return Dt.current.useState(t)};xe.useSyncExternalStore=function(t,e,n){return Dt.current.useSyncExternalStore(t,e,n)};xe.useTransition=function(){return Dt.current.useTransition()};xe.version="18.3.1";p0.exports=xe;var z=p0.exports;const $w=Cw(z);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hw=z,qw=Symbol.for("react.element"),Gw=Symbol.for("react.fragment"),Kw=Object.prototype.hasOwnProperty,Yw=Hw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qw={key:!0,ref:!0,__self:!0,__source:!0};function E0(t,e,n){var r,s={},i=null,a=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(a=e.ref);for(r in e)Kw.call(e,r)&&!Qw.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:qw,type:t,key:i,ref:a,props:s,_owner:Yw.current}}Uc.Fragment=Gw;Uc.jsx=E0;Uc.jsxs=E0;f0.exports=Uc;var o=f0.exports,Ed={},b0={exports:{}},Zt={},T0={exports:{}},I0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e($,F){var K=$.length;$.push(F);e:for(;0<K;){var ce=K-1>>>1,ge=$[ce];if(0<s(ge,F))$[ce]=F,$[K]=ge,K=ce;else break e}}function n($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var F=$[0],K=$.pop();if(K!==F){$[0]=K;e:for(var ce=0,ge=$.length,Re=ge>>>1;ce<Re;){var Ie=2*(ce+1)-1,et=$[Ie],ze=Ie+1,U=$[ze];if(0>s(et,K))ze<ge&&0>s(U,et)?($[ce]=U,$[ze]=K,ce=ze):($[ce]=et,$[Ie]=K,ce=Ie);else if(ze<ge&&0>s(U,K))$[ce]=U,$[ze]=K,ce=ze;else break e}}return F}function s($,F){var K=$.sortIndex-F.sortIndex;return K!==0?K:$.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var a=Date,c=a.now();t.unstable_now=function(){return a.now()-c}}var u=[],d=[],p=1,y=null,g=3,b=!1,A=!1,C=!1,V=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,S=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _($){for(var F=n(d);F!==null;){if(F.callback===null)r(d);else if(F.startTime<=$)r(d),F.sortIndex=F.expirationTime,e(u,F);else break;F=n(d)}}function j($){if(C=!1,_($),!A)if(n(u)!==null)A=!0,Q(L);else{var F=n(d);F!==null&&ae(j,F.startTime-$)}}function L($,F){A=!1,C&&(C=!1,v(m),m=-1),b=!0;var K=g;try{for(_(F),y=n(u);y!==null&&(!(y.expirationTime>F)||$&&!k());){var ce=y.callback;if(typeof ce=="function"){y.callback=null,g=y.priorityLevel;var ge=ce(y.expirationTime<=F);F=t.unstable_now(),typeof ge=="function"?y.callback=ge:y===n(u)&&r(u),_(F)}else r(u);y=n(u)}if(y!==null)var Re=!0;else{var Ie=n(d);Ie!==null&&ae(j,Ie.startTime-F),Re=!1}return Re}finally{y=null,g=K,b=!1}}var P=!1,x=null,m=-1,E=5,I=-1;function k(){return!(t.unstable_now()-I<E)}function R(){if(x!==null){var $=t.unstable_now();I=$;var F=!0;try{F=x(!0,$)}finally{F?T():(P=!1,x=null)}}else P=!1}var T;if(typeof S=="function")T=function(){S(R)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,fe=le.port2;le.port1.onmessage=R,T=function(){fe.postMessage(null)}}else T=function(){V(R,0)};function Q($){x=$,P||(P=!0,T())}function ae($,F){m=V(function(){$(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function($){$.callback=null},t.unstable_continueExecution=function(){A||b||(A=!0,Q(L))},t.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<$?Math.floor(1e3/$):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function($){switch(g){case 1:case 2:case 3:var F=3;break;default:F=g}var K=g;g=F;try{return $()}finally{g=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function($,F){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var K=g;g=$;try{return F()}finally{g=K}},t.unstable_scheduleCallback=function($,F,K){var ce=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?ce+K:ce):K=ce,$){case 1:var ge=-1;break;case 2:ge=250;break;case 5:ge=1073741823;break;case 4:ge=1e4;break;default:ge=5e3}return ge=K+ge,$={id:p++,callback:F,priorityLevel:$,startTime:K,expirationTime:ge,sortIndex:-1},K>ce?($.sortIndex=K,e(d,$),n(u)===null&&$===n(d)&&(C?(v(m),m=-1):C=!0,ae(j,K-ce))):($.sortIndex=ge,e(u,$),A||b||(A=!0,Q(L))),$},t.unstable_shouldYield=k,t.unstable_wrapCallback=function($){var F=g;return function(){var K=g;g=F;try{return $.apply(this,arguments)}finally{g=K}}}})(I0);T0.exports=I0;var Xw=T0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jw=z,Xt=Xw;function H(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var k0=new Set,Ho={};function Ns(t,e){yi(t,e),yi(t+"Capture",e)}function yi(t,e){for(Ho[t]=e,t=0;t<e.length;t++)k0.add(e[t])}var Xn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),bd=Object.prototype.hasOwnProperty,Zw=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Cm={},Am={};function e2(t){return bd.call(Am,t)?!0:bd.call(Cm,t)?!1:Zw.test(t)?Am[t]=!0:(Cm[t]=!0,!1)}function t2(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function n2(t,e,n,r){if(e===null||typeof e>"u"||t2(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vt(t,e,n,r,s,i,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=a}var yt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){yt[t]=new Vt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];yt[e]=new Vt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){yt[t]=new Vt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){yt[t]=new Vt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){yt[t]=new Vt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){yt[t]=new Vt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){yt[t]=new Vt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){yt[t]=new Vt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){yt[t]=new Vt(t,5,!1,t.toLowerCase(),null,!1,!1)});var Xh=/[\-:]([a-z])/g;function Jh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Xh,Jh);yt[e]=new Vt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Xh,Jh);yt[e]=new Vt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Xh,Jh);yt[e]=new Vt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){yt[t]=new Vt(t,1,!1,t.toLowerCase(),null,!1,!1)});yt.xlinkHref=new Vt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){yt[t]=new Vt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Zh(t,e,n,r){var s=yt.hasOwnProperty(e)?yt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(n2(e,n,s,r)&&(n=null),r||s===null?e2(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var ir=Jw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Za=Symbol.for("react.element"),qs=Symbol.for("react.portal"),Gs=Symbol.for("react.fragment"),ef=Symbol.for("react.strict_mode"),Td=Symbol.for("react.profiler"),C0=Symbol.for("react.provider"),A0=Symbol.for("react.context"),tf=Symbol.for("react.forward_ref"),Id=Symbol.for("react.suspense"),kd=Symbol.for("react.suspense_list"),nf=Symbol.for("react.memo"),vr=Symbol.for("react.lazy"),R0=Symbol.for("react.offscreen"),Rm=Symbol.iterator;function ao(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var We=Object.assign,Fu;function yo(t){if(Fu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Fu=e&&e[1]||""}return`
`+Fu+t}var Uu=!1;function Bu(t,e){if(!t||Uu)return"";Uu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),a=s.length-1,c=i.length-1;1<=a&&0<=c&&s[a]!==i[c];)c--;for(;1<=a&&0<=c;a--,c--)if(s[a]!==i[c]){if(a!==1||c!==1)do if(a--,c--,0>c||s[a]!==i[c]){var u=`
`+s[a].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=a&&0<=c);break}}}finally{Uu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?yo(t):""}function r2(t){switch(t.tag){case 5:return yo(t.type);case 16:return yo("Lazy");case 13:return yo("Suspense");case 19:return yo("SuspenseList");case 0:case 2:case 15:return t=Bu(t.type,!1),t;case 11:return t=Bu(t.type.render,!1),t;case 1:return t=Bu(t.type,!0),t;default:return""}}function Cd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Gs:return"Fragment";case qs:return"Portal";case Td:return"Profiler";case ef:return"StrictMode";case Id:return"Suspense";case kd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case A0:return(t.displayName||"Context")+".Consumer";case C0:return(t._context.displayName||"Context")+".Provider";case tf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nf:return e=t.displayName||null,e!==null?e:Cd(t.type)||"Memo";case vr:e=t._payload,t=t._init;try{return Cd(t(e))}catch{}}return null}function s2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Cd(e);case 8:return e===ef?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function P0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function i2(t){var e=P0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function el(t){t._valueTracker||(t._valueTracker=i2(t))}function j0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=P0(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Hl(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Ad(t,e){var n=e.checked;return We({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Pm(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Br(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function N0(t,e){e=e.checked,e!=null&&Zh(t,"checked",e,!1)}function Rd(t,e){N0(t,e);var n=Br(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Pd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Pd(t,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function jm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Pd(t,e,n){(e!=="number"||Hl(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var vo=Array.isArray;function ii(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Br(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function jd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(H(91));return We({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Nm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(H(92));if(vo(n)){if(1<n.length)throw Error(H(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Br(n)}}function D0(t,e){var n=Br(e.value),r=Br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Dm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function V0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Nd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?V0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var tl,L0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(tl=tl||document.createElement("div"),tl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=tl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function qo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Co={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},o2=["Webkit","ms","Moz","O"];Object.keys(Co).forEach(function(t){o2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Co[e]=Co[t]})});function O0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Co.hasOwnProperty(t)&&Co[t]?(""+e).trim():e+"px"}function M0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=O0(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var a2=We({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Dd(t,e){if(e){if(a2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(H(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(H(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(H(61))}if(e.style!=null&&typeof e.style!="object")throw Error(H(62))}}function Vd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ld=null;function rf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Od=null,oi=null,ai=null;function Vm(t){if(t=Ta(t)){if(typeof Od!="function")throw Error(H(280));var e=t.stateNode;e&&(e=qc(e),Od(t.stateNode,t.type,e))}}function z0(t){oi?ai?ai.push(t):ai=[t]:oi=t}function F0(){if(oi){var t=oi,e=ai;if(ai=oi=null,Vm(t),e)for(t=0;t<e.length;t++)Vm(e[t])}}function U0(t,e){return t(e)}function B0(){}var Wu=!1;function W0(t,e,n){if(Wu)return t(e,n);Wu=!0;try{return U0(t,e,n)}finally{Wu=!1,(oi!==null||ai!==null)&&(B0(),F0())}}function Go(t,e){var n=t.stateNode;if(n===null)return null;var r=qc(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(H(231,e,typeof n));return n}var Md=!1;if(Xn)try{var lo={};Object.defineProperty(lo,"passive",{get:function(){Md=!0}}),window.addEventListener("test",lo,lo),window.removeEventListener("test",lo,lo)}catch{Md=!1}function l2(t,e,n,r,s,i,a,c,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(p){this.onError(p)}}var Ao=!1,ql=null,Gl=!1,zd=null,c2={onError:function(t){Ao=!0,ql=t}};function u2(t,e,n,r,s,i,a,c,u){Ao=!1,ql=null,l2.apply(c2,arguments)}function d2(t,e,n,r,s,i,a,c,u){if(u2.apply(this,arguments),Ao){if(Ao){var d=ql;Ao=!1,ql=null}else throw Error(H(198));Gl||(Gl=!0,zd=d)}}function Ds(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function $0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Lm(t){if(Ds(t)!==t)throw Error(H(188))}function h2(t){var e=t.alternate;if(!e){if(e=Ds(t),e===null)throw Error(H(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return Lm(s),t;if(i===r)return Lm(s),e;i=i.sibling}throw Error(H(188))}if(n.return!==r.return)n=s,r=i;else{for(var a=!1,c=s.child;c;){if(c===n){a=!0,n=s,r=i;break}if(c===r){a=!0,r=s,n=i;break}c=c.sibling}if(!a){for(c=i.child;c;){if(c===n){a=!0,n=i,r=s;break}if(c===r){a=!0,r=i,n=s;break}c=c.sibling}if(!a)throw Error(H(189))}}if(n.alternate!==r)throw Error(H(190))}if(n.tag!==3)throw Error(H(188));return n.stateNode.current===n?t:e}function H0(t){return t=h2(t),t!==null?q0(t):null}function q0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=q0(t);if(e!==null)return e;t=t.sibling}return null}var G0=Xt.unstable_scheduleCallback,Om=Xt.unstable_cancelCallback,f2=Xt.unstable_shouldYield,p2=Xt.unstable_requestPaint,Ye=Xt.unstable_now,m2=Xt.unstable_getCurrentPriorityLevel,sf=Xt.unstable_ImmediatePriority,K0=Xt.unstable_UserBlockingPriority,Kl=Xt.unstable_NormalPriority,g2=Xt.unstable_LowPriority,Y0=Xt.unstable_IdlePriority,Bc=null,Nn=null;function y2(t){if(Nn&&typeof Nn.onCommitFiberRoot=="function")try{Nn.onCommitFiberRoot(Bc,t,void 0,(t.current.flags&128)===128)}catch{}}var vn=Math.clz32?Math.clz32:_2,v2=Math.log,x2=Math.LN2;function _2(t){return t>>>=0,t===0?32:31-(v2(t)/x2|0)|0}var nl=64,rl=4194304;function xo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Yl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,a=n&268435455;if(a!==0){var c=a&~s;c!==0?r=xo(c):(i&=a,i!==0&&(r=xo(i)))}else a=n&~s,a!==0?r=xo(a):i!==0&&(r=xo(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-vn(e),s=1<<n,r|=t[n],e&=~s;return r}function w2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function S2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var a=31-vn(i),c=1<<a,u=s[a];u===-1?(!(c&n)||c&r)&&(s[a]=w2(c,e)):u<=e&&(t.expiredLanes|=c),i&=~c}}function Fd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Q0(){var t=nl;return nl<<=1,!(nl&4194240)&&(nl=64),t}function $u(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ea(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-vn(e),t[e]=n}function E2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-vn(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function of(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-vn(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Ae=0;function X0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var J0,af,Z0,ev,tv,Ud=!1,sl=[],Ar=null,Rr=null,Pr=null,Ko=new Map,Yo=new Map,_r=[],b2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Mm(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Rr=null;break;case"mouseover":case"mouseout":Pr=null;break;case"pointerover":case"pointerout":Ko.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yo.delete(e.pointerId)}}function co(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Ta(e),e!==null&&af(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function T2(t,e,n,r,s){switch(e){case"focusin":return Ar=co(Ar,t,e,n,r,s),!0;case"dragenter":return Rr=co(Rr,t,e,n,r,s),!0;case"mouseover":return Pr=co(Pr,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Ko.set(i,co(Ko.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Yo.set(i,co(Yo.get(i)||null,t,e,n,r,s)),!0}return!1}function nv(t){var e=fs(t.target);if(e!==null){var n=Ds(e);if(n!==null){if(e=n.tag,e===13){if(e=$0(n),e!==null){t.blockedOn=e,tv(t.priority,function(){Z0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Bd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Ld=r,n.target.dispatchEvent(r),Ld=null}else return e=Ta(n),e!==null&&af(e),t.blockedOn=n,!1;e.shift()}return!0}function zm(t,e,n){Tl(t)&&n.delete(e)}function I2(){Ud=!1,Ar!==null&&Tl(Ar)&&(Ar=null),Rr!==null&&Tl(Rr)&&(Rr=null),Pr!==null&&Tl(Pr)&&(Pr=null),Ko.forEach(zm),Yo.forEach(zm)}function uo(t,e){t.blockedOn===e&&(t.blockedOn=null,Ud||(Ud=!0,Xt.unstable_scheduleCallback(Xt.unstable_NormalPriority,I2)))}function Qo(t){function e(s){return uo(s,t)}if(0<sl.length){uo(sl[0],t);for(var n=1;n<sl.length;n++){var r=sl[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Ar!==null&&uo(Ar,t),Rr!==null&&uo(Rr,t),Pr!==null&&uo(Pr,t),Ko.forEach(e),Yo.forEach(e),n=0;n<_r.length;n++)r=_r[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)nv(n),n.blockedOn===null&&_r.shift()}var li=ir.ReactCurrentBatchConfig,Ql=!0;function k2(t,e,n,r){var s=Ae,i=li.transition;li.transition=null;try{Ae=1,lf(t,e,n,r)}finally{Ae=s,li.transition=i}}function C2(t,e,n,r){var s=Ae,i=li.transition;li.transition=null;try{Ae=4,lf(t,e,n,r)}finally{Ae=s,li.transition=i}}function lf(t,e,n,r){if(Ql){var s=Bd(t,e,n,r);if(s===null)ed(t,e,r,Xl,n),Mm(t,r);else if(T2(s,t,e,n,r))r.stopPropagation();else if(Mm(t,r),e&4&&-1<b2.indexOf(t)){for(;s!==null;){var i=Ta(s);if(i!==null&&J0(i),i=Bd(t,e,n,r),i===null&&ed(t,e,r,Xl,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else ed(t,e,r,null,n)}}var Xl=null;function Bd(t,e,n,r){if(Xl=null,t=rf(r),t=fs(t),t!==null)if(e=Ds(t),e===null)t=null;else if(n=e.tag,n===13){if(t=$0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Xl=t,null}function rv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(m2()){case sf:return 1;case K0:return 4;case Kl:case g2:return 16;case Y0:return 536870912;default:return 16}default:return 16}}var Ir=null,cf=null,Il=null;function sv(){if(Il)return Il;var t,e=cf,n=e.length,r,s="value"in Ir?Ir.value:Ir.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var a=n-t;for(r=1;r<=a&&e[n-r]===s[i-r];r++);return Il=s.slice(t,1<r?1-r:void 0)}function kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function il(){return!0}function Fm(){return!1}function en(t){function e(n,r,s,i,a){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?il:Fm,this.isPropagationStopped=Fm,this}return We(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=il)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=il)},persist:function(){},isPersistent:il}),e}var Vi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},uf=en(Vi),ba=We({},Vi,{view:0,detail:0}),A2=en(ba),Hu,qu,ho,Wc=We({},ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:df,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ho&&(ho&&t.type==="mousemove"?(Hu=t.screenX-ho.screenX,qu=t.screenY-ho.screenY):qu=Hu=0,ho=t),Hu)},movementY:function(t){return"movementY"in t?t.movementY:qu}}),Um=en(Wc),R2=We({},Wc,{dataTransfer:0}),P2=en(R2),j2=We({},ba,{relatedTarget:0}),Gu=en(j2),N2=We({},Vi,{animationName:0,elapsedTime:0,pseudoElement:0}),D2=en(N2),V2=We({},Vi,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),L2=en(V2),O2=We({},Vi,{data:0}),Bm=en(O2),M2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},z2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function U2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=F2[t])?!!e[t]:!1}function df(){return U2}var B2=We({},ba,{key:function(t){if(t.key){var e=M2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?z2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:df,charCode:function(t){return t.type==="keypress"?kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),W2=en(B2),$2=We({},Wc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wm=en($2),H2=We({},ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:df}),q2=en(H2),G2=We({},Vi,{propertyName:0,elapsedTime:0,pseudoElement:0}),K2=en(G2),Y2=We({},Wc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Q2=en(Y2),X2=[9,13,27,32],hf=Xn&&"CompositionEvent"in window,Ro=null;Xn&&"documentMode"in document&&(Ro=document.documentMode);var J2=Xn&&"TextEvent"in window&&!Ro,iv=Xn&&(!hf||Ro&&8<Ro&&11>=Ro),$m=" ",Hm=!1;function ov(t,e){switch(t){case"keyup":return X2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function av(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ks=!1;function Z2(t,e){switch(t){case"compositionend":return av(e);case"keypress":return e.which!==32?null:(Hm=!0,$m);case"textInput":return t=e.data,t===$m&&Hm?null:t;default:return null}}function eS(t,e){if(Ks)return t==="compositionend"||!hf&&ov(t,e)?(t=sv(),Il=cf=Ir=null,Ks=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return iv&&e.locale!=="ko"?null:e.data;default:return null}}var tS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!tS[t.type]:e==="textarea"}function lv(t,e,n,r){z0(r),e=Jl(e,"onChange"),0<e.length&&(n=new uf("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Po=null,Xo=null;function nS(t){xv(t,0)}function $c(t){var e=Xs(t);if(j0(e))return t}function rS(t,e){if(t==="change")return e}var cv=!1;if(Xn){var Ku;if(Xn){var Yu="oninput"in document;if(!Yu){var Gm=document.createElement("div");Gm.setAttribute("oninput","return;"),Yu=typeof Gm.oninput=="function"}Ku=Yu}else Ku=!1;cv=Ku&&(!document.documentMode||9<document.documentMode)}function Km(){Po&&(Po.detachEvent("onpropertychange",uv),Xo=Po=null)}function uv(t){if(t.propertyName==="value"&&$c(Xo)){var e=[];lv(e,Xo,t,rf(t)),W0(nS,e)}}function sS(t,e,n){t==="focusin"?(Km(),Po=e,Xo=n,Po.attachEvent("onpropertychange",uv)):t==="focusout"&&Km()}function iS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return $c(Xo)}function oS(t,e){if(t==="click")return $c(e)}function aS(t,e){if(t==="input"||t==="change")return $c(e)}function lS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var En=typeof Object.is=="function"?Object.is:lS;function Jo(t,e){if(En(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!bd.call(e,s)||!En(t[s],e[s]))return!1}return!0}function Ym(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Qm(t,e){var n=Ym(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ym(n)}}function dv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?dv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function hv(){for(var t=window,e=Hl();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Hl(t.document)}return e}function ff(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function cS(t){var e=hv(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&dv(n.ownerDocument.documentElement,n)){if(r!==null&&ff(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Qm(n,i);var a=Qm(n,r);s&&a&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var uS=Xn&&"documentMode"in document&&11>=document.documentMode,Ys=null,Wd=null,jo=null,$d=!1;function Xm(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$d||Ys==null||Ys!==Hl(r)||(r=Ys,"selectionStart"in r&&ff(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jo&&Jo(jo,r)||(jo=r,r=Jl(Wd,"onSelect"),0<r.length&&(e=new uf("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Ys)))}function ol(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qs={animationend:ol("Animation","AnimationEnd"),animationiteration:ol("Animation","AnimationIteration"),animationstart:ol("Animation","AnimationStart"),transitionend:ol("Transition","TransitionEnd")},Qu={},fv={};Xn&&(fv=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function Hc(t){if(Qu[t])return Qu[t];if(!Qs[t])return t;var e=Qs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in fv)return Qu[t]=e[n];return t}var pv=Hc("animationend"),mv=Hc("animationiteration"),gv=Hc("animationstart"),yv=Hc("transitionend"),vv=new Map,Jm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(t,e){vv.set(t,e),Ns(e,[t])}for(var Xu=0;Xu<Jm.length;Xu++){var Ju=Jm[Xu],dS=Ju.toLowerCase(),hS=Ju[0].toUpperCase()+Ju.slice(1);Jr(dS,"on"+hS)}Jr(pv,"onAnimationEnd");Jr(mv,"onAnimationIteration");Jr(gv,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(yv,"onTransitionEnd");yi("onMouseEnter",["mouseout","mouseover"]);yi("onMouseLeave",["mouseout","mouseover"]);yi("onPointerEnter",["pointerout","pointerover"]);yi("onPointerLeave",["pointerout","pointerover"]);Ns("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ns("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ns("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ns("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fS=new Set("cancel close invalid load scroll toggle".split(" ").concat(_o));function Zm(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,d2(r,e,void 0,t),t.currentTarget=null}function xv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var a=r.length-1;0<=a;a--){var c=r[a],u=c.instance,d=c.currentTarget;if(c=c.listener,u!==i&&s.isPropagationStopped())break e;Zm(s,c,d),i=u}else for(a=0;a<r.length;a++){if(c=r[a],u=c.instance,d=c.currentTarget,c=c.listener,u!==i&&s.isPropagationStopped())break e;Zm(s,c,d),i=u}}}if(Gl)throw t=zd,Gl=!1,zd=null,t}function Ve(t,e){var n=e[Yd];n===void 0&&(n=e[Yd]=new Set);var r=t+"__bubble";n.has(r)||(_v(e,t,2,!1),n.add(r))}function Zu(t,e,n){var r=0;e&&(r|=4),_v(n,t,r,e)}var al="_reactListening"+Math.random().toString(36).slice(2);function Zo(t){if(!t[al]){t[al]=!0,k0.forEach(function(n){n!=="selectionchange"&&(fS.has(n)||Zu(n,!1,t),Zu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[al]||(e[al]=!0,Zu("selectionchange",!1,e))}}function _v(t,e,n,r){switch(rv(e)){case 1:var s=k2;break;case 4:s=C2;break;default:s=lf}n=s.bind(null,e,n,t),s=void 0,!Md||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function ed(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var c=r.stateNode.containerInfo;if(c===s||c.nodeType===8&&c.parentNode===s)break;if(a===4)for(a=r.return;a!==null;){var u=a.tag;if((u===3||u===4)&&(u=a.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;a=a.return}for(;c!==null;){if(a=fs(c),a===null)return;if(u=a.tag,u===5||u===6){r=i=a;continue e}c=c.parentNode}}r=r.return}W0(function(){var d=i,p=rf(n),y=[];e:{var g=vv.get(t);if(g!==void 0){var b=uf,A=t;switch(t){case"keypress":if(kl(n)===0)break e;case"keydown":case"keyup":b=W2;break;case"focusin":A="focus",b=Gu;break;case"focusout":A="blur",b=Gu;break;case"beforeblur":case"afterblur":b=Gu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=P2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=q2;break;case pv:case mv:case gv:b=D2;break;case yv:b=K2;break;case"scroll":b=A2;break;case"wheel":b=Q2;break;case"copy":case"cut":case"paste":b=L2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=Wm}var C=(e&4)!==0,V=!C&&t==="scroll",v=C?g!==null?g+"Capture":null:g;C=[];for(var S=d,_;S!==null;){_=S;var j=_.stateNode;if(_.tag===5&&j!==null&&(_=j,v!==null&&(j=Go(S,v),j!=null&&C.push(ea(S,j,_)))),V)break;S=S.return}0<C.length&&(g=new b(g,A,null,n,p),y.push({event:g,listeners:C}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",b=t==="mouseout"||t==="pointerout",g&&n!==Ld&&(A=n.relatedTarget||n.fromElement)&&(fs(A)||A[Jn]))break e;if((b||g)&&(g=p.window===p?p:(g=p.ownerDocument)?g.defaultView||g.parentWindow:window,b?(A=n.relatedTarget||n.toElement,b=d,A=A?fs(A):null,A!==null&&(V=Ds(A),A!==V||A.tag!==5&&A.tag!==6)&&(A=null)):(b=null,A=d),b!==A)){if(C=Um,j="onMouseLeave",v="onMouseEnter",S="mouse",(t==="pointerout"||t==="pointerover")&&(C=Wm,j="onPointerLeave",v="onPointerEnter",S="pointer"),V=b==null?g:Xs(b),_=A==null?g:Xs(A),g=new C(j,S+"leave",b,n,p),g.target=V,g.relatedTarget=_,j=null,fs(p)===d&&(C=new C(v,S+"enter",A,n,p),C.target=_,C.relatedTarget=V,j=C),V=j,b&&A)t:{for(C=b,v=A,S=0,_=C;_;_=Fs(_))S++;for(_=0,j=v;j;j=Fs(j))_++;for(;0<S-_;)C=Fs(C),S--;for(;0<_-S;)v=Fs(v),_--;for(;S--;){if(C===v||v!==null&&C===v.alternate)break t;C=Fs(C),v=Fs(v)}C=null}else C=null;b!==null&&eg(y,g,b,C,!1),A!==null&&V!==null&&eg(y,V,A,C,!0)}}e:{if(g=d?Xs(d):window,b=g.nodeName&&g.nodeName.toLowerCase(),b==="select"||b==="input"&&g.type==="file")var L=rS;else if(qm(g))if(cv)L=aS;else{L=iS;var P=sS}else(b=g.nodeName)&&b.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(L=oS);if(L&&(L=L(t,d))){lv(y,L,n,p);break e}P&&P(t,g,d),t==="focusout"&&(P=g._wrapperState)&&P.controlled&&g.type==="number"&&Pd(g,"number",g.value)}switch(P=d?Xs(d):window,t){case"focusin":(qm(P)||P.contentEditable==="true")&&(Ys=P,Wd=d,jo=null);break;case"focusout":jo=Wd=Ys=null;break;case"mousedown":$d=!0;break;case"contextmenu":case"mouseup":case"dragend":$d=!1,Xm(y,n,p);break;case"selectionchange":if(uS)break;case"keydown":case"keyup":Xm(y,n,p)}var x;if(hf)e:{switch(t){case"compositionstart":var m="onCompositionStart";break e;case"compositionend":m="onCompositionEnd";break e;case"compositionupdate":m="onCompositionUpdate";break e}m=void 0}else Ks?ov(t,n)&&(m="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(m="onCompositionStart");m&&(iv&&n.locale!=="ko"&&(Ks||m!=="onCompositionStart"?m==="onCompositionEnd"&&Ks&&(x=sv()):(Ir=p,cf="value"in Ir?Ir.value:Ir.textContent,Ks=!0)),P=Jl(d,m),0<P.length&&(m=new Bm(m,t,null,n,p),y.push({event:m,listeners:P}),x?m.data=x:(x=av(n),x!==null&&(m.data=x)))),(x=J2?Z2(t,n):eS(t,n))&&(d=Jl(d,"onBeforeInput"),0<d.length&&(p=new Bm("onBeforeInput","beforeinput",null,n,p),y.push({event:p,listeners:d}),p.data=x))}xv(y,e)})}function ea(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Jl(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Go(t,n),i!=null&&r.unshift(ea(t,i,s)),i=Go(t,e),i!=null&&r.push(ea(t,i,s))),t=t.return}return r}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function eg(t,e,n,r,s){for(var i=e._reactName,a=[];n!==null&&n!==r;){var c=n,u=c.alternate,d=c.stateNode;if(u!==null&&u===r)break;c.tag===5&&d!==null&&(c=d,s?(u=Go(n,i),u!=null&&a.unshift(ea(n,u,c))):s||(u=Go(n,i),u!=null&&a.push(ea(n,u,c)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var pS=/\r\n?/g,mS=/\u0000|\uFFFD/g;function tg(t){return(typeof t=="string"?t:""+t).replace(pS,`
`).replace(mS,"")}function ll(t,e,n){if(e=tg(e),tg(t)!==e&&n)throw Error(H(425))}function Zl(){}var Hd=null,qd=null;function Gd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Kd=typeof setTimeout=="function"?setTimeout:void 0,gS=typeof clearTimeout=="function"?clearTimeout:void 0,ng=typeof Promise=="function"?Promise:void 0,yS=typeof queueMicrotask=="function"?queueMicrotask:typeof ng<"u"?function(t){return ng.resolve(null).then(t).catch(vS)}:Kd;function vS(t){setTimeout(function(){throw t})}function td(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Qo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Qo(e)}function jr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function rg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Li=Math.random().toString(36).slice(2),Pn="__reactFiber$"+Li,ta="__reactProps$"+Li,Jn="__reactContainer$"+Li,Yd="__reactEvents$"+Li,xS="__reactListeners$"+Li,_S="__reactHandles$"+Li;function fs(t){var e=t[Pn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Jn]||n[Pn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=rg(t);t!==null;){if(n=t[Pn])return n;t=rg(t)}return e}t=n,n=t.parentNode}return null}function Ta(t){return t=t[Pn]||t[Jn],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Xs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(H(33))}function qc(t){return t[ta]||null}var Qd=[],Js=-1;function Zr(t){return{current:t}}function Oe(t){0>Js||(t.current=Qd[Js],Qd[Js]=null,Js--)}function Ne(t,e){Js++,Qd[Js]=t.current,t.current=e}var Wr={},Tt=Zr(Wr),Ut=Zr(!1),ws=Wr;function vi(t,e){var n=t.type.contextTypes;if(!n)return Wr;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Bt(t){return t=t.childContextTypes,t!=null}function ec(){Oe(Ut),Oe(Tt)}function sg(t,e,n){if(Tt.current!==Wr)throw Error(H(168));Ne(Tt,e),Ne(Ut,n)}function wv(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(H(108,s2(t)||"Unknown",s));return We({},n,r)}function tc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,ws=Tt.current,Ne(Tt,t),Ne(Ut,Ut.current),!0}function ig(t,e,n){var r=t.stateNode;if(!r)throw Error(H(169));n?(t=wv(t,e,ws),r.__reactInternalMemoizedMergedChildContext=t,Oe(Ut),Oe(Tt),Ne(Tt,t)):Oe(Ut),Ne(Ut,n)}var $n=null,Gc=!1,nd=!1;function Sv(t){$n===null?$n=[t]:$n.push(t)}function wS(t){Gc=!0,Sv(t)}function es(){if(!nd&&$n!==null){nd=!0;var t=0,e=Ae;try{var n=$n;for(Ae=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}$n=null,Gc=!1}catch(s){throw $n!==null&&($n=$n.slice(t+1)),G0(sf,es),s}finally{Ae=e,nd=!1}}return null}var Zs=[],ei=0,nc=null,rc=0,nn=[],rn=0,Ss=null,Hn=1,qn="";function us(t,e){Zs[ei++]=rc,Zs[ei++]=nc,nc=t,rc=e}function Ev(t,e,n){nn[rn++]=Hn,nn[rn++]=qn,nn[rn++]=Ss,Ss=t;var r=Hn;t=qn;var s=32-vn(r)-1;r&=~(1<<s),n+=1;var i=32-vn(e)+s;if(30<i){var a=s-s%5;i=(r&(1<<a)-1).toString(32),r>>=a,s-=a,Hn=1<<32-vn(e)+s|n<<s|r,qn=i+t}else Hn=1<<i|n<<s|r,qn=t}function pf(t){t.return!==null&&(us(t,1),Ev(t,1,0))}function mf(t){for(;t===nc;)nc=Zs[--ei],Zs[ei]=null,rc=Zs[--ei],Zs[ei]=null;for(;t===Ss;)Ss=nn[--rn],nn[rn]=null,qn=nn[--rn],nn[rn]=null,Hn=nn[--rn],nn[rn]=null}var Qt=null,Kt=null,Me=!1,pn=null;function bv(t,e){var n=an(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function og(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Qt=t,Kt=jr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Qt=t,Kt=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ss!==null?{id:Hn,overflow:qn}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=an(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Qt=t,Kt=null,!0):!1;default:return!1}}function Xd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Jd(t){if(Me){var e=Kt;if(e){var n=e;if(!og(t,e)){if(Xd(t))throw Error(H(418));e=jr(n.nextSibling);var r=Qt;e&&og(t,e)?bv(r,n):(t.flags=t.flags&-4097|2,Me=!1,Qt=t)}}else{if(Xd(t))throw Error(H(418));t.flags=t.flags&-4097|2,Me=!1,Qt=t}}}function ag(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Qt=t}function cl(t){if(t!==Qt)return!1;if(!Me)return ag(t),Me=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Gd(t.type,t.memoizedProps)),e&&(e=Kt)){if(Xd(t))throw Tv(),Error(H(418));for(;e;)bv(t,e),e=jr(e.nextSibling)}if(ag(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(H(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Kt=jr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Kt=null}}else Kt=Qt?jr(t.stateNode.nextSibling):null;return!0}function Tv(){for(var t=Kt;t;)t=jr(t.nextSibling)}function xi(){Kt=Qt=null,Me=!1}function gf(t){pn===null?pn=[t]:pn.push(t)}var SS=ir.ReactCurrentBatchConfig;function fo(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(H(309));var r=n.stateNode}if(!r)throw Error(H(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(a){var c=s.refs;a===null?delete c[i]:c[i]=a},e._stringRef=i,e)}if(typeof t!="string")throw Error(H(284));if(!n._owner)throw Error(H(290,t))}return t}function ul(t,e){throw t=Object.prototype.toString.call(e),Error(H(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function lg(t){var e=t._init;return e(t._payload)}function Iv(t){function e(v,S){if(t){var _=v.deletions;_===null?(v.deletions=[S],v.flags|=16):_.push(S)}}function n(v,S){if(!t)return null;for(;S!==null;)e(v,S),S=S.sibling;return null}function r(v,S){for(v=new Map;S!==null;)S.key!==null?v.set(S.key,S):v.set(S.index,S),S=S.sibling;return v}function s(v,S){return v=Lr(v,S),v.index=0,v.sibling=null,v}function i(v,S,_){return v.index=_,t?(_=v.alternate,_!==null?(_=_.index,_<S?(v.flags|=2,S):_):(v.flags|=2,S)):(v.flags|=1048576,S)}function a(v){return t&&v.alternate===null&&(v.flags|=2),v}function c(v,S,_,j){return S===null||S.tag!==6?(S=cd(_,v.mode,j),S.return=v,S):(S=s(S,_),S.return=v,S)}function u(v,S,_,j){var L=_.type;return L===Gs?p(v,S,_.props.children,j,_.key):S!==null&&(S.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===vr&&lg(L)===S.type)?(j=s(S,_.props),j.ref=fo(v,S,_),j.return=v,j):(j=Dl(_.type,_.key,_.props,null,v.mode,j),j.ref=fo(v,S,_),j.return=v,j)}function d(v,S,_,j){return S===null||S.tag!==4||S.stateNode.containerInfo!==_.containerInfo||S.stateNode.implementation!==_.implementation?(S=ud(_,v.mode,j),S.return=v,S):(S=s(S,_.children||[]),S.return=v,S)}function p(v,S,_,j,L){return S===null||S.tag!==7?(S=xs(_,v.mode,j,L),S.return=v,S):(S=s(S,_),S.return=v,S)}function y(v,S,_){if(typeof S=="string"&&S!==""||typeof S=="number")return S=cd(""+S,v.mode,_),S.return=v,S;if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Za:return _=Dl(S.type,S.key,S.props,null,v.mode,_),_.ref=fo(v,null,S),_.return=v,_;case qs:return S=ud(S,v.mode,_),S.return=v,S;case vr:var j=S._init;return y(v,j(S._payload),_)}if(vo(S)||ao(S))return S=xs(S,v.mode,_,null),S.return=v,S;ul(v,S)}return null}function g(v,S,_,j){var L=S!==null?S.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return L!==null?null:c(v,S,""+_,j);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Za:return _.key===L?u(v,S,_,j):null;case qs:return _.key===L?d(v,S,_,j):null;case vr:return L=_._init,g(v,S,L(_._payload),j)}if(vo(_)||ao(_))return L!==null?null:p(v,S,_,j,null);ul(v,_)}return null}function b(v,S,_,j,L){if(typeof j=="string"&&j!==""||typeof j=="number")return v=v.get(_)||null,c(S,v,""+j,L);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Za:return v=v.get(j.key===null?_:j.key)||null,u(S,v,j,L);case qs:return v=v.get(j.key===null?_:j.key)||null,d(S,v,j,L);case vr:var P=j._init;return b(v,S,_,P(j._payload),L)}if(vo(j)||ao(j))return v=v.get(_)||null,p(S,v,j,L,null);ul(S,j)}return null}function A(v,S,_,j){for(var L=null,P=null,x=S,m=S=0,E=null;x!==null&&m<_.length;m++){x.index>m?(E=x,x=null):E=x.sibling;var I=g(v,x,_[m],j);if(I===null){x===null&&(x=E);break}t&&x&&I.alternate===null&&e(v,x),S=i(I,S,m),P===null?L=I:P.sibling=I,P=I,x=E}if(m===_.length)return n(v,x),Me&&us(v,m),L;if(x===null){for(;m<_.length;m++)x=y(v,_[m],j),x!==null&&(S=i(x,S,m),P===null?L=x:P.sibling=x,P=x);return Me&&us(v,m),L}for(x=r(v,x);m<_.length;m++)E=b(x,v,m,_[m],j),E!==null&&(t&&E.alternate!==null&&x.delete(E.key===null?m:E.key),S=i(E,S,m),P===null?L=E:P.sibling=E,P=E);return t&&x.forEach(function(k){return e(v,k)}),Me&&us(v,m),L}function C(v,S,_,j){var L=ao(_);if(typeof L!="function")throw Error(H(150));if(_=L.call(_),_==null)throw Error(H(151));for(var P=L=null,x=S,m=S=0,E=null,I=_.next();x!==null&&!I.done;m++,I=_.next()){x.index>m?(E=x,x=null):E=x.sibling;var k=g(v,x,I.value,j);if(k===null){x===null&&(x=E);break}t&&x&&k.alternate===null&&e(v,x),S=i(k,S,m),P===null?L=k:P.sibling=k,P=k,x=E}if(I.done)return n(v,x),Me&&us(v,m),L;if(x===null){for(;!I.done;m++,I=_.next())I=y(v,I.value,j),I!==null&&(S=i(I,S,m),P===null?L=I:P.sibling=I,P=I);return Me&&us(v,m),L}for(x=r(v,x);!I.done;m++,I=_.next())I=b(x,v,m,I.value,j),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?m:I.key),S=i(I,S,m),P===null?L=I:P.sibling=I,P=I);return t&&x.forEach(function(R){return e(v,R)}),Me&&us(v,m),L}function V(v,S,_,j){if(typeof _=="object"&&_!==null&&_.type===Gs&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Za:e:{for(var L=_.key,P=S;P!==null;){if(P.key===L){if(L=_.type,L===Gs){if(P.tag===7){n(v,P.sibling),S=s(P,_.props.children),S.return=v,v=S;break e}}else if(P.elementType===L||typeof L=="object"&&L!==null&&L.$$typeof===vr&&lg(L)===P.type){n(v,P.sibling),S=s(P,_.props),S.ref=fo(v,P,_),S.return=v,v=S;break e}n(v,P);break}else e(v,P);P=P.sibling}_.type===Gs?(S=xs(_.props.children,v.mode,j,_.key),S.return=v,v=S):(j=Dl(_.type,_.key,_.props,null,v.mode,j),j.ref=fo(v,S,_),j.return=v,v=j)}return a(v);case qs:e:{for(P=_.key;S!==null;){if(S.key===P)if(S.tag===4&&S.stateNode.containerInfo===_.containerInfo&&S.stateNode.implementation===_.implementation){n(v,S.sibling),S=s(S,_.children||[]),S.return=v,v=S;break e}else{n(v,S);break}else e(v,S);S=S.sibling}S=ud(_,v.mode,j),S.return=v,v=S}return a(v);case vr:return P=_._init,V(v,S,P(_._payload),j)}if(vo(_))return A(v,S,_,j);if(ao(_))return C(v,S,_,j);ul(v,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,S!==null&&S.tag===6?(n(v,S.sibling),S=s(S,_),S.return=v,v=S):(n(v,S),S=cd(_,v.mode,j),S.return=v,v=S),a(v)):n(v,S)}return V}var _i=Iv(!0),kv=Iv(!1),sc=Zr(null),ic=null,ti=null,yf=null;function vf(){yf=ti=ic=null}function xf(t){var e=sc.current;Oe(sc),t._currentValue=e}function Zd(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function ci(t,e){ic=t,yf=ti=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ft=!0),t.firstContext=null)}function cn(t){var e=t._currentValue;if(yf!==t)if(t={context:t,memoizedValue:e,next:null},ti===null){if(ic===null)throw Error(H(308));ti=t,ic.dependencies={lanes:0,firstContext:t}}else ti=ti.next=t;return e}var ps=null;function _f(t){ps===null?ps=[t]:ps.push(t)}function Cv(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,_f(e)):(n.next=s.next,s.next=n),e.interleaved=n,Zn(t,r)}function Zn(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var xr=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Av(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Yn(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Nr(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Te&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Zn(t,n)}return s=r.interleaved,s===null?(e.next=e,_f(r)):(e.next=s.next,s.next=e),r.interleaved=e,Zn(t,n)}function Cl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,of(t,n)}}function cg(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function oc(t,e,n,r){var s=t.updateQueue;xr=!1;var i=s.firstBaseUpdate,a=s.lastBaseUpdate,c=s.shared.pending;if(c!==null){s.shared.pending=null;var u=c,d=u.next;u.next=null,a===null?i=d:a.next=d,a=u;var p=t.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==a&&(c===null?p.firstBaseUpdate=d:c.next=d,p.lastBaseUpdate=u))}if(i!==null){var y=s.baseState;a=0,p=d=u=null,c=i;do{var g=c.lane,b=c.eventTime;if((r&g)===g){p!==null&&(p=p.next={eventTime:b,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var A=t,C=c;switch(g=e,b=n,C.tag){case 1:if(A=C.payload,typeof A=="function"){y=A.call(b,y,g);break e}y=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=C.payload,g=typeof A=="function"?A.call(b,y,g):A,g==null)break e;y=We({},y,g);break e;case 2:xr=!0}}c.callback!==null&&c.lane!==0&&(t.flags|=64,g=s.effects,g===null?s.effects=[c]:g.push(c))}else b={eventTime:b,lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(d=p=b,u=y):p=p.next=b,a|=g;if(c=c.next,c===null){if(c=s.shared.pending,c===null)break;g=c,c=g.next,g.next=null,s.lastBaseUpdate=g,s.shared.pending=null}}while(!0);if(p===null&&(u=y),s.baseState=u,s.firstBaseUpdate=d,s.lastBaseUpdate=p,e=s.shared.interleaved,e!==null){s=e;do a|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);bs|=a,t.lanes=a,t.memoizedState=y}}function ug(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(H(191,s));s.call(r)}}}var Ia={},Dn=Zr(Ia),na=Zr(Ia),ra=Zr(Ia);function ms(t){if(t===Ia)throw Error(H(174));return t}function Sf(t,e){switch(Ne(ra,e),Ne(na,t),Ne(Dn,Ia),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Nd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Nd(e,t)}Oe(Dn),Ne(Dn,e)}function wi(){Oe(Dn),Oe(na),Oe(ra)}function Rv(t){ms(ra.current);var e=ms(Dn.current),n=Nd(e,t.type);e!==n&&(Ne(na,t),Ne(Dn,n))}function Ef(t){na.current===t&&(Oe(Dn),Oe(na))}var Fe=Zr(0);function ac(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var rd=[];function bf(){for(var t=0;t<rd.length;t++)rd[t]._workInProgressVersionPrimary=null;rd.length=0}var Al=ir.ReactCurrentDispatcher,sd=ir.ReactCurrentBatchConfig,Es=0,Be=null,nt=null,ct=null,lc=!1,No=!1,sa=0,ES=0;function xt(){throw Error(H(321))}function Tf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!En(t[n],e[n]))return!1;return!0}function If(t,e,n,r,s,i){if(Es=i,Be=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Al.current=t===null||t.memoizedState===null?kS:CS,t=n(r,s),No){i=0;do{if(No=!1,sa=0,25<=i)throw Error(H(301));i+=1,ct=nt=null,e.updateQueue=null,Al.current=AS,t=n(r,s)}while(No)}if(Al.current=cc,e=nt!==null&&nt.next!==null,Es=0,ct=nt=Be=null,lc=!1,e)throw Error(H(300));return t}function kf(){var t=sa!==0;return sa=0,t}function An(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ct===null?Be.memoizedState=ct=t:ct=ct.next=t,ct}function un(){if(nt===null){var t=Be.alternate;t=t!==null?t.memoizedState:null}else t=nt.next;var e=ct===null?Be.memoizedState:ct.next;if(e!==null)ct=e,nt=t;else{if(t===null)throw Error(H(310));nt=t,t={memoizedState:nt.memoizedState,baseState:nt.baseState,baseQueue:nt.baseQueue,queue:nt.queue,next:null},ct===null?Be.memoizedState=ct=t:ct=ct.next=t}return ct}function ia(t,e){return typeof e=="function"?e(t):e}function id(t){var e=un(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=nt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var a=s.next;s.next=i.next,i.next=a}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var c=a=null,u=null,d=i;do{var p=d.lane;if((Es&p)===p)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var y={lane:p,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(c=u=y,a=r):u=u.next=y,Be.lanes|=p,bs|=p}d=d.next}while(d!==null&&d!==i);u===null?a=r:u.next=c,En(r,e.memoizedState)||(Ft=!0),e.memoizedState=r,e.baseState=a,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,Be.lanes|=i,bs|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function od(t){var e=un(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do i=t(i,a.action),a=a.next;while(a!==s);En(i,e.memoizedState)||(Ft=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function Pv(){}function jv(t,e){var n=Be,r=un(),s=e(),i=!En(r.memoizedState,s);if(i&&(r.memoizedState=s,Ft=!0),r=r.queue,Cf(Vv.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||ct!==null&&ct.memoizedState.tag&1){if(n.flags|=2048,oa(9,Dv.bind(null,n,r,s,e),void 0,null),dt===null)throw Error(H(349));Es&30||Nv(n,e,s)}return s}function Nv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Be.updateQueue,e===null?(e={lastEffect:null,stores:null},Be.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Dv(t,e,n,r){e.value=n,e.getSnapshot=r,Lv(e)&&Ov(t)}function Vv(t,e,n){return n(function(){Lv(e)&&Ov(t)})}function Lv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!En(t,n)}catch{return!0}}function Ov(t){var e=Zn(t,1);e!==null&&xn(e,t,1,-1)}function dg(t){var e=An();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:t},e.queue=t,t=t.dispatch=IS.bind(null,Be,t),[e.memoizedState,t]}function oa(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=Be.updateQueue,e===null?(e={lastEffect:null,stores:null},Be.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function Mv(){return un().memoizedState}function Rl(t,e,n,r){var s=An();Be.flags|=t,s.memoizedState=oa(1|e,n,void 0,r===void 0?null:r)}function Kc(t,e,n,r){var s=un();r=r===void 0?null:r;var i=void 0;if(nt!==null){var a=nt.memoizedState;if(i=a.destroy,r!==null&&Tf(r,a.deps)){s.memoizedState=oa(e,n,i,r);return}}Be.flags|=t,s.memoizedState=oa(1|e,n,i,r)}function hg(t,e){return Rl(8390656,8,t,e)}function Cf(t,e){return Kc(2048,8,t,e)}function zv(t,e){return Kc(4,2,t,e)}function Fv(t,e){return Kc(4,4,t,e)}function Uv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Bv(t,e,n){return n=n!=null?n.concat([t]):null,Kc(4,4,Uv.bind(null,e,t),n)}function Af(){}function Wv(t,e){var n=un();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Tf(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function $v(t,e){var n=un();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Tf(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function Hv(t,e,n){return Es&21?(En(n,e)||(n=Q0(),Be.lanes|=n,bs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ft=!0),t.memoizedState=n)}function bS(t,e){var n=Ae;Ae=n!==0&&4>n?n:4,t(!0);var r=sd.transition;sd.transition={};try{t(!1),e()}finally{Ae=n,sd.transition=r}}function qv(){return un().memoizedState}function TS(t,e,n){var r=Vr(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Gv(t))Kv(e,n);else if(n=Cv(t,e,n,r),n!==null){var s=jt();xn(n,t,r,s),Yv(n,e,r)}}function IS(t,e,n){var r=Vr(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Gv(t))Kv(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var a=e.lastRenderedState,c=i(a,n);if(s.hasEagerState=!0,s.eagerState=c,En(c,a)){var u=e.interleaved;u===null?(s.next=s,_f(e)):(s.next=u.next,u.next=s),e.interleaved=s;return}}catch{}finally{}n=Cv(t,e,s,r),n!==null&&(s=jt(),xn(n,t,r,s),Yv(n,e,r))}}function Gv(t){var e=t.alternate;return t===Be||e!==null&&e===Be}function Kv(t,e){No=lc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Yv(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,of(t,n)}}var cc={readContext:cn,useCallback:xt,useContext:xt,useEffect:xt,useImperativeHandle:xt,useInsertionEffect:xt,useLayoutEffect:xt,useMemo:xt,useReducer:xt,useRef:xt,useState:xt,useDebugValue:xt,useDeferredValue:xt,useTransition:xt,useMutableSource:xt,useSyncExternalStore:xt,useId:xt,unstable_isNewReconciler:!1},kS={readContext:cn,useCallback:function(t,e){return An().memoizedState=[t,e===void 0?null:e],t},useContext:cn,useEffect:hg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Rl(4194308,4,Uv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Rl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Rl(4,2,t,e)},useMemo:function(t,e){var n=An();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=An();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=TS.bind(null,Be,t),[r.memoizedState,t]},useRef:function(t){var e=An();return t={current:t},e.memoizedState=t},useState:dg,useDebugValue:Af,useDeferredValue:function(t){return An().memoizedState=t},useTransition:function(){var t=dg(!1),e=t[0];return t=bS.bind(null,t[1]),An().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=Be,s=An();if(Me){if(n===void 0)throw Error(H(407));n=n()}else{if(n=e(),dt===null)throw Error(H(349));Es&30||Nv(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,hg(Vv.bind(null,r,i,t),[t]),r.flags|=2048,oa(9,Dv.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=An(),e=dt.identifierPrefix;if(Me){var n=qn,r=Hn;n=(r&~(1<<32-vn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=sa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=ES++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},CS={readContext:cn,useCallback:Wv,useContext:cn,useEffect:Cf,useImperativeHandle:Bv,useInsertionEffect:zv,useLayoutEffect:Fv,useMemo:$v,useReducer:id,useRef:Mv,useState:function(){return id(ia)},useDebugValue:Af,useDeferredValue:function(t){var e=un();return Hv(e,nt.memoizedState,t)},useTransition:function(){var t=id(ia)[0],e=un().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:jv,useId:qv,unstable_isNewReconciler:!1},AS={readContext:cn,useCallback:Wv,useContext:cn,useEffect:Cf,useImperativeHandle:Bv,useInsertionEffect:zv,useLayoutEffect:Fv,useMemo:$v,useReducer:od,useRef:Mv,useState:function(){return od(ia)},useDebugValue:Af,useDeferredValue:function(t){var e=un();return nt===null?e.memoizedState=t:Hv(e,nt.memoizedState,t)},useTransition:function(){var t=od(ia)[0],e=un().memoizedState;return[t,e]},useMutableSource:Pv,useSyncExternalStore:jv,useId:qv,unstable_isNewReconciler:!1};function hn(t,e){if(t&&t.defaultProps){e=We({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function eh(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:We({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Yc={isMounted:function(t){return(t=t._reactInternals)?Ds(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=jt(),s=Vr(t),i=Yn(r,s);i.payload=e,n!=null&&(i.callback=n),e=Nr(t,i,s),e!==null&&(xn(e,t,s,r),Cl(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=jt(),s=Vr(t),i=Yn(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Nr(t,i,s),e!==null&&(xn(e,t,s,r),Cl(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=jt(),r=Vr(t),s=Yn(n,r);s.tag=2,e!=null&&(s.callback=e),e=Nr(t,s,r),e!==null&&(xn(e,t,r,n),Cl(e,t,r))}};function fg(t,e,n,r,s,i,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,a):e.prototype&&e.prototype.isPureReactComponent?!Jo(n,r)||!Jo(s,i):!0}function Qv(t,e,n){var r=!1,s=Wr,i=e.contextType;return typeof i=="object"&&i!==null?i=cn(i):(s=Bt(e)?ws:Tt.current,r=e.contextTypes,i=(r=r!=null)?vi(t,s):Wr),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Yc,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function pg(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Yc.enqueueReplaceState(e,e.state,null)}function th(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},wf(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=cn(i):(i=Bt(e)?ws:Tt.current,s.context=vi(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(eh(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Yc.enqueueReplaceState(s,s.state,null),oc(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Si(t,e){try{var n="",r=e;do n+=r2(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function ad(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function nh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var RS=typeof WeakMap=="function"?WeakMap:Map;function Xv(t,e,n){n=Yn(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){dc||(dc=!0,hh=r),nh(t,e)},n}function Jv(t,e,n){n=Yn(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){nh(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){nh(t,e),typeof r!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function mg(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new RS;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=$S.bind(null,t,e,n),e.then(t,t))}function gg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function yg(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Yn(-1,1),e.tag=2,Nr(n,e,1))),n.lanes|=1),t)}var PS=ir.ReactCurrentOwner,Ft=!1;function Rt(t,e,n,r){e.child=t===null?kv(e,null,n,r):_i(e,t.child,n,r)}function vg(t,e,n,r,s){n=n.render;var i=e.ref;return ci(e,s),r=If(t,e,n,r,i,s),n=kf(),t!==null&&!Ft?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,er(t,e,s)):(Me&&n&&pf(e),e.flags|=1,Rt(t,e,r,s),e.child)}function xg(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Of(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,Zv(t,e,i,r,s)):(t=Dl(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:Jo,n(a,r)&&t.ref===e.ref)return er(t,e,s)}return e.flags|=1,t=Lr(i,r),t.ref=e.ref,t.return=e,e.child=t}function Zv(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Jo(i,r)&&t.ref===e.ref)if(Ft=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(Ft=!0);else return e.lanes=t.lanes,er(t,e,s)}return rh(t,e,n,r,s)}function e1(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ne(ri,Gt),Gt|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ne(ri,Gt),Gt|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ne(ri,Gt),Gt|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Ne(ri,Gt),Gt|=r;return Rt(t,e,s,n),e.child}function t1(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function rh(t,e,n,r,s){var i=Bt(n)?ws:Tt.current;return i=vi(e,i),ci(e,s),n=If(t,e,n,r,i,s),r=kf(),t!==null&&!Ft?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,er(t,e,s)):(Me&&r&&pf(e),e.flags|=1,Rt(t,e,n,s),e.child)}function _g(t,e,n,r,s){if(Bt(n)){var i=!0;tc(e)}else i=!1;if(ci(e,s),e.stateNode===null)Pl(t,e),Qv(e,n,r),th(e,n,r,s),r=!0;else if(t===null){var a=e.stateNode,c=e.memoizedProps;a.props=c;var u=a.context,d=n.contextType;typeof d=="object"&&d!==null?d=cn(d):(d=Bt(n)?ws:Tt.current,d=vi(e,d));var p=n.getDerivedStateFromProps,y=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function";y||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==r||u!==d)&&pg(e,a,r,d),xr=!1;var g=e.memoizedState;a.state=g,oc(e,r,a,s),u=e.memoizedState,c!==r||g!==u||Ut.current||xr?(typeof p=="function"&&(eh(e,n,p,r),u=e.memoizedState),(c=xr||fg(e,n,c,r,g,u,d))?(y||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),a.props=r,a.state=u,a.context=d,r=c):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{a=e.stateNode,Av(t,e),c=e.memoizedProps,d=e.type===e.elementType?c:hn(e.type,c),a.props=d,y=e.pendingProps,g=a.context,u=n.contextType,typeof u=="object"&&u!==null?u=cn(u):(u=Bt(n)?ws:Tt.current,u=vi(e,u));var b=n.getDerivedStateFromProps;(p=typeof b=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==y||g!==u)&&pg(e,a,r,u),xr=!1,g=e.memoizedState,a.state=g,oc(e,r,a,s);var A=e.memoizedState;c!==y||g!==A||Ut.current||xr?(typeof b=="function"&&(eh(e,n,b,r),A=e.memoizedState),(d=xr||fg(e,n,d,r,g,A,u)||!1)?(p||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,A,u),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,A,u)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=A),a.props=r,a.state=A,a.context=u,r=d):(typeof a.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return sh(t,e,n,r,i,s)}function sh(t,e,n,r,s,i){t1(t,e);var a=(e.flags&128)!==0;if(!r&&!a)return s&&ig(e,n,!1),er(t,e,i);r=e.stateNode,PS.current=e;var c=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&a?(e.child=_i(e,t.child,null,i),e.child=_i(e,null,c,i)):Rt(t,e,c,i),e.memoizedState=r.state,s&&ig(e,n,!0),e.child}function n1(t){var e=t.stateNode;e.pendingContext?sg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&sg(t,e.context,!1),Sf(t,e.containerInfo)}function wg(t,e,n,r,s){return xi(),gf(s),e.flags|=256,Rt(t,e,n,r),e.child}var ih={dehydrated:null,treeContext:null,retryLane:0};function oh(t){return{baseLanes:t,cachePool:null,transitions:null}}function r1(t,e,n){var r=e.pendingProps,s=Fe.current,i=!1,a=(e.flags&128)!==0,c;if((c=a)||(c=t!==null&&t.memoizedState===null?!1:(s&2)!==0),c?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Ne(Fe,s&1),t===null)return Jd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=r.children,t=r.fallback,i?(r=e.mode,i=e.child,a={mode:"hidden",children:a},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=a):i=Jc(a,r,0,null),t=xs(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=oh(n),e.memoizedState=ih,t):Rf(e,a));if(s=t.memoizedState,s!==null&&(c=s.dehydrated,c!==null))return jS(t,e,a,r,c,s,n);if(i){i=r.fallback,a=e.mode,s=t.child,c=s.sibling;var u={mode:"hidden",children:r.children};return!(a&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Lr(s,u),r.subtreeFlags=s.subtreeFlags&14680064),c!==null?i=Lr(c,i):(i=xs(i,a,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,a=t.child.memoizedState,a=a===null?oh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=t.childLanes&~n,e.memoizedState=ih,r}return i=t.child,t=i.sibling,r=Lr(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Rf(t,e){return e=Jc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function dl(t,e,n,r){return r!==null&&gf(r),_i(e,t.child,null,n),t=Rf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function jS(t,e,n,r,s,i,a){if(n)return e.flags&256?(e.flags&=-257,r=ad(Error(H(422))),dl(t,e,a,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Jc({mode:"visible",children:r.children},s,0,null),i=xs(i,s,a,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&_i(e,t.child,null,a),e.child.memoizedState=oh(a),e.memoizedState=ih,i);if(!(e.mode&1))return dl(t,e,a,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var c=r.dgst;return r=c,i=Error(H(419)),r=ad(i,r,void 0),dl(t,e,a,r)}if(c=(a&t.childLanes)!==0,Ft||c){if(r=dt,r!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|a)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Zn(t,s),xn(r,t,s,-1))}return Lf(),r=ad(Error(H(421))),dl(t,e,a,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=HS.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Kt=jr(s.nextSibling),Qt=e,Me=!0,pn=null,t!==null&&(nn[rn++]=Hn,nn[rn++]=qn,nn[rn++]=Ss,Hn=t.id,qn=t.overflow,Ss=e),e=Rf(e,r.children),e.flags|=4096,e)}function Sg(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Zd(t.return,e,n)}function ld(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function s1(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(Rt(t,e,r.children,n),r=Fe.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sg(t,n,e);else if(t.tag===19)Sg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Ne(Fe,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&ac(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),ld(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&ac(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}ld(e,!0,n,null,i);break;case"together":ld(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Pl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function er(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),bs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(H(153));if(e.child!==null){for(t=e.child,n=Lr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Lr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function NS(t,e,n){switch(e.tag){case 3:n1(e),xi();break;case 5:Rv(e);break;case 1:Bt(e.type)&&tc(e);break;case 4:Sf(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Ne(sc,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Ne(Fe,Fe.current&1),e.flags|=128,null):n&e.child.childLanes?r1(t,e,n):(Ne(Fe,Fe.current&1),t=er(t,e,n),t!==null?t.sibling:null);Ne(Fe,Fe.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return s1(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ne(Fe,Fe.current),r)break;return null;case 22:case 23:return e.lanes=0,e1(t,e,n)}return er(t,e,n)}var i1,ah,o1,a1;i1=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ah=function(){};o1=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,ms(Dn.current);var i=null;switch(n){case"input":s=Ad(t,s),r=Ad(t,r),i=[];break;case"select":s=We({},s,{value:void 0}),r=We({},r,{value:void 0}),i=[];break;case"textarea":s=jd(t,s),r=jd(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Zl)}Dd(n,r);var a;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var c=s[d];for(a in c)c.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Ho.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(c=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&u!==c&&(u!=null||c!=null))if(d==="style")if(c){for(a in c)!c.hasOwnProperty(a)||u&&u.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in u)u.hasOwnProperty(a)&&c[a]!==u[a]&&(n||(n={}),n[a]=u[a])}else n||(i||(i=[]),i.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,c=c?c.__html:void 0,u!=null&&c!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Ho.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&Ve("scroll",t),i||c===u||(i=[])):(i=i||[]).push(d,u))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};a1=function(t,e,n,r){n!==r&&(e.flags|=4)};function po(t,e){if(!Me)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function _t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function DS(t,e,n){var r=e.pendingProps;switch(mf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _t(e),null;case 1:return Bt(e.type)&&ec(),_t(e),null;case 3:return r=e.stateNode,wi(),Oe(Ut),Oe(Tt),bf(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(cl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,pn!==null&&(mh(pn),pn=null))),ah(t,e),_t(e),null;case 5:Ef(e);var s=ms(ra.current);if(n=e.type,t!==null&&e.stateNode!=null)o1(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(H(166));return _t(e),null}if(t=ms(Dn.current),cl(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Pn]=e,r[ta]=i,t=(e.mode&1)!==0,n){case"dialog":Ve("cancel",r),Ve("close",r);break;case"iframe":case"object":case"embed":Ve("load",r);break;case"video":case"audio":for(s=0;s<_o.length;s++)Ve(_o[s],r);break;case"source":Ve("error",r);break;case"img":case"image":case"link":Ve("error",r),Ve("load",r);break;case"details":Ve("toggle",r);break;case"input":Pm(r,i),Ve("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ve("invalid",r);break;case"textarea":Nm(r,i),Ve("invalid",r)}Dd(n,i),s=null;for(var a in i)if(i.hasOwnProperty(a)){var c=i[a];a==="children"?typeof c=="string"?r.textContent!==c&&(i.suppressHydrationWarning!==!0&&ll(r.textContent,c,t),s=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(i.suppressHydrationWarning!==!0&&ll(r.textContent,c,t),s=["children",""+c]):Ho.hasOwnProperty(a)&&c!=null&&a==="onScroll"&&Ve("scroll",r)}switch(n){case"input":el(r),jm(r,i,!0);break;case"textarea":el(r),Dm(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Zl)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=V0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=a.createElement(n,{is:r.is}):(t=a.createElement(n),n==="select"&&(a=t,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):t=a.createElementNS(t,n),t[Pn]=e,t[ta]=r,i1(t,e,!1,!1),e.stateNode=t;e:{switch(a=Vd(n,r),n){case"dialog":Ve("cancel",t),Ve("close",t),s=r;break;case"iframe":case"object":case"embed":Ve("load",t),s=r;break;case"video":case"audio":for(s=0;s<_o.length;s++)Ve(_o[s],t);s=r;break;case"source":Ve("error",t),s=r;break;case"img":case"image":case"link":Ve("error",t),Ve("load",t),s=r;break;case"details":Ve("toggle",t),s=r;break;case"input":Pm(t,r),s=Ad(t,r),Ve("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=We({},r,{value:void 0}),Ve("invalid",t);break;case"textarea":Nm(t,r),s=jd(t,r),Ve("invalid",t);break;default:s=r}Dd(n,s),c=s;for(i in c)if(c.hasOwnProperty(i)){var u=c[i];i==="style"?M0(t,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&L0(t,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&qo(t,u):typeof u=="number"&&qo(t,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Ho.hasOwnProperty(i)?u!=null&&i==="onScroll"&&Ve("scroll",t):u!=null&&Zh(t,i,u,a))}switch(n){case"input":el(t),jm(t,r,!1);break;case"textarea":el(t),Dm(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Br(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?ii(t,!!r.multiple,i,!1):r.defaultValue!=null&&ii(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Zl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _t(e),null;case 6:if(t&&e.stateNode!=null)a1(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(H(166));if(n=ms(ra.current),ms(Dn.current),cl(e)){if(r=e.stateNode,n=e.memoizedProps,r[Pn]=e,(i=r.nodeValue!==n)&&(t=Qt,t!==null))switch(t.tag){case 3:ll(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ll(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pn]=e,e.stateNode=r}return _t(e),null;case 13:if(Oe(Fe),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Me&&Kt!==null&&e.mode&1&&!(e.flags&128))Tv(),xi(),e.flags|=98560,i=!1;else if(i=cl(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(H(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(H(317));i[Pn]=e}else xi(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_t(e),i=!1}else pn!==null&&(mh(pn),pn=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||Fe.current&1?st===0&&(st=3):Lf())),e.updateQueue!==null&&(e.flags|=4),_t(e),null);case 4:return wi(),ah(t,e),t===null&&Zo(e.stateNode.containerInfo),_t(e),null;case 10:return xf(e.type._context),_t(e),null;case 17:return Bt(e.type)&&ec(),_t(e),null;case 19:if(Oe(Fe),i=e.memoizedState,i===null)return _t(e),null;if(r=(e.flags&128)!==0,a=i.rendering,a===null)if(r)po(i,!1);else{if(st!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=ac(t),a!==null){for(e.flags|=128,po(i,!1),r=a.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,t=a.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ne(Fe,Fe.current&1|2),e.child}t=t.sibling}i.tail!==null&&Ye()>Ei&&(e.flags|=128,r=!0,po(i,!1),e.lanes=4194304)}else{if(!r)if(t=ac(a),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),po(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!Me)return _t(e),null}else 2*Ye()-i.renderingStartTime>Ei&&n!==1073741824&&(e.flags|=128,r=!0,po(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(n=i.last,n!==null?n.sibling=a:e.child=a,i.last=a)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ye(),e.sibling=null,n=Fe.current,Ne(Fe,r?n&1|2:n&1),e):(_t(e),null);case 22:case 23:return Vf(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Gt&1073741824&&(_t(e),e.subtreeFlags&6&&(e.flags|=8192)):_t(e),null;case 24:return null;case 25:return null}throw Error(H(156,e.tag))}function VS(t,e){switch(mf(e),e.tag){case 1:return Bt(e.type)&&ec(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return wi(),Oe(Ut),Oe(Tt),bf(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ef(e),null;case 13:if(Oe(Fe),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(H(340));xi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Oe(Fe),null;case 4:return wi(),null;case 10:return xf(e.type._context),null;case 22:case 23:return Vf(),null;case 24:return null;default:return null}}var hl=!1,Et=!1,LS=typeof WeakSet=="function"?WeakSet:Set,Z=null;function ni(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ge(t,e,r)}else n.current=null}function lh(t,e,n){try{n()}catch(r){Ge(t,e,r)}}var Eg=!1;function OS(t,e){if(Hd=Ql,t=hv(),ff(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,c=-1,u=-1,d=0,p=0,y=t,g=null;t:for(;;){for(var b;y!==n||s!==0&&y.nodeType!==3||(c=a+s),y!==i||r!==0&&y.nodeType!==3||(u=a+r),y.nodeType===3&&(a+=y.nodeValue.length),(b=y.firstChild)!==null;)g=y,y=b;for(;;){if(y===t)break t;if(g===n&&++d===s&&(c=a),g===i&&++p===r&&(u=a),(b=y.nextSibling)!==null)break;y=g,g=y.parentNode}y=b}n=c===-1||u===-1?null:{start:c,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(qd={focusedElem:t,selectionRange:n},Ql=!1,Z=e;Z!==null;)if(e=Z,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Z=t;else for(;Z!==null;){e=Z;try{var A=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(A!==null){var C=A.memoizedProps,V=A.memoizedState,v=e.stateNode,S=v.getSnapshotBeforeUpdate(e.elementType===e.type?C:hn(e.type,C),V);v.__reactInternalSnapshotBeforeUpdate=S}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(H(163))}}catch(j){Ge(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,Z=t;break}Z=e.return}return A=Eg,Eg=!1,A}function Do(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&lh(e,n,i)}s=s.next}while(s!==r)}}function Qc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function ch(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function l1(t){var e=t.alternate;e!==null&&(t.alternate=null,l1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Pn],delete e[ta],delete e[Yd],delete e[xS],delete e[_S])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function c1(t){return t.tag===5||t.tag===3||t.tag===4}function bg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||c1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function uh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Zl));else if(r!==4&&(t=t.child,t!==null))for(uh(t,e,n),t=t.sibling;t!==null;)uh(t,e,n),t=t.sibling}function dh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(dh(t,e,n),t=t.sibling;t!==null;)dh(t,e,n),t=t.sibling}var ft=null,fn=!1;function gr(t,e,n){for(n=n.child;n!==null;)u1(t,e,n),n=n.sibling}function u1(t,e,n){if(Nn&&typeof Nn.onCommitFiberUnmount=="function")try{Nn.onCommitFiberUnmount(Bc,n)}catch{}switch(n.tag){case 5:Et||ni(n,e);case 6:var r=ft,s=fn;ft=null,gr(t,e,n),ft=r,fn=s,ft!==null&&(fn?(t=ft,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ft.removeChild(n.stateNode));break;case 18:ft!==null&&(fn?(t=ft,n=n.stateNode,t.nodeType===8?td(t.parentNode,n):t.nodeType===1&&td(t,n),Qo(t)):td(ft,n.stateNode));break;case 4:r=ft,s=fn,ft=n.stateNode.containerInfo,fn=!0,gr(t,e,n),ft=r,fn=s;break;case 0:case 11:case 14:case 15:if(!Et&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,a=i.destroy;i=i.tag,a!==void 0&&(i&2||i&4)&&lh(n,e,a),s=s.next}while(s!==r)}gr(t,e,n);break;case 1:if(!Et&&(ni(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){Ge(n,e,c)}gr(t,e,n);break;case 21:gr(t,e,n);break;case 22:n.mode&1?(Et=(r=Et)||n.memoizedState!==null,gr(t,e,n),Et=r):gr(t,e,n);break;default:gr(t,e,n)}}function Tg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new LS),e.forEach(function(r){var s=qS.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function dn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,a=e,c=a;e:for(;c!==null;){switch(c.tag){case 5:ft=c.stateNode,fn=!1;break e;case 3:ft=c.stateNode.containerInfo,fn=!0;break e;case 4:ft=c.stateNode.containerInfo,fn=!0;break e}c=c.return}if(ft===null)throw Error(H(160));u1(i,a,s),ft=null,fn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(d){Ge(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)d1(e,t),e=e.sibling}function d1(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(dn(e,t),Cn(t),r&4){try{Do(3,t,t.return),Qc(3,t)}catch(C){Ge(t,t.return,C)}try{Do(5,t,t.return)}catch(C){Ge(t,t.return,C)}}break;case 1:dn(e,t),Cn(t),r&512&&n!==null&&ni(n,n.return);break;case 5:if(dn(e,t),Cn(t),r&512&&n!==null&&ni(n,n.return),t.flags&32){var s=t.stateNode;try{qo(s,"")}catch(C){Ge(t,t.return,C)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,a=n!==null?n.memoizedProps:i,c=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{c==="input"&&i.type==="radio"&&i.name!=null&&N0(s,i),Vd(c,a);var d=Vd(c,i);for(a=0;a<u.length;a+=2){var p=u[a],y=u[a+1];p==="style"?M0(s,y):p==="dangerouslySetInnerHTML"?L0(s,y):p==="children"?qo(s,y):Zh(s,p,y,d)}switch(c){case"input":Rd(s,i);break;case"textarea":D0(s,i);break;case"select":var g=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var b=i.value;b!=null?ii(s,!!i.multiple,b,!1):g!==!!i.multiple&&(i.defaultValue!=null?ii(s,!!i.multiple,i.defaultValue,!0):ii(s,!!i.multiple,i.multiple?[]:"",!1))}s[ta]=i}catch(C){Ge(t,t.return,C)}}break;case 6:if(dn(e,t),Cn(t),r&4){if(t.stateNode===null)throw Error(H(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(C){Ge(t,t.return,C)}}break;case 3:if(dn(e,t),Cn(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Qo(e.containerInfo)}catch(C){Ge(t,t.return,C)}break;case 4:dn(e,t),Cn(t);break;case 13:dn(e,t),Cn(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Nf=Ye())),r&4&&Tg(t);break;case 22:if(p=n!==null&&n.memoizedState!==null,t.mode&1?(Et=(d=Et)||p,dn(e,t),Et=d):dn(e,t),Cn(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!p&&t.mode&1)for(Z=t,p=t.child;p!==null;){for(y=Z=p;Z!==null;){switch(g=Z,b=g.child,g.tag){case 0:case 11:case 14:case 15:Do(4,g,g.return);break;case 1:ni(g,g.return);var A=g.stateNode;if(typeof A.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,A.props=e.memoizedProps,A.state=e.memoizedState,A.componentWillUnmount()}catch(C){Ge(r,n,C)}}break;case 5:ni(g,g.return);break;case 22:if(g.memoizedState!==null){kg(y);continue}}b!==null?(b.return=g,Z=b):kg(y)}p=p.sibling}e:for(p=null,y=t;;){if(y.tag===5){if(p===null){p=y;try{s=y.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(c=y.stateNode,u=y.memoizedProps.style,a=u!=null&&u.hasOwnProperty("display")?u.display:null,c.style.display=O0("display",a))}catch(C){Ge(t,t.return,C)}}}else if(y.tag===6){if(p===null)try{y.stateNode.nodeValue=d?"":y.memoizedProps}catch(C){Ge(t,t.return,C)}}else if((y.tag!==22&&y.tag!==23||y.memoizedState===null||y===t)&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===t)break e;for(;y.sibling===null;){if(y.return===null||y.return===t)break e;p===y&&(p=null),y=y.return}p===y&&(p=null),y.sibling.return=y.return,y=y.sibling}}break;case 19:dn(e,t),Cn(t),r&4&&Tg(t);break;case 21:break;default:dn(e,t),Cn(t)}}function Cn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(c1(n)){var r=n;break e}n=n.return}throw Error(H(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(qo(s,""),r.flags&=-33);var i=bg(t);dh(t,i,s);break;case 3:case 4:var a=r.stateNode.containerInfo,c=bg(t);uh(t,c,a);break;default:throw Error(H(161))}}catch(u){Ge(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function MS(t,e,n){Z=t,h1(t)}function h1(t,e,n){for(var r=(t.mode&1)!==0;Z!==null;){var s=Z,i=s.child;if(s.tag===22&&r){var a=s.memoizedState!==null||hl;if(!a){var c=s.alternate,u=c!==null&&c.memoizedState!==null||Et;c=hl;var d=Et;if(hl=a,(Et=u)&&!d)for(Z=s;Z!==null;)a=Z,u=a.child,a.tag===22&&a.memoizedState!==null?Cg(s):u!==null?(u.return=a,Z=u):Cg(s);for(;i!==null;)Z=i,h1(i),i=i.sibling;Z=s,hl=c,Et=d}Ig(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,Z=i):Ig(t)}}function Ig(t){for(;Z!==null;){var e=Z;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Et||Qc(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Et)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:hn(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&ug(e,i,r);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ug(e,a,n)}break;case 5:var c=e.stateNode;if(n===null&&e.flags&4){n=c;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var p=d.memoizedState;if(p!==null){var y=p.dehydrated;y!==null&&Qo(y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(H(163))}Et||e.flags&512&&ch(e)}catch(g){Ge(e,e.return,g)}}if(e===t){Z=null;break}if(n=e.sibling,n!==null){n.return=e.return,Z=n;break}Z=e.return}}function kg(t){for(;Z!==null;){var e=Z;if(e===t){Z=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Z=n;break}Z=e.return}}function Cg(t){for(;Z!==null;){var e=Z;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Qc(4,e)}catch(u){Ge(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(u){Ge(e,s,u)}}var i=e.return;try{ch(e)}catch(u){Ge(e,i,u)}break;case 5:var a=e.return;try{ch(e)}catch(u){Ge(e,a,u)}}}catch(u){Ge(e,e.return,u)}if(e===t){Z=null;break}var c=e.sibling;if(c!==null){c.return=e.return,Z=c;break}Z=e.return}}var zS=Math.ceil,uc=ir.ReactCurrentDispatcher,Pf=ir.ReactCurrentOwner,ln=ir.ReactCurrentBatchConfig,Te=0,dt=null,Je=null,gt=0,Gt=0,ri=Zr(0),st=0,aa=null,bs=0,Xc=0,jf=0,Vo=null,Mt=null,Nf=0,Ei=1/0,Wn=null,dc=!1,hh=null,Dr=null,fl=!1,kr=null,hc=0,Lo=0,fh=null,jl=-1,Nl=0;function jt(){return Te&6?Ye():jl!==-1?jl:jl=Ye()}function Vr(t){return t.mode&1?Te&2&&gt!==0?gt&-gt:SS.transition!==null?(Nl===0&&(Nl=Q0()),Nl):(t=Ae,t!==0||(t=window.event,t=t===void 0?16:rv(t.type)),t):1}function xn(t,e,n,r){if(50<Lo)throw Lo=0,fh=null,Error(H(185));Ea(t,n,r),(!(Te&2)||t!==dt)&&(t===dt&&(!(Te&2)&&(Xc|=n),st===4&&wr(t,gt)),Wt(t,r),n===1&&Te===0&&!(e.mode&1)&&(Ei=Ye()+500,Gc&&es()))}function Wt(t,e){var n=t.callbackNode;S2(t,e);var r=Yl(t,t===dt?gt:0);if(r===0)n!==null&&Om(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&Om(n),e===1)t.tag===0?wS(Ag.bind(null,t)):Sv(Ag.bind(null,t)),yS(function(){!(Te&6)&&es()}),n=null;else{switch(X0(r)){case 1:n=sf;break;case 4:n=K0;break;case 16:n=Kl;break;case 536870912:n=Y0;break;default:n=Kl}n=_1(n,f1.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function f1(t,e){if(jl=-1,Nl=0,Te&6)throw Error(H(327));var n=t.callbackNode;if(ui()&&t.callbackNode!==n)return null;var r=Yl(t,t===dt?gt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=fc(t,r);else{e=r;var s=Te;Te|=2;var i=m1();(dt!==t||gt!==e)&&(Wn=null,Ei=Ye()+500,vs(t,e));do try{BS();break}catch(c){p1(t,c)}while(!0);vf(),uc.current=i,Te=s,Je!==null?e=0:(dt=null,gt=0,e=st)}if(e!==0){if(e===2&&(s=Fd(t),s!==0&&(r=s,e=ph(t,s))),e===1)throw n=aa,vs(t,0),wr(t,r),Wt(t,Ye()),n;if(e===6)wr(t,r);else{if(s=t.current.alternate,!(r&30)&&!FS(s)&&(e=fc(t,r),e===2&&(i=Fd(t),i!==0&&(r=i,e=ph(t,i))),e===1))throw n=aa,vs(t,0),wr(t,r),Wt(t,Ye()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(H(345));case 2:ds(t,Mt,Wn);break;case 3:if(wr(t,r),(r&130023424)===r&&(e=Nf+500-Ye(),10<e)){if(Yl(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){jt(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Kd(ds.bind(null,t,Mt,Wn),e);break}ds(t,Mt,Wn);break;case 4:if(wr(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var a=31-vn(r);i=1<<a,a=e[a],a>s&&(s=a),r&=~i}if(r=s,r=Ye()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zS(r/1960))-r,10<r){t.timeoutHandle=Kd(ds.bind(null,t,Mt,Wn),r);break}ds(t,Mt,Wn);break;case 5:ds(t,Mt,Wn);break;default:throw Error(H(329))}}}return Wt(t,Ye()),t.callbackNode===n?f1.bind(null,t):null}function ph(t,e){var n=Vo;return t.current.memoizedState.isDehydrated&&(vs(t,e).flags|=256),t=fc(t,e),t!==2&&(e=Mt,Mt=n,e!==null&&mh(e)),t}function mh(t){Mt===null?Mt=t:Mt.push.apply(Mt,t)}function FS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!En(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function wr(t,e){for(e&=~jf,e&=~Xc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-vn(e),r=1<<n;t[n]=-1,e&=~r}}function Ag(t){if(Te&6)throw Error(H(327));ui();var e=Yl(t,0);if(!(e&1))return Wt(t,Ye()),null;var n=fc(t,e);if(t.tag!==0&&n===2){var r=Fd(t);r!==0&&(e=r,n=ph(t,r))}if(n===1)throw n=aa,vs(t,0),wr(t,e),Wt(t,Ye()),n;if(n===6)throw Error(H(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ds(t,Mt,Wn),Wt(t,Ye()),null}function Df(t,e){var n=Te;Te|=1;try{return t(e)}finally{Te=n,Te===0&&(Ei=Ye()+500,Gc&&es())}}function Ts(t){kr!==null&&kr.tag===0&&!(Te&6)&&ui();var e=Te;Te|=1;var n=ln.transition,r=Ae;try{if(ln.transition=null,Ae=1,t)return t()}finally{Ae=r,ln.transition=n,Te=e,!(Te&6)&&es()}}function Vf(){Gt=ri.current,Oe(ri)}function vs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,gS(n)),Je!==null)for(n=Je.return;n!==null;){var r=n;switch(mf(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ec();break;case 3:wi(),Oe(Ut),Oe(Tt),bf();break;case 5:Ef(r);break;case 4:wi();break;case 13:Oe(Fe);break;case 19:Oe(Fe);break;case 10:xf(r.type._context);break;case 22:case 23:Vf()}n=n.return}if(dt=t,Je=t=Lr(t.current,null),gt=Gt=e,st=0,aa=null,jf=Xc=bs=0,Mt=Vo=null,ps!==null){for(e=0;e<ps.length;e++)if(n=ps[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=s,r.next=a}n.pending=r}ps=null}return t}function p1(t,e){do{var n=Je;try{if(vf(),Al.current=cc,lc){for(var r=Be.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}lc=!1}if(Es=0,ct=nt=Be=null,No=!1,sa=0,Pf.current=null,n===null||n.return===null){st=1,aa=e,Je=null;break}e:{var i=t,a=n.return,c=n,u=e;if(e=gt,c.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,p=c,y=p.tag;if(!(p.mode&1)&&(y===0||y===11||y===15)){var g=p.alternate;g?(p.updateQueue=g.updateQueue,p.memoizedState=g.memoizedState,p.lanes=g.lanes):(p.updateQueue=null,p.memoizedState=null)}var b=gg(a);if(b!==null){b.flags&=-257,yg(b,a,c,i,e),b.mode&1&&mg(i,d,e),e=b,u=d;var A=e.updateQueue;if(A===null){var C=new Set;C.add(u),e.updateQueue=C}else A.add(u);break e}else{if(!(e&1)){mg(i,d,e),Lf();break e}u=Error(H(426))}}else if(Me&&c.mode&1){var V=gg(a);if(V!==null){!(V.flags&65536)&&(V.flags|=256),yg(V,a,c,i,e),gf(Si(u,c));break e}}i=u=Si(u,c),st!==4&&(st=2),Vo===null?Vo=[i]:Vo.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var v=Xv(i,u,e);cg(i,v);break e;case 1:c=u;var S=i.type,_=i.stateNode;if(!(i.flags&128)&&(typeof S.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(Dr===null||!Dr.has(_)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=Jv(i,c,e);cg(i,j);break e}}i=i.return}while(i!==null)}y1(n)}catch(L){e=L,Je===n&&n!==null&&(Je=n=n.return);continue}break}while(!0)}function m1(){var t=uc.current;return uc.current=cc,t===null?cc:t}function Lf(){(st===0||st===3||st===2)&&(st=4),dt===null||!(bs&268435455)&&!(Xc&268435455)||wr(dt,gt)}function fc(t,e){var n=Te;Te|=2;var r=m1();(dt!==t||gt!==e)&&(Wn=null,vs(t,e));do try{US();break}catch(s){p1(t,s)}while(!0);if(vf(),Te=n,uc.current=r,Je!==null)throw Error(H(261));return dt=null,gt=0,st}function US(){for(;Je!==null;)g1(Je)}function BS(){for(;Je!==null&&!f2();)g1(Je)}function g1(t){var e=x1(t.alternate,t,Gt);t.memoizedProps=t.pendingProps,e===null?y1(t):Je=e,Pf.current=null}function y1(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=VS(n,e),n!==null){n.flags&=32767,Je=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{st=6,Je=null;return}}else if(n=DS(n,e,Gt),n!==null){Je=n;return}if(e=e.sibling,e!==null){Je=e;return}Je=e=t}while(e!==null);st===0&&(st=5)}function ds(t,e,n){var r=Ae,s=ln.transition;try{ln.transition=null,Ae=1,WS(t,e,n,r)}finally{ln.transition=s,Ae=r}return null}function WS(t,e,n,r){do ui();while(kr!==null);if(Te&6)throw Error(H(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(H(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(E2(t,i),t===dt&&(Je=dt=null,gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||fl||(fl=!0,_1(Kl,function(){return ui(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=ln.transition,ln.transition=null;var a=Ae;Ae=1;var c=Te;Te|=4,Pf.current=null,OS(t,n),d1(n,t),cS(qd),Ql=!!Hd,qd=Hd=null,t.current=n,MS(n),p2(),Te=c,Ae=a,ln.transition=i}else t.current=n;if(fl&&(fl=!1,kr=t,hc=s),i=t.pendingLanes,i===0&&(Dr=null),y2(n.stateNode),Wt(t,Ye()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(dc)throw dc=!1,t=hh,hh=null,t;return hc&1&&t.tag!==0&&ui(),i=t.pendingLanes,i&1?t===fh?Lo++:(Lo=0,fh=t):Lo=0,es(),null}function ui(){if(kr!==null){var t=X0(hc),e=ln.transition,n=Ae;try{if(ln.transition=null,Ae=16>t?16:t,kr===null)var r=!1;else{if(t=kr,kr=null,hc=0,Te&6)throw Error(H(331));var s=Te;for(Te|=4,Z=t.current;Z!==null;){var i=Z,a=i.child;if(Z.flags&16){var c=i.deletions;if(c!==null){for(var u=0;u<c.length;u++){var d=c[u];for(Z=d;Z!==null;){var p=Z;switch(p.tag){case 0:case 11:case 15:Do(8,p,i)}var y=p.child;if(y!==null)y.return=p,Z=y;else for(;Z!==null;){p=Z;var g=p.sibling,b=p.return;if(l1(p),p===d){Z=null;break}if(g!==null){g.return=b,Z=g;break}Z=b}}}var A=i.alternate;if(A!==null){var C=A.child;if(C!==null){A.child=null;do{var V=C.sibling;C.sibling=null,C=V}while(C!==null)}}Z=i}}if(i.subtreeFlags&2064&&a!==null)a.return=i,Z=a;else e:for(;Z!==null;){if(i=Z,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Do(9,i,i.return)}var v=i.sibling;if(v!==null){v.return=i.return,Z=v;break e}Z=i.return}}var S=t.current;for(Z=S;Z!==null;){a=Z;var _=a.child;if(a.subtreeFlags&2064&&_!==null)_.return=a,Z=_;else e:for(a=S;Z!==null;){if(c=Z,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Qc(9,c)}}catch(L){Ge(c,c.return,L)}if(c===a){Z=null;break e}var j=c.sibling;if(j!==null){j.return=c.return,Z=j;break e}Z=c.return}}if(Te=s,es(),Nn&&typeof Nn.onPostCommitFiberRoot=="function")try{Nn.onPostCommitFiberRoot(Bc,t)}catch{}r=!0}return r}finally{Ae=n,ln.transition=e}}return!1}function Rg(t,e,n){e=Si(n,e),e=Xv(t,e,1),t=Nr(t,e,1),e=jt(),t!==null&&(Ea(t,1,e),Wt(t,e))}function Ge(t,e,n){if(t.tag===3)Rg(t,t,n);else for(;e!==null;){if(e.tag===3){Rg(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Dr===null||!Dr.has(r))){t=Si(n,t),t=Jv(e,t,1),e=Nr(e,t,1),t=jt(),e!==null&&(Ea(e,1,t),Wt(e,t));break}}e=e.return}}function $S(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=jt(),t.pingedLanes|=t.suspendedLanes&n,dt===t&&(gt&n)===n&&(st===4||st===3&&(gt&130023424)===gt&&500>Ye()-Nf?vs(t,0):jf|=n),Wt(t,e)}function v1(t,e){e===0&&(t.mode&1?(e=rl,rl<<=1,!(rl&130023424)&&(rl=4194304)):e=1);var n=jt();t=Zn(t,e),t!==null&&(Ea(t,e,n),Wt(t,n))}function HS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),v1(t,n)}function qS(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(H(314))}r!==null&&r.delete(e),v1(t,n)}var x1;x1=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ut.current)Ft=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ft=!1,NS(t,e,n);Ft=!!(t.flags&131072)}else Ft=!1,Me&&e.flags&1048576&&Ev(e,rc,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Pl(t,e),t=e.pendingProps;var s=vi(e,Tt.current);ci(e,n),s=If(null,e,r,t,s,n);var i=kf();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Bt(r)?(i=!0,tc(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,wf(e),s.updater=Yc,e.stateNode=s,s._reactInternals=e,th(e,r,t,n),e=sh(null,e,r,!0,i,n)):(e.tag=0,Me&&i&&pf(e),Rt(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Pl(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=KS(r),t=hn(r,t),s){case 0:e=rh(null,e,r,t,n);break e;case 1:e=_g(null,e,r,t,n);break e;case 11:e=vg(null,e,r,t,n);break e;case 14:e=xg(null,e,r,hn(r.type,t),n);break e}throw Error(H(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),rh(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),_g(t,e,r,s,n);case 3:e:{if(n1(e),t===null)throw Error(H(387));r=e.pendingProps,i=e.memoizedState,s=i.element,Av(t,e),oc(e,r,null,n);var a=e.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=Si(Error(H(423)),e),e=wg(t,e,r,n,s);break e}else if(r!==s){s=Si(Error(H(424)),e),e=wg(t,e,r,n,s);break e}else for(Kt=jr(e.stateNode.containerInfo.firstChild),Qt=e,Me=!0,pn=null,n=kv(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(xi(),r===s){e=er(t,e,n);break e}Rt(t,e,r,n)}e=e.child}return e;case 5:return Rv(e),t===null&&Jd(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,a=s.children,Gd(r,s)?a=null:i!==null&&Gd(r,i)&&(e.flags|=32),t1(t,e),Rt(t,e,a,n),e.child;case 6:return t===null&&Jd(e),null;case 13:return r1(t,e,n);case 4:return Sf(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=_i(e,null,r,n):Rt(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),vg(t,e,r,s,n);case 7:return Rt(t,e,e.pendingProps,n),e.child;case 8:return Rt(t,e,e.pendingProps.children,n),e.child;case 12:return Rt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,a=s.value,Ne(sc,r._currentValue),r._currentValue=a,i!==null)if(En(i.value,a)){if(i.children===s.children&&!Ut.current){e=er(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var c=i.dependencies;if(c!==null){a=i.child;for(var u=c.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=Yn(-1,n&-n),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var p=d.pending;p===null?u.next=u:(u.next=p.next,p.next=u),d.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Zd(i.return,n,e),c.lanes|=n;break}u=u.next}}else if(i.tag===10)a=i.type===e.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(H(341));a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Zd(a,n,e),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===e){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}Rt(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,ci(e,n),s=cn(s),r=r(s),e.flags|=1,Rt(t,e,r,n),e.child;case 14:return r=e.type,s=hn(r,e.pendingProps),s=hn(r.type,s),xg(t,e,r,s,n);case 15:return Zv(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),Pl(t,e),e.tag=1,Bt(r)?(t=!0,tc(e)):t=!1,ci(e,n),Qv(e,r,s),th(e,r,s,n),sh(null,e,r,!0,t,n);case 19:return s1(t,e,n);case 22:return e1(t,e,n)}throw Error(H(156,e.tag))};function _1(t,e){return G0(t,e)}function GS(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function an(t,e,n,r){return new GS(t,e,n,r)}function Of(t){return t=t.prototype,!(!t||!t.isReactComponent)}function KS(t){if(typeof t=="function")return Of(t)?1:0;if(t!=null){if(t=t.$$typeof,t===tf)return 11;if(t===nf)return 14}return 2}function Lr(t,e){var n=t.alternate;return n===null?(n=an(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Dl(t,e,n,r,s,i){var a=2;if(r=t,typeof t=="function")Of(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Gs:return xs(n.children,s,i,e);case ef:a=8,s|=8;break;case Td:return t=an(12,n,e,s|2),t.elementType=Td,t.lanes=i,t;case Id:return t=an(13,n,e,s),t.elementType=Id,t.lanes=i,t;case kd:return t=an(19,n,e,s),t.elementType=kd,t.lanes=i,t;case R0:return Jc(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case C0:a=10;break e;case A0:a=9;break e;case tf:a=11;break e;case nf:a=14;break e;case vr:a=16,r=null;break e}throw Error(H(130,t==null?t:typeof t,""))}return e=an(a,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function xs(t,e,n,r){return t=an(7,t,r,e),t.lanes=n,t}function Jc(t,e,n,r){return t=an(22,t,r,e),t.elementType=R0,t.lanes=n,t.stateNode={isHidden:!1},t}function cd(t,e,n){return t=an(6,t,null,e),t.lanes=n,t}function ud(t,e,n){return e=an(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function YS(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$u(0),this.expirationTimes=$u(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$u(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Mf(t,e,n,r,s,i,a,c,u){return t=new YS(t,e,n,c,u),e===1?(e=1,i===!0&&(e|=8)):e=0,i=an(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},wf(i),t}function QS(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function w1(t){if(!t)return Wr;t=t._reactInternals;e:{if(Ds(t)!==t||t.tag!==1)throw Error(H(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Bt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(H(171))}if(t.tag===1){var n=t.type;if(Bt(n))return wv(t,n,e)}return e}function S1(t,e,n,r,s,i,a,c,u){return t=Mf(n,r,!0,t,s,i,a,c,u),t.context=w1(null),n=t.current,r=jt(),s=Vr(n),i=Yn(r,s),i.callback=e??null,Nr(n,i,s),t.current.lanes=s,Ea(t,s,r),Wt(t,r),t}function Zc(t,e,n,r){var s=e.current,i=jt(),a=Vr(s);return n=w1(n),e.context===null?e.context=n:e.pendingContext=n,e=Yn(i,a),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Nr(s,e,a),t!==null&&(xn(t,s,a,i),Cl(t,s,a)),a}function pc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Pg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function zf(t,e){Pg(t,e),(t=t.alternate)&&Pg(t,e)}function XS(){return null}var E1=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ff(t){this._internalRoot=t}eu.prototype.render=Ff.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(H(409));Zc(t,e,null,null)};eu.prototype.unmount=Ff.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ts(function(){Zc(null,t,null,null)}),e[Jn]=null}};function eu(t){this._internalRoot=t}eu.prototype.unstable_scheduleHydration=function(t){if(t){var e=ev();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_r.length&&e!==0&&e<_r[n].priority;n++);_r.splice(n,0,t),n===0&&nv(t)}};function Uf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function tu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function jg(){}function JS(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=pc(a);i.call(d)}}var a=S1(e,r,t,0,null,!1,!1,"",jg);return t._reactRootContainer=a,t[Jn]=a.current,Zo(t.nodeType===8?t.parentNode:t),Ts(),a}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var c=r;r=function(){var d=pc(u);c.call(d)}}var u=Mf(t,0,!1,null,null,!1,!1,"",jg);return t._reactRootContainer=u,t[Jn]=u.current,Zo(t.nodeType===8?t.parentNode:t),Ts(function(){Zc(e,u,n,r)}),u}function nu(t,e,n,r,s){var i=n._reactRootContainer;if(i){var a=i;if(typeof s=="function"){var c=s;s=function(){var u=pc(a);c.call(u)}}Zc(e,a,t,s)}else a=JS(n,e,t,s,r);return pc(a)}J0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=xo(e.pendingLanes);n!==0&&(of(e,n|1),Wt(e,Ye()),!(Te&6)&&(Ei=Ye()+500,es()))}break;case 13:Ts(function(){var r=Zn(t,1);if(r!==null){var s=jt();xn(r,t,1,s)}}),zf(t,1)}};af=function(t){if(t.tag===13){var e=Zn(t,134217728);if(e!==null){var n=jt();xn(e,t,134217728,n)}zf(t,134217728)}};Z0=function(t){if(t.tag===13){var e=Vr(t),n=Zn(t,e);if(n!==null){var r=jt();xn(n,t,e,r)}zf(t,e)}};ev=function(){return Ae};tv=function(t,e){var n=Ae;try{return Ae=t,e()}finally{Ae=n}};Od=function(t,e,n){switch(e){case"input":if(Rd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=qc(r);if(!s)throw Error(H(90));j0(r),Rd(r,s)}}}break;case"textarea":D0(t,n);break;case"select":e=n.value,e!=null&&ii(t,!!n.multiple,e,!1)}};U0=Df;B0=Ts;var ZS={usingClientEntryPoint:!1,Events:[Ta,Xs,qc,z0,F0,Df]},mo={findFiberByHostInstance:fs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},eE={bundleType:mo.bundleType,version:mo.version,rendererPackageName:mo.rendererPackageName,rendererConfig:mo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ir.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=H0(t),t===null?null:t.stateNode},findFiberByHostInstance:mo.findFiberByHostInstance||XS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pl.isDisabled&&pl.supportsFiber)try{Bc=pl.inject(eE),Nn=pl}catch{}}Zt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ZS;Zt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Uf(e))throw Error(H(200));return QS(t,e,null,n)};Zt.createRoot=function(t,e){if(!Uf(t))throw Error(H(299));var n=!1,r="",s=E1;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Mf(t,1,!1,null,null,n,!1,r,s),t[Jn]=e.current,Zo(t.nodeType===8?t.parentNode:t),new Ff(e)};Zt.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(H(188)):(t=Object.keys(t).join(","),Error(H(268,t)));return t=H0(e),t=t===null?null:t.stateNode,t};Zt.flushSync=function(t){return Ts(t)};Zt.hydrate=function(t,e,n){if(!tu(e))throw Error(H(200));return nu(null,t,e,!0,n)};Zt.hydrateRoot=function(t,e,n){if(!Uf(t))throw Error(H(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",a=E1;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=S1(e,null,t,1,n??null,s,!1,i,a),t[Jn]=e.current,Zo(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new eu(e)};Zt.render=function(t,e,n){if(!tu(e))throw Error(H(200));return nu(null,t,e,!1,n)};Zt.unmountComponentAtNode=function(t){if(!tu(t))throw Error(H(40));return t._reactRootContainer?(Ts(function(){nu(null,null,t,!1,function(){t._reactRootContainer=null,t[Jn]=null})}),!0):!1};Zt.unstable_batchedUpdates=Df;Zt.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!tu(n))throw Error(H(200));if(t==null||t._reactInternals===void 0)throw Error(H(38));return nu(t,e,n,!1,r)};Zt.version="18.3.1-next-f1338f8080-20240426";function b1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(b1)}catch(t){console.error(t)}}b1(),b0.exports=Zt;var T1=b0.exports,Ng=T1;Ed.createRoot=Ng.createRoot,Ed.hydrateRoot=Ng.hydrateRoot;var tE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const nE=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),rE=(t,e)=>{const n=z.forwardRef(({color:r="currentColor",size:s=24,strokeWidth:i=2,absoluteStrokeWidth:a,children:c,...u},d)=>z.createElement("svg",{ref:d,...tE,width:s,height:s,stroke:r,strokeWidth:a?Number(i)*24/Number(s):i,className:`lucide lucide-${nE(t)}`,...u},[...e.map(([p,y])=>z.createElement(p,y)),...(Array.isArray(c)?c:[c])||[]]));return n.displayName=`${t}`,n};var he=rE;const la=he("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]),gh=he("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),yh=he("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]),Us=he("ArrowUpCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 12-4-4-4 4",key:"177agl"}],["path",{d:"M12 16V8",key:"1sbj14"}]]),sE=he("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]),bi=he("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]),I1=he("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]),mc=he("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]),iE=he("Calendar",[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",ry:"2",key:"eu3xkr"}],["line",{x1:"16",x2:"16",y1:"2",y2:"6",key:"m3sa8f"}],["line",{x1:"8",x2:"8",y1:"2",y2:"6",key:"18kwsl"}],["line",{x1:"3",x2:"21",y1:"10",y2:"10",key:"xt86sb"}]]),mn=he("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["polyline",{points:"22 4 12 14.01 9 11.01",key:"6xbx8j"}]]),oE=he("Check",[["polyline",{points:"20 6 9 17 4 12",key:"10jjfj"}]]),aE=he("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),gs=he("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),Dg=he("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),k1=he("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]),lE=he("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]),vh=he("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]),xh=he("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),C1=he("FileText",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["line",{x1:"16",x2:"8",y1:"13",y2:"13",key:"14keom"}],["line",{x1:"16",x2:"8",y1:"17",y2:"17",key:"17nazh"}],["line",{x1:"10",x2:"8",y1:"9",y2:"9",key:"1a5vjj"}]]),Vg=he("FolderPlus",[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["line",{x1:"12",x2:"12",y1:"10",y2:"16",key:"3c25pp"}],["line",{x1:"9",x2:"15",y1:"13",y2:"13",key:"10hoct"}]]),_h=he("GraduationCap",[["path",{d:"M22 10v6M2 10l10-5 10 5-10 5z",key:"1ef52a"}],["path",{d:"M6 12v5c3 3 9 3 12 0v-5",key:"1f75yj"}]]),cE=he("KeySquare",[["path",{d:"M12.4 2.7c.9-.9 2.5-.9 3.4 0l5.5 5.5c.9.9.9 2.5 0 3.4l-3.7 3.7c-.9.9-2.5.9-3.4 0L8.7 9.8c-.9-.9-.9-2.5 0-3.4Z",key:"9li5bk"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M9.4 10.6 2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4",key:"1ym3zm"}]]),uE=he("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]),Ce=he("Loader2",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]),dE=he("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]),Lg=he("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]),jn=he("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]),hE=he("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]),fE=he("Pencil",[["path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",key:"5qss01"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]),ru=he("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]),wh=he("Receipt",[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z",key:"wqdwcb"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17V7",key:"pyj7ub"}]]),pE=he("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]),mE=he("School",[["path",{d:"m4 6 8-4 8 4",key:"1q0ilc"}],["path",{d:"m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2",key:"1vwozw"}],["path",{d:"M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4",key:"cpkuc4"}],["path",{d:"M18 5v17",key:"1sw6gf"}],["path",{d:"M6 5v17",key:"1xfsm0"}],["circle",{cx:"12",cy:"9",r:"2",key:"1092wv"}]]),ca=he("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),gE=he("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),A1=he("Shield",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",key:"3xmgem"}]]),yE=he("Tag",[["path",{d:"M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z",key:"14b2ls"}],["path",{d:"M7 7h.01",key:"7u93v4"}]]),ua=he("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]),R1=he("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]),vE=he("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]),Is=he("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]),Bf=he("Wallet",[["path",{d:"M21 12V7H5a2 2 0 0 1 0-4h14v4",key:"195gfw"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h16v-5",key:"195n9w"}],["path",{d:"M18 12a2 2 0 0 0 0 4h4v-4Z",key:"vllfpd"}]]),Pt=he("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),P1=`/* Copy everything from the original globals.css up to the WELCOME PAGE STYLES section */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=DM+Mono:wght@400;500&display=swap');

:root {
  /* Primary Greens - Richer, Deeper */
  --g900: #0a3d21;
  --g800: #0d4f2b;
  --g700: #116638;
  --g600: #158c4d;
  --g500: #1db462;
  --g400: #34d87a;
  --g300: #6ee7a0;
  --g200: #a7f3c9;
  --g100: #d1fae5;
  --g50: #ecfdf5;
  
  /* Accent - Warm Gold */
  --gold: #f59e0b;
  --gold-light: #fbbf24;
  --gold-dark: #d97706;
  
  /* Neutrals - Warmer */
  --s900: #0c1017;
  --s800: #1a1f2e;
  --s700: #2d3548;
  --s600: #475569;
  --s500: #64748b;
  --s400: #94a3b8;
  --s300: #cbd5e1;
  --s200: #e2e8f0;
  --s100: #f1f5f9;
  --s50: #f8fafc;
  
  /* Status Colors */
  --r500: #ef4444;
  --r100: #fee2e2;
  --r50: #fef2f2;
  --b500: #2563eb;
  --b100: #dbeafe;
  --b50: #eff6ff;
  --a500: #f59e0b;
  --a100: #fde68a;
  --a50: #fffbeb;
  
  /* Shadows */
  --sh-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --sh-md: 0 4px 12px rgba(0, 0, 0, 0.08);
  --sh-lg: 0 8px 30px rgba(0, 0, 0, 0.1);
  --sh-xl: 0 20px 60px rgba(0, 0, 0, 0.12);
  --sh-glow: 0 0 40px rgba(29, 180, 98, 0.3);
  
  /* Radii */
  --r: 10px;
  --rl: 16px;
  --rxl: 22px;
  
  /* Fonts */
  --font: 'Outfit', system-ui, sans-serif;
  --mono: 'DM Mono', monospace;
  
  /* Transitions */
  --tr: 0.22s cubic-bezier(0.4, 0, 0.2, 1);
  --tr-bounce: 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body, #root {
  margin: 0;
  padding: 0;
  height: 100%;
  width: 100%;
  overflow-x: hidden;
}

body {
  font-family: var(--font);
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

/* ═══════════════════════════════════════════════════════════
   ANIMATIONS
═══════════════════════════════════════════════════════════ */

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.ai {
  animation: fadeUp 0.42s cubic-bezier(0.4, 0, 0.2, 1) both;
}

.ai-1 { animation-delay: 0.06s; }
.ai-2 { animation-delay: 0.12s; }
.ai-3 { animation-delay: 0.18s; }
.ai-4 { animation-delay: 0.24s; }

@keyframes toastIn {
  from {
    opacity: 0;
    transform: translateX(110%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.toast-a {
  animation: toastIn 0.32s cubic-bezier(0.4, 0, 0.2, 1) both;
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.88);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-a {
  animation: modalIn 0.28s cubic-bezier(0.4, 0, 0.2, 1) both;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.spin {
  animation: spin 0.7s linear infinite;
}

@keyframes successPulse {
  0% { transform: scale(1); }
  40% { transform: scale(1.14); }
  100% { transform: scale(1); }
}

.pulse {
  animation: successPulse 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes blobFloat {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(20px, -15px) scale(1.06);
  }
  66% {
    transform: translate(-15px, 10px) scale(0.96);
  }
}

.blob {
  animation: blobFloat 8s ease-in-out infinite;
  pointer-events: none;
}

.blob-2 {
  animation-delay: -3s;
  animation-duration: 11s;
}

.blob-3 {
  animation-delay: -6s;
  animation-duration: 9s;
}

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes glow {
  0%, 100% { box-shadow: 0 0 20px rgba(29, 180, 98, 0.3); }
  50% { box-shadow: 0 0 40px rgba(29, 180, 98, 0.5), 0 0 60px rgba(29, 180, 98, 0.2); }
}

@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* ═══════════════════════════════════════════════════════════
   FORM ELEMENTS
═══════════════════════════════════════════════════════════ */

.otp-box:focus {
  border-color: var(--g600) !important;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.18), 0 0 12px rgba(22, 163, 74, 0.12);
}

.otp-box.filled {
  border-color: var(--g500) !important;
  background: var(--g50) !important;
  color: var(--g800) !important;
}

.inp:focus {
  border-color: var(--g500) !important;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14);
}

/* ── Beautiful Custom Select / Dropdown ── */
select,
select.inp {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background-color: #fff;
  background-image:
    url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%2364748b' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 10px 6px;
  padding: 10px 42px 10px 14px !important;
  border: 1.5px solid var(--s200);
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  font-family: var(--font);
  color: var(--s700);
  cursor: pointer;
  transition:
    border-color 0.25s cubic-bezier(.4,0,.2,1),
    box-shadow 0.25s cubic-bezier(.4,0,.2,1),
    background-color 0.25s cubic-bezier(.4,0,.2,1),
    transform 0.15s cubic-bezier(.4,0,.2,1);
  outline: none;
  line-height: 1.4;
  min-height: 40px;
  position: relative;
}

select:hover,
select.inp:hover {
  border-color: var(--g400) !important;
  background-color: var(--g50) !important;
  background-image:
    url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%2316a34a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  box-shadow: 0 2px 8px rgba(22,163,74,0.08);
}

select:focus,
select.inp:focus {
  border-color: var(--g500) !important;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14), 0 2px 8px rgba(22,163,74,0.06);
  background-color: #fff !important;
  background-image:
    url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 5L5 1L9 5' stroke='%2316a34a' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
}

select:active {
  transform: scale(0.985);
}

select:disabled,
select.inp:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background-color: var(--s50) !important;
}

/* Option styling (Chrome/Edge/Opera) */
select option {
  font-family: var(--font);
  font-size: 13.5px;
  font-weight: 500;
  color: var(--s700);
  padding: 10px 14px;
  background: #fff;
  border: none;
  min-height: 38px;
  line-height: 1.6;
}

select option:checked {
  background: linear-gradient(135deg, var(--g50), var(--g100)) !important;
  color: var(--g800) !important;
  font-weight: 600;
}

select option:hover {
  background: var(--g50) !important;
}

/* Firefox option styling */
@-moz-document url-prefix() {
  select option {
    padding: 8px 12px;
  }
  select option:checked {
    background: var(--g100) !important;
    color: var(--g800) !important;
  }
}

/* Modal selects - slightly different sizing */
.modal-form select,
.modal-form select.inp {
  min-height: 42px;
  font-size: 13.5px;
}

/* ═══════════════════════════════════════════════════════════
   CUSTOM SELECT DROPDOWN
═══════════════════════════════════════════════════════════ */

.custom-select-root {
  font-family: var(--font);
}

.custom-select-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 14px;
  background: #fff;
  border: 1.5px solid var(--s200);
  border-radius: 10px;
  font-family: var(--font);
  font-size: 13.5px;
  font-weight: 500;
  color: var(--s800);
  cursor: pointer;
  transition:
    border-color 0.2s cubic-bezier(.4,0,.2,1),
    box-shadow 0.2s cubic-bezier(.4,0,.2,1),
    background 0.2s cubic-bezier(.4,0,.2,1);
  outline: none;
  text-align: left;
  gap: 10px;
  min-height: 40px;
}

.custom-select-trigger:hover {
  border-color: var(--g400);
  background: var(--g50);
}

.custom-select-trigger.open {
  border-color: var(--g500);
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.12);
  background: #fff;
}

.custom-select-trigger:focus-visible {
  border-color: var(--g500);
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14);
}

.custom-select-trigger.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: var(--s50);
}

.custom-select-label {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  line-height: 1.3;
}

.custom-select-label.placeholder {
  color: var(--s400);
}

.custom-select-chevron {
  flex-shrink: 0;
  color: var(--s400);
  transition: transform 0.25s cubic-bezier(.4,0,.2,1), color 0.2s;
}

.custom-select-trigger:hover .custom-select-chevron {
  color: var(--g600);
}

.custom-select-chevron.flipped {
  transform: rotate(180deg);
  color: var(--g600);
}

/* The dropdown popup — rendered via portal at body level */
.custom-select-dropdown {
  background: #fff;
  border: 1px solid var(--s200);
  border-radius: 14px;
  box-shadow:
    0 12px 36px rgba(0,0,0,.10),
    0 4px 12px rgba(0,0,0,.06),
    0 0 0 1px rgba(0,0,0,.03);
  z-index: 99999;
  padding: 6px;
  max-height: 260px;
  overflow-y: auto;
  overflow-x: hidden;
  font-family: var(--font);

  animation: selectDropIn 0.18s cubic-bezier(.2,.6,.35,1);
}

.custom-select-dropdown.above {
  animation: selectDropInAbove 0.18s cubic-bezier(.2,.6,.35,1);
}

@keyframes selectDropIn {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes selectDropInAbove {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Dropdown scrollbar */
.custom-select-dropdown::-webkit-scrollbar {
  width: 5px;
}

.custom-select-dropdown::-webkit-scrollbar-track {
  background: transparent;
  margin: 6px 0;
}

.custom-select-dropdown::-webkit-scrollbar-thumb {
  background: var(--s200);
  border-radius: 10px;
}

.custom-select-dropdown::-webkit-scrollbar-thumb:hover {
  background: var(--s300);
}

/* Each option */
.custom-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 9px 12px;
  border: none;
  background: transparent;
  font-family: var(--font);
  font-size: 13.5px;
  font-weight: 500;
  color: var(--s700);
  cursor: pointer;
  border-radius: 9px;
  text-align: left;
  gap: 8px;
  transition:
    background 0.12s,
    color 0.12s,
    transform 0.1s;
  line-height: 1.4;
}

.custom-select-option:hover {
  background: var(--g50);
  color: var(--g800);
}

.custom-select-option:active {
  transform: scale(0.985);
}

.custom-select-option.active {
  background: linear-gradient(135deg, var(--g50), var(--g100));
  color: var(--g800);
  font-weight: 600;
}

.custom-select-option-text {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.custom-select-check {
  flex-shrink: 0;
  color: var(--g600);
  animation: checkPop 0.2s cubic-bezier(.34,1.56,.64,1);
}

@keyframes checkPop {
  from { transform: scale(0); }
  to { transform: scale(1); }
}

/* ═══════════════════════════════════════════════════════════
   BUTTON STYLES
═══════════════════════════════════════════════════════════ */

.bp:hover {
  background: var(--g800) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(29, 180, 98, 0.4) !important;
}

.bp:active {
  transform: translateY(0);
}

.bs:hover {
  border-color: var(--s300) !important;
  box-shadow: var(--sh-sm);
  background: var(--s50) !important;
}

.bg:hover {
  background: var(--s100) !important;
  color: var(--s800) !important;
}

.br:hover {
  background: #dc2626 !important;
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(239, 68, 68, 0.35) !important;
}

.bd:hover {
  background: var(--r100) !important;
}

.nb:hover {
  background: var(--g50) !important;
  color: var(--g700) !important;
}

.cl:hover {
  transform: translateY(-2px);
  box-shadow: var(--sh-md);
}

.trow:hover {
  background: var(--g50) !important;
}

.pf {
  background: linear-gradient(90deg, var(--g600), var(--g400));
  box-shadow: 0 0 8px rgba(22, 163, 74, 0.3);
}

/* ═══════════════════════════════════════════════════════════
   SCROLLBAR
═══════════════════════════════════════════════════════════ */

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--s200);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--s300);
}

/* ═══════════════════════════════════════════════════════════
   AUTH SHELL
═══════════════════════════════════════════════════════════ */

.auth-shell {
  min-height: 100vh;
  min-height: 100dvh;
}


/* ═══════════════════════════════════════════════════════════
   AUTH SHELL
═══════════════════════════════════════════════════════════ */

.auth-shell {
  min-height: 100vh;
  min-height: 100dvh;
}

/* ═══════════════════════════════════════════════════════════
   LANDING PAGE STYLES + ANIMATIONS
═══════════════════════════════════════════════════════════ */

/* ── Keyframes ── */

@keyframes lp-fadeUp {
  from { opacity: 0; transform: translateY(36px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes lp-fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes lp-slideInLeft {
  from { opacity: 0; transform: translateX(-50px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes lp-slideInRight {
  from { opacity: 0; transform: translateX(50px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes lp-scaleIn {
  from { opacity: 0; transform: scale(0.88); }
  to { opacity: 1; transform: scale(1); }
}

@keyframes lp-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

@keyframes lp-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

@keyframes lp-pulse-ring {
  0% { box-shadow: 0 0 0 0 rgba(22,163,74,.25); }
  70% { box-shadow: 0 0 0 16px rgba(22,163,74,0); }
  100% { box-shadow: 0 0 0 0 rgba(22,163,74,0); }
}

@keyframes lp-gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes lp-counter-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes lp-badge-pop {
  0% { opacity: 0; transform: scale(0.6) translateY(10px); }
  60% { transform: scale(1.08) translateY(-2px); }
  100% { opacity: 1; transform: scale(1) translateY(0); }
}

@keyframes lp-nav-slide {
  from { opacity: 0; transform: translateY(-12px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes lp-draw-line {
  from { width: 0; }
  to { width: 100%; }
}

@keyframes lp-icon-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.08); }
}

@keyframes lp-glow {
  0%, 100% { box-shadow: 0 0 8px rgba(22,163,74,.2); }
  50% { box-shadow: 0 0 20px rgba(22,163,74,.35); }
}

/* ── Scroll-reveal states ── */

.lp-hidden {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1);
}

.lp-visible {
  opacity: 1;
  transform: translateY(0);
  transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1);
}

/* ── Gradient animated text ── */

.lp-gradient-text {
  background-image: linear-gradient(135deg, var(--g600), var(--g400), var(--g600));
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: lp-shimmer 4s linear infinite;
}

/* ── Counter pop ── */

.lp-counter {
  animation: lp-counter-up 0.6s cubic-bezier(.22,1,.36,1) 0.6s both;
}

/* ── Icon breathing pulse ── */

.lp-icon-pulse {
  animation: lp-icon-pulse 3s ease-in-out infinite;
}

/* ── Nav logo glow ── */

.lp-nav-logo {
  animation: lp-glow 4s ease-in-out infinite;
  transition: transform .3s;
}

.lp-nav-logo:hover {
  transform: rotate(-8deg) scale(1.1);
}

/* ── Dot entrance ── */

.lp-dot {
  animation: lp-scaleIn 0.3s cubic-bezier(.22,1,.36,1) both;
}

.lp-dot:nth-child(1) { animation-delay: 0.9s; }
.lp-dot:nth-child(2) { animation-delay: 1.0s; }
.lp-dot:nth-child(3) { animation-delay: 1.1s; }

/* ── Scroll-to-top hover ── */

.lp-scroll-top:hover {
  transform: translateY(-4px) scale(1.08) !important;
  box-shadow: 0 8px 28px rgba(22,163,74,.45) !important;
}

/* ── Navigation ── */

.lp-nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255,255,255,0.92);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(0,0,0,.06);
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  animation: lp-nav-slide 0.6s cubic-bezier(.22,1,.36,1) both;
  transition: background .4s, box-shadow .4s, border-color .4s;
}

.lp-nav-solid {
  background: rgba(255,255,255,0.98);
  box-shadow: 0 4px 20px rgba(0,0,0,.06);
  border-bottom-color: transparent;
}

.lp-nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lp-nav-btn {
  background: none;
  border: none;
  color: var(--s600);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  padding: 8px 14px;
  border-radius: 8px;
  transition: all .3s cubic-bezier(.22,1,.36,1);
  font-family: var(--font);
  position: relative;
}

.lp-nav-btn::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--g500);
  border-radius: 1px;
  transition: all .3s cubic-bezier(.22,1,.36,1);
  transform: translateX(-50%);
}

.lp-nav-btn:hover {
  color: var(--g700);
}

.lp-nav-btn:hover::after {
  width: 60%;
}

.lp-cta-sm {
  background: var(--g600);
  color: #fff;
  border: none;
  font-size: 13.5px;
  font-weight: 600;
  cursor: pointer;
  padding: 9px 20px;
  border-radius: 10px;
  font-family: var(--font);
  box-shadow: 0 2px 8px rgba(22,163,74,.3);
  transition: all .35s cubic-bezier(.22,1,.36,1);
  position: relative;
  overflow: hidden;
}

.lp-cta-sm::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent);
  transition: left .5s;
}

.lp-cta-sm:hover {
  background: var(--g700);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(22,163,74,.4);
}

.lp-cta-sm:hover::before {
  left: 100%;
}

.lp-hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  flex-direction: column;
  gap: 5px;
}

.lp-hamburger div {
  width: 22px;
  height: 2px;
  background: var(--s700);
  border-radius: 2px;
  transition: all .3s cubic-bezier(.22,1,.36,1);
}

.lp-hamburger:hover div:nth-child(1) { transform: translateX(3px); }
.lp-hamburger:hover div:nth-child(3) { transform: translateX(-3px); }

/* ── Hero ── */

.lp-hero {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 24px 80px;
  display: flex;
  align-items: center;
  gap: 60px;
  flex-wrap: wrap;
}

.lp-hero-text {
  animation: lp-slideInLeft 0.8s cubic-bezier(.22,1,.36,1) 0.15s both;
}

.lp-hero-visual {
  animation: lp-slideInRight 0.8s cubic-bezier(.22,1,.36,1) 0.3s both;
}

.lp-badge {
  animation: lp-badge-pop 0.6s cubic-bezier(.22,1,.36,1) 0.4s both;
  transition: all .3s;
}

.lp-badge:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 14px rgba(22,163,74,.2);
}

.lp-hero-title {
  animation: lp-fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.5s both;
}

.lp-hero-desc {
  animation: lp-fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.65s both;
}

.lp-hero-buttons {
  animation: lp-fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.8s both;
}

/* Hero primary CTA shimmer */
.lp-btn-hero {
  position: relative;
  overflow: hidden;
  transition: all .35s cubic-bezier(.22,1,.36,1);
}

.lp-btn-hero::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.2), transparent);
  transition: left .6s;
}

.lp-btn-hero:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 28px rgba(22,163,74,.45) !important;
}

.lp-btn-hero:hover::after {
  left: 100%;
}

.lp-btn-hero:active {
  transform: translateY(-1px);
}

.lp-btn-secondary {
  transition: all .3s cubic-bezier(.22,1,.36,1);
}

.lp-btn-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0,0,0,.08);
  border-color: var(--s300) !important;
}

/* Dashboard mockup */
.lp-mockup {
  transition: all .4s cubic-bezier(.22,1,.36,1);
  animation: lp-float 6s ease-in-out infinite;
}

.lp-mockup:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 80px rgba(0,0,0,.12), 0 8px 24px rgba(0,0,0,.06) !important;
}

.lp-mockup-stat {
  animation: lp-counter-up 0.5s cubic-bezier(.22,1,.36,1) both;
}

.lp-mockup-stat:nth-child(1) { animation-delay: 0.8s; }
.lp-mockup-stat:nth-child(2) { animation-delay: 0.95s; }
.lp-mockup-stat:nth-child(3) { animation-delay: 1.1s; }

/* ── Features Section ── */

.lp-section-header {
  transition: opacity 0.7s cubic-bezier(.22,1,.36,1), transform 0.7s cubic-bezier(.22,1,.36,1);
}

.lp-section-header.lp-hidden {
  opacity: 0;
  transform: translateY(30px);
}

.lp-section-header.lp-visible {
  opacity: 1;
  transform: translateY(0);
}

.lp-feature-card {
  transition: all .35s cubic-bezier(.22,1,.36,1);
  position: relative;
}

.lp-feature-card.lp-hidden {
  opacity: 0;
  transform: translateY(30px);
}

.lp-feature-card.lp-visible {
  opacity: 1;
  transform: translateY(0);
}

.lp-feature-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
  border: 2px solid transparent;
  transition: border-color .3s;
  pointer-events: none;
}

.lp-feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 48px rgba(0,0,0,.08), 0 4px 12px rgba(0,0,0,.04);
}

.lp-feature-card:hover::before {
  border-color: var(--g200);
}

.lp-feature-icon {
  transition: all .35s cubic-bezier(.22,1,.36,1);
}

.lp-feature-card:hover .lp-feature-icon {
  transform: scale(1.1) rotate(-5deg);
  background: var(--g100) !important;
  box-shadow: 0 4px 16px rgba(22,163,74,.2);
}

/* ── Highlights ── */

.lp-highlight {
  transition: all .3s cubic-bezier(.22,1,.36,1);
}

.lp-highlight.lp-hidden {
  opacity: 0;
  transform: translateY(24px);
}

.lp-highlight.lp-visible {
  opacity: 1;
  transform: translateY(0);
}

.lp-highlight:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 28px rgba(0,0,0,.06);
  border-color: var(--g200) !important;
}

.lp-highlight-icon {
  transition: all .3s cubic-bezier(.22,1,.36,1);
  animation: lp-pulse-ring 2.5s ease-out infinite;
}

.lp-highlight:hover .lp-highlight-icon {
  transform: scale(1.15);
  background: var(--g100) !important;
}

/* ── CTA Section ── */

.lp-cta-section {
  background-size: 200% 200%;
  transition: all .4s cubic-bezier(.22,1,.36,1);
}

.lp-cta-section.lp-hidden {
  opacity: 0;
  transform: scale(0.92);
}

.lp-cta-section.lp-visible {
  opacity: 1;
  transform: scale(1);
}

.lp-cta-section:hover {
  animation: lp-gradient-shift 4s ease-in-out infinite;
  box-shadow: 0 20px 60px rgba(22,163,74,.25);
}

.lp-cta-btn {
  transition: all .35s cubic-bezier(.22,1,.36,1);
  position: relative;
  overflow: hidden;
}

.lp-cta-btn::after {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(22,163,74,.1), transparent);
  transition: left .5s;
}

.lp-cta-btn:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 8px 24px rgba(0,0,0,.2) !important;
}

.lp-cta-btn:hover::after {
  left: 100%;
}

/* ── Footer ── */

.lp-footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 32px;
  margin-bottom: 40px;
  transition: opacity 0.6s, transform 0.6s;
}

.lp-footer-grid.lp-hidden {
  opacity: 0;
  transform: translateY(20px);
}

.lp-footer-grid.lp-visible {
  opacity: 1;
  transform: translateY(0);
}

.lp-footer-link {
  transition: all .25s;
}

.lp-footer-link:hover {
  color: var(--g600) !important;
  transform: translateX(3px);
}

/* ── Modal ── */

.lp-modal-overlay {
  animation: lp-fadeIn 0.25s ease both;
}

.lp-modal-card {
  animation: lp-scaleIn 0.35s cubic-bezier(.22,1,.36,1) 0.05s both;
}

.lp-modal-icon {
  animation: lp-pulse-ring 2s ease-out infinite;
}

/* ── Mobile Menu ── */

.lp-mobile-overlay {
  animation: lp-fadeIn 0.2s ease both;
}

.lp-mobile-menu {
  animation: lp-fadeUp 0.3s cubic-bezier(.22,1,.36,1) both;
}

/* ── Decorative floating orbs for CTA ── */

.lp-orb {
  border-radius: 50%;
  position: absolute;
  pointer-events: none;
}

.lp-orb-1 {
  animation: lp-float 8s ease-in-out infinite;
}

.lp-orb-2 {
  animation: lp-float 6s ease-in-out infinite reverse;
}

/* ── Responsive ── */

@media (max-width: 768px) {
  .lp-nav-links {
    display: none;
  }
  .lp-hamburger {
    display: flex;
  }
  .lp-hero {
    padding: 40px 20px 60px;
    gap: 40px;
  }
  .lp-footer-grid {
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }
}

@media (max-width: 480px) {
  .lp-footer-grid {
    grid-template-columns: 1fr;
  }
}

/* ── Reduced motion ── */

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-delay: 0ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* ═══════════════════════════════════════════════════════════

/* ═══════════════════════════════════════════════════════════
   FOOTER STYLES - FIXED
═══════════════════════════════════════════════════════════ */

.welcome-footer {
  width: 100%;
  flex-shrink: 0;
  background: linear-gradient(135deg, #0a3d21 0%, #0d4f2b 50%, var(--g900) 100%);
}

.site-footer {
  background: linear-gradient(135deg, #0a3d21 0%, #0d4f2b 50%, var(--g900) 100%);
  padding: 16px 20px;
  text-align: center;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
  border-top: 1px solid rgba(255,255,255,0.1);
}

.site-footer p {
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin: 0;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

/* ═══════════════════════════════════════════════════════════
   SCROLLBAR STYLES
═══════════════════════════════════════════════════════════ */

::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--s200);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--s300);
}

/* Custom scrollbar for modal content */
.modal-a::-webkit-scrollbar,
.custom-scrollbar::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.modal-a::-webkit-scrollbar-track,
.custom-scrollbar::-webkit-scrollbar-track {
  background: var(--s100);
  border-radius: 10px;
}

.modal-a::-webkit-scrollbar-thumb,
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, var(--g400), var(--g500));
  border-radius: 10px;
  border: 2px solid var(--s100);
}

.modal-a::-webkit-scrollbar-thumb:hover,
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, var(--g500), var(--g600));
}

.modal-a,
.custom-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--g400) var(--s100);
}

.student-select-list::-webkit-scrollbar {
  width: 6px;
}

.student-select-list::-webkit-scrollbar-track {
  background: var(--s50);
  border-radius: 10px;
}

.student-select-list::-webkit-scrollbar-thumb {
  background: linear-gradient(135deg, var(--g300), var(--g400));
  border-radius: 10px;
}

.student-select-list::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(135deg, var(--g400), var(--g500));
}

.autocomplete-dropdown::-webkit-scrollbar {
  width: 6px;
}

.autocomplete-dropdown::-webkit-scrollbar-track {
  background: #fff;
  border-radius: 0 0 9px 9px;
}

.autocomplete-dropdown::-webkit-scrollbar-thumb {
  background: var(--s300);
  border-radius: 10px;
}

.autocomplete-dropdown::-webkit-scrollbar-thumb:hover {
  background: var(--s400);
}`;function ml(t=.15){const e=z.useRef(null),[n,r]=z.useState(!1);return z.useEffect(()=>{const s=e.current;if(!s)return;const i=new IntersectionObserver(([a])=>{a.isIntersecting&&(r(!0),i.unobserve(s))},{threshold:t});return i.observe(s),()=>i.disconnect()},[t]),[e,n]}function xE({onGetStarted:t}){const[e,n]=z.useState(!1),[r,s]=z.useState(!1),[i,a]=z.useState(!1),[c,u]=z.useState(0),[d,p]=z.useState(!1),[y,g]=ml(.1),[b,A]=ml(.15),[C,V]=ml(.15),[v,S]=ml(.1);z.useEffect(()=>{const P=()=>{u(window.scrollY),p(window.scrollY>40)};return window.addEventListener("scroll",P,{passive:!0}),()=>window.removeEventListener("scroll",P)},[]);const _=z.useCallback(()=>{window.scrollTo({top:0,behavior:"smooth"})},[]),j=[{icon:bi,title:"Real-time Tracking",desc:"Monitor student balances and payment history in real-time with our intuitive administrative dashboard."},{icon:k1,title:"Seamless Payments",desc:"Record payments via Mobile Money, Cash, or Bank Transfer with instant digital receipts for every transaction."},{icon:C1,title:"Automated Reports",desc:"One-click financial summaries and PDF export. Filter by class, term, or student for complete transparency."}],L=[{icon:A1,text:"OTP Email Verification"},{icon:Is,text:"Multi-Admin Support"},{icon:Dg,text:"Instant Balance Updates"},{icon:mn,text:"Any School Type"}];return o.jsxs("div",{style:{fontFamily:"var(--font)",background:"#fff",overflowX:"hidden"},children:[o.jsx("style",{children:P1}),o.jsxs("nav",{className:`lp-nav ${d?"lp-nav-solid":""}`,children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[o.jsx("div",{className:"lp-nav-logo",style:{width:36,height:36,borderRadius:10,overflow:"hidden",boxShadow:"0 2px 8px rgba(22,163,74,.2)"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:18,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"myFeesTracker"})]}),o.jsxs("div",{className:"lp-nav-links",children:[o.jsx("button",{onClick:()=>{var P;return(P=document.getElementById("features"))==null?void 0:P.scrollIntoView({behavior:"smooth"})},className:"lp-nav-btn",children:"Features"}),o.jsx("button",{onClick:()=>n(!0),className:"lp-nav-btn",children:"Pricing"}),o.jsx("div",{style:{width:1,height:24,background:"var(--s200)",margin:"0 8px"}}),o.jsx("button",{onClick:t,className:"lp-nav-btn",style:{color:"var(--g700)",fontWeight:600},children:"Sign In"}),o.jsx("button",{onClick:t,className:"lp-cta-sm",children:"Get Started"})]}),o.jsxs("button",{className:"lp-hamburger",onClick:()=>a(!i),children:[o.jsx("div",{}),o.jsx("div",{}),o.jsx("div",{style:{width:16}})]})]}),i&&o.jsx("div",{className:"lp-mobile-overlay",style:{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.4)"},onClick:()=>a(!1),children:o.jsxs("div",{className:"lp-mobile-menu",style:{background:"#fff",padding:"20px 24px"},onClick:P=>P.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[o.jsx("span",{style:{fontSize:16,fontWeight:700},children:"Menu"}),o.jsx("button",{onClick:()=>a(!1),style:{background:"none",border:"none",cursor:"pointer"},children:o.jsx(Pt,{size:20})})]}),["Features","Pricing"].map(P=>o.jsx("button",{onClick:()=>{var x;a(!1),P==="Pricing"?n(!0):P==="About"?window.open("https://geowisemedia.com/","_blank"):(x=document.getElementById(P.toLowerCase()))==null||x.scrollIntoView({behavior:"smooth"})},style:{background:"none",border:"none",display:"block",width:"100%",textAlign:"left",padding:"12px 0",fontSize:15,fontWeight:500,color:"var(--s700)",cursor:"pointer",borderBottom:"1px solid var(--s100)",fontFamily:"var(--font)"},children:P},P)),o.jsx("button",{onClick:()=>{a(!1),t()},style:{background:"var(--g600)",color:"#fff",border:"none",fontSize:15,fontWeight:600,cursor:"pointer",padding:"14px 0",borderRadius:12,marginTop:12,width:"100%",fontFamily:"var(--font)"},children:"Get Started"})]})}),o.jsxs("section",{className:"lp-hero",children:[o.jsxs("div",{className:"lp-hero-text",style:{flex:"1 1 400px",minWidth:280},children:[o.jsx("div",{className:"lp-badge",style:{display:"inline-block",background:"var(--g50)",border:"1px solid var(--g200)",borderRadius:20,padding:"6px 16px",marginBottom:24},children:o.jsx("span",{style:{fontSize:12,fontWeight:700,color:"var(--g700)",letterSpacing:".5px",textTransform:"uppercase"},children:"School Fees Records Management"})}),o.jsxs("h1",{className:"lp-hero-title",style:{fontSize:"clamp(32px, 5vw, 52px)",fontWeight:900,lineHeight:1.08,color:"var(--s900)",letterSpacing:"-1.5px",marginBottom:20},children:["Simplify School Fee Management with"," ",o.jsx("span",{className:"lp-gradient-text",children:"myFeesTracker"})]}),o.jsx("p",{className:"lp-hero-desc",style:{fontSize:"clamp(15px, 1.8vw, 18px)",color:"var(--s500)",lineHeight:1.7,marginBottom:32,maxWidth:480},children:"The all-in-one platform for tracking collections, processing payments, and generating financial reports with ease. Modernize your bursary and give parents peace of mind."}),o.jsx("div",{className:"lp-hero-buttons",style:{display:"flex",gap:14,flexWrap:"wrap"},children:o.jsx("button",{onClick:t,className:"lp-btn-hero bp",style:{background:"var(--g600)",color:"#fff",border:"none",fontSize:15,fontWeight:700,cursor:"pointer",padding:"14px 28px",borderRadius:12,fontFamily:"var(--font)",boxShadow:"0 4px 16px rgba(22,163,74,.35)",display:"flex",alignItems:"center",gap:8},children:"Start Free Trial"})})]}),o.jsx("div",{className:"lp-hero-visual",style:{flex:"1 1 400px",minWidth:280,transform:`translateY(${c*-.04}px)`},children:o.jsxs("div",{className:"lp-mockup",style:{background:"linear-gradient(135deg, var(--g50) 0%, #fff 100%)",borderRadius:20,border:"1px solid var(--s100)",padding:20,boxShadow:"0 20px 60px rgba(0,0,0,.08)"},children:[o.jsxs("div",{style:{display:"flex",gap:6,marginBottom:16},children:[o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#ef4444"}}),o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#f59e0b"}}),o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#22c55e"}})]}),o.jsxs("div",{style:{background:"#fff",borderRadius:14,padding:24,border:"1px solid var(--s100)"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:11,color:"var(--s400)",fontWeight:600,textTransform:"uppercase",letterSpacing:".5px"},children:"Total Collected"}),o.jsx("p",{className:"lp-counter",style:{fontSize:28,fontWeight:800,color:"var(--g700)"},children:"UGX 51.7M"})]}),o.jsx("div",{className:"lp-icon-pulse",style:{width:48,height:48,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(bi,{size:24,color:"var(--g600)"})})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12},children:[{label:"Students",val:"342"},{label:"Paid",val:"78%"},{label:"Pending",val:"22%"}].map((P,x)=>o.jsxs("div",{className:"lp-mockup-stat",style:{background:"var(--s50)",borderRadius:10,padding:"12px 10px",textAlign:"center"},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",fontWeight:600},children:P.label}),o.jsx("p",{style:{fontSize:18,fontWeight:800,color:"var(--s800)",marginTop:2},children:P.val})]},x))})]})]})})]}),o.jsx("section",{id:"features",ref:y,style:{background:"var(--s50)",padding:"80px 24px"},children:o.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[o.jsxs("div",{className:`lp-section-header ${g?"lp-visible":"lp-hidden"}`,style:{textAlign:"center",marginBottom:56},children:[o.jsx("p",{style:{fontSize:12,fontWeight:700,color:"var(--g600)",letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:12},children:"Built for Efficiency"}),o.jsx("h2",{style:{fontSize:"clamp(26px, 3.5vw, 38px)",fontWeight:900,color:"var(--s900)",letterSpacing:"-.5px",marginBottom:16},children:"Everything you need to manage school finances"}),o.jsx("p",{style:{fontSize:16,color:"var(--s500)",maxWidth:520,margin:"0 auto",lineHeight:1.7},children:"Stop chasing paper receipts and manual spreadsheets. Our platform automates the tedious work so you can focus on education."})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:24},children:j.map((P,x)=>o.jsxs("div",{className:`lp-feature-card ${g?"lp-visible":"lp-hidden"}`,style:{background:"#fff",borderRadius:16,padding:"32px 28px",border:"1px solid var(--s100)",cursor:"default",transitionDelay:`${x*.15}s`},children:[o.jsx("div",{className:"lp-feature-icon",style:{width:50,height:50,borderRadius:14,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20},children:o.jsx(P.icon,{size:24,color:"var(--g600)"})}),o.jsx("h3",{style:{fontSize:18,fontWeight:700,color:"var(--s900)",marginBottom:10},children:P.title}),o.jsx("p",{style:{fontSize:14.5,color:"var(--s500)",lineHeight:1.7},children:P.desc})]},x))})]})}),o.jsx("section",{ref:b,style:{padding:"60px 24px",maxWidth:1200,margin:"0 auto"},children:o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:20},children:L.map((P,x)=>o.jsxs("div",{className:`lp-highlight ${A?"lp-visible":"lp-hidden"}`,style:{display:"flex",alignItems:"center",gap:14,padding:"20px 18px",borderRadius:14,border:"1px solid var(--s100)",background:"#fff",transitionDelay:`${x*.12}s`},children:[o.jsx("div",{className:"lp-highlight-icon",style:{width:42,height:42,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(P.icon,{size:20,color:"var(--g600)"})}),o.jsx("span",{style:{fontSize:14.5,fontWeight:600,color:"var(--s800)"},children:P.text})]},x))})}),o.jsx("section",{id:"about",ref:C,style:{padding:"40px 24px 80px",maxWidth:1200,margin:"0 auto"},children:o.jsxs("div",{className:`lp-cta-section ${V?"lp-visible":"lp-hidden"}`,style:{background:"linear-gradient(135deg, var(--g700) 0%, var(--g600) 50%, var(--g500) 100%)",borderRadius:24,padding:"60px 40px",textAlign:"center",position:"relative",overflow:"hidden"},children:[o.jsx("div",{className:"lp-orb lp-orb-1",style:{top:-60,right:-60,width:200,height:200,background:"rgba(255,255,255,.06)"}}),o.jsx("div",{className:"lp-orb lp-orb-2",style:{bottom:-40,left:-40,width:150,height:150,background:"rgba(255,255,255,.04)"}}),o.jsx("h2",{style:{fontSize:"clamp(24px, 3.5vw, 36px)",fontWeight:900,color:"#fff",marginBottom:16,position:"relative"},children:"Ready to transform your school's billing?"}),o.jsx("p",{style:{fontSize:16,color:"rgba(255,255,255,.8)",maxWidth:480,margin:"0 auto 32px",lineHeight:1.7,position:"relative"},children:"Join hundreds of schools across the country simplifying their fee collection process today. No hidden costs."}),o.jsxs("div",{style:{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",position:"relative"},children:[o.jsx("button",{onClick:t,className:"lp-cta-btn",style:{background:"#fff",color:"var(--g700)",border:"none",fontSize:15,fontWeight:700,cursor:"pointer",padding:"14px 28px",borderRadius:12,fontFamily:"var(--font)",boxShadow:"0 4px 16px rgba(0,0,0,.15)"},children:"Get Started Now"}),o.jsx("button",{onClick:()=>{var P;return(P=document.getElementById("features"))==null?void 0:P.scrollIntoView({behavior:"smooth"})},style:{background:"transparent",color:"#fff",border:"none",fontSize:15,fontWeight:600,cursor:"pointer",padding:"14px 20px",fontFamily:"var(--font)",textDecoration:"underline",textUnderlineOffset:3,transition:"all .3s"},children:"Learn more →"})]})]})}),o.jsx("footer",{ref:v,style:{borderTop:"1px solid var(--s100)",padding:"48px 24px 24px",background:"#fff"},children:o.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[o.jsxs("div",{className:`lp-footer-grid ${S?"lp-visible":"lp-hidden"}`,children:[o.jsxs("div",{style:{minWidth:180},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14},children:[o.jsx("div",{style:{width:32,height:32,borderRadius:9,overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:16,fontWeight:800,color:"var(--s900)"},children:"myFeesTracker"})]}),o.jsx("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.6},children:"The most reliable platform for modern school financial management. Trusted by educators worldwide."})]}),[{title:"Product",items:["Features","Pricing"]},{title:"Support",items:["Help Center","Contact"]},{title:"Company",items:["About Us","Privacy Policy"]}].map((P,x)=>o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,fontWeight:700,color:"var(--s900)",letterSpacing:".5px",textTransform:"uppercase",marginBottom:14},children:P.title}),o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:P.items.map((m,E)=>o.jsx("button",{className:"lp-footer-link",onClick:()=>{var I;m==="Features"?(I=document.getElementById("features"))==null||I.scrollIntoView({behavior:"smooth"}):m==="About Us"?window.open("https://geowisemedia.com/","_blank"):m==="Help Center"?window.open("mailto:info@geowisemedia.com?subject=myFeesTracker%20Support%20Request&body=Hello%20Geowise%20Media%20Team%2C%0A%0AI%20need%20help%20with%20myFeesTracker.%0A%0ASchool%20Name%3A%20%0AIssue%3A%20%0A%0AThank%20you.","_blank"):m==="Contact"?window.open("tel:+256200909909"):m==="Privacy Policy"?s(!0):n(!0)},style:{background:"none",border:"none",color:"var(--s500)",fontSize:13.5,cursor:"pointer",textAlign:"left",padding:0,fontFamily:"var(--font)",display:"inline-block"},children:m},E))})]},x))]}),o.jsx("div",{style:{borderTop:"1px solid var(--s100)",paddingTop:20,textAlign:"center"},children:o.jsx("p",{style:{fontSize:12.5,color:"var(--s400)"},children:"© 2026 myFeesTracker by Geowise Media. All rights reserved. Built with precision for the modern school."})})]})}),o.jsx("button",{onClick:_,className:"lp-scroll-top",style:{position:"fixed",bottom:28,right:28,width:44,height:44,borderRadius:12,background:"var(--g600)",color:"#fff",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(22,163,74,.35)",zIndex:90,opacity:c>400?1:0,transform:c>400?"translateY(0) scale(1)":"translateY(16px) scale(0.8)",transition:"all .35s cubic-bezier(.22,1,.36,1)",pointerEvents:c>400?"auto":"none"},children:o.jsx(sE,{size:20})}),e&&o.jsx("div",{className:"lp-modal-overlay",style:{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:24},onClick:()=>n(!1),children:o.jsxs("div",{className:"lp-modal-card",style:{background:"#fff",borderRadius:20,padding:"40px 36px",maxWidth:420,width:"100%",textAlign:"center",position:"relative"},onClick:P=>P.stopPropagation(),children:[o.jsx("button",{onClick:()=>n(!1),style:{position:"absolute",top:16,right:16,background:"var(--s50)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all .2s"},children:o.jsx(Pt,{size:16})}),o.jsx("div",{className:"lp-modal-icon",style:{width:64,height:64,borderRadius:"50%",background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"},children:o.jsx(Dg,{size:30,color:"var(--g600)"})}),o.jsx("h3",{style:{fontSize:22,fontWeight:800,color:"var(--s900)",marginBottom:10},children:"Feature Yet to Come"}),o.jsx("p",{style:{fontSize:14.5,color:"var(--s500)",lineHeight:1.7},children:"We're working hard on this feature. It will be available soon. Stay tuned for updates!"}),o.jsx("button",{onClick:()=>n(!1),className:"lp-btn-hero",style:{marginTop:24,background:"var(--g600)",color:"#fff",border:"none",fontSize:14,fontWeight:600,cursor:"pointer",padding:"12px 32px",borderRadius:10,fontFamily:"var(--font)",boxShadow:"0 2px 8px rgba(22,163,74,.3)"},children:"Got it"})]})}),r&&o.jsx("div",{className:"lp-modal-overlay",style:{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},onClick:()=>s(!1),children:o.jsxs("div",{className:"lp-modal-card",style:{background:"#fff",borderRadius:20,padding:"36px 32px",maxWidth:640,width:"100%",maxHeight:"85vh",overflowY:"auto",position:"relative",textAlign:"left"},onClick:P=>P.stopPropagation(),children:[o.jsx("button",{onClick:()=>s(!1),style:{position:"sticky",top:0,float:"right",background:"var(--s50)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:2},children:o.jsx(Pt,{size:16})}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:20},children:[o.jsx("div",{style:{width:36,height:36,borderRadius:10,overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:18,fontWeight:800,color:"var(--s900)"},children:"Privacy Policy"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"Last updated: February 2026"})]})]}),o.jsxs("div",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.8},children:[o.jsx("p",{style:{marginBottom:16},children:'Geowise Media ("we", "us", "our") operates the myFeesTracker platform. This Privacy Policy explains how we collect, use, store, and protect your information when you use our school fees management service.'}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"1. Information We Collect"}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"School Information:"})," School name, school type (primary or secondary), and class/term structure configured during registration."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Administrator Information:"})," Two administrator email addresses and encrypted passwords registered per school account. These are the only individuals who can access your school's data."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Student Records:"})," Student names, classes, academic years, terms, and fee obligations as entered by your school's administrators."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Payment Records:"})," Payment amounts, payment methods (Mobile Money, Cash, Bank Transfer, Cheque), receipt numbers, dates, and associated student information."]}),o.jsxs("p",{style:{marginBottom:16},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Usage Data:"})," We may collect basic usage data such as login times and feature usage to improve our service."]}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"2. How We Use Your Information"}),o.jsx("p",{style:{marginBottom:8},children:"We use the information collected to:"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Provide and maintain the myFeesTracker service"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Enable fee tracking, payment recording, and report generation"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Send email verification codes (OTP) for account security"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Generate PDF receipts and financial reports"}),o.jsx("p",{style:{marginBottom:16,paddingLeft:16},children:"• Improve and develop new features for the platform"}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"3. Data Storage & Security"}),o.jsx("p",{style:{marginBottom:8},children:"Your data is stored securely on Google Firebase infrastructure, which provides enterprise-grade security including encryption at rest and in transit."}),o.jsx("p",{style:{marginBottom:8},children:"Access to each school's data is strictly limited to the two registered administrator email addresses. No other users can view, edit, or access your school's records."}),o.jsx("p",{style:{marginBottom:16},children:"Passwords are securely hashed by Firebase Authentication and are never stored in plain text. We do not have access to your passwords."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"4. Data Sharing"}),o.jsxs("p",{style:{marginBottom:8},children:["We do ",o.jsx("strong",{style:{color:"var(--s900)"},children:"not"})," sell, trade, rent, or share your personal information or school data with any third parties."]}),o.jsx("p",{style:{marginBottom:16},children:"We may disclose information only if required by law or to protect the rights, property, or safety of Geowise Media, our users, or others."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"5. Data Retention"}),o.jsx("p",{style:{marginBottom:8},children:"Your school's data is retained for as long as your account is active. If you wish to delete your school account and all associated data, you may do so through the Settings page within the application."}),o.jsx("p",{style:{marginBottom:16},children:"Upon account deletion, all school data including student records, payment history, and administrator information is permanently removed from our servers."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"6. Your Rights"}),o.jsx("p",{style:{marginBottom:8},children:"As a school administrator, you have the right to:"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Access all data stored about your school at any time through the dashboard"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Edit or correct any student or payment records"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Export your data as PDF reports"}),o.jsx("p",{style:{marginBottom:16,paddingLeft:16},children:"• Delete your school account and all associated data"}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"7. Children's Privacy"}),o.jsx("p",{style:{marginBottom:16},children:"myFeesTracker is designed for use by school administrators, not students. While the platform stores student names and fee information as entered by administrators, it does not directly collect information from children or allow student access."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"8. Changes to This Policy"}),o.jsx("p",{style:{marginBottom:16},children:"We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated revision date. Continued use of the platform after changes constitutes acceptance of the updated policy."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"9. Contact Us"}),o.jsx("p",{style:{marginBottom:8},children:"If you have any questions or concerns about this Privacy Policy or how your data is handled, please contact us:"}),o.jsxs("div",{style:{background:"var(--s50)",borderRadius:12,padding:"16px 20px",marginTop:10},children:[o.jsx("p",{style:{marginBottom:6},children:o.jsx("strong",{style:{color:"var(--s800)"},children:"Geowise Media"})}),o.jsxs("p",{style:{marginBottom:4},children:["Email: ",o.jsx("a",{href:"mailto:info@geowisemedia.com",style:{color:"var(--g600)",textDecoration:"underline"},children:"info@geowisemedia.com"})]}),o.jsxs("p",{children:["Phone: ",o.jsx("a",{href:"tel:+256200909909",style:{color:"var(--g600)",textDecoration:"underline"},children:"+256 200 909 909"})]})]})]}),o.jsx("button",{onClick:()=>s(!1),className:"lp-btn-hero",style:{marginTop:28,background:"var(--g600)",color:"#fff",border:"none",fontSize:14,fontWeight:600,cursor:"pointer",padding:"12px 32px",borderRadius:10,fontFamily:"var(--font)",boxShadow:"0 2px 8px rgba(22,163,74,.3)",display:"block",width:"100%"},children:"I Understand"})]})})]})}function Ti({type:t="green",children:e}){const n={green:{background:"var(--g100)",color:"var(--g800)"},red:{background:"var(--r100)",color:"var(--r500)"},blue:{background:"var(--b100)",color:"var(--b500)"}};return o.jsx("span",{style:{display:"inline-flex",alignItems:"center",padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:600,...n[t]},children:e})}const j1=["Baby Class","Middle Class","Top Class","P1","P2","P3","P4","P5","P6","P7"],N1=["S1","S2","S3","S4","S5","S6"],_E=[...j1,...N1],Wf=t=>t==="Primary School"?j1:t==="Secondary School"?N1:_E,Og={"Baby Class":"Middle Class","Middle Class":"Top Class","Top Class":"P1",P1:"P2",P2:"P3",P3:"P4",P4:"P5",P5:"P6",P6:"P7",P7:null},Mg={S1:"S2",S2:"S3",S3:"S4",S4:"S5",S5:"S6",S6:null},wo=(t,e)=>e==="Primary School"?Og[t]||null:e==="Secondary School"?Mg[t]||null:Og[t]||Mg[t]||null,gl=(t,e)=>wo(t,e)===null,di=["Term 1","Term 2","Term 3"],da=["Mobile Money","Cash","Bank Transfer","Check"];function je(t){return Number(t||0).toLocaleString()}function Sh(t){return t>=1e6?(t/1e6).toFixed(1)+"M":t>=1e3?(t/1e3).toFixed(0)+"K":String(t)}function wE(){return"RCP-"+Math.floor(1e7+Math.random()*9e7)}function SE({school:t}){const e=t.students||[],n=t.payments||[],r=Wf(t.schoolType),s=e.reduce((v,S)=>v+(S.feesPaid||0),0),i=e.reduce((v,S)=>v+(S.feesRequired||0),0),a=i-s,c=e.filter(v=>(v.feesPaid||0)<(v.feesRequired||0)).length,u=[...n].sort((v,S)=>new Date(S.createdAt)-new Date(v.createdAt)).slice(0,5),d=v=>je(v),p=v=>Sh(v),y=da.map(v=>({method:v,total:n.filter(S=>S.method===v).reduce((S,_)=>S+(_.amount||0),0)})).filter(v=>v.total>0),g=Math.max(...y.map(v=>v.total),1),b=r.map(v=>({class:v,total:e.filter(S=>S.classId===v).reduce((S,_)=>S+(_.feesPaid||0),0)})).filter(v=>v.total>0).slice(0,8),A=Math.max(...b.map(v=>v.total),1),C=[{label:"Total Students",value:e.length,icon:Is,bg:"var(--b50)",clr:"var(--b500)",bar:"var(--b500)"},{label:"Total Collected",value:p(s),icon:Bf,bg:"var(--g50)",clr:"var(--g700)",bar:"var(--g600)"},{label:"Outstanding",value:p(a),icon:R1,bg:"var(--a50)",clr:"var(--a500)",bar:"var(--a500)"},{label:"With Balance",value:c,icon:gh,bg:"var(--r50)",clr:"var(--r500)",bar:"var(--r500)"}],V=i>0?(s/i*100).toFixed(1):0;return o.jsxs("div",{children:[o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24},children:C.map((v,S)=>o.jsxs("div",{className:`ai ai-${S} cl`,style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 20px 0",position:"relative",overflow:"hidden",transition:"all .25s cubic-bezier(.4,0,.2,1)"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:10.5,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,color:"var(--s400)",marginBottom:8},children:v.label}),o.jsx("p",{style:{fontSize:26,fontWeight:800,color:"var(--s900)",lineHeight:1},children:v.value})]}),o.jsx("div",{style:{width:42,height:42,background:v.bg,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",color:v.clr},children:o.jsx(v.icon,{size:19})})]}),o.jsx("div",{style:{height:20}}),o.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:4,background:v.bar,borderRadius:"0 0 16px 16px"}})]},S))}),e.length===0&&o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:52,textAlign:"center"},children:[o.jsx("div",{style:{width:68,height:68,background:"var(--g50)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px",border:"2px solid var(--g100)"},children:o.jsx(Is,{size:30,color:"var(--g600)"})}),o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"No students yet"}),o.jsx("p",{style:{fontSize:13,color:"var(--s400)",marginTop:5},children:"Go to Students to add your first student record."})]}),e.length>0&&o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16},children:[o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5},children:"Collection Rate"}),o.jsxs("p",{style:{fontSize:28,fontWeight:800,color:"var(--g700)",marginTop:4},children:[V,"%"]})]}),o.jsx("div",{style:{width:52,height:52,background:"var(--g50)",borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid var(--g100)"},children:o.jsx(bi,{size:24,color:"var(--g600)"})})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:8,height:12,overflow:"hidden"},children:o.jsx("div",{style:{width:`${V}%`,height:"100%",background:"linear-gradient(90deg,var(--g600),var(--g500))",borderRadius:8,transition:"width .8s cubic-bezier(.4,0,.2,1)"}})}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:12,fontSize:11,color:"var(--s500)"},children:[o.jsxs("span",{children:["Collected: ",d(s)]}),o.jsxs("span",{children:["Required: ",d(i)]})]})]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:16},children:"Payment Methods"}),y.length===0?o.jsx("p",{style:{color:"var(--s400)",fontSize:13,textAlign:"center",padding:"20px 0"},children:"No payments yet"}):y.map((v,S)=>o.jsxs("div",{style:{marginBottom:S<y.length-1?14:0},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[o.jsx("span",{style:{fontSize:12.5,fontWeight:600,color:"var(--s700)"},children:v.method}),o.jsx("span",{style:{fontSize:12.5,fontWeight:700,color:"var(--g700)"},children:d(v.total)})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:6,height:8,overflow:"hidden"},children:o.jsx("div",{style:{width:`${v.total/g*100}%`,height:"100%",background:"var(--g500)",borderRadius:6,transition:"width .6s cubic-bezier(.4,0,.2,1)"}})})]},S))]})]}),e.length>0&&o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:16},children:"Collections by Class"}),b.length===0?o.jsx("p",{style:{color:"var(--s400)",fontSize:13,textAlign:"center",padding:"20px 0"},children:"No data yet"}):b.map((v,S)=>o.jsxs("div",{style:{marginBottom:S<b.length-1?12:0},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:5},children:[o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"var(--s700)"},children:v.class}),o.jsx("span",{style:{fontSize:12,fontWeight:700,color:"var(--b600)"},children:d(v.total)})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:6,height:7,overflow:"hidden"},children:o.jsx("div",{style:{width:`${v.total/A*100}%`,height:"100%",background:"var(--b500)",borderRadius:6,transition:"width .6s cubic-bezier(.4,0,.2,1)"}})})]},S))]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("div",{style:{padding:"18px 20px",borderBottom:"1px solid var(--s100)"},children:[o.jsx("p",{style:{fontSize:14.5,fontWeight:700,color:"var(--s900)"},children:"Recent Payments"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:1},children:"Latest transactions"})]}),o.jsx("div",{style:{maxHeight:280,overflowY:"auto"},children:u.length===0?o.jsx("p",{style:{padding:"22px 20px",color:"var(--s400)",fontSize:13},children:"No payments yet."}):u.map((v,S)=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 20px",borderBottom:S<u.length-1?"1px solid var(--s100)":"none"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:13.5,fontWeight:600,color:"var(--s900)"},children:v.studentName}),o.jsxs("p",{style:{fontSize:11,color:"var(--s400)",marginTop:2,fontFamily:"var(--mono)"},children:[v.receiptNumber," · ",v.method]})]}),o.jsxs("div",{style:{textAlign:"right"},children:[o.jsxs("p",{style:{fontSize:13.5,fontWeight:700,color:"var(--g700)"},children:[d(v.amount)," UGX"]}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:v.date})]})]},v.id))})]})]})]})}function re({variant:t="primary",children:e,style:n={},...r}){const s={display:"inline-flex",alignItems:"center",gap:7,padding:"9px 18px",borderRadius:9,fontSize:13.5,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",transition:"all var(--tr)",border:"none",fontFamily:"var(--font)"},i={primary:{background:"var(--g600)",color:"#fff",boxShadow:"0 3px 12px rgba(22,163,74,.28)"},secondary:{background:"#fff",color:"var(--s600)",border:"1.5px solid var(--s200)",boxShadow:"var(--sh-sm)"},ghost:{background:"transparent",color:"var(--s500)"},danger:{background:"var(--r50)",color:"var(--r500)"},red:{background:"var(--r500)",color:"#fff",boxShadow:"0 3px 10px rgba(239,68,68,.28)"}},a={primary:"bp",secondary:"bs",ghost:"bg",danger:"bd",red:"br"};return o.jsx("button",{className:a[t],style:{...s,...i[t],...n},...r,children:e})}function ye({style:t={},...e}){return o.jsx("input",{className:"inp",style:{width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",transition:"all .2s",...t},...e})}function te({children:t,style:e={}}){return o.jsx("label",{style:{display:"block",fontSize:12.5,fontWeight:600,color:"var(--s600)",marginBottom:6,letterSpacing:.2,...e},children:t})}function ks({msg:t,type:e="error",onClose:n}){const r=e==="info"?15e3:3200;z.useEffect(()=>{const a=setTimeout(n,r);return()=>clearTimeout(a)},[n,r]);const s=e==="success"?mn:e==="info"?jn:la,i=e==="success"?"var(--g800)":e==="info"?"var(--b500)":"var(--r500)";return o.jsxs("div",{className:"toast-a",onClick:n,style:{position:"fixed",top:20,right:20,background:i,color:"#fff",padding:"13px 18px",borderRadius:12,fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:10,zIndex:2e3,boxShadow:"0 8px 28px rgba(0,0,0,.22)",maxWidth:360,cursor:"pointer",border:"1px solid rgba(255,255,255,.12)"},children:[o.jsx(s,{size:17,style:{flexShrink:0}}),o.jsx("span",{style:{flex:1,lineHeight:1.4},children:t}),o.jsx(Pt,{size:14,style:{flexShrink:0,opacity:.6}})]})}function _n({children:t}){return o.jsxs("div",{style:{background:"var(--r50)",border:"1px solid var(--r100)",color:"var(--r500)",borderRadius:9,padding:"10px 14px",fontSize:12.5,display:"flex",alignItems:"center",gap:8,marginBottom:16,lineHeight:1.4},children:[o.jsx(la,{size:15,style:{flexShrink:0}}),t]})}function gn({children:t,icon:e=jn}){return o.jsxs("div",{style:{background:"var(--b50)",border:"1px solid var(--b100)",color:"#1d4ed8",borderRadius:9,padding:"11px 15px",fontSize:12.5,display:"flex",alignItems:"center",gap:9,marginBottom:18,lineHeight:1.45},children:[o.jsx(e,{size:16,style:{flexShrink:0}}),o.jsx("span",{children:t})]})}function ut({value:t,onChange:e,options:n=[],placeholder:r,disabled:s,style:i={},width:a}){const[c,u]=z.useState(!1),[d,p]=z.useState({top:0,left:0,width:0}),y=z.useRef(null),g=z.useRef(null),b=n.map(_=>typeof _=="string"?{value:_,label:_}:_),A=b.find(_=>_.value===t),C=A?A.label:r||"Select...",V=z.useCallback(()=>{if(!y.current)return;const _=y.current.getBoundingClientRect(),j=window.innerHeight-_.bottom,L=Math.min(b.length*40+12,268),P=j<L&&_.top>L;p({top:P?_.top-L-6:_.bottom+6,left:_.left,width:_.width,openAbove:P})},[b.length]),v=()=>{s||(V(),u(_=>!_))};z.useEffect(()=>{if(!c)return;const _=j=>{y.current&&!y.current.contains(j.target)&&g.current&&!g.current.contains(j.target)&&u(!1)};return document.addEventListener("mousedown",_),()=>document.removeEventListener("mousedown",_)},[c]),z.useEffect(()=>{if(!c)return;const _=()=>V();return window.addEventListener("scroll",_,!0),window.addEventListener("resize",_),()=>{window.removeEventListener("scroll",_,!0),window.removeEventListener("resize",_)}},[c,V]),z.useEffect(()=>{if(c&&g.current&&t){const _=g.current.querySelector('[data-active="true"]');_&&_.scrollIntoView({block:"nearest"})}},[c,t]);const S=_=>{if(!s){if((_.key==="Enter"||_.key===" ")&&(_.preventDefault(),v()),_.key==="Escape"&&u(!1),_.key==="ArrowDown"&&c){_.preventDefault();const j=b.findIndex(P=>P.value===t),L=b[j+1];L&&(e==null||e({target:{value:L.value}}))}if(_.key==="ArrowUp"&&c){_.preventDefault();const j=b.findIndex(P=>P.value===t),L=b[j-1];L&&(e==null||e({target:{value:L.value}}))}}};return o.jsxs("div",{className:"custom-select-root",style:{position:"relative",width:a||"100%",...i},children:[o.jsxs("button",{ref:y,type:"button",className:`custom-select-trigger ${c?"open":""} ${s?"disabled":""}`,onClick:v,onKeyDown:S,tabIndex:s?-1:0,"aria-expanded":c,"aria-haspopup":"listbox",children:[o.jsx("span",{className:`custom-select-label ${A?"":"placeholder"}`,children:C}),o.jsx(aE,{size:15,className:`custom-select-chevron ${c?"flipped":""}`})]}),c&&T1.createPortal(o.jsx("div",{ref:g,className:`custom-select-dropdown ${d.openAbove?"above":""}`,role:"listbox",style:{position:"fixed",top:d.top,left:d.left,width:d.width},children:b.map(_=>{const j=_.value===t;return o.jsxs("button",{type:"button",role:"option","aria-selected":j,"data-active":j,className:`custom-select-option ${j?"active":""}`,onClick:()=>{e==null||e({target:{value:_.value}}),u(!1)},children:[o.jsx("span",{className:"custom-select-option-text",children:_.label}),j&&o.jsx(oE,{size:14,className:"custom-select-check"})]},_.value)})}),document.body)]})}const EE=()=>{};var zg={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const D1=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},bE=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],a=t[n++],c=t[n++],u=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const i=t[n++],a=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},V1={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],a=s+1<t.length,c=a?t[s+1]:0,u=s+2<t.length,d=u?t[s+2]:0,p=i>>2,y=(i&3)<<4|c>>4;let g=(c&15)<<2|d>>6,b=d&63;u||(b=64,a||(g=64)),r.push(n[p],n[y],n[g],n[b])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(D1(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):bE(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],c=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const y=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||c==null||d==null||y==null)throw new TE;const g=i<<2|c>>4;if(r.push(g),d!==64){const b=c<<4&240|d>>2;if(r.push(b),y!==64){const A=d<<6&192|y;r.push(A)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class TE extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const IE=function(t){const e=D1(t);return V1.encodeByteArray(e,!0)},gc=function(t){return IE(t).replace(/\./g,"")},L1=function(t){try{return V1.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CE=()=>kE().__FIREBASE_DEFAULTS__,AE=()=>{if(typeof process>"u"||typeof zg>"u")return;const t=zg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},RE=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&L1(t[1]);return e&&JSON.parse(e)},su=()=>{try{return EE()||CE()||AE()||RE()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},O1=t=>{var e,n;return(n=(e=su())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},PE=t=>{const e=O1(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},M1=()=>{var t;return(t=su())==null?void 0:t.config},z1=t=>{var e;return(e=su())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jE{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Oi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function F1(t){return(await fetch(t,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NE(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...t};return[gc(JSON.stringify(n)),gc(JSON.stringify(a)),""].join(".")}const Oo={};function DE(){const t={prod:[],emulator:[]};for(const e of Object.keys(Oo))Oo[e]?t.emulator.push(e):t.prod.push(e);return t}function VE(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Fg=!1;function U1(t,e){if(typeof window>"u"||typeof document>"u"||!Oi(window.location.host)||Oo[t]===e||Oo[t]||Fg)return;Oo[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",i=DE().prod.length>0;function a(){const g=document.getElementById(r);g&&g.remove()}function c(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function u(g,b){g.setAttribute("width","24"),g.setAttribute("id",b),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function d(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{Fg=!0,a()},g}function p(g,b){g.setAttribute("id",b),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function y(){const g=VE(r),b=n("text"),A=document.getElementById(b)||document.createElement("span"),C=n("learnmore"),V=document.getElementById(C)||document.createElement("a"),v=n("preprendIcon"),S=document.getElementById(v)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const _=g.element;c(_),p(V,C);const j=d();u(S,v),_.append(S,A,V,j),document.body.appendChild(_)}i?(A.innerText="Preview backend disconnected.",S.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(S.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,A.innerText="Preview backend running in this workspace."),A.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function It(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function LE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(It())}function OE(){var e;const t=(e=su())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ME(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function zE(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function FE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function UE(){const t=It();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function BE(){return!OE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function WE(){try{return typeof indexedDB=="object"}catch{return!1}}function $E(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HE="FirebaseError";class or extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=HE,Object.setPrototypeOf(this,or.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ka.prototype.create)}}class ka{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?qE(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new or(s,c,r)}}function qE(t,e){return t.replace(GE,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const GE=/\{\$([^}]+)}/g;function KE(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function $r(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],a=e[s];if(Ug(i)&&Ug(a)){if(!$r(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Ug(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ca(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function So(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Eo(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function YE(t,e){const n=new QE(t,e);return n.subscribe.bind(n)}class QE{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");XE(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=dd),s.error===void 0&&(s.error=dd),s.complete===void 0&&(s.complete=dd);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function XE(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function dd(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nt(t){return t&&t._delegate?t._delegate:t}class Cs{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hs="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JE{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new jE;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(eb(e))try{this.getOrInitializeService({instanceIdentifier:hs})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=hs){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=hs){return this.instances.has(e)}getOptions(e=hs){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:ZE(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=hs){return this.component?this.component.multipleInstances?e:hs:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function ZE(t){return t===hs?void 0:t}function eb(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tb{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new JE(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var _e;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(_e||(_e={}));const nb={debug:_e.DEBUG,verbose:_e.VERBOSE,info:_e.INFO,warn:_e.WARN,error:_e.ERROR,silent:_e.SILENT},rb=_e.INFO,sb={[_e.DEBUG]:"log",[_e.VERBOSE]:"log",[_e.INFO]:"info",[_e.WARN]:"warn",[_e.ERROR]:"error"},ib=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=sb[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class $f{constructor(e){this.name=e,this._logLevel=rb,this._logHandler=ib,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in _e))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?nb[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,_e.DEBUG,...e),this._logHandler(this,_e.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,_e.VERBOSE,...e),this._logHandler(this,_e.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,_e.INFO,...e),this._logHandler(this,_e.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,_e.WARN,...e),this._logHandler(this,_e.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,_e.ERROR,...e),this._logHandler(this,_e.ERROR,...e)}}const ob=(t,e)=>e.some(n=>t instanceof n);let Bg,Wg;function ab(){return Bg||(Bg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function lb(){return Wg||(Wg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const B1=new WeakMap,Eh=new WeakMap,W1=new WeakMap,hd=new WeakMap,Hf=new WeakMap;function cb(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",a)},i=()=>{n(Or(t.result)),s()},a=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&B1.set(n,t)}).catch(()=>{}),Hf.set(e,t),e}function ub(t){if(Eh.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",a),t.removeEventListener("abort",a)},i=()=>{n(),s()},a=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",a),t.addEventListener("abort",a)});Eh.set(t,e)}let bh={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Eh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||W1.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Or(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function db(t){bh=t(bh)}function hb(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(fd(this),e,...n);return W1.set(r,e.sort?e.sort():[e]),Or(r)}:lb().includes(t)?function(...e){return t.apply(fd(this),e),Or(B1.get(this))}:function(...e){return Or(t.apply(fd(this),e))}}function fb(t){return typeof t=="function"?hb(t):(t instanceof IDBTransaction&&ub(t),ob(t,ab())?new Proxy(t,bh):t)}function Or(t){if(t instanceof IDBRequest)return cb(t);if(hd.has(t))return hd.get(t);const e=fb(t);return e!==t&&(hd.set(t,e),Hf.set(e,t)),e}const fd=t=>Hf.get(t);function pb(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(t,e),c=Or(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Or(a.result),u.oldVersion,u.newVersion,Or(a.transaction),u)}),n&&a.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const mb=["get","getKey","getAll","getAllKeys","count"],gb=["put","add","delete","clear"],pd=new Map;function $g(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(pd.get(e))return pd.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=gb.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||mb.includes(n)))return;const i=async function(a,...c){const u=this.transaction(a,s?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[n](...c),s&&u.done]))[0]};return pd.set(e,i),i}db(t=>({...t,get:(e,n,r)=>$g(e,n)||t.get(e,n,r),has:(e,n)=>!!$g(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yb{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(vb(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function vb(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Th="@firebase/app",Hg="0.14.7";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tr=new $f("@firebase/app"),xb="@firebase/app-compat",_b="@firebase/analytics-compat",wb="@firebase/analytics",Sb="@firebase/app-check-compat",Eb="@firebase/app-check",bb="@firebase/auth",Tb="@firebase/auth-compat",Ib="@firebase/database",kb="@firebase/data-connect",Cb="@firebase/database-compat",Ab="@firebase/functions",Rb="@firebase/functions-compat",Pb="@firebase/installations",jb="@firebase/installations-compat",Nb="@firebase/messaging",Db="@firebase/messaging-compat",Vb="@firebase/performance",Lb="@firebase/performance-compat",Ob="@firebase/remote-config",Mb="@firebase/remote-config-compat",zb="@firebase/storage",Fb="@firebase/storage-compat",Ub="@firebase/firestore",Bb="@firebase/ai",Wb="@firebase/firestore-compat",$b="firebase",Hb="12.8.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ih="[DEFAULT]",qb={[Th]:"fire-core",[xb]:"fire-core-compat",[wb]:"fire-analytics",[_b]:"fire-analytics-compat",[Eb]:"fire-app-check",[Sb]:"fire-app-check-compat",[bb]:"fire-auth",[Tb]:"fire-auth-compat",[Ib]:"fire-rtdb",[kb]:"fire-data-connect",[Cb]:"fire-rtdb-compat",[Ab]:"fire-fn",[Rb]:"fire-fn-compat",[Pb]:"fire-iid",[jb]:"fire-iid-compat",[Nb]:"fire-fcm",[Db]:"fire-fcm-compat",[Vb]:"fire-perf",[Lb]:"fire-perf-compat",[Ob]:"fire-rc",[Mb]:"fire-rc-compat",[zb]:"fire-gcs",[Fb]:"fire-gcs-compat",[Ub]:"fire-fst",[Wb]:"fire-fst-compat",[Bb]:"fire-vertex","fire-js":"fire-js",[$b]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yc=new Map,Gb=new Map,kh=new Map;function qg(t,e){try{t.container.addComponent(e)}catch(n){tr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ii(t){const e=t.name;if(kh.has(e))return tr.debug(`There were multiple attempts to register component ${e}.`),!1;kh.set(e,t);for(const n of yc.values())qg(n,t);for(const n of Gb.values())qg(n,t);return!0}function qf(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function sn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Mr=new ka("app","Firebase",Kb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yb{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Cs("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Mr.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mi=Hb;function $1(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Ih,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Mr.create("bad-app-name",{appName:String(s)});if(n||(n=M1()),!n)throw Mr.create("no-options");const i=yc.get(s);if(i){if($r(n,i.options)&&$r(r,i.config))return i;throw Mr.create("duplicate-app",{appName:s})}const a=new tb(s);for(const u of kh.values())a.addComponent(u);const c=new Yb(n,r,a);return yc.set(s,c),c}function H1(t=Ih){const e=yc.get(t);if(!e&&t===Ih&&M1())return $1();if(!e)throw Mr.create("no-app",{appName:t});return e}function zr(t,e,n){let r=qb[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const a=[`Unable to register library "${r}" with version "${e}":`];s&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),tr.warn(a.join(" "));return}Ii(new Cs(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qb="firebase-heartbeat-database",Xb=1,ha="firebase-heartbeat-store";let md=null;function q1(){return md||(md=pb(Qb,Xb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ha)}catch(n){console.warn(n)}}}}).catch(t=>{throw Mr.create("idb-open",{originalErrorMessage:t.message})})),md}async function Jb(t){try{const n=(await q1()).transaction(ha),r=await n.objectStore(ha).get(G1(t));return await n.done,r}catch(e){if(e instanceof or)tr.warn(e.message);else{const n=Mr.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});tr.warn(n.message)}}}async function Gg(t,e){try{const r=(await q1()).transaction(ha,"readwrite");await r.objectStore(ha).put(e,G1(t)),await r.done}catch(n){if(n instanceof or)tr.warn(n.message);else{const r=Mr.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});tr.warn(r.message)}}}function G1(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zb=1024,eT=30;class tT{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new rT(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Kg();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>eT){const a=sT(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){tr.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Kg(),{heartbeatsToSend:r,unsentEntries:s}=nT(this._heartbeatsCache.heartbeats),i=gc(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return tr.warn(n),""}}}function Kg(){return new Date().toISOString().substring(0,10)}function nT(t,e=Zb){const n=[];let r=t.slice();for(const s of t){const i=n.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Yg(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Yg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class rT{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return WE()?$E().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Jb(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Gg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Gg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Yg(t){return gc(JSON.stringify({version:2,heartbeats:t})).length}function sT(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iT(t){Ii(new Cs("platform-logger",e=>new yb(e),"PRIVATE")),Ii(new Cs("heartbeat",e=>new tT(e),"PRIVATE")),zr(Th,Hg,t),zr(Th,Hg,"esm2020"),zr("fire-js","")}iT("");var oT="firebase",aT="12.8.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */zr(oT,aT,"app");function K1(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const lT=K1,Y1=new ka("auth","Firebase",K1());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vc=new $f("@firebase/auth");function cT(t,...e){vc.logLevel<=_e.WARN&&vc.warn(`Auth (${Mi}): ${t}`,...e)}function Vl(t,...e){vc.logLevel<=_e.ERROR&&vc.error(`Auth (${Mi}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bn(t,...e){throw Gf(t,...e)}function Vn(t,...e){return Gf(t,...e)}function Q1(t,e,n){const r={...lT(),[e]:n};return new ka("auth","Firebase",r).create(e,{appName:t.name})}function Qn(t){return Q1(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Gf(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return Y1.create(t,...e)}function ie(t,e,...n){if(!t)throw Gf(e,...n)}function Gn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Vl(e),new Error(e)}function nr(t,e){t||Gn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ch(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function uT(){return Qg()==="http:"||Qg()==="https:"}function Qg(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dT(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(uT()||zE()||"connection"in navigator)?navigator.onLine:!0}function hT(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Aa{constructor(e,n){this.shortDelay=e,this.longDelay=n,nr(n>e,"Short delay should be less than long delay!"),this.isMobile=LE()||FE()}get(){return dT()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kf(t,e){nr(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X1{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Gn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Gn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Gn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fT={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pT=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],mT=new Aa(3e4,6e4);function ar(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function lr(t,e,n,r,s={}){return J1(t,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const c=Ca({key:t.config.apiKey,...a}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:u,...i};return ME()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Oi(t.emulatorConfig.host)&&(d.credentials="include"),X1.fetch()(await Z1(t,t.config.apiHost,n,c),d)})}async function J1(t,e,n){t._canInitEmulator=!1;const r={...fT,...e};try{const s=new yT(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw yl(t,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw yl(t,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw yl(t,"email-already-in-use",a);if(u==="USER_DISABLED")throw yl(t,"user-disabled",a);const p=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Q1(t,p,d);bn(t,p)}}catch(s){if(s instanceof or)throw s;bn(t,"network-request-failed",{message:String(s)})}}async function Ra(t,e,n,r,s={}){const i=await lr(t,e,n,r,s);return"mfaPendingCredential"in i&&bn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function Z1(t,e,n,r){const s=`${e}${n}?${r}`,i=t,a=i.config.emulator?Kf(t.config,s):`${t.config.apiScheme}://${s}`;return pT.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function gT(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class yT{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Vn(this.auth,"network-request-failed")),mT.get())})}}function yl(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Vn(t,e,r);return s.customData._tokenResponse=n,s}function Xg(t){return t!==void 0&&t.enterprise!==void 0}class vT{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return gT(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function xT(t,e){return lr(t,"GET","/v2/recaptchaConfig",ar(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _T(t,e){return lr(t,"POST","/v1/accounts:delete",e)}async function xc(t,e){return lr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mo(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function wT(t,e=!1){const n=Nt(t),r=await n.getIdToken(e),s=Yf(r);ie(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Mo(gd(s.auth_time)),issuedAtTime:Mo(gd(s.iat)),expirationTime:Mo(gd(s.exp)),signInProvider:a||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function gd(t){return Number(t)*1e3}function Yf(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Vl("JWT malformed, contained fewer than 3 sections"),null;try{const s=L1(n);return s?JSON.parse(s):(Vl("Failed to decode base64 JWT payload"),null)}catch(s){return Vl("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Jg(t){const e=Yf(t);return ie(e,"internal-error"),ie(typeof e.exp<"u","internal-error"),ie(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fa(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof or&&ST(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function ST({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ET{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ah{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Mo(this.lastLoginAt),this.creationTime=Mo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _c(t){var y;const e=t.auth,n=await t.getIdToken(),r=await fa(t,xc(e,{idToken:n}));ie(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(y=s.providerUserInfo)!=null&&y.length?tx(s.providerUserInfo):[],a=bT(t.providerData,i),c=t.isAnonymous,u=!(t.email&&s.passwordHash)&&!(a!=null&&a.length),d=c?u:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Ah(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,p)}async function ex(t){const e=Nt(t);await _c(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function bT(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function tx(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function TT(t,e){const n=await J1(t,{},async()=>{const r=Ca({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,a=await Z1(t,s,"/v1/token",`key=${i}`),c=await t._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:c,body:r};return t.emulatorConfig&&Oi(t.emulatorConfig.host)&&(u.credentials="include"),X1.fetch()(a,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function IT(t,e){return lr(t,"POST","/v2/accounts:revokeToken",ar(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ie(e.idToken,"internal-error"),ie(typeof e.idToken<"u","internal-error"),ie(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Jg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ie(e.length!==0,"internal-error");const n=Jg(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ie(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await TT(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,a=new hi;return r&&(ie(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(ie(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(ie(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new hi,this.toJSON())}_performRefresh(){return Gn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yr(t,e){ie(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class yn{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new ET(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Ah(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await fa(this,this.stsTokenManager.getToken(this.auth,e));return ie(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return wT(this,e)}reload(){return ex(this)}_assign(e){this!==e&&(ie(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new yn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ie(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await _c(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(sn(this.auth.app))return Promise.reject(Qn(this.auth));const e=await this.getIdToken();return await fa(this,_T(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,a=n.photoURL??void 0,c=n.tenantId??void 0,u=n._redirectEventId??void 0,d=n.createdAt??void 0,p=n.lastLoginAt??void 0,{uid:y,emailVerified:g,isAnonymous:b,providerData:A,stsTokenManager:C}=n;ie(y&&C,e,"internal-error");const V=hi.fromJSON(this.name,C);ie(typeof y=="string",e,"internal-error"),yr(r,e.name),yr(s,e.name),ie(typeof g=="boolean",e,"internal-error"),ie(typeof b=="boolean",e,"internal-error"),yr(i,e.name),yr(a,e.name),yr(c,e.name),yr(u,e.name),yr(d,e.name),yr(p,e.name);const v=new yn({uid:y,auth:e,email:s,emailVerified:g,displayName:r,isAnonymous:b,photoURL:a,phoneNumber:i,tenantId:c,stsTokenManager:V,createdAt:d,lastLoginAt:p});return A&&Array.isArray(A)&&(v.providerData=A.map(S=>({...S}))),u&&(v._redirectEventId=u),v}static async _fromIdTokenResponse(e,n,r=!1){const s=new hi;s.updateFromServerResponse(n);const i=new yn({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await _c(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];ie(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?tx(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new hi;c.updateFromIdToken(r);const u=new yn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Ah(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zg=new Map;function Kn(t){nr(t instanceof Function,"Expected a class definition");let e=Zg.get(t);return e?(nr(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Zg.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nx{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}nx.type="NONE";const ey=nx;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ll(t,e,n){return`firebase:${t}:${e}:${n}`}class fi{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Ll(this.userKey,s.apiKey,i),this.fullPersistenceKey=Ll("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await xc(this.auth,{idToken:e}).catch(()=>{});return n?yn._fromGetAccountInfoResponse(this.auth,n,e):null}return yn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new fi(Kn(ey),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Kn(ey);const a=Ll(r,e.config.apiKey,e.name);let c=null;for(const d of n)try{const p=await d._get(a);if(p){let y;if(typeof p=="string"){const g=await xc(e,{idToken:p}).catch(()=>{});if(!g)break;y=await yn._fromGetAccountInfoResponse(e,g,p)}else y=yn._fromJSON(e,p);d!==i&&(c=y),i=d;break}}catch{}const u=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new fi(i,e,r):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new fi(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ty(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ox(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(rx(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(lx(e))return"Blackberry";if(cx(e))return"Webos";if(sx(e))return"Safari";if((e.includes("chrome/")||ix(e))&&!e.includes("edge/"))return"Chrome";if(ax(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function rx(t=It()){return/firefox\//i.test(t)}function sx(t=It()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ix(t=It()){return/crios\//i.test(t)}function ox(t=It()){return/iemobile/i.test(t)}function ax(t=It()){return/android/i.test(t)}function lx(t=It()){return/blackberry/i.test(t)}function cx(t=It()){return/webos/i.test(t)}function Qf(t=It()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function kT(t=It()){var e;return Qf(t)&&!!((e=window.navigator)!=null&&e.standalone)}function CT(){return UE()&&document.documentMode===10}function ux(t=It()){return Qf(t)||ax(t)||cx(t)||lx(t)||/windows phone/i.test(t)||ox(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dx(t,e=[]){let n;switch(t){case"Browser":n=ty(It());break;case"Worker":n=`${ty(It())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Mi}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AT{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((a,c)=>{try{const u=e(i);a(u)}catch(u){c(u)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function RT(t,e={}){return lr(t,"GET","/v2/passwordPolicy",ar(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PT=6;class jT{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??PT,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NT{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ny(this),this.idTokenSubscription=new ny(this),this.beforeStateQueue=new AT(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Y1,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Kn(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await fi.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await xc(this,{idToken:e}),r=await yn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(sn(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(i=this.redirectUser)==null?void 0:i._redirectEventId,c=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&(u!=null&&u.user)&&(r=u.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ie(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await _c(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=hT()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(sn(this.app))return Promise.reject(Qn(this));const n=e?Nt(e):null;return n&&ie(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ie(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return sn(this.app)?Promise.reject(Qn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return sn(this.app)?Promise.reject(Qn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Kn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await RT(this),n=new jT(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ka("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await IT(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Kn(e)||this._popupRedirectResolver;ie(n,this,"argument-error"),this.redirectPersistenceManager=await fi.create(this,[Kn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(ie(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,s);return()=>{a=!0,u()}}else{const u=e.addObserver(n);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ie(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=dx(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(sn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&cT(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ts(t){return Nt(t)}class ny{constructor(e){this.auth=e,this.observer=null,this.addObserver=YE(n=>this.observer=n)}get next(){return ie(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let iu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function DT(t){iu=t}function hx(t){return iu.loadJS(t)}function VT(){return iu.recaptchaEnterpriseScript}function LT(){return iu.gapiScript}function OT(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class MT{constructor(){this.enterprise=new zT}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class zT{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const FT="recaptcha-enterprise",fx="NO_RECAPTCHA";class UT{constructor(e){this.type=FT,this.auth=ts(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{xT(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new vT(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(u=>{c(u)})})}function s(i,a,c){const u=window.grecaptcha;Xg(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(fx)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new MT().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(c=>{if(!n&&Xg(window.grecaptcha))s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=VT();u.length!==0&&(u+=c),hx(u).then(()=>{s(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}}async function ry(t,e,n,r=!1,s=!1){const i=new UT(t);let a;if(s)a=fx;else try{a=await i.verify(n)}catch{a=await i.verify(n,!0)}const c={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const u=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function wc(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await ry(t,e,n,n==="getOobCode");return r(t,a)}else return r(t,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await ry(t,e,n,n==="getOobCode");return r(t,c)}else return Promise.reject(a)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BT(t,e){const n=qf(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if($r(i,e??{}))return s;bn(s,"already-initialized")}return n.initialize({options:e})}function WT(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Kn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function $T(t,e,n){const r=ts(t);ie(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=px(e),{host:a,port:c}=HT(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},p=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){ie(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ie($r(d,r.config.emulator)&&$r(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,Oi(a)?(F1(`${i}//${a}${u}`),U1("Auth",!0)):qT()}function px(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function HT(t){const e=px(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:sy(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:sy(a)}}}function sy(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function qT(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xf{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Gn("not implemented")}_getIdTokenResponse(e){return Gn("not implemented")}_linkToIdToken(e,n){return Gn("not implemented")}_getReauthenticationResolver(e){return Gn("not implemented")}}async function GT(t,e){return lr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function KT(t,e){return Ra(t,"POST","/v1/accounts:signInWithPassword",ar(t,e))}async function mx(t,e){return lr(t,"POST","/v1/accounts:sendOobCode",ar(t,e))}async function YT(t,e){return mx(t,e)}async function QT(t,e){return mx(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XT(t,e){return Ra(t,"POST","/v1/accounts:signInWithEmailLink",ar(t,e))}async function JT(t,e){return Ra(t,"POST","/v1/accounts:signInWithEmailLink",ar(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa extends Xf{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new pa(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new pa(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wc(e,n,"signInWithPassword",KT);case"emailLink":return XT(e,{email:this._email,oobCode:this._password});default:bn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return wc(e,r,"signUpPassword",GT);case"emailLink":return JT(e,{idToken:n,email:this._email,oobCode:this._password});default:bn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pi(t,e){return Ra(t,"POST","/v1/accounts:signInWithIdp",ar(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZT="http://localhost";class As extends Xf{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new As(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):bn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const a=new As(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const n=this.buildRequest();return pi(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,pi(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,pi(e,n)}buildRequest(){const e={requestUri:ZT,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Ca(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eI(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function tI(t){const e=So(Eo(t)).link,n=e?So(Eo(e)).deep_link_id:null,r=So(Eo(t)).deep_link_id;return(r?So(Eo(r)).link:null)||r||n||e||t}class Jf{constructor(e){const n=So(Eo(e)),r=n.apiKey??null,s=n.oobCode??null,i=eI(n.mode??null);ie(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=tI(e);try{return new Jf(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zi{constructor(){this.providerId=zi.PROVIDER_ID}static credential(e,n){return pa._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=Jf.parseLink(n);return ie(r,"argument-error"),pa._fromEmailAndCode(e,r.code,r.tenantId)}}zi.PROVIDER_ID="password";zi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";zi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gx{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pa extends gx{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr extends Pa{constructor(){super("facebook.com")}static credential(e){return As._fromParams({providerId:Sr.PROVIDER_ID,signInMethod:Sr.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Sr.credentialFromTaggedObject(e)}static credentialFromError(e){return Sr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Sr.credential(e.oauthAccessToken)}catch{return null}}}Sr.FACEBOOK_SIGN_IN_METHOD="facebook.com";Sr.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Er extends Pa{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return As._fromParams({providerId:Er.PROVIDER_ID,signInMethod:Er.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Er.credentialFromTaggedObject(e)}static credentialFromError(e){return Er.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Er.credential(n,r)}catch{return null}}}Er.GOOGLE_SIGN_IN_METHOD="google.com";Er.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class br extends Pa{constructor(){super("github.com")}static credential(e){return As._fromParams({providerId:br.PROVIDER_ID,signInMethod:br.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return br.credentialFromTaggedObject(e)}static credentialFromError(e){return br.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return br.credential(e.oauthAccessToken)}catch{return null}}}br.GITHUB_SIGN_IN_METHOD="github.com";br.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tr extends Pa{constructor(){super("twitter.com")}static credential(e,n){return As._fromParams({providerId:Tr.PROVIDER_ID,signInMethod:Tr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Tr.credentialFromTaggedObject(e)}static credentialFromError(e){return Tr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Tr.credential(n,r)}catch{return null}}}Tr.TWITTER_SIGN_IN_METHOD="twitter.com";Tr.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nI(t,e){return Ra(t,"POST","/v1/accounts:signUp",ar(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await yn._fromIdTokenResponse(e,r,s),a=iy(r);return new Rs({user:i,providerId:a,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=iy(r);return new Rs({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function iy(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sc extends or{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Sc.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Sc(e,n,r,s)}}function yx(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Sc._fromErrorAndOperation(t,i,e,r):i})}async function rI(t,e,n=!1){const r=await fa(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Rs._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sI(t,e,n=!1){const{auth:r}=t;if(sn(r.app))return Promise.reject(Qn(r));const s="reauthenticate";try{const i=await fa(t,yx(r,s,e,t),n);ie(i.idToken,r,"internal-error");const a=Yf(i.idToken);ie(a,r,"internal-error");const{sub:c}=a;return ie(t.uid===c,r,"user-mismatch"),Rs._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&bn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vx(t,e,n=!1){if(sn(t.app))return Promise.reject(Qn(t));const r="signIn",s=await yx(t,r,e),i=await Rs._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function iI(t,e){return vx(ts(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xx(t){const e=ts(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function oI(t,e,n){const r=ts(t);await wc(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",QT)}async function oy(t,e,n){if(sn(t.app))return Promise.reject(Qn(t));const r=ts(t),a=await wc(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",nI).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&xx(t),u}),c=await Rs._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function aI(t,e,n){return sn(t.app)?Promise.reject(Qn(t)):iI(Nt(t),zi.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&xx(t),r})}async function lI(t,e){const n=Nt(t),s={requestType:"VERIFY_EMAIL",idToken:await t.getIdToken()},{email:i}=await YT(n.auth,s);i!==t.email&&await t.reload()}function cI(t,e,n,r){return Nt(t).onIdTokenChanged(e,n,r)}function uI(t,e,n){return Nt(t).beforeAuthStateChanged(e,n)}const Ec="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _x{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Ec,"1"),this.storage.removeItem(Ec),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dI=1e3,hI=10;class wx extends _x{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ux(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!n&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);CT()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,hI):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},dI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}wx.type="LOCAL";const fI=wx;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sx extends _x{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Sx.type="SESSION";const Ex=Sx;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pI(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ou{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new ou(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,a=this.handlersMap[s];if(!(a!=null&&a.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(a).map(async d=>d(n.origin,i)),u=await pI(c);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ou.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zf(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{const d=Zf("",20);s.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(y){const g=y;if(g.data.eventId===d)switch(g.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ln(){return window}function gI(t){Ln().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bx(){return typeof Ln().WorkerGlobalScope<"u"&&typeof Ln().importScripts=="function"}async function yI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function vI(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function xI(){return bx()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tx="firebaseLocalStorageDb",_I=1,bc="firebaseLocalStorage",Ix="fbase_key";class ja{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function au(t,e){return t.transaction([bc],e?"readwrite":"readonly").objectStore(bc)}function wI(){const t=indexedDB.deleteDatabase(Tx);return new ja(t).toPromise()}function Rh(){const t=indexedDB.open(Tx,_I);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(bc,{keyPath:Ix})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(bc)?e(r):(r.close(),await wI(),e(await Rh()))})})}async function ay(t,e,n){const r=au(t,!0).put({[Ix]:e,value:n});return new ja(r).toPromise()}async function SI(t,e){const n=au(t,!1).get(e),r=await new ja(n).toPromise();return r===void 0?null:r.value}function ly(t,e){const n=au(t,!0).delete(e);return new ja(n).toPromise()}const EI=800,bI=3;class kx{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Rh(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>bI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return bx()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ou._getInstance(xI()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await yI(),!this.activeServiceWorker)return;this.sender=new mI(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||vI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Rh();return await ay(e,Ec,"1"),await ly(e,Ec),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>ay(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>SI(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>ly(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=au(s,!1).getAll();return new ja(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),EI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}kx.type="LOCAL";const TI=kx;new Aa(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function II(t,e){return e?Kn(e):(ie(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ep extends Xf{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return pi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return pi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return pi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function kI(t){return vx(t.auth,new ep(t),t.bypassAuthState)}function CI(t){const{auth:e,user:n}=t;return ie(n,e,"internal-error"),sI(n,new ep(t),t.bypassAuthState)}async function AI(t){const{auth:e,user:n}=t;return ie(n,e,"internal-error"),rI(n,new ep(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cx{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return kI;case"linkViaPopup":case"linkViaRedirect":return AI;case"reauthViaPopup":case"reauthViaRedirect":return CI;default:bn(this.auth,"internal-error")}}resolve(e){nr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){nr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RI=new Aa(2e3,1e4);class si extends Cx{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,si.currentPopupAction&&si.currentPopupAction.cancel(),si.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ie(e,this.auth,"internal-error"),e}async onExecution(){nr(this.filter.length===1,"Popup operations only handle one event");const e=Zf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Vn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Vn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,si.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Vn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,RI.get())};e()}}si.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PI="pendingRedirect",Ol=new Map;class jI extends Cx{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Ol.get(this.auth._key());if(!e){try{const r=await NI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Ol.set(this.auth._key(),e)}return this.bypassAuthState||Ol.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function NI(t,e){const n=LI(e),r=VI(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function DI(t,e){Ol.set(t._key(),e)}function VI(t){return Kn(t._redirectPersistence)}function LI(t){return Ll(PI,t.config.apiKey,t.name)}async function OI(t,e,n=!1){if(sn(t.app))return Promise.reject(Qn(t));const r=ts(t),s=II(r,e),a=await new jI(r,s,n).execute();return a&&!n&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MI=10*60*1e3;class zI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!FI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Ax(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(Vn(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=MI&&this.cachedEventUids.clear(),this.cachedEventUids.has(cy(e))}saveEventToCache(e){this.cachedEventUids.add(cy(e)),this.lastProcessedEventTime=Date.now()}}function cy(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Ax({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function FI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ax(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UI(t,e={}){return lr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,WI=/^https?/;async function $I(t){if(t.config.emulator)return;const{authorizedDomains:e}=await UI(t);for(const n of e)try{if(HI(n))return}catch{}bn(t,"unauthorized-domain")}function HI(t){const e=Ch(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const a=new URL(t);return a.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&a.hostname===r}if(!WI.test(n))return!1;if(BI.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qI=new Aa(3e4,6e4);function uy(){const t=Ln().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function GI(t){return new Promise((e,n)=>{var s,i,a;function r(){uy(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{uy(),n(Vn(t,"network-request-failed"))},timeout:qI.get()})}if((i=(s=Ln().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((a=Ln().gapi)!=null&&a.load)r();else{const c=OT("iframefcb");return Ln()[c]=()=>{gapi.load?r():n(Vn(t,"network-request-failed"))},hx(`${LT()}?onload=${c}`).catch(u=>n(u))}}).catch(e=>{throw Ml=null,e})}let Ml=null;function KI(t){return Ml=Ml||GI(t),Ml}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YI=new Aa(5e3,15e3),QI="__/auth/iframe",XI="emulator/auth/iframe",JI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},ZI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function ek(t){const e=t.config;ie(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Kf(e,XI):`https://${t.config.authDomain}/${QI}`,r={apiKey:e.apiKey,appName:t.name,v:Mi},s=ZI.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Ca(r).slice(1)}`}async function tk(t){const e=await KI(t),n=Ln().gapi;return ie(n,t,"internal-error"),e.open({where:document.body,url:ek(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:JI,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=Vn(t,"network-request-failed"),c=Ln().setTimeout(()=>{i(a)},YI.get());function u(){Ln().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(a)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nk={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},rk=500,sk=600,ik="_blank",ok="http://localhost";class dy{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function ak(t,e,n,r=rk,s=sk){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const u={...nk,width:r.toString(),height:s.toString(),top:i,left:a},d=It().toLowerCase();n&&(c=ix(d)?ik:n),rx(d)&&(e=e||ok,u.scrollbars="yes");const p=Object.entries(u).reduce((g,[b,A])=>`${g}${b}=${A},`,"");if(kT(d)&&c!=="_self")return lk(e||"",c),new dy(null);const y=window.open(e||"",c,p);ie(y,t,"popup-blocked");try{y.focus()}catch{}return new dy(y)}function lk(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ck="__/auth/handler",uk="emulator/auth/handler",dk=encodeURIComponent("fac");async function hy(t,e,n,r,s,i){ie(t.config.authDomain,t,"auth-domain-config-required"),ie(t.config.apiKey,t,"invalid-api-key");const a={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Mi,eventId:s};if(e instanceof gx){e.setDefaultLanguage(t.languageCode),a.providerId=e.providerId||"",KE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,y]of Object.entries({}))a[p]=y}if(e instanceof Pa){const p=e.getScopes().filter(y=>y!=="");p.length>0&&(a.scopes=p.join(","))}t.tenantId&&(a.tid=t.tenantId);const c=a;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const u=await t._getAppCheckToken(),d=u?`#${dk}=${encodeURIComponent(u)}`:"";return`${hk(t)}?${Ca(c).slice(1)}${d}`}function hk({config:t}){return t.emulator?Kf(t,uk):`https://${t.authDomain}/${ck}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yd="webStorageSupport";class fk{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ex,this._completeRedirectFn=OI,this._overrideRedirectResult=DI}async _openPopup(e,n,r,s){var a;nr((a=this.eventManagers[e._key()])==null?void 0:a.manager,"_initialize() not called before _openPopup()");const i=await hy(e,n,r,Ch(),s);return ak(e,i,Zf())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await hy(e,n,r,Ch(),s);return gI(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(nr(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await tk(e),r=new zI(e);return n.register("authEvent",s=>(ie(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(yd,{type:yd},s=>{var a;const i=(a=s==null?void 0:s[0])==null?void 0:a[yd];i!==void 0&&n(!!i),bn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=$I(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return ux()||sx()||Qf()}}const pk=fk;var fy="@firebase/auth",py="1.12.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mk{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ie(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gk(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function yk(t){Ii(new Cs("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;ie(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:a,authDomain:c,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:dx(t)},d=new NT(r,s,i,u);return WT(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ii(new Cs("auth-internal",e=>{const n=ts(e.getProvider("auth").getImmediate());return(r=>new mk(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),zr(fy,py,gk(t)),zr(fy,py,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vk=5*60,xk=z1("authIdTokenMaxAge")||vk;let my=null;const _k=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>xk)return;const s=n==null?void 0:n.token;my!==s&&(my=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function wk(t=H1()){const e=qf(t,"auth");if(e.isInitialized())return e.getImmediate();const n=BT(t,{popupRedirectResolver:pk,persistence:[TI,fI,Ex]}),r=z1("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=_k(i.toString());uI(n,a,()=>a(n.currentUser)),cI(n,c=>a(c))}}const s=O1("auth");return s&&$T(n,`http://${s}`),n}function Sk(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}DT({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=Vn("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",Sk().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});yk("Browser");var gy=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Fr,Rx;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,m){function E(){}E.prototype=m.prototype,x.F=m.prototype,x.prototype=new E,x.prototype.constructor=x,x.D=function(I,k,R){for(var T=Array(arguments.length-2),le=2;le<arguments.length;le++)T[le-2]=arguments[le];return m.prototype[k].apply(I,T)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(x,m,E){E||(E=0);const I=Array(16);if(typeof m=="string")for(var k=0;k<16;++k)I[k]=m.charCodeAt(E++)|m.charCodeAt(E++)<<8|m.charCodeAt(E++)<<16|m.charCodeAt(E++)<<24;else for(k=0;k<16;++k)I[k]=m[E++]|m[E++]<<8|m[E++]<<16|m[E++]<<24;m=x.g[0],E=x.g[1],k=x.g[2];let R=x.g[3],T;T=m+(R^E&(k^R))+I[0]+3614090360&4294967295,m=E+(T<<7&4294967295|T>>>25),T=R+(k^m&(E^k))+I[1]+3905402710&4294967295,R=m+(T<<12&4294967295|T>>>20),T=k+(E^R&(m^E))+I[2]+606105819&4294967295,k=R+(T<<17&4294967295|T>>>15),T=E+(m^k&(R^m))+I[3]+3250441966&4294967295,E=k+(T<<22&4294967295|T>>>10),T=m+(R^E&(k^R))+I[4]+4118548399&4294967295,m=E+(T<<7&4294967295|T>>>25),T=R+(k^m&(E^k))+I[5]+1200080426&4294967295,R=m+(T<<12&4294967295|T>>>20),T=k+(E^R&(m^E))+I[6]+2821735955&4294967295,k=R+(T<<17&4294967295|T>>>15),T=E+(m^k&(R^m))+I[7]+4249261313&4294967295,E=k+(T<<22&4294967295|T>>>10),T=m+(R^E&(k^R))+I[8]+1770035416&4294967295,m=E+(T<<7&4294967295|T>>>25),T=R+(k^m&(E^k))+I[9]+2336552879&4294967295,R=m+(T<<12&4294967295|T>>>20),T=k+(E^R&(m^E))+I[10]+4294925233&4294967295,k=R+(T<<17&4294967295|T>>>15),T=E+(m^k&(R^m))+I[11]+2304563134&4294967295,E=k+(T<<22&4294967295|T>>>10),T=m+(R^E&(k^R))+I[12]+1804603682&4294967295,m=E+(T<<7&4294967295|T>>>25),T=R+(k^m&(E^k))+I[13]+4254626195&4294967295,R=m+(T<<12&4294967295|T>>>20),T=k+(E^R&(m^E))+I[14]+2792965006&4294967295,k=R+(T<<17&4294967295|T>>>15),T=E+(m^k&(R^m))+I[15]+1236535329&4294967295,E=k+(T<<22&4294967295|T>>>10),T=m+(k^R&(E^k))+I[1]+4129170786&4294967295,m=E+(T<<5&4294967295|T>>>27),T=R+(E^k&(m^E))+I[6]+3225465664&4294967295,R=m+(T<<9&4294967295|T>>>23),T=k+(m^E&(R^m))+I[11]+643717713&4294967295,k=R+(T<<14&4294967295|T>>>18),T=E+(R^m&(k^R))+I[0]+3921069994&4294967295,E=k+(T<<20&4294967295|T>>>12),T=m+(k^R&(E^k))+I[5]+3593408605&4294967295,m=E+(T<<5&4294967295|T>>>27),T=R+(E^k&(m^E))+I[10]+38016083&4294967295,R=m+(T<<9&4294967295|T>>>23),T=k+(m^E&(R^m))+I[15]+3634488961&4294967295,k=R+(T<<14&4294967295|T>>>18),T=E+(R^m&(k^R))+I[4]+3889429448&4294967295,E=k+(T<<20&4294967295|T>>>12),T=m+(k^R&(E^k))+I[9]+568446438&4294967295,m=E+(T<<5&4294967295|T>>>27),T=R+(E^k&(m^E))+I[14]+3275163606&4294967295,R=m+(T<<9&4294967295|T>>>23),T=k+(m^E&(R^m))+I[3]+4107603335&4294967295,k=R+(T<<14&4294967295|T>>>18),T=E+(R^m&(k^R))+I[8]+1163531501&4294967295,E=k+(T<<20&4294967295|T>>>12),T=m+(k^R&(E^k))+I[13]+2850285829&4294967295,m=E+(T<<5&4294967295|T>>>27),T=R+(E^k&(m^E))+I[2]+4243563512&4294967295,R=m+(T<<9&4294967295|T>>>23),T=k+(m^E&(R^m))+I[7]+1735328473&4294967295,k=R+(T<<14&4294967295|T>>>18),T=E+(R^m&(k^R))+I[12]+2368359562&4294967295,E=k+(T<<20&4294967295|T>>>12),T=m+(E^k^R)+I[5]+4294588738&4294967295,m=E+(T<<4&4294967295|T>>>28),T=R+(m^E^k)+I[8]+2272392833&4294967295,R=m+(T<<11&4294967295|T>>>21),T=k+(R^m^E)+I[11]+1839030562&4294967295,k=R+(T<<16&4294967295|T>>>16),T=E+(k^R^m)+I[14]+4259657740&4294967295,E=k+(T<<23&4294967295|T>>>9),T=m+(E^k^R)+I[1]+2763975236&4294967295,m=E+(T<<4&4294967295|T>>>28),T=R+(m^E^k)+I[4]+1272893353&4294967295,R=m+(T<<11&4294967295|T>>>21),T=k+(R^m^E)+I[7]+4139469664&4294967295,k=R+(T<<16&4294967295|T>>>16),T=E+(k^R^m)+I[10]+3200236656&4294967295,E=k+(T<<23&4294967295|T>>>9),T=m+(E^k^R)+I[13]+681279174&4294967295,m=E+(T<<4&4294967295|T>>>28),T=R+(m^E^k)+I[0]+3936430074&4294967295,R=m+(T<<11&4294967295|T>>>21),T=k+(R^m^E)+I[3]+3572445317&4294967295,k=R+(T<<16&4294967295|T>>>16),T=E+(k^R^m)+I[6]+76029189&4294967295,E=k+(T<<23&4294967295|T>>>9),T=m+(E^k^R)+I[9]+3654602809&4294967295,m=E+(T<<4&4294967295|T>>>28),T=R+(m^E^k)+I[12]+3873151461&4294967295,R=m+(T<<11&4294967295|T>>>21),T=k+(R^m^E)+I[15]+530742520&4294967295,k=R+(T<<16&4294967295|T>>>16),T=E+(k^R^m)+I[2]+3299628645&4294967295,E=k+(T<<23&4294967295|T>>>9),T=m+(k^(E|~R))+I[0]+4096336452&4294967295,m=E+(T<<6&4294967295|T>>>26),T=R+(E^(m|~k))+I[7]+1126891415&4294967295,R=m+(T<<10&4294967295|T>>>22),T=k+(m^(R|~E))+I[14]+2878612391&4294967295,k=R+(T<<15&4294967295|T>>>17),T=E+(R^(k|~m))+I[5]+4237533241&4294967295,E=k+(T<<21&4294967295|T>>>11),T=m+(k^(E|~R))+I[12]+1700485571&4294967295,m=E+(T<<6&4294967295|T>>>26),T=R+(E^(m|~k))+I[3]+2399980690&4294967295,R=m+(T<<10&4294967295|T>>>22),T=k+(m^(R|~E))+I[10]+4293915773&4294967295,k=R+(T<<15&4294967295|T>>>17),T=E+(R^(k|~m))+I[1]+2240044497&4294967295,E=k+(T<<21&4294967295|T>>>11),T=m+(k^(E|~R))+I[8]+1873313359&4294967295,m=E+(T<<6&4294967295|T>>>26),T=R+(E^(m|~k))+I[15]+4264355552&4294967295,R=m+(T<<10&4294967295|T>>>22),T=k+(m^(R|~E))+I[6]+2734768916&4294967295,k=R+(T<<15&4294967295|T>>>17),T=E+(R^(k|~m))+I[13]+1309151649&4294967295,E=k+(T<<21&4294967295|T>>>11),T=m+(k^(E|~R))+I[4]+4149444226&4294967295,m=E+(T<<6&4294967295|T>>>26),T=R+(E^(m|~k))+I[11]+3174756917&4294967295,R=m+(T<<10&4294967295|T>>>22),T=k+(m^(R|~E))+I[2]+718787259&4294967295,k=R+(T<<15&4294967295|T>>>17),T=E+(R^(k|~m))+I[9]+3951481745&4294967295,x.g[0]=x.g[0]+m&4294967295,x.g[1]=x.g[1]+(k+(T<<21&4294967295|T>>>11))&4294967295,x.g[2]=x.g[2]+k&4294967295,x.g[3]=x.g[3]+R&4294967295}r.prototype.v=function(x,m){m===void 0&&(m=x.length);const E=m-this.blockSize,I=this.C;let k=this.h,R=0;for(;R<m;){if(k==0)for(;R<=E;)s(this,x,R),R+=this.blockSize;if(typeof x=="string"){for(;R<m;)if(I[k++]=x.charCodeAt(R++),k==this.blockSize){s(this,I),k=0;break}}else for(;R<m;)if(I[k++]=x[R++],k==this.blockSize){s(this,I),k=0;break}}this.h=k,this.o+=m},r.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var m=1;m<x.length-8;++m)x[m]=0;m=this.o*8;for(var E=x.length-8;E<x.length;++E)x[E]=m&255,m/=256;for(this.v(x),x=Array(16),m=0,E=0;E<4;++E)for(let I=0;I<32;I+=8)x[m++]=this.g[E]>>>I&255;return x};function i(x,m){var E=c;return Object.prototype.hasOwnProperty.call(E,x)?E[x]:E[x]=m(x)}function a(x,m){this.h=m;const E=[];let I=!0;for(let k=x.length-1;k>=0;k--){const R=x[k]|0;I&&R==m||(E[k]=R,I=!1)}this.g=E}var c={};function u(x){return-128<=x&&x<128?i(x,function(m){return new a([m|0],m<0?-1:0)}):new a([x|0],x<0?-1:0)}function d(x){if(isNaN(x)||!isFinite(x))return y;if(x<0)return V(d(-x));const m=[];let E=1;for(let I=0;x>=E;I++)m[I]=x/E|0,E*=4294967296;return new a(m,0)}function p(x,m){if(x.length==0)throw Error("number format error: empty string");if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(x.charAt(0)=="-")return V(p(x.substring(1),m));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');const E=d(Math.pow(m,8));let I=y;for(let R=0;R<x.length;R+=8){var k=Math.min(8,x.length-R);const T=parseInt(x.substring(R,R+k),m);k<8?(k=d(Math.pow(m,k)),I=I.j(k).add(d(T))):(I=I.j(E),I=I.add(d(T)))}return I}var y=u(0),g=u(1),b=u(16777216);t=a.prototype,t.m=function(){if(C(this))return-V(this).m();let x=0,m=1;for(let E=0;E<this.g.length;E++){const I=this.i(E);x+=(I>=0?I:4294967296+I)*m,m*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(A(this))return"0";if(C(this))return"-"+V(this).toString(x);const m=d(Math.pow(x,6));var E=this;let I="";for(;;){const k=j(E,m).g;E=v(E,k.j(m));let R=((E.g.length>0?E.g[0]:E.h)>>>0).toString(x);if(E=k,A(E))return R+I;for(;R.length<6;)R="0"+R;I=R+I}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function A(x){if(x.h!=0)return!1;for(let m=0;m<x.g.length;m++)if(x.g[m]!=0)return!1;return!0}function C(x){return x.h==-1}t.l=function(x){return x=v(this,x),C(x)?-1:A(x)?0:1};function V(x){const m=x.g.length,E=[];for(let I=0;I<m;I++)E[I]=~x.g[I];return new a(E,~x.h).add(g)}t.abs=function(){return C(this)?V(this):this},t.add=function(x){const m=Math.max(this.g.length,x.g.length),E=[];let I=0;for(let k=0;k<=m;k++){let R=I+(this.i(k)&65535)+(x.i(k)&65535),T=(R>>>16)+(this.i(k)>>>16)+(x.i(k)>>>16);I=T>>>16,R&=65535,T&=65535,E[k]=T<<16|R}return new a(E,E[E.length-1]&-2147483648?-1:0)};function v(x,m){return x.add(V(m))}t.j=function(x){if(A(this)||A(x))return y;if(C(this))return C(x)?V(this).j(V(x)):V(V(this).j(x));if(C(x))return V(this.j(V(x)));if(this.l(b)<0&&x.l(b)<0)return d(this.m()*x.m());const m=this.g.length+x.g.length,E=[];for(var I=0;I<2*m;I++)E[I]=0;for(I=0;I<this.g.length;I++)for(let k=0;k<x.g.length;k++){const R=this.i(I)>>>16,T=this.i(I)&65535,le=x.i(k)>>>16,fe=x.i(k)&65535;E[2*I+2*k]+=T*fe,S(E,2*I+2*k),E[2*I+2*k+1]+=R*fe,S(E,2*I+2*k+1),E[2*I+2*k+1]+=T*le,S(E,2*I+2*k+1),E[2*I+2*k+2]+=R*le,S(E,2*I+2*k+2)}for(x=0;x<m;x++)E[x]=E[2*x+1]<<16|E[2*x];for(x=m;x<2*m;x++)E[x]=0;return new a(E,0)};function S(x,m){for(;(x[m]&65535)!=x[m];)x[m+1]+=x[m]>>>16,x[m]&=65535,m++}function _(x,m){this.g=x,this.h=m}function j(x,m){if(A(m))throw Error("division by zero");if(A(x))return new _(y,y);if(C(x))return m=j(V(x),m),new _(V(m.g),V(m.h));if(C(m))return m=j(x,V(m)),new _(V(m.g),m.h);if(x.g.length>30){if(C(x)||C(m))throw Error("slowDivide_ only works with positive integers.");for(var E=g,I=m;I.l(x)<=0;)E=L(E),I=L(I);var k=P(E,1),R=P(I,1);for(I=P(I,2),E=P(E,2);!A(I);){var T=R.add(I);T.l(x)<=0&&(k=k.add(E),R=T),I=P(I,1),E=P(E,1)}return m=v(x,k.j(m)),new _(k,m)}for(k=y;x.l(m)>=0;){for(E=Math.max(1,Math.floor(x.m()/m.m())),I=Math.ceil(Math.log(E)/Math.LN2),I=I<=48?1:Math.pow(2,I-48),R=d(E),T=R.j(m);C(T)||T.l(x)>0;)E-=I,R=d(E),T=R.j(m);A(R)&&(R=g),k=k.add(R),x=v(x,T)}return new _(k,x)}t.B=function(x){return j(this,x).h},t.and=function(x){const m=Math.max(this.g.length,x.g.length),E=[];for(let I=0;I<m;I++)E[I]=this.i(I)&x.i(I);return new a(E,this.h&x.h)},t.or=function(x){const m=Math.max(this.g.length,x.g.length),E=[];for(let I=0;I<m;I++)E[I]=this.i(I)|x.i(I);return new a(E,this.h|x.h)},t.xor=function(x){const m=Math.max(this.g.length,x.g.length),E=[];for(let I=0;I<m;I++)E[I]=this.i(I)^x.i(I);return new a(E,this.h^x.h)};function L(x){const m=x.g.length+1,E=[];for(let I=0;I<m;I++)E[I]=x.i(I)<<1|x.i(I-1)>>>31;return new a(E,x.h)}function P(x,m){const E=m>>5;m%=32;const I=x.g.length-E,k=[];for(let R=0;R<I;R++)k[R]=m>0?x.i(R+E)>>>m|x.i(R+E+1)<<32-m:x.i(R+E);return new a(k,x.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Rx=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=p,Fr=a}).apply(typeof gy<"u"?gy:typeof self<"u"?self:typeof window<"u"?window:{});var vl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Px,bo,jx,zl,Ph,Nx,Dx,Vx;(function(){var t,e=Object.defineProperty;function n(l){l=[typeof globalThis=="object"&&globalThis,l,typeof window=="object"&&window,typeof self=="object"&&self,typeof vl=="object"&&vl];for(var h=0;h<l.length;++h){var f=l[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=n(this);function s(l,h){if(h)e:{var f=r;l=l.split(".");for(var w=0;w<l.length-1;w++){var D=l[w];if(!(D in f))break e;f=f[D]}l=l[l.length-1],w=f[l],h=h(w),h!=w&&h!=null&&e(f,l,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(l){return l||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(l){return l||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(l){return l||function(h){var f=[],w;for(w in h)Object.prototype.hasOwnProperty.call(h,w)&&f.push([w,h[w]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function c(l){var h=typeof l;return h=="object"&&l!=null||h=="function"}function u(l,h,f){return l.call.apply(l.bind,arguments)}function d(l,h,f){return d=u,d.apply(null,arguments)}function p(l,h){var f=Array.prototype.slice.call(arguments,1);return function(){var w=f.slice();return w.push.apply(w,arguments),l.apply(this,w)}}function y(l,h){function f(){}f.prototype=h.prototype,l.Z=h.prototype,l.prototype=new f,l.prototype.constructor=l,l.Ob=function(w,D,M){for(var Y=Array(arguments.length-2),me=2;me<arguments.length;me++)Y[me-2]=arguments[me];return h.prototype[D].apply(w,Y)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?l=>l&&AsyncContext.Snapshot.wrap(l):l=>l;function b(l){const h=l.length;if(h>0){const f=Array(h);for(let w=0;w<h;w++)f[w]=l[w];return f}return[]}function A(l,h){for(let w=1;w<arguments.length;w++){const D=arguments[w];var f=typeof D;if(f=f!="object"?f:D?Array.isArray(D)?"array":f:"null",f=="array"||f=="object"&&typeof D.length=="number"){f=l.length||0;const M=D.length||0;l.length=f+M;for(let Y=0;Y<M;Y++)l[f+Y]=D[Y]}else l.push(D)}}class C{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function V(l){a.setTimeout(()=>{throw l},0)}function v(){var l=x;let h=null;return l.g&&(h=l.g,l.g=l.g.next,l.g||(l.h=null),h.next=null),h}class S{constructor(){this.h=this.g=null}add(h,f){const w=_.get();w.set(h,f),this.h?this.h.next=w:this.g=w,this.h=w}}var _=new C(()=>new j,l=>l.reset());class j{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let L,P=!1,x=new S,m=()=>{const l=Promise.resolve(void 0);L=()=>{l.then(E)}};function E(){for(var l;l=v();){try{l.h.call(l.g)}catch(f){V(f)}var h=_;h.j(l),h.h<100&&(h.h++,l.next=h.g,h.g=l)}P=!1}function I(){this.u=this.u,this.C=this.C}I.prototype.u=!1,I.prototype.dispose=function(){this.u||(this.u=!0,this.N())},I.prototype[Symbol.dispose]=function(){this.dispose()},I.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(l,h){this.type=l,this.g=this.target=h,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var R=function(){if(!a.addEventListener||!Object.defineProperty)return!1;var l=!1,h=Object.defineProperty({},"passive",{get:function(){l=!0}});try{const f=()=>{};a.addEventListener("test",f,h),a.removeEventListener("test",f,h)}catch{}return l}();function T(l){return/^[\s\xa0]*$/.test(l)}function le(l,h){k.call(this,l?l.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,l&&this.init(l,h)}y(le,k),le.prototype.init=function(l,h){const f=this.type=l.type,w=l.changedTouches&&l.changedTouches.length?l.changedTouches[0]:null;this.target=l.target||l.srcElement,this.g=h,h=l.relatedTarget,h||(f=="mouseover"?h=l.fromElement:f=="mouseout"&&(h=l.toElement)),this.relatedTarget=h,w?(this.clientX=w.clientX!==void 0?w.clientX:w.pageX,this.clientY=w.clientY!==void 0?w.clientY:w.pageY,this.screenX=w.screenX||0,this.screenY=w.screenY||0):(this.clientX=l.clientX!==void 0?l.clientX:l.pageX,this.clientY=l.clientY!==void 0?l.clientY:l.pageY,this.screenX=l.screenX||0,this.screenY=l.screenY||0),this.button=l.button,this.key=l.key||"",this.ctrlKey=l.ctrlKey,this.altKey=l.altKey,this.shiftKey=l.shiftKey,this.metaKey=l.metaKey,this.pointerId=l.pointerId||0,this.pointerType=l.pointerType,this.state=l.state,this.i=l,l.defaultPrevented&&le.Z.h.call(this)},le.prototype.h=function(){le.Z.h.call(this);const l=this.i;l.preventDefault?l.preventDefault():l.returnValue=!1};var fe="closure_listenable_"+(Math.random()*1e6|0),Q=0;function ae(l,h,f,w,D){this.listener=l,this.proxy=null,this.src=h,this.type=f,this.capture=!!w,this.ha=D,this.key=++Q,this.da=this.fa=!1}function $(l){l.da=!0,l.listener=null,l.proxy=null,l.src=null,l.ha=null}function F(l,h,f){for(const w in l)h.call(f,l[w],w,l)}function K(l,h){for(const f in l)h.call(void 0,l[f],f,l)}function ce(l){const h={};for(const f in l)h[f]=l[f];return h}const ge="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Re(l,h){let f,w;for(let D=1;D<arguments.length;D++){w=arguments[D];for(f in w)l[f]=w[f];for(let M=0;M<ge.length;M++)f=ge[M],Object.prototype.hasOwnProperty.call(w,f)&&(l[f]=w[f])}}function Ie(l){this.src=l,this.g={},this.h=0}Ie.prototype.add=function(l,h,f,w,D){const M=l.toString();l=this.g[M],l||(l=this.g[M]=[],this.h++);const Y=ze(l,h,w,D);return Y>-1?(h=l[Y],f||(h.fa=!1)):(h=new ae(h,this.src,M,!!w,D),h.fa=f,l.push(h)),h};function et(l,h){const f=h.type;if(f in l.g){var w=l.g[f],D=Array.prototype.indexOf.call(w,h,void 0),M;(M=D>=0)&&Array.prototype.splice.call(w,D,1),M&&($(h),l.g[f].length==0&&(delete l.g[f],l.h--))}}function ze(l,h,f,w){for(let D=0;D<l.length;++D){const M=l[D];if(!M.da&&M.listener==h&&M.capture==!!f&&M.ha==w)return D}return-1}var U="closure_lm_"+(Math.random()*1e6|0),q={};function N(l,h,f,w,D){if(Array.isArray(h)){for(let M=0;M<h.length;M++)N(l,h[M],f,w,D);return null}return f=se(f),l&&l[fe]?l.J(h,f,c(w)?!!w.capture:!1,D):X(l,h,f,!1,w,D)}function X(l,h,f,w,D,M){if(!h)throw Error("Invalid event type");const Y=c(D)?!!D.capture:!!D;let me=ht(l);if(me||(l[U]=me=new Ie(l)),f=me.add(h,f,w,Y,M),f.proxy)return f;if(w=Ee(),f.proxy=w,w.src=l,w.listener=f,l.addEventListener)R||(D=Y),D===void 0&&(D=!1),l.addEventListener(h.toString(),w,D);else if(l.attachEvent)l.attachEvent(tn(h.toString()),w);else if(l.addListener&&l.removeListener)l.addListener(w);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Ee(){function l(f){return h.call(l.src,l.listener,f)}const h=Ct;return l}function kt(l,h,f,w,D){if(Array.isArray(h))for(var M=0;M<h.length;M++)kt(l,h[M],f,w,D);else w=c(w)?!!w.capture:!!w,f=se(f),l&&l[fe]?(l=l.i,M=String(h).toString(),M in l.g&&(h=l.g[M],f=ze(h,f,w,D),f>-1&&($(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete l.g[M],l.h--)))):l&&(l=ht(l))&&(h=l.g[h.toString()],l=-1,h&&(l=ze(h,f,w,D)),(f=l>-1?h[l]:null)&&Lt(f))}function Lt(l){if(typeof l!="number"&&l&&!l.da){var h=l.src;if(h&&h[fe])et(h.i,l);else{var f=l.type,w=l.proxy;h.removeEventListener?h.removeEventListener(f,w,l.capture):h.detachEvent?h.detachEvent(tn(f),w):h.addListener&&h.removeListener&&h.removeListener(w),(f=ht(h))?(et(f,l),f.h==0&&(f.src=null,h[U]=null)):$(l)}}}function tn(l){return l in q?q[l]:q[l]="on"+l}function Ct(l,h){if(l.da)l=!0;else{h=new le(h,this);const f=l.listener,w=l.ha||l.src;l.fa&&Lt(l),l=f.call(w,h)}return l}function ht(l){return l=l[U],l instanceof Ie?l:null}var O="__closure_events_fn_"+(Math.random()*1e9>>>0);function se(l){return typeof l=="function"?l:(l[O]||(l[O]=function(h){return l.handleEvent(h)}),l[O])}function G(){I.call(this),this.i=new Ie(this),this.M=this,this.G=null}y(G,I),G.prototype[fe]=!0,G.prototype.removeEventListener=function(l,h,f,w){kt(this,l,h,f,w)};function ve(l,h){var f,w=l.G;if(w)for(f=[];w;w=w.G)f.push(w);if(l=l.M,w=h.type||h,typeof h=="string")h=new k(h,l);else if(h instanceof k)h.target=h.target||l;else{var D=h;h=new k(w,l),Re(h,D)}D=!0;let M,Y;if(f)for(Y=f.length-1;Y>=0;Y--)M=h.g=f[Y],D=He(M,w,!0,h)&&D;if(M=h.g=l,D=He(M,w,!0,h)&&D,D=He(M,w,!1,h)&&D,f)for(Y=0;Y<f.length;Y++)M=h.g=f[Y],D=He(M,w,!1,h)&&D}G.prototype.N=function(){if(G.Z.N.call(this),this.i){var l=this.i;for(const h in l.g){const f=l.g[h];for(let w=0;w<f.length;w++)$(f[w]);delete l.g[h],l.h--}}this.G=null},G.prototype.J=function(l,h,f,w){return this.i.add(String(l),h,!1,f,w)},G.prototype.K=function(l,h,f,w){return this.i.add(String(l),h,!0,f,w)};function He(l,h,f,w){if(h=l.i.g[String(h)],!h)return!0;h=h.concat();let D=!0;for(let M=0;M<h.length;++M){const Y=h[M];if(Y&&!Y.da&&Y.capture==f){const me=Y.listener,tt=Y.ha||Y.src;Y.fa&&et(l.i,Y),D=me.call(tt,w)!==!1&&D}}return D&&!w.defaultPrevented}function Bn(l,h){if(typeof l!="function")if(l&&typeof l.handleEvent=="function")l=d(l.handleEvent,l);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(l,h||0)}function $i(l){l.g=Bn(()=>{l.g=null,l.i&&(l.i=!1,$i(l))},l.l);const h=l.h;l.h=null,l.m.apply(null,h)}class Fa extends I{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:$i(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function cr(l){I.call(this),this.h=l,this.g={}}y(cr,I);var Hi=[];function pe(l){F(l.g,function(h,f){this.g.hasOwnProperty(f)&&Lt(h)},l),l.g={}}cr.prototype.N=function(){cr.Z.N.call(this),pe(this)},cr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qe=a.JSON.stringify,ss=a.JSON.parse,iw=class{stringify(l){return a.JSON.stringify(l,void 0)}parse(l){return a.JSON.parse(l,void 0)}};function Dp(){}function Vp(){}var qi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Eu(){k.call(this,"d")}y(Eu,k);function bu(){k.call(this,"c")}y(bu,k);var is={},Lp=null;function Ua(){return Lp=Lp||new G}is.Ia="serverreachability";function Op(l){k.call(this,is.Ia,l)}y(Op,k);function Gi(l){const h=Ua();ve(h,new Op(h))}is.STAT_EVENT="statevent";function Mp(l,h){k.call(this,is.STAT_EVENT,l),this.stat=h}y(Mp,k);function At(l){const h=Ua();ve(h,new Mp(h,l))}is.Ja="timingevent";function zp(l,h){k.call(this,is.Ja,l),this.size=h}y(zp,k);function Ki(l,h){if(typeof l!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){l()},h)}function Yi(){this.g=!0}Yi.prototype.ua=function(){this.g=!1};function ow(l,h,f,w,D,M){l.info(function(){if(l.g)if(M){var Y="",me=M.split("&");for(let Pe=0;Pe<me.length;Pe++){var tt=me[Pe].split("=");if(tt.length>1){const at=tt[0];tt=tt[1];const kn=at.split("_");Y=kn.length>=2&&kn[1]=="type"?Y+(at+"="+tt+"&"):Y+(at+"=redacted&")}}}else Y=null;else Y=M;return"XMLHTTP REQ ("+w+") [attempt "+D+"]: "+h+`
`+f+`
`+Y})}function aw(l,h,f,w,D,M,Y){l.info(function(){return"XMLHTTP RESP ("+w+") [ attempt "+D+"]: "+h+`
`+f+`
`+M+" "+Y})}function Os(l,h,f,w){l.info(function(){return"XMLHTTP TEXT ("+h+"): "+cw(l,f)+(w?" "+w:"")})}function lw(l,h){l.info(function(){return"TIMEOUT: "+h})}Yi.prototype.info=function(){};function cw(l,h){if(!l.g)return h;if(!h)return null;try{const M=JSON.parse(h);if(M){for(l=0;l<M.length;l++)if(Array.isArray(M[l])){var f=M[l];if(!(f.length<2)){var w=f[1];if(Array.isArray(w)&&!(w.length<1)){var D=w[0];if(D!="noop"&&D!="stop"&&D!="close")for(let Y=1;Y<w.length;Y++)w[Y]=""}}}}return Qe(M)}catch{return h}}var Ba={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Fp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Up;function Tu(){}y(Tu,Dp),Tu.prototype.g=function(){return new XMLHttpRequest},Up=new Tu;function Qi(l){return encodeURIComponent(String(l))}function uw(l){var h=1;l=l.split(":");const f=[];for(;h>0&&l.length;)f.push(l.shift()),h--;return l.length&&f.push(l.join(":")),f}function ur(l,h,f,w){this.j=l,this.i=h,this.l=f,this.S=w||1,this.V=new cr(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Bp}function Bp(){this.i=null,this.g="",this.h=!1}var Wp={},Iu={};function ku(l,h,f){l.M=1,l.A=$a(In(h)),l.u=f,l.R=!0,$p(l,null)}function $p(l,h){l.F=Date.now(),Wa(l),l.B=In(l.A);var f=l.B,w=l.S;Array.isArray(w)||(w=[String(w)]),rm(f.i,"t",w),l.C=0,f=l.j.L,l.h=new Bp,l.g=wm(l.j,f?h:null,!l.u),l.P>0&&(l.O=new Fa(d(l.Y,l,l.g),l.P)),h=l.V,f=l.g,w=l.ba;var D="readystatechange";Array.isArray(D)||(D&&(Hi[0]=D.toString()),D=Hi);for(let M=0;M<D.length;M++){const Y=N(f,D[M],w||h.handleEvent,!1,h.h||h);if(!Y)break;h.g[Y.key]=Y}h=l.J?ce(l.J):{},l.u?(l.v||(l.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",l.g.ea(l.B,l.v,l.u,h)):(l.v="GET",l.g.ea(l.B,l.v,null,h)),Gi(),ow(l.i,l.v,l.B,l.l,l.S,l.u)}ur.prototype.ba=function(l){l=l.target;const h=this.O;h&&fr(l)==3?h.j():this.Y(l)},ur.prototype.Y=function(l){try{if(l==this.g)e:{const me=fr(this.g),tt=this.g.ya(),Pe=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||um(this.g)))){this.K||me!=4||tt==7||(tt==8||Pe<=0?Gi(3):Gi(2)),Cu(this);var h=this.g.ca();this.X=h;var f=dw(this);if(this.o=h==200,aw(this.i,this.v,this.B,this.l,this.S,me,h),this.o){if(this.U&&!this.L){t:{if(this.g){var w,D=this.g;if((w=D.g?D.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!T(w)){var M=w;break t}}M=null}if(l=M)Os(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Au(this,l);else{this.o=!1,this.m=3,At(12),os(this),Xi(this);break e}}if(this.R){l=!0;let at;for(;!this.K&&this.C<f.length;)if(at=hw(this,f),at==Iu){me==4&&(this.m=4,At(14),l=!1),Os(this.i,this.l,null,"[Incomplete Response]");break}else if(at==Wp){this.m=4,At(15),Os(this.i,this.l,f,"[Invalid Chunk]"),l=!1;break}else Os(this.i,this.l,at,null),Au(this,at);if(Hp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||f.length!=0||this.h.h||(this.m=1,At(16),l=!1),this.o=this.o&&l,!l)Os(this.i,this.l,f,"[Invalid Chunked Response]"),os(this),Xi(this);else if(f.length>0&&!this.W){this.W=!0;var Y=this.j;Y.g==this&&Y.aa&&!Y.P&&(Y.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Ou(Y),Y.P=!0,At(11))}}else Os(this.i,this.l,f,null),Au(this,f);me==4&&os(this),this.o&&!this.K&&(me==4?ym(this.j,this):(this.o=!1,Wa(this)))}else Iw(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,At(12)):(this.m=0,At(13)),os(this),Xi(this)}}}catch{}finally{}};function dw(l){if(!Hp(l))return l.g.la();const h=um(l.g);if(h==="")return"";let f="";const w=h.length,D=fr(l.g)==4;if(!l.h.i){if(typeof TextDecoder>"u")return os(l),Xi(l),"";l.h.i=new a.TextDecoder}for(let M=0;M<w;M++)l.h.h=!0,f+=l.h.i.decode(h[M],{stream:!(D&&M==w-1)});return h.length=0,l.h.g+=f,l.C=0,l.h.g}function Hp(l){return l.g?l.v=="GET"&&l.M!=2&&l.j.Aa:!1}function hw(l,h){var f=l.C,w=h.indexOf(`
`,f);return w==-1?Iu:(f=Number(h.substring(f,w)),isNaN(f)?Wp:(w+=1,w+f>h.length?Iu:(h=h.slice(w,w+f),l.C=w+f,h)))}ur.prototype.cancel=function(){this.K=!0,os(this)};function Wa(l){l.T=Date.now()+l.H,qp(l,l.H)}function qp(l,h){if(l.D!=null)throw Error("WatchDog timer not null");l.D=Ki(d(l.aa,l),h)}function Cu(l){l.D&&(a.clearTimeout(l.D),l.D=null)}ur.prototype.aa=function(){this.D=null;const l=Date.now();l-this.T>=0?(lw(this.i,this.B),this.M!=2&&(Gi(),At(17)),os(this),this.m=2,Xi(this)):qp(this,this.T-l)};function Xi(l){l.j.I==0||l.K||ym(l.j,l)}function os(l){Cu(l);var h=l.O;h&&typeof h.dispose=="function"&&h.dispose(),l.O=null,pe(l.V),l.g&&(h=l.g,l.g=null,h.abort(),h.dispose())}function Au(l,h){try{var f=l.j;if(f.I!=0&&(f.g==l||Ru(f.h,l))){if(!l.L&&Ru(f.h,l)&&f.I==3){try{var w=f.Ba.g.parse(h)}catch{w=null}if(Array.isArray(w)&&w.length==3){var D=w;if(D[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<l.F)Ya(f),Ga(f);else break e;Lu(f),At(18)}}else f.xa=D[1],0<f.xa-f.K&&D[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Ki(d(f.Va,f),6e3));Yp(f.h)<=1&&f.ta&&(f.ta=void 0)}else ls(f,11)}else if((l.L||f.g==l)&&Ya(f),!T(h))for(D=f.Ba.g.parse(h),h=0;h<D.length;h++){let Pe=D[h];const at=Pe[0];if(!(at<=f.K))if(f.K=at,Pe=Pe[1],f.I==2)if(Pe[0]=="c"){f.M=Pe[1],f.ba=Pe[2];const kn=Pe[3];kn!=null&&(f.ka=kn,f.j.info("VER="+f.ka));const cs=Pe[4];cs!=null&&(f.za=cs,f.j.info("SVER="+f.za));const pr=Pe[5];pr!=null&&typeof pr=="number"&&pr>0&&(w=1.5*pr,f.O=w,f.j.info("backChannelRequestTimeoutMs_="+w)),w=f;const mr=l.g;if(mr){const Xa=mr.g?mr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Xa){var M=w.h;M.g||Xa.indexOf("spdy")==-1&&Xa.indexOf("quic")==-1&&Xa.indexOf("h2")==-1||(M.j=M.l,M.g=new Set,M.h&&(Pu(M,M.h),M.h=null))}if(w.G){const Mu=mr.g?mr.g.getResponseHeader("X-HTTP-Session-Id"):null;Mu&&(w.wa=Mu,De(w.J,w.G,Mu))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-l.F,f.j.info("Handshake RTT: "+f.T+"ms")),w=f;var Y=l;if(w.na=_m(w,w.L?w.ba:null,w.W),Y.L){Qp(w.h,Y);var me=Y,tt=w.O;tt&&(me.H=tt),me.D&&(Cu(me),Wa(me)),w.g=Y}else mm(w);f.i.length>0&&Ka(f)}else Pe[0]!="stop"&&Pe[0]!="close"||ls(f,7);else f.I==3&&(Pe[0]=="stop"||Pe[0]=="close"?Pe[0]=="stop"?ls(f,7):Vu(f):Pe[0]!="noop"&&f.l&&f.l.qa(Pe),f.A=0)}}Gi(4)}catch{}}var fw=class{constructor(l,h){this.g=l,this.map=h}};function Gp(l){this.l=l||10,a.PerformanceNavigationTiming?(l=a.performance.getEntriesByType("navigation"),l=l.length>0&&(l[0].nextHopProtocol=="hq"||l[0].nextHopProtocol=="h2")):l=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=l?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Kp(l){return l.h?!0:l.g?l.g.size>=l.j:!1}function Yp(l){return l.h?1:l.g?l.g.size:0}function Ru(l,h){return l.h?l.h==h:l.g?l.g.has(h):!1}function Pu(l,h){l.g?l.g.add(h):l.h=h}function Qp(l,h){l.h&&l.h==h?l.h=null:l.g&&l.g.has(h)&&l.g.delete(h)}Gp.prototype.cancel=function(){if(this.i=Xp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const l of this.g.values())l.cancel();this.g.clear()}};function Xp(l){if(l.h!=null)return l.i.concat(l.h.G);if(l.g!=null&&l.g.size!==0){let h=l.i;for(const f of l.g.values())h=h.concat(f.G);return h}return b(l.i)}var Jp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function pw(l,h){if(l){l=l.split("&");for(let f=0;f<l.length;f++){const w=l[f].indexOf("=");let D,M=null;w>=0?(D=l[f].substring(0,w),M=l[f].substring(w+1)):D=l[f],h(D,M?decodeURIComponent(M.replace(/\+/g," ")):"")}}}function dr(l){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;l instanceof dr?(this.l=l.l,Ji(this,l.j),this.o=l.o,this.g=l.g,Zi(this,l.u),this.h=l.h,ju(this,sm(l.i)),this.m=l.m):l&&(h=String(l).match(Jp))?(this.l=!1,Ji(this,h[1]||"",!0),this.o=eo(h[2]||""),this.g=eo(h[3]||"",!0),Zi(this,h[4]),this.h=eo(h[5]||"",!0),ju(this,h[6]||"",!0),this.m=eo(h[7]||"")):(this.l=!1,this.i=new no(null,this.l))}dr.prototype.toString=function(){const l=[];var h=this.j;h&&l.push(to(h,Zp,!0),":");var f=this.g;return(f||h=="file")&&(l.push("//"),(h=this.o)&&l.push(to(h,Zp,!0),"@"),l.push(Qi(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&l.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&l.push("/"),l.push(to(f,f.charAt(0)=="/"?yw:gw,!0))),(f=this.i.toString())&&l.push("?",f),(f=this.m)&&l.push("#",to(f,xw)),l.join("")},dr.prototype.resolve=function(l){const h=In(this);let f=!!l.j;f?Ji(h,l.j):f=!!l.o,f?h.o=l.o:f=!!l.g,f?h.g=l.g:f=l.u!=null;var w=l.h;if(f)Zi(h,l.u);else if(f=!!l.h){if(w.charAt(0)!="/")if(this.g&&!this.h)w="/"+w;else{var D=h.h.lastIndexOf("/");D!=-1&&(w=h.h.slice(0,D+1)+w)}if(D=w,D==".."||D==".")w="";else if(D.indexOf("./")!=-1||D.indexOf("/.")!=-1){w=D.lastIndexOf("/",0)==0,D=D.split("/");const M=[];for(let Y=0;Y<D.length;){const me=D[Y++];me=="."?w&&Y==D.length&&M.push(""):me==".."?((M.length>1||M.length==1&&M[0]!="")&&M.pop(),w&&Y==D.length&&M.push("")):(M.push(me),w=!0)}w=M.join("/")}else w=D}return f?h.h=w:f=l.i.toString()!=="",f?ju(h,sm(l.i)):f=!!l.m,f&&(h.m=l.m),h};function In(l){return new dr(l)}function Ji(l,h,f){l.j=f?eo(h,!0):h,l.j&&(l.j=l.j.replace(/:$/,""))}function Zi(l,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);l.u=h}else l.u=null}function ju(l,h,f){h instanceof no?(l.i=h,_w(l.i,l.l)):(f||(h=to(h,vw)),l.i=new no(h,l.l))}function De(l,h,f){l.i.set(h,f)}function $a(l){return De(l,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),l}function eo(l,h){return l?h?decodeURI(l.replace(/%25/g,"%2525")):decodeURIComponent(l):""}function to(l,h,f){return typeof l=="string"?(l=encodeURI(l).replace(h,mw),f&&(l=l.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l):null}function mw(l){return l=l.charCodeAt(0),"%"+(l>>4&15).toString(16)+(l&15).toString(16)}var Zp=/[#\/\?@]/g,gw=/[#\?:]/g,yw=/[#\?]/g,vw=/[#\?@]/g,xw=/#/g;function no(l,h){this.h=this.g=null,this.i=l||null,this.j=!!h}function as(l){l.g||(l.g=new Map,l.h=0,l.i&&pw(l.i,function(h,f){l.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}t=no.prototype,t.add=function(l,h){as(this),this.i=null,l=Ms(this,l);let f=this.g.get(l);return f||this.g.set(l,f=[]),f.push(h),this.h+=1,this};function em(l,h){as(l),h=Ms(l,h),l.g.has(h)&&(l.i=null,l.h-=l.g.get(h).length,l.g.delete(h))}function tm(l,h){return as(l),h=Ms(l,h),l.g.has(h)}t.forEach=function(l,h){as(this),this.g.forEach(function(f,w){f.forEach(function(D){l.call(h,D,w,this)},this)},this)};function nm(l,h){as(l);let f=[];if(typeof h=="string")tm(l,h)&&(f=f.concat(l.g.get(Ms(l,h))));else for(l=Array.from(l.g.values()),h=0;h<l.length;h++)f=f.concat(l[h]);return f}t.set=function(l,h){return as(this),this.i=null,l=Ms(this,l),tm(this,l)&&(this.h-=this.g.get(l).length),this.g.set(l,[h]),this.h+=1,this},t.get=function(l,h){return l?(l=nm(this,l),l.length>0?String(l[0]):h):h};function rm(l,h,f){em(l,h),f.length>0&&(l.i=null,l.g.set(Ms(l,h),b(f)),l.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const l=[],h=Array.from(this.g.keys());for(let w=0;w<h.length;w++){var f=h[w];const D=Qi(f);f=nm(this,f);for(let M=0;M<f.length;M++){let Y=D;f[M]!==""&&(Y+="="+Qi(f[M])),l.push(Y)}}return this.i=l.join("&")};function sm(l){const h=new no;return h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),h}function Ms(l,h){return h=String(h),l.j&&(h=h.toLowerCase()),h}function _w(l,h){h&&!l.j&&(as(l),l.i=null,l.g.forEach(function(f,w){const D=w.toLowerCase();w!=D&&(em(this,w),rm(this,D,f))},l)),l.j=h}function ww(l,h){const f=new Yi;if(a.Image){const w=new Image;w.onload=p(hr,f,"TestLoadImage: loaded",!0,h,w),w.onerror=p(hr,f,"TestLoadImage: error",!1,h,w),w.onabort=p(hr,f,"TestLoadImage: abort",!1,h,w),w.ontimeout=p(hr,f,"TestLoadImage: timeout",!1,h,w),a.setTimeout(function(){w.ontimeout&&w.ontimeout()},1e4),w.src=l}else h(!1)}function Sw(l,h){const f=new Yi,w=new AbortController,D=setTimeout(()=>{w.abort(),hr(f,"TestPingServer: timeout",!1,h)},1e4);fetch(l,{signal:w.signal}).then(M=>{clearTimeout(D),M.ok?hr(f,"TestPingServer: ok",!0,h):hr(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(D),hr(f,"TestPingServer: error",!1,h)})}function hr(l,h,f,w,D){try{D&&(D.onload=null,D.onerror=null,D.onabort=null,D.ontimeout=null),w(f)}catch{}}function Ew(){this.g=new iw}function Nu(l){this.i=l.Sb||null,this.h=l.ab||!1}y(Nu,Dp),Nu.prototype.g=function(){return new Ha(this.i,this.h)};function Ha(l,h){G.call(this),this.H=l,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}y(Ha,G),t=Ha.prototype,t.open=function(l,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=l,this.D=h,this.readyState=1,so(this)},t.send=function(l){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};l&&(h.body=l),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,ro(this)),this.readyState=0},t.Pa=function(l){if(this.g&&(this.l=l,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=l.headers,this.readyState=2,so(this)),this.g&&(this.readyState=3,so(this),this.g)))if(this.responseType==="arraybuffer")l.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in l){if(this.j=l.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;im(this)}else l.text().then(this.Oa.bind(this),this.ga.bind(this))};function im(l){l.j.read().then(l.Ma.bind(l)).catch(l.ga.bind(l))}t.Ma=function(l){if(this.g){if(this.o&&l.value)this.response.push(l.value);else if(!this.o){var h=l.value?l.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!l.done}))&&(this.response=this.responseText+=h)}l.done?ro(this):so(this),this.readyState==3&&im(this)}},t.Oa=function(l){this.g&&(this.response=this.responseText=l,ro(this))},t.Na=function(l){this.g&&(this.response=l,ro(this))},t.ga=function(){this.g&&ro(this)};function ro(l){l.readyState=4,l.l=null,l.j=null,l.B=null,so(l)}t.setRequestHeader=function(l,h){this.A.append(l,h)},t.getResponseHeader=function(l){return this.h&&this.h.get(l.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const l=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,l.push(f[0]+": "+f[1]),f=h.next();return l.join(`\r
`)};function so(l){l.onreadystatechange&&l.onreadystatechange.call(l)}Object.defineProperty(Ha.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(l){this.m=l?"include":"same-origin"}});function om(l){let h="";return F(l,function(f,w){h+=w,h+=":",h+=f,h+=`\r
`}),h}function Du(l,h,f){e:{for(w in f){var w=!1;break e}w=!0}w||(f=om(f),typeof l=="string"?f!=null&&Qi(f):De(l,h,f))}function qe(l){G.call(this),this.headers=new Map,this.L=l||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}y(qe,G);var bw=/^https?$/i,Tw=["POST","PUT"];t=qe.prototype,t.Fa=function(l){this.H=l},t.ea=function(l,h,f,w){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+l);h=h?h.toUpperCase():"GET",this.D=l,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Up.g(),this.g.onreadystatechange=g(d(this.Ca,this));try{this.B=!0,this.g.open(h,String(l),!0),this.B=!1}catch(M){am(this,M);return}if(l=f||"",f=new Map(this.headers),w)if(Object.getPrototypeOf(w)===Object.prototype)for(var D in w)f.set(D,w[D]);else if(typeof w.keys=="function"&&typeof w.get=="function")for(const M of w.keys())f.set(M,w.get(M));else throw Error("Unknown input type for opt_headers: "+String(w));w=Array.from(f.keys()).find(M=>M.toLowerCase()=="content-type"),D=a.FormData&&l instanceof a.FormData,!(Array.prototype.indexOf.call(Tw,h,void 0)>=0)||w||D||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[M,Y]of f)this.g.setRequestHeader(M,Y);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(l),this.v=!1}catch(M){am(this,M)}};function am(l,h){l.h=!1,l.g&&(l.j=!0,l.g.abort(),l.j=!1),l.l=h,l.o=5,lm(l),qa(l)}function lm(l){l.A||(l.A=!0,ve(l,"complete"),ve(l,"error"))}t.abort=function(l){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=l||7,ve(this,"complete"),ve(this,"abort"),qa(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),qa(this,!0)),qe.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?cm(this):this.Xa())},t.Xa=function(){cm(this)};function cm(l){if(l.h&&typeof i<"u"){if(l.v&&fr(l)==4)setTimeout(l.Ca.bind(l),0);else if(ve(l,"readystatechange"),fr(l)==4){l.h=!1;try{const M=l.ca();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var w;if(w=M===0){let Y=String(l.D).match(Jp)[1]||null;!Y&&a.self&&a.self.location&&(Y=a.self.location.protocol.slice(0,-1)),w=!bw.test(Y?Y.toLowerCase():"")}f=w}if(f)ve(l,"complete"),ve(l,"success");else{l.o=6;try{var D=fr(l)>2?l.g.statusText:""}catch{D=""}l.l=D+" ["+l.ca()+"]",lm(l)}}finally{qa(l)}}}}function qa(l,h){if(l.g){l.m&&(clearTimeout(l.m),l.m=null);const f=l.g;l.g=null,h||ve(l,"ready");try{f.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function fr(l){return l.g?l.g.readyState:0}t.ca=function(){try{return fr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(l){if(this.g){var h=this.g.responseText;return l&&h.indexOf(l)==0&&(h=h.substring(l.length)),ss(h)}};function um(l){try{if(!l.g)return null;if("response"in l.g)return l.g.response;switch(l.F){case"":case"text":return l.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in l.g)return l.g.mozResponseArrayBuffer}return null}catch{return null}}function Iw(l){const h={};l=(l.g&&fr(l)>=2&&l.g.getAllResponseHeaders()||"").split(`\r
`);for(let w=0;w<l.length;w++){if(T(l[w]))continue;var f=uw(l[w]);const D=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const M=h[D]||[];h[D]=M,M.push(f)}K(h,function(w){return w.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function io(l,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[l]||h}function dm(l){this.za=0,this.i=[],this.j=new Yi,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=io("failFast",!1,l),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=io("baseRetryDelayMs",5e3,l),this.Za=io("retryDelaySeedMs",1e4,l),this.Ta=io("forwardChannelMaxRetries",2,l),this.va=io("forwardChannelRequestTimeoutMs",2e4,l),this.ma=l&&l.xmlHttpFactory||void 0,this.Ua=l&&l.Rb||void 0,this.Aa=l&&l.useFetchStreams||!1,this.O=void 0,this.L=l&&l.supportsCrossDomainXhr||!1,this.M="",this.h=new Gp(l&&l.concurrentRequestLimit),this.Ba=new Ew,this.S=l&&l.fastHandshake||!1,this.R=l&&l.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=l&&l.Pb||!1,l&&l.ua&&this.j.ua(),l&&l.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&l&&l.detectBufferingProxy||!1,this.ia=void 0,l&&l.longPollingTimeout&&l.longPollingTimeout>0&&(this.ia=l.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=dm.prototype,t.ka=8,t.I=1,t.connect=function(l,h,f,w){At(0),this.W=l,this.H=h||{},f&&w!==void 0&&(this.H.OSID=f,this.H.OAID=w),this.F=this.X,this.J=_m(this,null,this.W),Ka(this)};function Vu(l){if(hm(l),l.I==3){var h=l.V++,f=In(l.J);if(De(f,"SID",l.M),De(f,"RID",h),De(f,"TYPE","terminate"),oo(l,f),h=new ur(l,l.j,h),h.M=2,h.A=$a(In(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=h.A,f=!0),f||(h.g=wm(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Wa(h)}xm(l)}function Ga(l){l.g&&(Ou(l),l.g.cancel(),l.g=null)}function hm(l){Ga(l),l.v&&(a.clearTimeout(l.v),l.v=null),Ya(l),l.h.cancel(),l.m&&(typeof l.m=="number"&&a.clearTimeout(l.m),l.m=null)}function Ka(l){if(!Kp(l.h)&&!l.m){l.m=!0;var h=l.Ea;L||m(),P||(L(),P=!0),x.add(h,l),l.D=0}}function kw(l,h){return Yp(l.h)>=l.h.j-(l.m?1:0)?!1:l.m?(l.i=h.G.concat(l.i),!0):l.I==1||l.I==2||l.D>=(l.Sa?0:l.Ta)?!1:(l.m=Ki(d(l.Ea,l,h),vm(l,l.D)),l.D++,!0)}t.Ea=function(l){if(this.m)if(this.m=null,this.I==1){if(!l){this.V=Math.floor(Math.random()*1e5),l=this.V++;const D=new ur(this,this.j,l);let M=this.o;if(this.U&&(M?(M=ce(M),Re(M,this.U)):M=this.U),this.u!==null||this.R||(D.J=M,M=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var w=this.i[f];if("__data__"in w.map&&(w=w.map.__data__,typeof w=="string")){w=w.length;break t}w=void 0}if(w===void 0)break;if(h+=w,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=pm(this,D,h),f=In(this.J),De(f,"RID",l),De(f,"CVER",22),this.G&&De(f,"X-HTTP-Session-Id",this.G),oo(this,f),M&&(this.R?h="headers="+Qi(om(M))+"&"+h:this.u&&Du(f,this.u,M)),Pu(this.h,D),this.Ra&&De(f,"TYPE","init"),this.S?(De(f,"$req",h),De(f,"SID","null"),D.U=!0,ku(D,f,null)):ku(D,f,h),this.I=2}}else this.I==3&&(l?fm(this,l):this.i.length==0||Kp(this.h)||fm(this))};function fm(l,h){var f;h?f=h.l:f=l.V++;const w=In(l.J);De(w,"SID",l.M),De(w,"RID",f),De(w,"AID",l.K),oo(l,w),l.u&&l.o&&Du(w,l.u,l.o),f=new ur(l,l.j,f,l.D+1),l.u===null&&(f.J=l.o),h&&(l.i=h.G.concat(l.i)),h=pm(l,f,1e3),f.H=Math.round(l.va*.5)+Math.round(l.va*.5*Math.random()),Pu(l.h,f),ku(f,w,h)}function oo(l,h){l.H&&F(l.H,function(f,w){De(h,w,f)}),l.l&&F({},function(f,w){De(h,w,f)})}function pm(l,h,f){f=Math.min(l.i.length,f);const w=l.l?d(l.l.Ka,l.l,l):null;e:{var D=l.i;let me=-1;for(;;){const tt=["count="+f];me==-1?f>0?(me=D[0].g,tt.push("ofs="+me)):me=0:tt.push("ofs="+me);let Pe=!0;for(let at=0;at<f;at++){var M=D[at].g;const kn=D[at].map;if(M-=me,M<0)me=Math.max(0,D[at].g-100),Pe=!1;else try{M="req"+M+"_"||"";try{var Y=kn instanceof Map?kn:Object.entries(kn);for(const[cs,pr]of Y){let mr=pr;c(pr)&&(mr=Qe(pr)),tt.push(M+cs+"="+encodeURIComponent(mr))}}catch(cs){throw tt.push(M+"type="+encodeURIComponent("_badmap")),cs}}catch{w&&w(kn)}}if(Pe){Y=tt.join("&");break e}}Y=void 0}return l=l.i.splice(0,f),h.G=l,Y}function mm(l){if(!l.g&&!l.v){l.Y=1;var h=l.Da;L||m(),P||(L(),P=!0),x.add(h,l),l.A=0}}function Lu(l){return l.g||l.v||l.A>=3?!1:(l.Y++,l.v=Ki(d(l.Da,l),vm(l,l.A)),l.A++,!0)}t.Da=function(){if(this.v=null,gm(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var l=4*this.T;this.j.info("BP detection timer enabled: "+l),this.B=Ki(d(this.Wa,this),l)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,At(10),Ga(this),gm(this))};function Ou(l){l.B!=null&&(a.clearTimeout(l.B),l.B=null)}function gm(l){l.g=new ur(l,l.j,"rpc",l.Y),l.u===null&&(l.g.J=l.o),l.g.P=0;var h=In(l.na);De(h,"RID","rpc"),De(h,"SID",l.M),De(h,"AID",l.K),De(h,"CI",l.F?"0":"1"),!l.F&&l.ia&&De(h,"TO",l.ia),De(h,"TYPE","xmlhttp"),oo(l,h),l.u&&l.o&&Du(h,l.u,l.o),l.O&&(l.g.H=l.O);var f=l.g;l=l.ba,f.M=1,f.A=$a(In(h)),f.u=null,f.R=!0,$p(f,l)}t.Va=function(){this.C!=null&&(this.C=null,Ga(this),Lu(this),At(19))};function Ya(l){l.C!=null&&(a.clearTimeout(l.C),l.C=null)}function ym(l,h){var f=null;if(l.g==h){Ya(l),Ou(l),l.g=null;var w=2}else if(Ru(l.h,h))f=h.G,Qp(l.h,h),w=1;else return;if(l.I!=0){if(h.o)if(w==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var D=l.D;w=Ua(),ve(w,new zp(w,f)),Ka(l)}else mm(l);else if(D=h.m,D==3||D==0&&h.X>0||!(w==1&&kw(l,h)||w==2&&Lu(l)))switch(f&&f.length>0&&(h=l.h,h.i=h.i.concat(f)),D){case 1:ls(l,5);break;case 4:ls(l,10);break;case 3:ls(l,6);break;default:ls(l,2)}}}function vm(l,h){let f=l.Qa+Math.floor(Math.random()*l.Za);return l.isActive()||(f*=2),f*h}function ls(l,h){if(l.j.info("Error code "+h),h==2){var f=d(l.bb,l),w=l.Ua;const D=!w;w=new dr(w||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Ji(w,"https"),$a(w),D?ww(w.toString(),f):Sw(w.toString(),f)}else At(2);l.I=0,l.l&&l.l.pa(h),xm(l),hm(l)}t.bb=function(l){l?(this.j.info("Successfully pinged google.com"),At(2)):(this.j.info("Failed to ping google.com"),At(1))};function xm(l){if(l.I=0,l.ja=[],l.l){const h=Xp(l.h);(h.length!=0||l.i.length!=0)&&(A(l.ja,h),A(l.ja,l.i),l.h.i.length=0,b(l.i),l.i.length=0),l.l.oa()}}function _m(l,h,f){var w=f instanceof dr?In(f):new dr(f);if(w.g!="")h&&(w.g=h+"."+w.g),Zi(w,w.u);else{var D=a.location;w=D.protocol,h=h?h+"."+D.hostname:D.hostname,D=+D.port;const M=new dr(null);w&&Ji(M,w),h&&(M.g=h),D&&Zi(M,D),f&&(M.h=f),w=M}return f=l.G,h=l.wa,f&&h&&De(w,f,h),De(w,"VER",l.ka),oo(l,w),w}function wm(l,h,f){if(h&&!l.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=l.Aa&&!l.ma?new qe(new Nu({ab:f})):new qe(l.ma),h.Fa(l.L),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Sm(){}t=Sm.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Qa(){}Qa.prototype.g=function(l,h){return new qt(l,h)};function qt(l,h){G.call(this),this.g=new dm(h),this.l=l,this.h=h&&h.messageUrlParams||null,l=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(l?l["X-Client-Protocol"]="webchannel":l={"X-Client-Protocol":"webchannel"}),this.g.o=l,l=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(l?l["X-WebChannel-Content-Type"]=h.messageContentType:l={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(l?l["X-WebChannel-Client-Profile"]=h.sa:l={"X-WebChannel-Client-Profile":h.sa}),this.g.U=l,(l=h&&h.Qb)&&!T(l)&&(this.g.u=l),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!T(h)&&(this.g.G=h,l=this.h,l!==null&&h in l&&(l=this.h,h in l&&delete l[h])),this.j=new zs(this)}y(qt,G),qt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},qt.prototype.close=function(){Vu(this.g)},qt.prototype.o=function(l){var h=this.g;if(typeof l=="string"){var f={};f.__data__=l,l=f}else this.v&&(f={},f.__data__=Qe(l),l=f);h.i.push(new fw(h.Ya++,l)),h.I==3&&Ka(h)},qt.prototype.N=function(){this.g.l=null,delete this.j,Vu(this.g),delete this.g,qt.Z.N.call(this)};function Em(l){Eu.call(this),l.__headers__&&(this.headers=l.__headers__,this.statusCode=l.__status__,delete l.__headers__,delete l.__status__);var h=l.__sm__;if(h){e:{for(const f in h){l=f;break e}l=void 0}(this.i=l)&&(l=this.i,h=h!==null&&l in h?h[l]:void 0),this.data=h}else this.data=l}y(Em,Eu);function bm(){bu.call(this),this.status=1}y(bm,bu);function zs(l){this.g=l}y(zs,Sm),zs.prototype.ra=function(){ve(this.g,"a")},zs.prototype.qa=function(l){ve(this.g,new Em(l))},zs.prototype.pa=function(l){ve(this.g,new bm)},zs.prototype.oa=function(){ve(this.g,"b")},Qa.prototype.createWebChannel=Qa.prototype.g,qt.prototype.send=qt.prototype.o,qt.prototype.open=qt.prototype.m,qt.prototype.close=qt.prototype.close,Vx=function(){return new Qa},Dx=function(){return Ua()},Nx=is,Ph={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ba.NO_ERROR=0,Ba.TIMEOUT=8,Ba.HTTP_ERROR=6,zl=Ba,Fp.COMPLETE="complete",jx=Fp,Vp.EventType=qi,qi.OPEN="a",qi.CLOSE="b",qi.ERROR="c",qi.MESSAGE="d",G.prototype.listen=G.prototype.J,bo=Vp,qe.prototype.listenOnce=qe.prototype.K,qe.prototype.getLastError=qe.prototype.Ha,qe.prototype.getLastErrorCode=qe.prototype.ya,qe.prototype.getStatus=qe.prototype.ca,qe.prototype.getResponseJson=qe.prototype.La,qe.prototype.getResponseText=qe.prototype.la,qe.prototype.send=qe.prototype.ea,qe.prototype.setWithCredentials=qe.prototype.Fa,Px=qe}).apply(typeof vl<"u"?vl:typeof self<"u"?self:typeof window<"u"?window:{});/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class St{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}St.UNAUTHENTICATED=new St(null),St.GOOGLE_CREDENTIALS=new St("google-credentials-uid"),St.FIRST_PARTY=new St("first-party-uid"),St.MOCK_USER=new St("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fi="12.8.0";function Ek(t){Fi=t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ps=new $f("@firebase/firestore");function Bs(){return Ps.logLevel}function J(t,...e){if(Ps.logLevel<=_e.DEBUG){const n=e.map(tp);Ps.debug(`Firestore (${Fi}): ${t}`,...n)}}function rr(t,...e){if(Ps.logLevel<=_e.ERROR){const n=e.map(tp);Ps.error(`Firestore (${Fi}): ${t}`,...n)}}function ki(t,...e){if(Ps.logLevel<=_e.WARN){const n=e.map(tp);Ps.warn(`Firestore (${Fi}): ${t}`,...n)}}function tp(t){if(typeof t=="string")return t;try{return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oe(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Lx(t,r,n)}function Lx(t,e,n){let r=`FIRESTORE (${Fi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw rr(r),new Error(r)}function ke(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Lx(e,s,r)}function de(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ee extends or{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ox{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class bk{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(St.UNAUTHENTICATED))}shutdown(){}}class Tk{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Ik{constructor(e){this.t=e,this.currentUser=St.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ke(this.o===void 0,42304);let r=this.i;const s=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let i=new Ur;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Ur,e.enqueueRetryable(()=>s(this.currentUser))};const a=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{J("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?c(u):(J("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Ur)}},0),a()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(J("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ke(typeof r.accessToken=="string",31837,{l:r}),new Ox(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ke(e===null||typeof e=="string",2055,{h:e}),new St(e)}}class kk{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=St.FIRST_PARTY,this.R=new Map}A(){return this.I?this.I():null}get headers(){this.R.set("X-Goog-AuthUser",this.P);const e=this.A();return e&&this.R.set("Authorization",e),this.T&&this.R.set("X-Goog-Iam-Authorization-Token",this.T),this.R}}class Ck{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new kk(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(St.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class yy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Ak{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,sn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){ke(this.o===void 0,3512);const r=i=>{i.error!=null&&J("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.m;return this.m=i.token,J("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{J("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):J("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new yy(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ke(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new yy(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rk(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class np{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=Rk(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function we(t,e){return t<e?-1:t>e?1:0}function jh(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return vd(s)===vd(i)?we(s,i):vd(s)?1:-1}return we(t.length,e.length)}const Pk=55296,jk=57343;function vd(t){const e=t.charCodeAt(0);return e>=Pk&&e<=jk}function Ci(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vy="__name__";class Rn{constructor(e,n,r){n===void 0?n=0:n>e.length&&oe(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&oe(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Rn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Rn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Rn.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return we(e.length,n.length)}static compareSegments(e,n){const r=Rn.isNumericId(e),s=Rn.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Rn.extractNumericId(e).compare(Rn.extractNumericId(n)):jh(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Fr.fromString(e.substring(4,e.length-2))}}class Ue extends Rn{construct(e,n,r){return new Ue(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new ee(W.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Ue(n)}static emptyPath(){return new Ue([])}}const Nk=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class mt extends Rn{construct(e,n,r){return new mt(e,n,r)}static isValidIdentifier(e){return Nk.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),mt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===vy}static keyField(){return new mt([vy])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new ee(W.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let a=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new ee(W.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new ee(W.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new ee(W.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new mt(n)}static emptyPath(){return new mt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ne{constructor(e){this.path=e}static fromPath(e){return new ne(Ue.fromString(e))}static fromName(e){return new ne(Ue.fromString(e).popFirst(5))}static empty(){return new ne(Ue.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ue.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Ue.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ne(new Ue(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dk(t,e,n){if(!n)throw new ee(W.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function Vk(t,e,n,r){if(e===!0&&r===!0)throw new ee(W.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function xy(t){if(!ne.isDocumentKey(t))throw new ee(W.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Mx(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function rp(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":oe(12329,{type:typeof t})}function Hr(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new ee(W.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=rp(t);throw new ee(W.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ze(t,e){const n={typeString:t};return e&&(n.value=e),n}function Na(t,e){if(!Mx(t))throw new ee(W.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const a=t[r];if(s&&typeof a!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new ee(W.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _y=-62135596800,wy=1e6;class Le{static now(){return Le.fromMillis(Date.now())}static fromDate(e){return Le.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*wy);return new Le(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new ee(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new ee(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<_y)throw new ee(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ee(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/wy}_compareTo(e){return this.seconds===e.seconds?we(this.nanoseconds,e.nanoseconds):we(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Le._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Na(e,Le._jsonSchema))return new Le(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-_y;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Le._jsonSchemaVersion="firestore/timestamp/1.0",Le._jsonSchema={type:Ze("string",Le._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ue{static fromTimestamp(e){return new ue(e)}static min(){return new ue(new Le(0,0))}static max(){return new ue(new Le(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ma=-1;function Lk(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ue.fromTimestamp(r===1e9?new Le(n+1,0):new Le(n,r));return new qr(s,ne.empty(),e)}function Ok(t){return new qr(t.readTime,t.key,ma)}class qr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new qr(ue.min(),ne.empty(),ma)}static max(){return new qr(ue.max(),ne.empty(),ma)}}function Mk(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ne.comparator(t.documentKey,e.documentKey),n!==0?n:we(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zk="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Fk{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ui(t){if(t.code!==W.FAILED_PRECONDITION||t.message!==zk)throw t;J("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&oe(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new B((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof B?n:B.resolve(n)}catch(n){return B.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):B.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):B.reject(n)}static resolve(e){return new B((n,r)=>{n(e)})}static reject(e){return new B((n,r)=>{r(e)})}static waitFor(e){return new B((n,r)=>{let s=0,i=0,a=!1;e.forEach(c=>{++s,c.next(()=>{++i,a&&i===s&&n()},u=>r(u))}),a=!0,i===s&&n()})}static or(e){let n=B.resolve(!1);for(const r of e)n=n.next(s=>s?B.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new B((r,s)=>{const i=e.length,a=new Array(i);let c=0;for(let u=0;u<i;u++){const d=u;n(e[d]).next(p=>{a[d]=p,++c,c===i&&r(a)},p=>s(p))}})}static doWhile(e,n){return new B((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}function Uk(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Bi(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lu{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}lu.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sp=-1;function cu(t){return t==null}function Tc(t){return t===0&&1/t==-1/0}function Bk(t){return typeof t=="number"&&Number.isInteger(t)&&!Tc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zx="";function Wk(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Sy(e)),e=$k(t.get(n),e);return Sy(e)}function $k(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case zx:n+="";break;default:n+=i}}return n}function Sy(t){return t+zx+""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ey(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ns(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Fx(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $e{constructor(e,n){this.comparator=e,this.root=n||pt.EMPTY}insert(e,n){return new $e(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,pt.BLACK,null,null))}remove(e){return new $e(this.comparator,this.root.remove(e,this.comparator).copy(null,null,pt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xl(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xl(this.root,e,this.comparator,!1)}getReverseIterator(){return new xl(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xl(this.root,e,this.comparator,!0)}}class xl{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class pt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??pt.RED,this.left=s??pt.EMPTY,this.right=i??pt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new pt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return pt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return pt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,pt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,pt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw oe(43730,{key:this.key,value:this.value});if(this.right.isRed())throw oe(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw oe(27949);return e+(this.isRed()?0:1)}}pt.EMPTY=null,pt.RED=!0,pt.BLACK=!1;pt.EMPTY=new class{constructor(){this.size=0}get key(){throw oe(57766)}get value(){throw oe(16141)}get color(){throw oe(16727)}get left(){throw oe(29726)}get right(){throw oe(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new pt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ot{constructor(e){this.comparator=e,this.data=new $e(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new by(this.data.getIterator())}getIteratorFrom(e){return new by(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof ot)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new ot(this.comparator);return n.data=e,n}}class by{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e){this.fields=e,e.sort(mt.comparator)}static empty(){return new Yt([])}unionWith(e){let n=new ot(mt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Yt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Ci(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ux extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Ux("Invalid base64 string: "+i):i}}(e);return new vt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i}(e);return new vt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return we(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}vt.EMPTY_BYTE_STRING=new vt("");const Hk=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Gr(t){if(ke(!!t,39018),typeof t=="string"){let e=0;const n=Hk.exec(t);if(ke(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ke(t.seconds),nanos:Ke(t.nanos)}}function Ke(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Kr(t){return typeof t=="string"?vt.fromBase64String(t):vt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bx="server_timestamp",Wx="__type__",$x="__previous_value__",Hx="__local_write_time__";function ip(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Wx])==null?void 0:r.stringValue)===Bx}function uu(t){const e=t.mapValue.fields[$x];return ip(e)?uu(e):e}function ga(t){const e=Gr(t.mapValue.fields[Hx].timestampValue);return new Le(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qk{constructor(e,n,r,s,i,a,c,u,d,p,y){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p,this.apiKey=y}}const Ic="(default)";class ya{constructor(e,n){this.projectId=e,this.database=n||Ic}static empty(){return new ya("","")}get isDefaultDatabase(){return this.database===Ic}isEqual(e){return e instanceof ya&&e.projectId===this.projectId&&e.database===this.database}}function Gk(t,e){if(!Object.prototype.hasOwnProperty.apply(t.options,["projectId"]))throw new ee(W.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ya(t.options.projectId,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qx="__type__",Kk="__max__",_l={mapValue:{}},Gx="__vector__",kc="value";function Yr(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?ip(t)?4:Qk(t)?9007199254740991:Yk(t)?10:11:oe(28295,{value:t})}function Fn(t,e){if(t===e)return!0;const n=Yr(t);if(n!==Yr(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return ga(t).isEqual(ga(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=Gr(s.timestampValue),c=Gr(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return Kr(s.bytesValue).isEqual(Kr(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Ke(s.geoPointValue.latitude)===Ke(i.geoPointValue.latitude)&&Ke(s.geoPointValue.longitude)===Ke(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ke(s.integerValue)===Ke(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=Ke(s.doubleValue),c=Ke(i.doubleValue);return a===c?Tc(a)===Tc(c):isNaN(a)&&isNaN(c)}return!1}(t,e);case 9:return Ci(t.arrayValue.values||[],e.arrayValue.values||[],Fn);case 10:case 11:return function(s,i){const a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Ey(a)!==Ey(c))return!1;for(const u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Fn(a[u],c[u])))return!1;return!0}(t,e);default:return oe(52216,{left:t})}}function va(t,e){return(t.values||[]).find(n=>Fn(n,e))!==void 0}function Ai(t,e){if(t===e)return 0;const n=Yr(t),r=Yr(e);if(n!==r)return we(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return we(t.booleanValue,e.booleanValue);case 2:return function(i,a){const c=Ke(i.integerValue||i.doubleValue),u=Ke(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(t,e);case 3:return Ty(t.timestampValue,e.timestampValue);case 4:return Ty(ga(t),ga(e));case 5:return jh(t.stringValue,e.stringValue);case 6:return function(i,a){const c=Kr(i),u=Kr(a);return c.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(i,a){const c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){const p=we(c[d],u[d]);if(p!==0)return p}return we(c.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,a){const c=we(Ke(i.latitude),Ke(a.latitude));return c!==0?c:we(Ke(i.longitude),Ke(a.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Iy(t.arrayValue,e.arrayValue);case 10:return function(i,a){var g,b,A,C;const c=i.fields||{},u=a.fields||{},d=(g=c[kc])==null?void 0:g.arrayValue,p=(b=u[kc])==null?void 0:b.arrayValue,y=we(((A=d==null?void 0:d.values)==null?void 0:A.length)||0,((C=p==null?void 0:p.values)==null?void 0:C.length)||0);return y!==0?y:Iy(d,p)}(t.mapValue,e.mapValue);case 11:return function(i,a){if(i===_l.mapValue&&a===_l.mapValue)return 0;if(i===_l.mapValue)return 1;if(a===_l.mapValue)return-1;const c=i.fields||{},u=Object.keys(c),d=a.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let y=0;y<u.length&&y<p.length;++y){const g=jh(u[y],p[y]);if(g!==0)return g;const b=Ai(c[u[y]],d[p[y]]);if(b!==0)return b}return we(u.length,p.length)}(t.mapValue,e.mapValue);default:throw oe(23264,{he:n})}}function Ty(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return we(t,e);const n=Gr(t),r=Gr(e),s=we(n.seconds,r.seconds);return s!==0?s:we(n.nanos,r.nanos)}function Iy(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Ai(n[s],r[s]);if(i)return i}return we(n.length,r.length)}function Ri(t){return Nh(t)}function Nh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=Gr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Kr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ne.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Nh(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const a of r)i?i=!1:s+=",",s+=`${a}:${Nh(n.fields[a])}`;return s+"}"}(t.mapValue):oe(61005,{value:t})}function Fl(t){switch(Yr(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=uu(t);return e?16+Fl(e):16;case 5:return 2*t.stringValue.length;case 6:return Kr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Fl(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return ns(r.fields,(i,a)=>{s+=i.length+Fl(a)}),s}(t.mapValue);default:throw oe(13486,{value:t})}}function Dh(t){return!!t&&"integerValue"in t}function op(t){return!!t&&"arrayValue"in t}function ky(t){return!!t&&"nullValue"in t}function Cy(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Ul(t){return!!t&&"mapValue"in t}function Yk(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[qx])==null?void 0:r.stringValue)===Gx}function zo(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return ns(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=zo(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=zo(t.arrayValue.values[n]);return e}return{...t}}function Qk(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Kk}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(e){this.value=e}static empty(){return new zt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Ul(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=zo(n)}setAll(e){let n=mt.emptyPath(),r={},s=[];e.forEach((a,c)=>{if(!n.isImmediateParentOf(c)){const u=this.getFieldsMap(n);this.applyChanges(u,r,s),r={},s=[],n=c.popLast()}a?r[c.lastSegment()]=zo(a):s.push(c.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Ul(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Fn(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Ul(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){ns(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new zt(zo(this.value))}}function Kx(t){const e=[];return ns(t.fields,(n,r)=>{const s=new mt([n]);if(Ul(r)){const i=Kx(r.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)}),new Yt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bt{constructor(e,n,r,s,i,a,c){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new bt(e,0,ue.min(),ue.min(),ue.min(),zt.empty(),0)}static newFoundDocument(e,n,r,s){return new bt(e,1,n,ue.min(),r,s,0)}static newNoDocument(e,n){return new bt(e,2,n,ue.min(),ue.min(),zt.empty(),0)}static newUnknownDocument(e,n){return new bt(e,3,n,ue.min(),ue.min(),zt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=zt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=zt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof bt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new bt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cc{constructor(e,n){this.position=e,this.inclusive=n}}function Ay(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],a=t.position[s];if(i.field.isKeyField()?r=ne.comparator(ne.fromName(a.referenceValue),n.key):r=Ai(a,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ry(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Fn(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ac{constructor(e,n="asc"){this.field=e,this.dir=n}}function Xk(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yx{}class rt extends Yx{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new Zk(e,n,r):n==="array-contains"?new nC(e,r):n==="in"?new rC(e,r):n==="not-in"?new sC(e,r):n==="array-contains-any"?new iC(e,r):new rt(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new eC(e,r):new tC(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Ai(n,this.value)):n!==null&&Yr(this.value)===Yr(n)&&this.matchesComparison(Ai(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return oe(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Un extends Yx{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Un(e,n)}matches(e){return Qx(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Qx(t){return t.op==="and"}function Xx(t){return Jk(t)&&Qx(t)}function Jk(t){for(const e of t.filters)if(e instanceof Un)return!1;return!0}function Vh(t){if(t instanceof rt)return t.field.canonicalString()+t.op.toString()+Ri(t.value);if(Xx(t))return t.filters.map(e=>Vh(e)).join(",");{const e=t.filters.map(n=>Vh(n)).join(",");return`${t.op}(${e})`}}function Jx(t,e){return t instanceof rt?function(r,s){return s instanceof rt&&r.op===s.op&&r.field.isEqual(s.field)&&Fn(r.value,s.value)}(t,e):t instanceof Un?function(r,s){return s instanceof Un&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,a,c)=>i&&Jx(a,s.filters[c]),!0):!1}(t,e):void oe(19439)}function Zx(t){return t instanceof rt?function(n){return`${n.field.canonicalString()} ${n.op} ${Ri(n.value)}`}(t):t instanceof Un?function(n){return n.op.toString()+" {"+n.getFilters().map(Zx).join(" ,")+"}"}(t):"Filter"}class Zk extends rt{constructor(e,n,r){super(e,n,r),this.key=ne.fromName(r.referenceValue)}matches(e){const n=ne.comparator(e.key,this.key);return this.matchesComparison(n)}}class eC extends rt{constructor(e,n){super(e,"in",n),this.keys=e_("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class tC extends rt{constructor(e,n){super(e,"not-in",n),this.keys=e_("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function e_(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ne.fromName(r.referenceValue))}class nC extends rt{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return op(n)&&va(n.arrayValue,this.value)}}class rC extends rt{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&va(this.value.arrayValue,n)}}class sC extends rt{constructor(e,n){super(e,"not-in",n)}matches(e){if(va(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!va(this.value.arrayValue,n)}}class iC extends rt{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!op(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>va(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC{constructor(e,n=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Te=null}}function Py(t,e=null,n=[],r=[],s=null,i=null,a=null){return new oC(t,e,n,r,s,i,a)}function ap(t){const e=de(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Vh(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),cu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ri(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ri(r)).join(",")),e.Te=n}return e.Te}function lp(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!Xk(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Jx(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Ry(t.startAt,e.startAt)&&Ry(t.endAt,e.endAt)}function Lh(t){return ne.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class du{constructor(e,n=null,r=[],s=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.Re=null,this.startAt,this.endAt}}function aC(t,e,n,r,s,i,a,c){return new du(t,e,n,r,s,i,a,c)}function cp(t){return new du(t)}function jy(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function lC(t){return ne.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function cC(t){return t.collectionGroup!==null}function Fo(t){const e=de(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new ot(mt.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new Ac(i,r))}),n.has(mt.keyField().canonicalString())||e.Ie.push(new Ac(mt.keyField(),r))}return e.Ie}function On(t){const e=de(t);return e.Ee||(e.Ee=uC(e,Fo(t))),e.Ee}function uC(t,e){if(t.limitType==="F")return Py(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Ac(s.field,i)});const n=t.endAt?new Cc(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Cc(t.startAt.position,t.startAt.inclusive):null;return Py(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Oh(t,e,n){return new du(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function hu(t,e){return lp(On(t),On(e))&&t.limitType===e.limitType}function t_(t){return`${ap(On(t))}|lt:${t.limitType}`}function Ws(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Zx(s)).join(", ")}]`),cu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ri(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ri(s)).join(",")),`Target(${r})`}(On(t))}; limitType=${t.limitType})`}function fu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ne.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of Fo(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(a,c,u){const d=Ay(a,c,u);return a.inclusive?d<=0:d<0}(r.startAt,Fo(r),s)||r.endAt&&!function(a,c,u){const d=Ay(a,c,u);return a.inclusive?d>=0:d>0}(r.endAt,Fo(r),s))}(t,e)}function dC(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function n_(t){return(e,n)=>{let r=!1;for(const s of Fo(t)){const i=hC(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function hC(t,e,n){const r=t.field.isKeyField()?ne.comparator(e.key,n.key):function(i,a,c){const u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Ai(u,d):oe(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return oe(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ns(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Fx(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fC=new $e(ne.comparator);function sr(){return fC}const r_=new $e(ne.comparator);function To(...t){let e=r_;for(const n of t)e=e.insert(n.key,n);return e}function s_(t){let e=r_;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function ys(){return Uo()}function i_(){return Uo()}function Uo(){return new Vs(t=>t.toString(),(t,e)=>t.isEqual(e))}const pC=new $e(ne.comparator),mC=new ot(ne.comparator);function Se(...t){let e=mC;for(const n of t)e=e.add(n);return e}const gC=new ot(we);function yC(){return gC}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function up(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Tc(e)?"-0":e}}function o_(t){return{integerValue:""+t}}function vC(t,e){return Bk(e)?o_(e):up(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pu{constructor(){this._=void 0}}function xC(t,e,n){return t instanceof Rc?function(s,i){const a={fields:{[Wx]:{stringValue:Bx},[Hx]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&ip(i)&&(i=uu(i)),i&&(a.fields[$x]=i),{mapValue:a}}(n,e):t instanceof Pi?l_(t,e):t instanceof xa?c_(t,e):function(s,i){const a=a_(s,i),c=Ny(a)+Ny(s.Ae);return Dh(a)&&Dh(s.Ae)?o_(c):up(s.serializer,c)}(t,e)}function _C(t,e,n){return t instanceof Pi?l_(t,e):t instanceof xa?c_(t,e):n}function a_(t,e){return t instanceof Pc?function(r){return Dh(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Rc extends pu{}class Pi extends pu{constructor(e){super(),this.elements=e}}function l_(t,e){const n=u_(e);for(const r of t.elements)n.some(s=>Fn(s,r))||n.push(r);return{arrayValue:{values:n}}}class xa extends pu{constructor(e){super(),this.elements=e}}function c_(t,e){let n=u_(e);for(const r of t.elements)n=n.filter(s=>!Fn(s,r));return{arrayValue:{values:n}}}class Pc extends pu{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function Ny(t){return Ke(t.integerValue||t.doubleValue)}function u_(t){return op(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wC{constructor(e,n){this.field=e,this.transform=n}}function SC(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Pi&&s instanceof Pi||r instanceof xa&&s instanceof xa?Ci(r.elements,s.elements,Fn):r instanceof Pc&&s instanceof Pc?Fn(r.Ae,s.Ae):r instanceof Rc&&s instanceof Rc}(t.transform,e.transform)}class EC{constructor(e,n){this.version=e,this.transformResults=n}}class wn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new wn}static exists(e){return new wn(void 0,e)}static updateTime(e){return new wn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Bl(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class mu{}function d_(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new dp(t.key,wn.none()):new Da(t.key,t.data,wn.none());{const n=t.data,r=zt.empty();let s=new ot(mt.comparator);for(let i of e.fields)if(!s.has(i)){let a=n.field(i);a===null&&i.length>1&&(i=i.popLast(),a=n.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new rs(t.key,r,new Yt(s.toArray()),wn.none())}}function bC(t,e,n){t instanceof Da?function(s,i,a){const c=s.value.clone(),u=Vy(s.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(t,e,n):t instanceof rs?function(s,i,a){if(!Bl(s.precondition,i))return void i.convertToUnknownDocument(a.version);const c=Vy(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(h_(s)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(t,e,n):function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,n)}function Bo(t,e,n,r){return t instanceof Da?function(i,a,c,u){if(!Bl(i.precondition,a))return c;const d=i.value.clone(),p=Ly(i.fieldTransforms,u,a);return d.setAll(p),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof rs?function(i,a,c,u){if(!Bl(i.precondition,a))return c;const d=Ly(i.fieldTransforms,u,a),p=a.data;return p.setAll(h_(i)),p.setAll(d),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(y=>y.field))}(t,e,n,r):function(i,a,c){return Bl(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c}(t,e,n)}function TC(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=a_(r.transform,s||null);i!=null&&(n===null&&(n=zt.empty()),n.set(r.field,i))}return n||null}function Dy(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ci(r,s,(i,a)=>SC(i,a))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Da extends mu{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class rs extends mu{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function h_(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function Vy(t,e,n){const r=new Map;ke(t.length===n.length,32656,{Ve:n.length,de:t.length});for(let s=0;s<n.length;s++){const i=t[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,_C(a,c,n[s]))}return r}function Ly(t,e,n){const r=new Map;for(const s of t){const i=s.transform,a=n.data.field(s.field);r.set(s.field,xC(i,a,e))}return r}class dp extends mu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class IC extends mu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kC{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&bC(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Bo(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Bo(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=i_();return this.mutations.forEach(s=>{const i=e.get(s.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=n.has(s.key)?null:c;const u=d_(a,c);u!==null&&r.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(ue.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Se())}isEqual(e){return this.batchId===e.batchId&&Ci(this.mutations,e.mutations,(n,r)=>Dy(n,r))&&Ci(this.baseMutations,e.baseMutations,(n,r)=>Dy(n,r))}}class hp{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){ke(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return pC}();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new hp(e,n,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CC{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AC{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Xe,be;function RC(t){switch(t){case W.OK:return oe(64938);case W.CANCELLED:case W.UNKNOWN:case W.DEADLINE_EXCEEDED:case W.RESOURCE_EXHAUSTED:case W.INTERNAL:case W.UNAVAILABLE:case W.UNAUTHENTICATED:return!1;case W.INVALID_ARGUMENT:case W.NOT_FOUND:case W.ALREADY_EXISTS:case W.PERMISSION_DENIED:case W.FAILED_PRECONDITION:case W.ABORTED:case W.OUT_OF_RANGE:case W.UNIMPLEMENTED:case W.DATA_LOSS:return!0;default:return oe(15467,{code:t})}}function f_(t){if(t===void 0)return rr("GRPC error has no .code"),W.UNKNOWN;switch(t){case Xe.OK:return W.OK;case Xe.CANCELLED:return W.CANCELLED;case Xe.UNKNOWN:return W.UNKNOWN;case Xe.DEADLINE_EXCEEDED:return W.DEADLINE_EXCEEDED;case Xe.RESOURCE_EXHAUSTED:return W.RESOURCE_EXHAUSTED;case Xe.INTERNAL:return W.INTERNAL;case Xe.UNAVAILABLE:return W.UNAVAILABLE;case Xe.UNAUTHENTICATED:return W.UNAUTHENTICATED;case Xe.INVALID_ARGUMENT:return W.INVALID_ARGUMENT;case Xe.NOT_FOUND:return W.NOT_FOUND;case Xe.ALREADY_EXISTS:return W.ALREADY_EXISTS;case Xe.PERMISSION_DENIED:return W.PERMISSION_DENIED;case Xe.FAILED_PRECONDITION:return W.FAILED_PRECONDITION;case Xe.ABORTED:return W.ABORTED;case Xe.OUT_OF_RANGE:return W.OUT_OF_RANGE;case Xe.UNIMPLEMENTED:return W.UNIMPLEMENTED;case Xe.DATA_LOSS:return W.DATA_LOSS;default:return oe(39323,{code:t})}}(be=Xe||(Xe={}))[be.OK=0]="OK",be[be.CANCELLED=1]="CANCELLED",be[be.UNKNOWN=2]="UNKNOWN",be[be.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",be[be.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",be[be.NOT_FOUND=5]="NOT_FOUND",be[be.ALREADY_EXISTS=6]="ALREADY_EXISTS",be[be.PERMISSION_DENIED=7]="PERMISSION_DENIED",be[be.UNAUTHENTICATED=16]="UNAUTHENTICATED",be[be.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",be[be.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",be[be.ABORTED=10]="ABORTED",be[be.OUT_OF_RANGE=11]="OUT_OF_RANGE",be[be.UNIMPLEMENTED=12]="UNIMPLEMENTED",be[be.INTERNAL=13]="INTERNAL",be[be.UNAVAILABLE=14]="UNAVAILABLE",be[be.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PC(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jC=new Fr([4294967295,4294967295],0);function Oy(t){const e=PC().encode(t),n=new Rx;return n.update(e),new Uint8Array(n.digest())}function My(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Fr([n,r],0),new Fr([s,i],0)]}class fp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Io(`Invalid padding: ${n}`);if(r<0)throw new Io(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Io(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Io(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=Fr.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(Fr.fromNumber(r)));return s.compare(jC)===1&&(s=new Fr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=Oy(e),[r,s]=My(n);for(let i=0;i<this.hashCount;i++){const a=this.ye(r,s,i);if(!this.we(a))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new fp(i,s,n);return r.forEach(c=>a.insert(c)),a}insert(e){if(this.ge===0)return;const n=Oy(e),[r,s]=My(n);for(let i=0;i<this.hashCount;i++){const a=this.ye(r,s,i);this.be(a)}}be(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Io extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Va.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new gu(ue.min(),s,new $e(we),sr(),Se())}}class Va{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Va(r,n,Se(),Se(),Se())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wl{constructor(e,n,r,s){this.Se=e,this.removedTargetIds=n,this.key=r,this.De=s}}class p_{constructor(e,n){this.targetId=e,this.Ce=n}}class m_{constructor(e,n,r=vt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class zy{constructor(){this.ve=0,this.Fe=Fy(),this.Me=vt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Se(),n=Se(),r=Se();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:oe(38017,{changeType:i})}}),new Va(this.Me,this.xe,e,n,r)}Ke(){this.Oe=!1,this.Fe=Fy()}qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}Ue(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}$e(){this.ve+=1}We(){this.ve-=1,ke(this.ve>=0,3241,{ve:this.ve})}Qe(){this.Oe=!0,this.xe=!0}}class NC{constructor(e){this.Ge=e,this.ze=new Map,this.je=sr(),this.He=wl(),this.Je=wl(),this.Ze=new $e(we)}Xe(e){for(const n of e.Se)e.De&&e.De.isFoundDocument()?this.Ye(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.We(),r.Ne||r.Ke(),r.Le(e.resumeToken);break;case 2:r.We(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.Qe(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:oe(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(Lh(i))if(r===0){const a=new ne(i.path);this.et(n,a,bt.newNoDocument(a,ue.min()))}else ke(r===1,20013,{expectedCount:r});else{const a=this._t(n);if(a!==r){const c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ze=this.Ze.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let a,c;try{a=Kr(r).toUint8Array()}catch(u){if(u instanceof Ux)return ki("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new fp(a,s,i)}catch(u){return ki(u instanceof Io?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,a)=>{const c=this.ot(a);if(c){if(i.current&&Lh(c.target)){const u=new ne(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,bt.newNoDocument(u,e))}i.Be&&(n.set(a,i.ke()),i.Ke())}});let r=Se();this.Je.forEach((i,a)=>{let c=!0;a.forEachWhile(u=>{const d=this.ot(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.je.forEach((i,a)=>a.setReadTime(e));const s=new gu(e,n,this.Ze,this.je,r);return this.je=sr(),this.He=wl(),this.Je=wl(),this.Ze=new $e(we),s}Ye(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).qe(n.key,r),this.je=this.je.insert(n.key,n),this.He=this.He.insert(n.key,this.It(n.key).add(e)),this.Je=this.Je.insert(n.key,this.Rt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.qe(n,1):s.Ue(n),this.Je=this.Je.insert(n,this.Rt(n).delete(e)),this.Je=this.Je.insert(n,this.Rt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}$e(e){this.nt(e).$e()}nt(e){let n=this.ze.get(e);return n||(n=new zy,this.ze.set(e,n)),n}Rt(e){let n=this.Je.get(e);return n||(n=new ot(we),this.Je=this.Je.insert(e,n)),n}It(e){let n=this.He.get(e);return n||(n=new ot(we),this.He=this.He.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||J("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new zy),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function wl(){return new $e(ne.comparator)}function Fy(){return new $e(ne.comparator)}const DC={asc:"ASCENDING",desc:"DESCENDING"},VC={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},LC={and:"AND",or:"OR"};class OC{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Mh(t,e){return t.useProto3Json||cu(e)?e:{value:e}}function jc(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function g_(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function MC(t,e){return jc(t,e.toTimestamp())}function Mn(t){return ke(!!t,49232),ue.fromTimestamp(function(n){const r=Gr(n);return new Le(r.seconds,r.nanos)}(t))}function pp(t,e){return zh(t,e).canonicalString()}function zh(t,e){const n=function(s){return new Ue(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function y_(t){const e=Ue.fromString(t);return ke(S_(e),10190,{key:e.toString()}),e}function Fh(t,e){return pp(t.databaseId,e.path)}function xd(t,e){const n=y_(e);if(n.get(1)!==t.databaseId.projectId)throw new ee(W.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new ee(W.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ne(x_(n))}function v_(t,e){return pp(t.databaseId,e)}function zC(t){const e=y_(t);return e.length===4?Ue.emptyPath():x_(e)}function Uh(t){return new Ue(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function x_(t){return ke(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Uy(t,e,n){return{name:Fh(t,e),fields:n.value.mapValue.fields}}function FC(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:oe(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,p){return d.useProto3Json?(ke(p===void 0||typeof p=="string",58123),vt.fromBase64String(p||"")):(ke(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),vt.fromUint8Array(p||new Uint8Array))}(t,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&function(d){const p=d.code===void 0?W.UNKNOWN:f_(d.code);return new ee(p,d.message||"")}(a);n=new m_(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=xd(t,r.document.name),i=Mn(r.document.updateTime),a=r.document.createTime?Mn(r.document.createTime):ue.min(),c=new zt({mapValue:{fields:r.document.fields}}),u=bt.newFoundDocument(s,i,a,c),d=r.targetIds||[],p=r.removedTargetIds||[];n=new Wl(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=xd(t,r.document),i=r.readTime?Mn(r.readTime):ue.min(),a=bt.newNoDocument(s,i),c=r.removedTargetIds||[];n=new Wl([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=xd(t,r.document),i=r.removedTargetIds||[];n=new Wl([],i,s,null)}else{if(!("filter"in e))return oe(11601,{Vt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,a=new AC(s,i),c=r.targetId;n=new p_(c,a)}}return n}function UC(t,e){let n;if(e instanceof Da)n={update:Uy(t,e.key,e.value)};else if(e instanceof dp)n={delete:Fh(t,e.key)};else if(e instanceof rs)n={update:Uy(t,e.key,e.data),updateMask:QC(e.fieldMask)};else{if(!(e instanceof IC))return oe(16599,{dt:e.type});n={verify:Fh(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,a){const c=a.transform;if(c instanceof Rc)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Pi)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof xa)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Pc)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw oe(20930,{transform:a.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:MC(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:oe(27497)}(t,e.precondition)),n}function BC(t,e){return t&&t.length>0?(ke(e!==void 0,14353),t.map(n=>function(s,i){let a=s.updateTime?Mn(s.updateTime):Mn(i);return a.isEqual(ue.min())&&(a=Mn(i)),new EC(a,s.transformResults||[])}(n,e))):[]}function WC(t,e){return{documents:[v_(t,e.path)]}}function $C(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=v_(t,s);const i=function(d){if(d.length!==0)return w_(Un.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const a=function(d){if(d.length!==0)return d.map(p=>function(g){return{field:$s(g.field),direction:GC(g.dir)}}(p))}(e.orderBy);a&&(n.structuredQuery.orderBy=a);const c=Mh(t,e.limit);return c!==null&&(n.structuredQuery.limit=c),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function HC(t){let e=zC(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){ke(r===1,65062);const p=n.from[0];p.allDescendants?s=p.collectionId:e=e.child(p.collectionId)}let i=[];n.where&&(i=function(y){const g=__(y);return g instanceof Un&&Xx(g)?g.getFilters():[g]}(n.where));let a=[];n.orderBy&&(a=function(y){return y.map(g=>function(A){return new Ac(Hs(A.field),function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(A.direction))}(g))}(n.orderBy));let c=null;n.limit&&(c=function(y){let g;return g=typeof y=="object"?y.value:y,cu(g)?null:g}(n.limit));let u=null;n.startAt&&(u=function(y){const g=!!y.before,b=y.values||[];return new Cc(b,g)}(n.startAt));let d=null;return n.endAt&&(d=function(y){const g=!y.before,b=y.values||[];return new Cc(b,g)}(n.endAt)),aC(e,s,a,i,c,"F",u,d)}function qC(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return oe(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function __(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Hs(n.unaryFilter.field);return rt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Hs(n.unaryFilter.field);return rt.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Hs(n.unaryFilter.field);return rt.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=Hs(n.unaryFilter.field);return rt.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return oe(61313);default:return oe(60726)}}(t):t.fieldFilter!==void 0?function(n){return rt.create(Hs(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return oe(58110);default:return oe(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Un.create(n.compositeFilter.filters.map(r=>__(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return oe(1026)}}(n.compositeFilter.op))}(t):oe(30097,{filter:t})}function GC(t){return DC[t]}function KC(t){return VC[t]}function YC(t){return LC[t]}function $s(t){return{fieldPath:t.canonicalString()}}function Hs(t){return mt.fromServerFormat(t.fieldPath)}function w_(t){return t instanceof rt?function(n){if(n.op==="=="){if(Cy(n.value))return{unaryFilter:{field:$s(n.field),op:"IS_NAN"}};if(ky(n.value))return{unaryFilter:{field:$s(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Cy(n.value))return{unaryFilter:{field:$s(n.field),op:"IS_NOT_NAN"}};if(ky(n.value))return{unaryFilter:{field:$s(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:$s(n.field),op:KC(n.op),value:n.value}}}(t):t instanceof Un?function(n){const r=n.getFilters().map(s=>w_(s));return r.length===1?r[0]:{compositeFilter:{op:YC(n.op),filters:r}}}(t):oe(54877,{filter:t})}function QC(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function S_(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}function E_(t){return!!t&&typeof t._toProto=="function"&&t._protoValueType==="ProtoValue"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cr{constructor(e,n,r,s,i=ue.min(),a=ue.min(),c=vt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new Cr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Cr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Cr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Cr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XC{constructor(e){this.yt=e}}function JC(t){const e=HC({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Oh(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZC{constructor(){this.Sn=new eA}addToCollectionParentIndex(e,n){return this.Sn.add(n),B.resolve()}getCollectionParents(e,n){return B.resolve(this.Sn.getEntries(n))}addFieldIndex(e,n){return B.resolve()}deleteFieldIndex(e,n){return B.resolve()}deleteAllFieldIndexes(e){return B.resolve()}createTargetIndexes(e,n){return B.resolve()}getDocumentsMatchingTarget(e,n){return B.resolve(null)}getIndexType(e,n){return B.resolve(0)}getFieldIndexes(e,n){return B.resolve([])}getNextCollectionGroupToUpdate(e){return B.resolve(null)}getMinOffset(e,n){return B.resolve(qr.min())}getMinOffsetFromCollectionGroup(e,n){return B.resolve(qr.min())}updateCollectionGroup(e,n,r){return B.resolve()}updateIndexEntries(e,n){return B.resolve()}}class eA{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new ot(Ue.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new ot(Ue.comparator)).toArray()}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const By={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},b_=41943040;class Ot{static withCacheSize(e){return new Ot(e,Ot.DEFAULT_COLLECTION_PERCENTILE,Ot.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ot.DEFAULT_COLLECTION_PERCENTILE=10,Ot.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ot.DEFAULT=new Ot(b_,Ot.DEFAULT_COLLECTION_PERCENTILE,Ot.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ot.DISABLED=new Ot(-1,0,0);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ji{constructor(e){this.sr=e}next(){return this.sr+=2,this.sr}static _r(){return new ji(0)}static ar(){return new ji(-1)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wy="LruGarbageCollector",tA=1048576;function $y([t,e],[n,r]){const s=we(t,n);return s===0?we(e,r):s}class nA{constructor(e){this.Pr=e,this.buffer=new ot($y),this.Tr=0}Ir(){return++this.Tr}Er(e){const n=[e,this.Ir()];if(this.buffer.size<this.Pr)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();$y(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class rA{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ar(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Ar(e){J(Wy,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Bi(n)?J(Wy,"Ignoring IndexedDB error during garbage collection: ",n):await Ui(n)}await this.Ar(3e5)})}}class sA{constructor(e,n){this.Vr=e,this.params=n}calculateTargetCount(e,n){return this.Vr.dr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return B.resolve(lu.ce);const r=new nA(n);return this.Vr.forEachTarget(e,s=>r.Er(s.sequenceNumber)).next(()=>this.Vr.mr(e,s=>r.Er(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.Vr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.Vr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(J("LruGarbageCollector","Garbage collection skipped; disabled"),B.resolve(By)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(J("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),By):this.gr(e,n))}getCacheSize(e){return this.Vr.getCacheSize(e)}gr(e,n){let r,s,i,a,c,u,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(y=>(y>this.params.maximumSequenceNumbersToCollect?(J("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),s=this.params.maximumSequenceNumbersToCollect):s=y,a=Date.now(),this.nthSequenceNumber(e,s))).next(y=>(r=y,c=Date.now(),this.removeTargets(e,r,n))).next(y=>(i=y,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(y=>(d=Date.now(),Bs()<=_e.DEBUG&&J("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),B.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:y})))}}function iA(t,e){return new sA(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oA{constructor(){this.changes=new Vs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,bt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?B.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aA{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lA{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Bo(r.mutation,s,Yt.empty(),Le.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Se()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Se()){const s=ys();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let a=To();return i.forEach((c,u)=>{a=a.insert(c,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,n){const r=ys();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Se()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,c)=>{n.set(a,c)})})}computeViews(e,n,r,s){let i=sr();const a=Uo(),c=function(){return Uo()}();return n.forEach((u,d)=>{const p=r.get(d.key);s.has(d.key)&&(p===void 0||p.mutation instanceof rs)?i=i.insert(d.key,d):p!==void 0?(a.set(d.key,p.mutation.getFieldMask()),Bo(p.mutation,d,p.mutation.getFieldMask(),Le.now())):a.set(d.key,Yt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((d,p)=>a.set(d,p)),n.forEach((d,p)=>c.set(d,new aA(p,a.get(d)??null))),c))}recalculateAndSaveOverlays(e,n){const r=Uo();let s=new $e((a,c)=>a-c),i=Se();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(a=>{for(const c of a)c.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let p=r.get(u)||Yt.empty();p=c.applyToLocalView(d,p),r.set(u,p);const y=(s.get(c.batchId)||Se()).add(u);s=s.insert(c.batchId,y)})}).next(()=>{const a=[],c=s.getReverseIterator();for(;c.hasNext();){const u=c.getNext(),d=u.key,p=u.value,y=i_();p.forEach(g=>{if(!i.has(g)){const b=d_(n.get(g),r.get(g));b!==null&&y.set(g,b),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,d,y))}return B.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return lC(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):cC(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):B.resolve(ys());let c=ma,u=i;return a.next(d=>B.forEach(d,(p,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),i.get(p)?B.resolve():this.remoteDocumentCache.getEntry(e,p).next(g=>{u=u.insert(p,g)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,u,d,Se())).next(p=>({batchId:c,changes:s_(p)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ne(n)).next(r=>{let s=To();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let a=To();return this.indexManager.getCollectionParents(e,i).next(c=>B.forEach(c,u=>{const d=function(y,g){return new du(g,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)}(n,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(p=>{p.forEach((y,g)=>{a=a.insert(y,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(a=>{i.forEach((u,d)=>{const p=d.getKey();a.get(p)===null&&(a=a.insert(p,bt.newInvalidDocument(p)))});let c=To();return a.forEach((u,d)=>{const p=i.get(u);p!==void 0&&Bo(p.mutation,d,Yt.empty(),Le.now()),fu(n,d)&&(c=c.insert(u,d))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cA{constructor(e){this.serializer=e,this.Nr=new Map,this.Br=new Map}getBundleMetadata(e,n){return B.resolve(this.Nr.get(n))}saveBundleMetadata(e,n){return this.Nr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Mn(s.createTime)}}(n)),B.resolve()}getNamedQuery(e,n){return B.resolve(this.Br.get(n))}saveNamedQuery(e,n){return this.Br.set(n.name,function(s){return{name:s.name,query:JC(s.bundledQuery),readTime:Mn(s.readTime)}}(n)),B.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uA{constructor(){this.overlays=new $e(ne.comparator),this.Lr=new Map}getOverlay(e,n){return B.resolve(this.overlays.get(n))}getOverlays(e,n){const r=ys();return B.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.bt(e,n,i)}),B.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.Lr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Lr.delete(r)),B.resolve()}getOverlaysForCollection(e,n,r){const s=ys(),i=n.length+1,a=new ne(n.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const u=c.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return B.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new $e((d,p)=>d-p);const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let p=i.get(d.largestBatchId);p===null&&(p=ys(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const c=ys(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,p)=>c.set(d,p)),!(c.size()>=s)););return B.resolve(c)}bt(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const a=this.Lr.get(s.largestBatchId).delete(r.key);this.Lr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new CC(n,r));let i=this.Lr.get(n);i===void 0&&(i=Se(),this.Lr.set(n,i)),this.Lr.set(n,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dA{constructor(){this.sessionToken=vt.EMPTY_BYTE_STRING}getSessionToken(e){return B.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,B.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mp{constructor(){this.kr=new ot(lt.Kr),this.qr=new ot(lt.Ur)}isEmpty(){return this.kr.isEmpty()}addReference(e,n){const r=new lt(e,n);this.kr=this.kr.add(r),this.qr=this.qr.add(r)}$r(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Wr(new lt(e,n))}Qr(e,n){e.forEach(r=>this.removeReference(r,n))}Gr(e){const n=new ne(new Ue([])),r=new lt(n,e),s=new lt(n,e+1),i=[];return this.qr.forEachInRange([r,s],a=>{this.Wr(a),i.push(a.key)}),i}zr(){this.kr.forEach(e=>this.Wr(e))}Wr(e){this.kr=this.kr.delete(e),this.qr=this.qr.delete(e)}jr(e){const n=new ne(new Ue([])),r=new lt(n,e),s=new lt(n,e+1);let i=Se();return this.qr.forEachInRange([r,s],a=>{i=i.add(a.key)}),i}containsKey(e){const n=new lt(e,0),r=this.kr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class lt{constructor(e,n){this.key=e,this.Hr=n}static Kr(e,n){return ne.comparator(e.key,n.key)||we(e.Hr,n.Hr)}static Ur(e,n){return we(e.Hr,n.Hr)||ne.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hA{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.Yn=1,this.Jr=new ot(lt.Kr)}checkEmpty(e){return B.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.Yn;this.Yn++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new kC(i,n,r,s);this.mutationQueue.push(a);for(const c of s)this.Jr=this.Jr.add(new lt(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return B.resolve(a)}lookupMutationBatch(e,n){return B.resolve(this.Zr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.Xr(r),i=s<0?0:s;return B.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return B.resolve(this.mutationQueue.length===0?sp:this.Yn-1)}getAllMutationBatches(e){return B.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new lt(n,0),s=new lt(n,Number.POSITIVE_INFINITY),i=[];return this.Jr.forEachInRange([r,s],a=>{const c=this.Zr(a.Hr);i.push(c)}),B.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new ot(we);return n.forEach(s=>{const i=new lt(s,0),a=new lt(s,Number.POSITIVE_INFINITY);this.Jr.forEachInRange([i,a],c=>{r=r.add(c.Hr)})}),B.resolve(this.Yr(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ne.isDocumentKey(i)||(i=i.child(""));const a=new lt(new ne(i),0);let c=new ot(we);return this.Jr.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(u.Hr)),!0)},a),B.resolve(this.Yr(c))}Yr(e){const n=[];return e.forEach(r=>{const s=this.Zr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){ke(this.ei(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Jr;return B.forEach(n.mutations,s=>{const i=new lt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Jr=r})}nr(e){}containsKey(e,n){const r=new lt(n,0),s=this.Jr.firstAfterOrEqual(r);return B.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,B.resolve()}ei(e,n){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const n=this.Xr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fA{constructor(e){this.ti=e,this.docs=function(){return new $e(ne.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,a=this.ti(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return B.resolve(r?r.document.mutableCopy():bt.newInvalidDocument(n))}getEntries(e,n){let r=sr();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():bt.newInvalidDocument(s))}),B.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=sr();const a=n.path,c=new ne(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Mk(Ok(p),r)<=0||(s.has(p.key)||fu(n,p))&&(i=i.insert(p.key,p.mutableCopy()))}return B.resolve(i)}getAllFromCollectionGroup(e,n,r,s){oe(9500)}ni(e,n){return B.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new pA(this)}getSize(e){return B.resolve(this.size)}}class pA extends oA{constructor(e){super(),this.Mr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Mr.addEntry(e,s)):this.Mr.removeEntry(r)}),B.waitFor(n)}getFromCache(e,n){return this.Mr.getEntry(e,n)}getAllFromCache(e,n){return this.Mr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mA{constructor(e){this.persistence=e,this.ri=new Vs(n=>ap(n),lp),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.ii=0,this.si=new mp,this.targetCount=0,this.oi=ji._r()}forEachTarget(e,n){return this.ri.forEach((r,s)=>n(s)),B.resolve()}getLastRemoteSnapshotVersion(e){return B.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return B.resolve(this.ii)}allocateTargetId(e){return this.highestTargetId=this.oi.next(),B.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.ii&&(this.ii=n),B.resolve()}lr(e){this.ri.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.oi=new ji(n),this.highestTargetId=n),e.sequenceNumber>this.ii&&(this.ii=e.sequenceNumber)}addTargetData(e,n){return this.lr(n),this.targetCount+=1,B.resolve()}updateTargetData(e,n){return this.lr(n),B.resolve()}removeTargetData(e,n){return this.ri.delete(n.target),this.si.Gr(n.targetId),this.targetCount-=1,B.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.ri.forEach((a,c)=>{c.sequenceNumber<=n&&r.get(c.targetId)===null&&(this.ri.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),B.waitFor(i).next(()=>s)}getTargetCount(e){return B.resolve(this.targetCount)}getTargetData(e,n){const r=this.ri.get(n)||null;return B.resolve(r)}addMatchingKeys(e,n,r){return this.si.$r(n,r),B.resolve()}removeMatchingKeys(e,n,r){this.si.Qr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),B.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.si.Gr(n),B.resolve()}getMatchingKeysForTargetId(e,n){const r=this.si.jr(n);return B.resolve(r)}containsKey(e,n){return B.resolve(this.si.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T_{constructor(e,n){this._i={},this.overlays={},this.ai=new lu(0),this.ui=!1,this.ui=!0,this.ci=new dA,this.referenceDelegate=e(this),this.li=new mA(this),this.indexManager=new ZC,this.remoteDocumentCache=function(s){return new fA(s)}(r=>this.referenceDelegate.hi(r)),this.serializer=new XC(n),this.Pi=new cA(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ui=!1,Promise.resolve()}get started(){return this.ui}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new uA,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this._i[e.toKey()];return r||(r=new hA(n,this.referenceDelegate),this._i[e.toKey()]=r),r}getGlobalsCache(){return this.ci}getTargetCache(){return this.li}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Pi}runTransaction(e,n,r){J("MemoryPersistence","Starting transaction:",e);const s=new gA(this.ai.next());return this.referenceDelegate.Ti(),r(s).next(i=>this.referenceDelegate.Ii(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ei(e,n){return B.or(Object.values(this._i).map(r=>()=>r.containsKey(e,n)))}}class gA extends Fk{constructor(e){super(),this.currentSequenceNumber=e}}class gp{constructor(e){this.persistence=e,this.Ri=new mp,this.Ai=null}static Vi(e){return new gp(e)}get di(){if(this.Ai)return this.Ai;throw oe(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.di.delete(r.toString()),B.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.di.add(r.toString()),B.resolve()}markPotentiallyOrphaned(e,n){return this.di.add(n.toString()),B.resolve()}removeTarget(e,n){this.Ri.Gr(n.targetId).forEach(s=>this.di.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.di.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ti(){this.Ai=new Set}Ii(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return B.forEach(this.di,r=>{const s=ne.fromPath(r);return this.mi(e,s).next(i=>{i||n.removeEntry(s,ue.min())})}).next(()=>(this.Ai=null,n.apply(e)))}updateLimboDocument(e,n){return this.mi(e,n).next(r=>{r?this.di.delete(n.toString()):this.di.add(n.toString())})}hi(e){return 0}mi(e,n){return B.or([()=>B.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ei(e,n)])}}class Nc{constructor(e,n){this.persistence=e,this.fi=new Vs(r=>Wk(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=iA(this,n)}static Vi(e,n){return new Nc(e,n)}Ti(){}Ii(e){return B.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}dr(e){const n=this.pr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}pr(e){let n=0;return this.mr(e,r=>{n++}).next(()=>n)}mr(e,n){return B.forEach(this.fi,(r,s)=>this.wr(e,r,s).next(i=>i?B.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ni(e,a=>this.wr(e,a,n).next(c=>{c||(r++,i.removeEntry(a,ue.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.fi.set(n,e.currentSequenceNumber),B.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.fi.set(r,e.currentSequenceNumber),B.resolve()}removeReference(e,n,r){return this.fi.set(r,e.currentSequenceNumber),B.resolve()}updateLimboDocument(e,n){return this.fi.set(n,e.currentSequenceNumber),B.resolve()}hi(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Fl(e.data.value)),n}wr(e,n,r){return B.or([()=>this.persistence.Ei(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.fi.get(n);return B.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yp{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Ts=r,this.Is=s}static Es(e,n){let r=Se(),s=Se();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new yp(e,n.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yA{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vA{constructor(){this.Rs=!1,this.As=!1,this.Vs=100,this.ds=function(){return BE()?8:Uk(It())>0?6:4}()}initialize(e,n){this.fs=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.gs(e,n).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.ps(e,n,s,r).next(a=>{i.result=a})}).next(()=>{if(i.result)return;const a=new yA;return this.ys(e,n,a).next(c=>{if(i.result=c,this.As)return this.ws(e,n,a,c.size)})}).next(()=>i.result)}ws(e,n,r,s){return r.documentReadCount<this.Vs?(Bs()<=_e.DEBUG&&J("QueryEngine","SDK will not create cache indexes for query:",Ws(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),B.resolve()):(Bs()<=_e.DEBUG&&J("QueryEngine","Query:",Ws(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.ds*s?(Bs()<=_e.DEBUG&&J("QueryEngine","The SDK decides to create cache indexes for query:",Ws(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,On(n))):B.resolve())}gs(e,n){if(jy(n))return B.resolve(null);let r=On(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Oh(n,null,"F"),r=On(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const a=Se(...i);return this.fs.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.bs(n,c);return this.Ss(n,d,a,u.readTime)?this.gs(e,Oh(n,null,"F")):this.Ds(e,d,n,u)}))})))}ps(e,n,r,s){return jy(n)||s.isEqual(ue.min())?B.resolve(null):this.fs.getDocuments(e,r).next(i=>{const a=this.bs(n,i);return this.Ss(n,a,r,s)?B.resolve(null):(Bs()<=_e.DEBUG&&J("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Ws(n)),this.Ds(e,a,n,Lk(s,ma)).next(c=>c))})}bs(e,n){let r=new ot(n_(e));return n.forEach((s,i)=>{fu(e,i)&&(r=r.add(i))}),r}Ss(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ys(e,n,r){return Bs()<=_e.DEBUG&&J("QueryEngine","Using full collection scan to execute query:",Ws(n)),this.fs.getDocumentsMatchingQuery(e,n,qr.min(),r)}Ds(e,n,r,s){return this.fs.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(a=>{i=i.insert(a.key,a)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vp="LocalStore",xA=3e8;class _A{constructor(e,n,r,s){this.persistence=e,this.Cs=n,this.serializer=s,this.vs=new $e(we),this.Fs=new Vs(i=>ap(i),lp),this.Ms=new Map,this.xs=e.getRemoteDocumentCache(),this.li=e.getTargetCache(),this.Pi=e.getBundleCache(),this.Os(r)}Os(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new lA(this.xs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.xs.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.vs))}}function wA(t,e,n,r){return new _A(t,e,n,r)}async function I_(t,e){const n=de(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Os(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const a=[],c=[];let u=Se();for(const d of s){a.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of i){c.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return n.localDocuments.getDocuments(r,u).next(d=>({Ns:d,removedBatchIds:a,addedBatchIds:c}))})})}function SA(t,e){const n=de(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.xs.newChangeBuffer({trackRemovals:!0});return function(c,u,d,p){const y=d.batch,g=y.keys();let b=B.resolve();return g.forEach(A=>{b=b.next(()=>p.getEntry(u,A)).next(C=>{const V=d.docVersions.get(A);ke(V!==null,48541),C.version.compareTo(V)<0&&(y.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),p.addEntry(C)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(u,y))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=Se();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function k_(t){const e=de(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.li.getLastRemoteSnapshotVersion(n))}function EA(t,e){const n=de(t),r=e.snapshotVersion;let s=n.vs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const a=n.xs.newChangeBuffer({trackRemovals:!0});s=n.vs;const c=[];e.targetChanges.forEach((p,y)=>{const g=s.get(y);if(!g)return;c.push(n.li.removeMatchingKeys(i,p.removedDocuments,y).next(()=>n.li.addMatchingKeys(i,p.addedDocuments,y)));let b=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(y)!==null?b=b.withResumeToken(vt.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):p.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(p.resumeToken,r)),s=s.insert(y,b),function(C,V,v){return C.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=xA?!0:v.addedDocuments.size+v.modifiedDocuments.size+v.removedDocuments.size>0}(g,b,p)&&c.push(n.li.updateTargetData(i,b))});let u=sr(),d=Se();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(n.persistence.referenceDelegate.updateLimboDocument(i,p))}),c.push(bA(i,a,e.documentUpdates).next(p=>{u=p.Bs,d=p.Ls})),!r.isEqual(ue.min())){const p=n.li.getLastRemoteSnapshotVersion(i).next(y=>n.li.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(p)}return B.waitFor(c).next(()=>a.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,u,d)).next(()=>u)}).then(i=>(n.vs=s,i))}function bA(t,e,n){let r=Se(),s=Se();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let a=sr();return n.forEach((c,u)=>{const d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(ue.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):J(vp,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)}),{Bs:a,Ls:s}})}function TA(t,e){const n=de(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=sp),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function IA(t,e){const n=de(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.li.getTargetData(r,e).next(i=>i?(s=i,B.resolve(s)):n.li.allocateTargetId(r).next(a=>(s=new Cr(e,a,"TargetPurposeListen",r.currentSequenceNumber),n.li.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.vs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.vs=n.vs.insert(r.targetId,r),n.Fs.set(e,r.targetId)),r})}async function Bh(t,e,n){const r=de(t),s=r.vs.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,a=>r.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Bi(a))throw a;J(vp,`Failed to update sequence numbers for target ${e}: ${a}`)}r.vs=r.vs.remove(e),r.Fs.delete(s.target)}function Hy(t,e,n){const r=de(t);let s=ue.min(),i=Se();return r.persistence.runTransaction("Execute query","readwrite",a=>function(u,d,p){const y=de(u),g=y.Fs.get(p);return g!==void 0?B.resolve(y.vs.get(g)):y.li.getTargetData(d,p)}(r,a,On(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.li.getMatchingKeysForTargetId(a,c.targetId).next(u=>{i=u})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,e,n?s:ue.min(),n?i:Se())).next(c=>(kA(r,dC(e),c),{documents:c,ks:i})))}function kA(t,e,n){let r=t.Ms.get(e)||ue.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Ms.set(e,r)}class qy{constructor(){this.activeTargetIds=yC()}Qs(e){this.activeTargetIds=this.activeTargetIds.add(e)}Gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class CA{constructor(){this.vo=new qy,this.Fo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.vo.Qs(e),this.Fo[e]||"not-current"}updateQueryState(e,n,r){this.Fo[e]=n}removeLocalQueryTarget(e){this.vo.Gs(e)}isLocalQueryTarget(e){return this.vo.activeTargetIds.has(e)}clearQueryState(e){delete this.Fo[e]}getAllActiveQueryTargets(){return this.vo.activeTargetIds}isActiveQueryTarget(e){return this.vo.activeTargetIds.has(e)}start(){return this.vo=new qy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AA{Mo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gy="ConnectivityMonitor";class Ky{constructor(){this.xo=()=>this.Oo(),this.No=()=>this.Bo(),this.Lo=[],this.ko()}Mo(e){this.Lo.push(e)}shutdown(){window.removeEventListener("online",this.xo),window.removeEventListener("offline",this.No)}ko(){window.addEventListener("online",this.xo),window.addEventListener("offline",this.No)}Oo(){J(Gy,"Network connectivity changed: AVAILABLE");for(const e of this.Lo)e(0)}Bo(){J(Gy,"Network connectivity changed: UNAVAILABLE");for(const e of this.Lo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sl=null;function Wh(){return Sl===null?Sl=function(){return 268435456+Math.round(2147483648*Math.random())}():Sl++,"0x"+Sl.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _d="RestConnection",RA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class PA{get Ko(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.qo=n+"://"+e.host,this.Uo=`projects/${r}/databases/${s}`,this.$o=this.databaseId.database===Ic?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Wo(e,n,r,s,i){const a=Wh(),c=this.Qo(e,n.toUriEncodedString());J(_d,`Sending RPC '${e}' ${a}:`,c,r);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.$o};this.Go(u,s,i);const{host:d}=new URL(c),p=Oi(d);return this.zo(e,c,u,r,p).then(y=>(J(_d,`Received RPC '${e}' ${a}: `,y),y),y=>{throw ki(_d,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",r),y})}jo(e,n,r,s,i,a){return this.Wo(e,n,r,s,i)}Go(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Fi}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}Qo(e,n){const r=RA[e];let s=`${this.qo}/v1/${n}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jA{constructor(e){this.Ho=e.Ho,this.Jo=e.Jo}Zo(e){this.Xo=e}Yo(e){this.e_=e}t_(e){this.n_=e}onMessage(e){this.r_=e}close(){this.Jo()}send(e){this.Ho(e)}i_(){this.Xo()}s_(){this.e_()}o_(e){this.n_(e)}__(e){this.r_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wt="WebChannelConnection",go=(t,e,n)=>{t.listen(e,r=>{try{n(r)}catch(s){setTimeout(()=>{throw s},0)}})};class mi extends PA{constructor(e){super(e),this.a_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static u_(){if(!mi.c_){const e=Dx();go(e,Nx.STAT_EVENT,n=>{n.stat===Ph.PROXY?J(wt,"STAT_EVENT: detected buffering proxy"):n.stat===Ph.NOPROXY&&J(wt,"STAT_EVENT: detected no buffering proxy")}),mi.c_=!0}}zo(e,n,r,s,i){const a=Wh();return new Promise((c,u)=>{const d=new Px;d.setWithCredentials(!0),d.listenOnce(jx.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case zl.NO_ERROR:const y=d.getResponseJson();J(wt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case zl.TIMEOUT:J(wt,`RPC '${e}' ${a} timed out`),u(new ee(W.DEADLINE_EXCEEDED,"Request time out"));break;case zl.HTTP_ERROR:const g=d.getStatus();if(J(wt,`RPC '${e}' ${a} failed with status:`,g,"response text:",d.getResponseText()),g>0){let b=d.getResponseJson();Array.isArray(b)&&(b=b[0]);const A=b==null?void 0:b.error;if(A&&A.status&&A.message){const C=function(v){const S=v.toLowerCase().replace(/_/g,"-");return Object.values(W).indexOf(S)>=0?S:W.UNKNOWN}(A.status);u(new ee(C,A.message))}else u(new ee(W.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new ee(W.UNAVAILABLE,"Connection failed."));break;default:oe(9055,{l_:e,streamId:a,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{J(wt,`RPC '${e}' ${a} completed.`)}});const p=JSON.stringify(s);J(wt,`RPC '${e}' ${a} sending request:`,s),d.send(n,"POST",p,r,15)})}T_(e,n,r){const s=Wh(),i=[this.qo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Go(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const d=i.join("");J(wt,`Creating RPC '${e}' stream ${s}: ${d}`,c);const p=a.createWebChannel(d,c);this.I_(p);let y=!1,g=!1;const b=new jA({Ho:A=>{g?J(wt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(y||(J(wt,`Opening RPC '${e}' stream ${s} transport.`),p.open(),y=!0),J(wt,`RPC '${e}' stream ${s} sending:`,A),p.send(A))},Jo:()=>p.close()});return go(p,bo.EventType.OPEN,()=>{g||(J(wt,`RPC '${e}' stream ${s} transport opened.`),b.i_())}),go(p,bo.EventType.CLOSE,()=>{g||(g=!0,J(wt,`RPC '${e}' stream ${s} transport closed`),b.o_(),this.E_(p))}),go(p,bo.EventType.ERROR,A=>{g||(g=!0,ki(wt,`RPC '${e}' stream ${s} transport errored. Name:`,A.name,"Message:",A.message),b.o_(new ee(W.UNAVAILABLE,"The operation could not be completed")))}),go(p,bo.EventType.MESSAGE,A=>{var C;if(!g){const V=A.data[0];ke(!!V,16349);const v=V,S=(v==null?void 0:v.error)||((C=v[0])==null?void 0:C.error);if(S){J(wt,`RPC '${e}' stream ${s} received error:`,S);const _=S.status;let j=function(x){const m=Xe[x];if(m!==void 0)return f_(m)}(_),L=S.message;j===void 0&&(j=W.INTERNAL,L="Unknown error status: "+_+" with message "+S.message),g=!0,b.o_(new ee(j,L)),p.close()}else J(wt,`RPC '${e}' stream ${s} received:`,V),b.__(V)}}),mi.u_(),setTimeout(()=>{b.s_()},0),b}terminate(){this.a_.forEach(e=>e.close()),this.a_=[]}I_(e){this.a_.push(e)}E_(e){this.a_=this.a_.filter(n=>n===e)}Go(e,n,r){super.Go(e,n,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Vx()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function NA(t){return new mi(t)}function wd(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yu(t){return new OC(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */mi.c_=!1;class C_{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Ci=e,this.timerId=n,this.R_=r,this.A_=s,this.V_=i,this.d_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.d_=0}g_(){this.d_=this.V_}p_(e){this.cancel();const n=Math.floor(this.d_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&J("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.d_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Ci.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.d_*=this.A_,this.d_<this.R_&&(this.d_=this.R_),this.d_>this.V_&&(this.d_=this.V_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.d_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yy="PersistentStream";class A_{constructor(e,n,r,s,i,a,c,u){this.Ci=e,this.b_=r,this.S_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new C_(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Ci.enqueueAfterDelay(this.b_,6e4,()=>this.k_()))}K_(e){this.q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===W.RESOURCE_EXHAUSTED?(rr(n.toString()),rr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===W.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.W_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.t_(n)}W_(){}auth(){this.state=1;const e=this.Q_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new ee(W.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.Q_(this.D_);this.stream=this.j_(e,n),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.Yo(()=>{r(()=>(this.state=2,this.v_=this.Ci.enqueueAfterDelay(this.S_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.Yo()))}),this.stream.t_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.H_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return J(Yy,`close with error: ${e}`),this.stream=null,this.close(4,e)}Q_(e){return n=>{this.Ci.enqueueAndForget(()=>this.D_===e?n():(J(Yy,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class DA extends A_{constructor(e,n,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,a),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}H_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=FC(this.serializer,e),r=function(i){if(!("targetChange"in i))return ue.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?Mn(a.readTime):ue.min()}(e);return this.listener.J_(n,r)}Z_(e){const n={};n.database=Uh(this.serializer),n.addTarget=function(i,a){let c;const u=a.target;if(c=Lh(u)?{documents:WC(i,u)}:{query:$C(i,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=g_(i,a.resumeToken);const d=Mh(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=jc(i,a.snapshotVersion.toTimestamp());const d=Mh(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=qC(this.serializer,e);r&&(n.labels=r),this.K_(n)}X_(e){const n={};n.database=Uh(this.serializer),n.removeTarget=e,this.K_(n)}}class VA extends A_{constructor(e,n,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,a),this.serializer=i}get Y_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}W_(){this.Y_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}H_(e){return ke(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ke(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ke(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=BC(e.writeResults,e.commitTime),r=Mn(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Uh(this.serializer),this.K_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>UC(this.serializer,r))};this.K_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LA{}class OA extends LA{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new ee(W.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Wo(e,zh(n,r),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new ee(W.UNKNOWN,i.toString())})}jo(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.jo(e,zh(n,r),s,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new ee(W.UNKNOWN,a.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}function MA(t,e,n,r){return new OA(t,e,n,r)}class zA{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(rr(n),this.aa=!1):J("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const js="RemoteStore";class FA{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.Ra=[],this.Aa=i,this.Aa.Mo(a=>{r.enqueueAndForget(async()=>{Ls(this)&&(J(js,"Restarting streams for network reachability change."),await async function(u){const d=de(u);d.Ea.add(4),await La(d),d.Va.set("Unknown"),d.Ea.delete(4),await vu(d)}(this))})}),this.Va=new zA(r,s)}}async function vu(t){if(Ls(t))for(const e of t.Ra)await e(!0)}async function La(t){for(const e of t.Ra)await e(!1)}function R_(t,e){const n=de(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Sp(n)?wp(n):Wi(n).O_()&&_p(n,e))}function xp(t,e){const n=de(t),r=Wi(n);n.Ia.delete(e),r.O_()&&P_(n,e),n.Ia.size===0&&(r.O_()?r.L_():Ls(n)&&n.Va.set("Unknown"))}function _p(t,e){if(t.da.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Wi(t).Z_(e)}function P_(t,e){t.da.$e(e),Wi(t).X_(e)}function wp(t){t.da=new NC({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Wi(t).start(),t.Va.ua()}function Sp(t){return Ls(t)&&!Wi(t).x_()&&t.Ia.size>0}function Ls(t){return de(t).Ea.size===0}function j_(t){t.da=void 0}async function UA(t){t.Va.set("Online")}async function BA(t){t.Ia.forEach((e,n)=>{_p(t,e)})}async function WA(t,e){j_(t),Sp(t)?(t.Va.ha(e),wp(t)):t.Va.set("Unknown")}async function $A(t,e,n){if(t.Va.set("Online"),e instanceof m_&&e.state===2&&e.cause)try{await async function(s,i){const a=i.cause;for(const c of i.targetIds)s.Ia.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.Ia.delete(c),s.da.removeTarget(c))}(t,e)}catch(r){J(js,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Dc(t,r)}else if(e instanceof Wl?t.da.Xe(e):e instanceof p_?t.da.st(e):t.da.tt(e),!n.isEqual(ue.min()))try{const r=await k_(t.localStore);n.compareTo(r)>=0&&await function(i,a){const c=i.da.Tt(a);return c.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ia.get(d);p&&i.Ia.set(d,p.withResumeToken(u.resumeToken,a))}}),c.targetMismatches.forEach((u,d)=>{const p=i.Ia.get(u);if(!p)return;i.Ia.set(u,p.withResumeToken(vt.EMPTY_BYTE_STRING,p.snapshotVersion)),P_(i,u);const y=new Cr(p.target,u,d,p.sequenceNumber);_p(i,y)}),i.remoteSyncer.applyRemoteEvent(c)}(t,n)}catch(r){J(js,"Failed to raise snapshot:",r),await Dc(t,r)}}async function Dc(t,e,n){if(!Bi(e))throw e;t.Ea.add(1),await La(t),t.Va.set("Offline"),n||(n=()=>k_(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{J(js,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await vu(t)})}function N_(t,e){return e().catch(n=>Dc(t,n,e))}async function xu(t){const e=de(t),n=Qr(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:sp;for(;HA(e);)try{const s=await TA(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,qA(e,s)}catch(s){await Dc(e,s)}D_(e)&&V_(e)}function HA(t){return Ls(t)&&t.Ta.length<10}function qA(t,e){t.Ta.push(e);const n=Qr(t);n.O_()&&n.Y_&&n.ea(e.mutations)}function D_(t){return Ls(t)&&!Qr(t).x_()&&t.Ta.length>0}function V_(t){Qr(t).start()}async function GA(t){Qr(t).ra()}async function KA(t){const e=Qr(t);for(const n of t.Ta)e.ea(n.mutations)}async function YA(t,e,n){const r=t.Ta.shift(),s=hp.from(r,e,n);await N_(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await xu(t)}async function QA(t,e){e&&Qr(t).Y_&&await async function(r,s){if(function(a){return RC(a)&&a!==W.ABORTED}(s.code)){const i=r.Ta.shift();Qr(r).B_(),await N_(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await xu(r)}}(t,e),D_(t)&&V_(t)}async function Qy(t,e){const n=de(t);n.asyncQueue.verifyOperationInProgress(),J(js,"RemoteStore received new credentials");const r=Ls(n);n.Ea.add(3),await La(n),r&&n.Va.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await vu(n)}async function XA(t,e){const n=de(t);e?(n.Ea.delete(2),await vu(n)):e||(n.Ea.add(2),await La(n),n.Va.set("Unknown"))}function Wi(t){return t.ma||(t.ma=function(n,r,s){const i=de(n);return i.sa(),new DA(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Zo:UA.bind(null,t),Yo:BA.bind(null,t),t_:WA.bind(null,t),J_:$A.bind(null,t)}),t.Ra.push(async e=>{e?(t.ma.B_(),Sp(t)?wp(t):t.Va.set("Unknown")):(await t.ma.stop(),j_(t))})),t.ma}function Qr(t){return t.fa||(t.fa=function(n,r,s){const i=de(n);return i.sa(),new VA(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Zo:()=>Promise.resolve(),Yo:GA.bind(null,t),t_:QA.bind(null,t),ta:KA.bind(null,t),na:YA.bind(null,t)}),t.Ra.push(async e=>{e?(t.fa.B_(),await xu(t)):(await t.fa.stop(),t.Ta.length>0&&(J(js,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ep{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Ur,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const a=Date.now()+r,c=new Ep(e,n,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ee(W.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function bp(t,e){if(rr("AsyncQueue",`${e}: ${t}`),Bi(t))return new ee(W.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gi{static emptySet(e){return new gi(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ne.comparator(n.key,r.key):(n,r)=>ne.comparator(n.key,r.key),this.keyedMap=To(),this.sortedSet=new $e(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof gi)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new gi;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xy{constructor(){this.ga=new $e(ne.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):oe(63341,{Vt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ni{constructor(e,n,r,s,i,a,c,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const a=[];return n.forEach(c=>{a.push({type:0,doc:c})}),new Ni(e,n,gi.emptySet(n),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&hu(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JA{constructor(){this.wa=void 0,this.ba=[]}Sa(){return this.ba.some(e=>e.Da())}}class ZA{constructor(){this.queries=Jy(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=de(n),i=s.queries;s.queries=Jy(),i.forEach((a,c)=>{for(const u of c.ba)u.onError(r)})})(this,new ee(W.ABORTED,"Firestore shutting down"))}}function Jy(){return new Vs(t=>t_(t),hu)}async function eR(t,e){const n=de(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.Sa()&&e.Da()&&(r=2):(i=new JA,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(a){const c=bp(a,`Initialization of query '${Ws(e.query)}' failed`);return void e.onError(c)}n.queries.set(s,i),i.ba.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&Tp(n)}async function tR(t,e){const n=de(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const a=i.ba.indexOf(e);a>=0&&(i.ba.splice(a,1),i.ba.length===0?s=e.Da()?0:1:!i.Sa()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function nR(t,e){const n=de(t);let r=!1;for(const s of e){const i=s.query,a=n.queries.get(i);if(a){for(const c of a.ba)c.Fa(s)&&(r=!0);a.wa=s}}r&&Tp(n)}function rR(t,e,n){const r=de(t),s=r.queries.get(e);if(s)for(const i of s.ba)i.onError(n);r.queries.delete(e)}function Tp(t){t.Ca.forEach(e=>{e.next()})}var $h,Zy;(Zy=$h||($h={})).Ma="default",Zy.Cache="cache";class sR{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Ni(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.Ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=Ni.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==$h.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L_{constructor(e){this.key=e}}class O_{constructor(e){this.key=e}}class iR{constructor(e,n){this.query=e,this.Za=n,this.Xa=null,this.hasCachedResults=!1,this.current=!1,this.Ya=Se(),this.mutatedKeys=Se(),this.eu=n_(e),this.tu=new gi(this.eu)}get nu(){return this.Za}ru(e,n){const r=n?n.iu:new Xy,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,a=s,c=!1;const u=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((p,y)=>{const g=s.get(p),b=fu(this.query,y)?y:null,A=!!g&&this.mutatedKeys.has(g.key),C=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations);let V=!1;g&&b?g.data.isEqual(b.data)?A!==C&&(r.track({type:3,doc:b}),V=!0):this.su(g,b)||(r.track({type:2,doc:b}),V=!0,(u&&this.eu(b,u)>0||d&&this.eu(b,d)<0)&&(c=!0)):!g&&b?(r.track({type:0,doc:b}),V=!0):g&&!b&&(r.track({type:1,doc:g}),V=!0,(u||d)&&(c=!0)),V&&(b?(a=a.add(b),i=C?i.add(p):i.delete(p)):(a=a.delete(p),i=i.delete(p)))}),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),r.track({type:1,doc:p})}return{tu:a,iu:r,Ss:c,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const a=e.iu.ya();a.sort((p,y)=>function(b,A){const C=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return oe(20277,{Vt:V})}};return C(b)-C(A)}(p.type,y.type)||this.eu(p.doc,y.doc)),this.ou(r),s=s??!1;const c=n&&!s?this._u():[],u=this.Ya.size===0&&this.current&&!s?1:0,d=u!==this.Xa;return this.Xa=u,a.length!==0||d?{snapshot:new Ni(this.query,e.tu,i,a,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Xy,mutatedKeys:this.mutatedKeys,Ss:!1},!1)):{au:[]}}uu(e){return!this.Za.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Za=this.Za.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Za=this.Za.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Ya;this.Ya=Se(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Ya=this.Ya.add(r.key))});const n=[];return e.forEach(r=>{this.Ya.has(r)||n.push(new O_(r))}),this.Ya.forEach(r=>{e.has(r)||n.push(new L_(r))}),n}cu(e){this.Za=e.ks,this.Ya=Se();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return Ni.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Xa===0,this.hasCachedResults)}}const Ip="SyncEngine";class oR{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class aR{constructor(e){this.key=e,this.hu=!1}}class lR{constructor(e,n,r,s,i,a){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new Vs(c=>t_(c),hu),this.Iu=new Map,this.Eu=new Set,this.Ru=new $e(ne.comparator),this.Au=new Map,this.Vu=new mp,this.du={},this.mu=new Map,this.fu=ji.ar(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function cR(t,e,n=!0){const r=W_(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await M_(r,e,n,!0),s}async function uR(t,e){const n=W_(t);await M_(n,e,!0,!1)}async function M_(t,e,n,r){const s=await IA(t.localStore,On(e)),i=s.targetId,a=t.sharedClientState.addLocalQueryTarget(i,n);let c;return r&&(c=await dR(t,e,i,a==="current",s.resumeToken)),t.isPrimaryClient&&n&&R_(t.remoteStore,s),c}async function dR(t,e,n,r,s){t.pu=(y,g,b)=>async function(C,V,v,S){let _=V.view.ru(v);_.Ss&&(_=await Hy(C.localStore,V.query,!1).then(({documents:x})=>V.view.ru(x,_)));const j=S&&S.targetChanges.get(V.targetId),L=S&&S.targetMismatches.get(V.targetId)!=null,P=V.view.applyChanges(_,C.isPrimaryClient,j,L);return t0(C,V.targetId,P.au),P.snapshot}(t,y,g,b);const i=await Hy(t.localStore,e,!0),a=new iR(e,i.ks),c=a.ru(i.documents),u=Va.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=a.applyChanges(c,t.isPrimaryClient,u);t0(t,n,d.au);const p=new oR(e,n,a);return t.Tu.set(e,p),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function hR(t,e,n){const r=de(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(a=>!hu(a,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Bh(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&xp(r.remoteStore,s.targetId),Hh(r,s.targetId)}).catch(Ui)):(Hh(r,s.targetId),await Bh(r.localStore,s.targetId,!0))}async function fR(t,e){const n=de(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),xp(n.remoteStore,r.targetId))}async function pR(t,e,n){const r=wR(t);try{const s=await function(a,c){const u=de(a),d=Le.now(),p=c.reduce((b,A)=>b.add(A.key),Se());let y,g;return u.persistence.runTransaction("Locally write mutations","readwrite",b=>{let A=sr(),C=Se();return u.xs.getEntries(b,p).next(V=>{A=V,A.forEach((v,S)=>{S.isValidDocument()||(C=C.add(v))})}).next(()=>u.localDocuments.getOverlayedDocuments(b,A)).next(V=>{y=V;const v=[];for(const S of c){const _=TC(S,y.get(S.key).overlayedDocument);_!=null&&v.push(new rs(S.key,_,Kx(_.value.mapValue),wn.exists(!0)))}return u.mutationQueue.addMutationBatch(b,d,v,c)}).next(V=>{g=V;const v=V.applyToLocalDocumentSet(y,C);return u.documentOverlayCache.saveOverlays(b,V.batchId,v)})}).then(()=>({batchId:g.batchId,changes:s_(y)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(a,c,u){let d=a.du[a.currentUser.toKey()];d||(d=new $e(we)),d=d.insert(c,u),a.du[a.currentUser.toKey()]=d}(r,s.batchId,n),await Oa(r,s.changes),await xu(r.remoteStore)}catch(s){const i=bp(s,"Failed to persist write");n.reject(i)}}async function z_(t,e){const n=de(t);try{const r=await EA(n.localStore,e);e.targetChanges.forEach((s,i)=>{const a=n.Au.get(i);a&&(ke(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.hu=!0:s.modifiedDocuments.size>0?ke(a.hu,14607):s.removedDocuments.size>0&&(ke(a.hu,42227),a.hu=!1))}),await Oa(n,r,e)}catch(r){await Ui(r)}}function e0(t,e,n){const r=de(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,a)=>{const c=a.view.va(e);c.snapshot&&s.push(c.snapshot)}),function(a,c){const u=de(a);u.onlineState=c;let d=!1;u.queries.forEach((p,y)=>{for(const g of y.ba)g.va(c)&&(d=!0)}),d&&Tp(u)}(r.eventManager,e),s.length&&r.Pu.J_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function mR(t,e,n){const r=de(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let a=new $e(ne.comparator);a=a.insert(i,bt.newNoDocument(i,ue.min()));const c=Se().add(i),u=new gu(ue.min(),new Map,new $e(we),a,c);await z_(r,u),r.Ru=r.Ru.remove(i),r.Au.delete(e),kp(r)}else await Bh(r.localStore,e,!1).then(()=>Hh(r,e,n)).catch(Ui)}async function gR(t,e){const n=de(t),r=e.batch.batchId;try{const s=await SA(n.localStore,e);U_(n,r,null),F_(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Oa(n,s)}catch(s){await Ui(s)}}async function yR(t,e,n){const r=de(t);try{const s=await function(a,c){const u=de(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return u.mutationQueue.lookupMutationBatch(d,c).next(y=>(ke(y!==null,37113),p=y.keys(),u.mutationQueue.removeMutationBatch(d,y))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>u.localDocuments.getDocuments(d,p))})}(r.localStore,e);U_(r,e,n),F_(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Oa(r,s)}catch(s){await Ui(s)}}function F_(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function U_(t,e,n){const r=de(t);let s=r.du[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.du[r.currentUser.toKey()]=s}}function Hh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Vu.Gr(e).forEach(r=>{t.Vu.containsKey(r)||B_(t,r)})}function B_(t,e){t.Eu.delete(e.path.canonicalString());const n=t.Ru.get(e);n!==null&&(xp(t.remoteStore,n),t.Ru=t.Ru.remove(e),t.Au.delete(n),kp(t))}function t0(t,e,n){for(const r of n)r instanceof L_?(t.Vu.addReference(r.key,e),vR(t,r)):r instanceof O_?(J(Ip,"Document no longer in limbo: "+r.key),t.Vu.removeReference(r.key,e),t.Vu.containsKey(r.key)||B_(t,r.key)):oe(19791,{wu:r})}function vR(t,e){const n=e.key,r=n.path.canonicalString();t.Ru.get(n)||t.Eu.has(r)||(J(Ip,"New document in limbo: "+n),t.Eu.add(r),kp(t))}function kp(t){for(;t.Eu.size>0&&t.Ru.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ne(Ue.fromString(e)),r=t.fu.next();t.Au.set(r,new aR(n)),t.Ru=t.Ru.insert(n,r),R_(t.remoteStore,new Cr(On(cp(n.path)),r,"TargetPurposeLimboResolution",lu.ce))}}async function Oa(t,e,n){const r=de(t),s=[],i=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach((c,u)=>{a.push(r.pu(u,e,n).then(d=>{var p;if((d||n)&&r.isPrimaryClient){const y=d?!d.fromCache:(p=n==null?void 0:n.targetChanges.get(u.targetId))==null?void 0:p.current;r.sharedClientState.updateQueryState(u.targetId,y?"current":"not-current")}if(d){s.push(d);const y=yp.Es(u.targetId,d);i.push(y)}}))}),await Promise.all(a),r.Pu.J_(s),await async function(u,d){const p=de(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",y=>B.forEach(d,g=>B.forEach(g.Ts,b=>p.persistence.referenceDelegate.addReference(y,g.targetId,b)).next(()=>B.forEach(g.Is,b=>p.persistence.referenceDelegate.removeReference(y,g.targetId,b)))))}catch(y){if(!Bi(y))throw y;J(vp,"Failed to update sequence numbers: "+y)}for(const y of d){const g=y.targetId;if(!y.fromCache){const b=p.vs.get(g),A=b.snapshotVersion,C=b.withLastLimboFreeSnapshotVersion(A);p.vs=p.vs.insert(g,C)}}}(r.localStore,i))}async function xR(t,e){const n=de(t);if(!n.currentUser.isEqual(e)){J(Ip,"User change. New user:",e.toKey());const r=await I_(n.localStore,e);n.currentUser=e,function(i,a){i.mu.forEach(c=>{c.forEach(u=>{u.reject(new ee(W.CANCELLED,a))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Oa(n,r.Ns)}}function _R(t,e){const n=de(t),r=n.Au.get(e);if(r&&r.hu)return Se().add(r.key);{let s=Se();const i=n.Iu.get(e);if(!i)return s;for(const a of i){const c=n.Tu.get(a);s=s.unionWith(c.view.nu)}return s}}function W_(t){const e=de(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=z_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=_R.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=mR.bind(null,e),e.Pu.J_=nR.bind(null,e.eventManager),e.Pu.yu=rR.bind(null,e.eventManager),e}function wR(t){const e=de(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=gR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=yR.bind(null,e),e}class Vc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=yu(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return wA(this.persistence,new vA,e.initialUser,this.serializer)}Cu(e){return new T_(gp.Vi,this.serializer)}Du(e){return new CA}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Vc.provider={build:()=>new Vc};class SR extends Vc{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){ke(this.persistence.referenceDelegate instanceof Nc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new rA(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Ot.withCacheSize(this.cacheSizeBytes):Ot.DEFAULT;return new T_(r=>Nc.Vi(r,n),this.serializer)}}class qh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>e0(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=xR.bind(null,this.syncEngine),await XA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new ZA}()}createDatastore(e){const n=yu(e.databaseInfo.databaseId),r=NA(e.databaseInfo);return MA(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,a,c){return new FA(r,s,i,a,c)}(this.localStore,this.datastore,e.asyncQueue,n=>e0(this.syncEngine,n,0),function(){return Ky.v()?new Ky:new AA}())}createSyncEngine(e,n){return function(s,i,a,c,u,d,p){const y=new lR(s,i,a,c,u,d);return p&&(y.gu=!0),y}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=de(s);J(js,"RemoteStore shutting down."),i.Ea.add(5),await La(i),i.Aa.shutdown(),i.Va.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}qh.provider={build:()=>new qh};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ER{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):rr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xr="FirestoreClient";class bR{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this._databaseInfo=s,this.user=St.UNAUTHENTICATED,this.clientId=np.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async a=>{J(Xr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(J(Xr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Ur;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=bp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Sd(t,e){t.asyncQueue.verifyOperationInProgress(),J(Xr,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await I_(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function n0(t,e){t.asyncQueue.verifyOperationInProgress();const n=await TR(t);J(Xr,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>Qy(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>Qy(e.remoteStore,s)),t._onlineComponents=e}async function TR(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){J(Xr,"Using user provided OfflineComponentProvider");try{await Sd(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===W.FAILED_PRECONDITION||s.code===W.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;ki("Error using user provided cache. Falling back to memory cache: "+n),await Sd(t,new Vc)}}else J(Xr,"Using default OfflineComponentProvider"),await Sd(t,new SR(void 0));return t._offlineComponents}async function $_(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(J(Xr,"Using user provided OnlineComponentProvider"),await n0(t,t._uninitializedComponentsProvider._online)):(J(Xr,"Using default OnlineComponentProvider"),await n0(t,new qh))),t._onlineComponents}function IR(t){return $_(t).then(e=>e.syncEngine)}async function kR(t){const e=await $_(t),n=e.eventManager;return n.onListen=cR.bind(null,e.syncEngine),n.onUnlisten=hR.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=uR.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=fR.bind(null,e.syncEngine),n}function CR(t,e,n={}){const r=new Ur;return t.asyncQueue.enqueueAndForget(async()=>function(i,a,c,u,d){const p=new ER({next:g=>{p.Nu(),a.enqueueAndForget(()=>tR(i,y));const b=g.docs.has(c);!b&&g.fromCache?d.reject(new ee(W.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&g.fromCache&&u&&u.source==="server"?d.reject(new ee(W.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(g)},error:g=>d.reject(g)}),y=new sR(cp(c.path),p,{includeMetadataChanges:!0,Ka:!0});return eR(i,y)}(await kR(t),t.asyncQueue,e,n,r)),r.promise}function AR(t,e){const n=new Ur;return t.asyncQueue.enqueueAndForget(async()=>pR(await IR(t),e,n)),n.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H_(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RR="ComponentProvider",r0=new Map;function PR(t,e,n,r,s){return new qk(t,e,n,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,H_(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q_="firestore.googleapis.com",s0=!0;class i0{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new ee(W.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=q_,this.ssl=s0}else this.host=e.host,this.ssl=e.ssl??s0;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=b_;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<tA)throw new ee(W.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Vk("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=H_(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new ee(W.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new ee(W.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new ee(W.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Cp{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new i0({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ee(W.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ee(W.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new i0(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new bk;switch(r.type){case"firstParty":return new Ck(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new ee(W.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=r0.get(n);r&&(J(RR,"Removing Datastore"),r0.delete(n),r.terminate())}(this),Promise.resolve()}}function jR(t,e,n,r={}){var d;t=Hr(t,Cp);const s=Oi(e),i=t._getSettings(),a={...i,emulatorOptions:t._getEmulatorOptions()},c=`${e}:${n}`;s&&(F1(`https://${c}`),U1("Firestore",!0)),i.host!==q_&&i.host!==c&&ki("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:c,ssl:s,emulatorOptions:r};if(!$r(u,a)&&(t._setSettings(u),r.mockUserToken)){let p,y;if(typeof r.mockUserToken=="string")p=r.mockUserToken,y=St.MOCK_USER;else{p=NE(r.mockUserToken,(d=t._app)==null?void 0:d.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new ee(W.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");y=new St(g)}t._authCredentials=new Tk(new Ox(p,y))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ap{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Ap(this.firestore,e,this._query)}}class it{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new _a(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new it(this.firestore,e,this._key)}toJSON(){return{type:it._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Na(n,it._jsonSchema))return new it(e,r||null,new ne(Ue.fromString(n.referencePath)))}}it._jsonSchemaVersion="firestore/documentReference/1.0",it._jsonSchema={type:Ze("string",it._jsonSchemaVersion),referencePath:Ze("string")};class _a extends Ap{constructor(e,n,r){super(e,n,cp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new it(this.firestore,null,new ne(e))}withConverter(e){return new _a(this.firestore,e,this._path)}}function $t(t,e,...n){if(t=Nt(t),arguments.length===1&&(e=np.newId()),Dk("doc","path",e),t instanceof Cp){const r=Ue.fromString(e,...n);return xy(r),new it(t,null,new ne(r))}{if(!(t instanceof it||t instanceof _a))throw new ee(W.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ue.fromString(e,...n));return xy(r),new it(t.firestore,t instanceof _a?t.converter:null,new ne(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const o0="AsyncQueue";class a0{constructor(e=Promise.resolve()){this.Yu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new C_(this,"async_queue_retry"),this._c=()=>{const r=wd();r&&J(o0,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=wd();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=wd();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new Ur;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Yu.push(e),this.lc()))}async lc(){if(this.Yu.length!==0){try{await this.Yu[0](),this.Yu.shift(),this.M_.reset()}catch(e){if(!Bi(e))throw e;J(o0,"Operation failed with retryable error: "+e)}this.Yu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,rr("INTERNAL UNHANDLED ERROR: ",l0(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Ep.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&oe(47125,{Pc:l0(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}Rc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function l0(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class Ma extends Cp{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new a0,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new a0(e),this._firestoreClient=void 0,await e}}}function NR(t,e){const n=typeof t=="object"?t:H1(),r=typeof t=="string"?t:Ic,s=qf(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=PE("firestore");i&&jR(s,...i)}return s}function G_(t){if(t._terminated)throw new ee(W.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||DR(t),t._firestoreClient}function DR(t){var r,s,i,a;const e=t._freezeSettings(),n=PR(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,(s=t._app)==null?void 0:s.options.apiKey,e);t._componentsProvider||(i=e.localCache)!=null&&i._offlineComponentProvider&&((a=e.localCache)!=null&&a._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new bR(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(u){const d=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(d),_online:d}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class on{constructor(e){this._byteString=e}static fromBase64String(e){try{return new on(vt.fromBase64String(e))}catch(n){throw new ee(W.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new on(vt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:on._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Na(e,on._jsonSchema))return on.fromBase64String(e.bytes)}}on._jsonSchemaVersion="firestore/bytes/1.0",on._jsonSchema={type:Ze("string",on._jsonSchemaVersion),bytes:Ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rp{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new ee(W.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new mt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _u{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zn{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new ee(W.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new ee(W.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return we(this._lat,e._lat)||we(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:zn._jsonSchemaVersion}}static fromJSON(e){if(Na(e,zn._jsonSchema))return new zn(e.latitude,e.longitude)}}zn._jsonSchemaVersion="firestore/geoPoint/1.0",zn._jsonSchema={type:Ze("string",zn._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sn{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Sn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Na(e,Sn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Sn(e.vectorValues);throw new ee(W.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Sn._jsonSchemaVersion="firestore/vectorValue/1.0",Sn._jsonSchema={type:Ze("string",Sn._jsonSchemaVersion),vectorValues:Ze("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VR=/^__.*__$/;class LR{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new rs(e,this.data,this.fieldMask,n,this.fieldTransforms):new Da(e,this.data,n,this.fieldTransforms)}}class K_{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new rs(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function Y_(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw oe(40011,{dataSource:t})}}class wu{constructor(e,n,r,s,i,a){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new wu({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Lc(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(Y_(this.dataSource)&&VR.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class OR{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||yu(e)}createContext(e,n,r,s=!1){return new wu({dataSource:e,methodName:n,targetDoc:r,path:mt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Q_(t){const e=t._freezeSettings(),n=yu(t._databaseId);return new OR(t._databaseId,!!e.ignoreUndefinedProperties,n)}function MR(t,e,n,r,s,i={}){const a=t.createContext(i.merge||i.mergeFields?2:0,e,n,s);jp("Data must be an object, but it was:",a,r);const c=X_(r,a);let u,d;if(i.merge)u=new Yt(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const p=[];for(const y of i.mergeFields){const g=wa(e,y,n);if(!a.contains(g))throw new ee(W.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);ew(p,g)||p.push(g)}u=new Yt(p),d=a.fieldTransforms.filter(y=>u.covers(y.field))}else u=null,d=a.fieldTransforms;return new LR(new zt(c),u,d)}class Su extends _u{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Su}}function zR(t,e,n){return new wu({dataSource:3,targetDoc:e.settings.targetDoc,methodName:t._methodName,arrayElement:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class Pp extends _u{constructor(e,n){super(e),this.Ac=n}_toFieldTransform(e){const n=zR(this,e,!0),r=this.Ac.map(i=>za(i,n)),s=new Pi(r);return new wC(e.path,s)}isEqual(e){return e instanceof Pp&&$r(this.Ac,e.Ac)}}function FR(t,e,n,r){const s=t.createContext(1,e,n);jp("Data must be an object, but it was:",s,r);const i=[],a=zt.empty();ns(r,(u,d)=>{const p=Z_(e,u,n);d=Nt(d);const y=s.childContextForFieldPath(p);if(d instanceof Su)i.push(p);else{const g=za(d,y);g!=null&&(i.push(p),a.set(p,g))}});const c=new Yt(i);return new K_(a,c,s.fieldTransforms)}function UR(t,e,n,r,s,i){const a=t.createContext(1,e,n),c=[wa(e,r,n)],u=[s];if(i.length%2!=0)throw new ee(W.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(wa(e,i[g])),u.push(i[g+1]);const d=[],p=zt.empty();for(let g=c.length-1;g>=0;--g)if(!ew(d,c[g])){const b=c[g];let A=u[g];A=Nt(A);const C=a.childContextForFieldPath(b);if(A instanceof Su)d.push(b);else{const V=za(A,C);V!=null&&(d.push(b),p.set(b,V))}}const y=new Yt(d);return new K_(p,y,a.fieldTransforms)}function za(t,e){if(J_(t=Nt(t)))return jp("Unsupported field value:",e,t),X_(t,e);if(t instanceof _u)return function(r,s){if(!Y_(s.dataSource))throw s.createError(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return function(r,s){const i=[];let a=0;for(const c of r){let u=za(c,s.childContextForArray(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=Nt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return vC(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Le.fromDate(r);return{timestampValue:jc(s.serializer,i)}}if(r instanceof Le){const i=new Le(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:jc(s.serializer,i)}}if(r instanceof zn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof on)return{bytesValue:g_(s.serializer,r._byteString)};if(r instanceof it){const i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.createError(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:pp(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Sn)return function(a,c){const u=a instanceof Sn?a.toArray():a;return{mapValue:{fields:{[qx]:{stringValue:Gx},[kc]:{arrayValue:{values:u.map(p=>{if(typeof p!="number")throw c.createError("VectorValues must only contain numeric values.");return up(c.serializer,p)})}}}}}}(r,s);if(E_(r))return r._toProto(s.serializer);throw s.createError(`Unsupported field value: ${rp(r)}`)}(t,e)}function X_(t,e){const n={};return Fx(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ns(t,(r,s)=>{const i=za(s,e.childContextForField(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function J_(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Le||t instanceof zn||t instanceof on||t instanceof it||t instanceof _u||t instanceof Sn||E_(t))}function jp(t,e,n){if(!J_(n)||!Mx(n)){const r=rp(n);throw r==="an object"?e.createError(t+" a custom object"):e.createError(t+" "+r)}}function wa(t,e,n){if((e=Nt(e))instanceof Rp)return e._internalPath;if(typeof e=="string")return Z_(t,e);throw Lc("Field path arguments must be of type string or ",t,!1,void 0,n)}const BR=new RegExp("[~\\*/\\[\\]]");function Z_(t,e,n){if(e.search(BR)>=0)throw Lc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Rp(...e.split("."))._internalPath}catch{throw Lc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Lc(t,e,n,r,s){const i=r&&!r.isEmpty(),a=s!==void 0;let c=`Function ${e}() called with invalid data`;n&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${r}`),a&&(u+=` in document ${s}`),u+=")"),new ee(W.INVALID_ARGUMENT,c+t+u)}function ew(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WR{convertValue(e,n="none"){switch(Yr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Kr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw oe(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return ns(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[kc].arrayValue)==null?void 0:s.values)==null?void 0:i.map(a=>Ke(a.doubleValue));return new Sn(n)}convertGeoPoint(e){return new zn(Ke(e.latitude),Ke(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=uu(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(ga(e));default:return null}}convertTimestamp(e){const n=Gr(e);return new Le(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Ue.fromString(e);ke(S_(r),9688,{name:e});const s=new ya(r.get(1),r.get(3)),i=new ne(r.popFirst(5));return s.isEqual(n)||rr(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $R extends WR{constructor(e){super(),this.firestore=e}convertBytes(e){return new on(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,n)}}function HR(...t){return new Pp("arrayUnion",t)}const c0="@firebase/firestore",u0="4.10.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tw{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new it(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new qR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const n=this._document.data.field(wa("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class qR extends tw{data(){return super.data()}}function GR(t,e,n){let r;return r=t?t.toFirestore(e):e,r}class ko{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class _s extends tw{constructor(e,n,r,s,i,a){super(e,n,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new $l(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(wa("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ee(W.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=_s._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}_s._jsonSchemaVersion="firestore/documentSnapshot/1.0",_s._jsonSchema={type:Ze("string",_s._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};class $l extends _s{data(e={}){return super.data(e)}}class Wo{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new ko(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new $l(this._firestore,this._userDataWriter,r.key,r,new ko(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new ee(W.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(c=>{const u=new $l(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ko(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const u=new $l(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ko(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,p=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:KR(c.type),doc:u,oldIndex:d,newIndex:p}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ee(W.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Wo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=np.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function KR(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return oe(61501,{type:t})}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Wo._jsonSchemaVersion="firestore/querySnapshot/1.0",Wo._jsonSchema={type:Ze("string",Wo._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nw(t){t=Hr(t,it);const e=Hr(t.firestore,Ma),n=G_(e);return CR(n,t._key).then(r=>XR(e,t,r))}function YR(t,e,n){t=Hr(t,it);const r=Hr(t.firestore,Ma),s=GR(t.converter,e),i=Q_(r);return Np(r,[MR(i,"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,wn.none())])}function Tn(t,e,n,...r){t=Hr(t,it);const s=Hr(t.firestore,Ma),i=Q_(s);let a;return a=typeof(e=Nt(e))=="string"||e instanceof Rp?UR(i,"updateDoc",t._key,e,n,r):FR(i,"updateDoc",t._key,e),Np(s,[a.toMutation(t._key,wn.exists(!0))])}function QR(t){return Np(Hr(t.firestore,Ma),[new dp(t._key,wn.none())])}function Np(t,e){const n=G_(t);return AR(n,e)}function XR(t,e,n){const r=n.docs.get(e._key),s=new $R(t);return new _s(t,s,e._key,r,new ko(n.hasPendingWrites,n.fromCache),e.converter)}(function(e,n=!0){Ek(Mi),Ii(new Cs("firestore",(r,{instanceIdentifier:s,options:i})=>{const a=r.getProvider("app").getImmediate(),c=new Ma(new Ik(r.getProvider("auth-internal")),new Ak(a,r.getProvider("app-check-internal")),Gk(a,s),a);return i={useFetchStreams:n,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),zr(c0,u0,e),zr(c0,u0,"esm2020")})();const JR={apiKey:"AIzaSyD3TIdmK5rxbKDmeq297LbSEgKJGi4aRtM",authDomain:"myfeestracker.firebaseapp.com",projectId:"myfeestracker",storageBucket:"myfeestracker.appspot.com",messagingSenderId:"1071435770593",appId:"1:1071435770593:web:c91d305f2367af6b8765a0",measurementId:"G-GV2JJT80BW"},rw=$1(JR),Oc=wk(rw),Ht=NR(rw),ZR=async(t,e,n,r)=>{try{const s=t.trim().toLowerCase().replace(/\s+/g,"-"),i=$t(Ht,"schools",s);if((await nw(i)).exists())return{success:!1,error:"A school with this name already exists."};const c={id:s,displayName:t.trim(),schoolType:r,emails:[e.trim().toLowerCase(),n.trim().toLowerCase()],admins:[{email:e.trim().toLowerCase(),createdAt:new Date().toISOString()},{email:n.trim().toLowerCase(),createdAt:new Date().toISOString()}],students:[],payments:[],settings:{name:t.trim(),schoolType:r,email:"",phone:"",currency:"UGX",address:"",district:"",country:""},createdAt:new Date().toISOString()};return await YR(i,c),{success:!0,schoolId:s,schoolData:c}}catch(s){return console.error("Error creating school:",s),{success:!1,error:s.message}}},Jt=async t=>{try{const e=$t(Ht,"schools",t),n=await nw(e);return n.exists()?{success:!0,data:n.data()}:{success:!1,error:"School not found."}}catch(e){return console.error("Error getting school:",e),{success:!1,error:e.message}}},sw=async t=>{try{const e=t.trim().toLowerCase().replace(/\s+/g,"-");return await Jt(e)}catch(e){return console.error("Error finding school:",e),{success:!1,error:e.message}}},eP=async(t,e)=>{try{const n=await Jt(t);if(!n.success)return n;const r=n.data,s=e.trim().toLowerCase();return r.emails.includes(s)?{success:!0,authorized:!0}:{success:!0,authorized:!1}}catch(n){return console.error("Error checking email:",n),{success:!1,error:n.message}}},tP=async(t,e)=>{try{const n=$t(Ht,"schools",t);return await Tn(n,{settings:e}),{success:!0}}catch(n){return console.error("Error updating settings:",n),{success:!1,error:n.message}}},nP=async t=>{try{const e=$t(Ht,"schools",t);return await QR(e),{success:!0}}catch(e){return console.error("Error deleting school:",e),{success:!1,error:e.message}}},rP=async(t,e)=>{try{const n=$t(Ht,"schools",t),r={...e,id:"s"+Date.now(),feesPaid:0,createdAt:new Date().toISOString()};return await Tn(n,{students:HR(r)}),{success:!0,student:r}}catch(n){return console.error("Error adding student:",n),{success:!1,error:n.message}}},sP=async(t,e,n)=>{try{const r=await Jt(t);if(!r.success)return r;const i=r.data.students.map(c=>c.id===e?{...c,...n}:c),a=$t(Ht,"schools",t);return await Tn(a,{students:i}),{success:!0}}catch(r){return console.error("Error updating student:",r),{success:!1,error:r.message}}},iP=async(t,e)=>{try{const n=await Jt(t);if(!n.success)return n;const s=n.data.students.filter(a=>a.id!==e),i=$t(Ht,"schools",t);return await Tn(i,{students:s}),{success:!0}}catch(n){return console.error("Error deleting student:",n),{success:!1,error:n.message}}},oP=async(t,e,n,r)=>{try{const s=await Jt(t);if(!s.success)return s;const i=s.data,a={...e,id:"p"+Date.now(),createdAt:new Date().toISOString()},c=i.students.map(p=>p.id===n?{...p,feesPaid:r}:p),u=[...i.payments||[],a],d=$t(Ht,"schools",t);return await Tn(d,{students:c,payments:u}),{success:!0,payment:a}}catch(s){return console.error("Error adding payment:",s),{success:!1,error:s.message}}},aP=async(t,e,n,r,s)=>{try{const i=await Jt(t);if(!i.success)return i;const c=i.data.students.map(d=>d.id===e?{...d,classId:n,academicYear:r,term:"Term 1",feesRequired:s,feesPaid:0,promotedAt:new Date().toISOString(),previousClass:d.classId,previousYear:d.academicYear}:d),u=$t(Ht,"schools",t);return await Tn(u,{students:c}),{success:!0}}catch(i){return console.error("Error promoting student:",i),{success:!1,error:i.message}}},lP=async(t,e,n,r,s)=>{try{const i=await Jt(t);if(!i.success)return i;const a=i.data;let c=0;const u=a.students.map(p=>{if(e.includes(p.id)){const y=n[p.id],g=s[p.id]||p.feesRequired;if(y)return c++,{...p,classId:y,academicYear:r,term:"Term 1",feesRequired:g,feesPaid:0,promotedAt:new Date().toISOString(),previousClass:p.classId,previousYear:p.academicYear}}return p}),d=$t(Ht,"schools",t);return await Tn(d,{students:u}),{success:!0,promotedCount:c}}catch(i){return console.error("Error promoting students:",i),{success:!1,error:i.message}}},cP=async(t,e)=>{try{const n=await Jt(t);if(!n.success)return n;const s=n.data.students.map(a=>a.id===e?{...a,status:"completed",completedAt:new Date().toISOString()}:a),i=$t(Ht,"schools",t);return await Tn(i,{students:s}),{success:!0}}catch(n){return console.error("Error marking student as completed:",n),{success:!1,error:n.message}}},uP=async t=>{try{return await oI(Oc,t),{success:!0}}catch(e){return console.error("Error sending password reset email:",e),{success:!1,error:e.message}}},dP=async(t,e)=>{var n;try{const r=await Jt(t);if(!r.success)return r;const i=r.data.paymentCategories||[],a={id:"cat"+Date.now(),name:e.name.trim(),description:((n=e.description)==null?void 0:n.trim())||"",createdAt:new Date().toISOString()},c=$t(Ht,"schools",t);return await Tn(c,{paymentCategories:[...i,a]}),{success:!0,category:a}}catch(r){return console.error("Error adding payment category:",r),{success:!1,error:r.message}}},hP=async(t,e)=>{try{const n=await Jt(t);if(!n.success)return n;const s=n.data.otherPayments||[],i={id:"op"+Date.now(),...e,createdAt:new Date().toISOString()},a=$t(Ht,"schools",t);return await Tn(a,{otherPayments:[...s,i]}),{success:!0,payment:i}}catch(n){return console.error("Error adding other payment:",n),{success:!1,error:n.message}}},fP=async(t,e)=>{try{const n=await Jt(t);if(!n.success)return n;const s=(n.data.otherPayments||[]).filter(a=>a.id!==e),i=$t(Ht,"schools",t);return await Tn(i,{otherPayments:s}),{success:!0}}catch(n){return console.error("Error deleting other payment:",n),{success:!1,error:n.message}}};function pP({school:t,schoolKey:e,refresh:n}){const[r,s]=z.useState(""),[i,a]=z.useState("All"),[c,u]=z.useState("All"),[d,p]=z.useState(null),[y,g]=z.useState(null),[b,A]=z.useState(null),[C,V]=z.useState(!1),[v,S]=z.useState({name:"",registrationNumber:"",classId:"",academicYear:new Date().getFullYear().toString(),term:"Term 1",feesRequired:""}),[_,j]=z.useState(""),[L,P]=z.useState(null),[x,m]=z.useState({newClass:"",newAcademicYear:(new Date().getFullYear()+1).toString(),newFeesRequired:""}),[E,I]=z.useState(!1),[k,R]=z.useState(""),[T,le]=z.useState((new Date().getFullYear()+1).toString()),[fe,Q]=z.useState(""),[ae,$]=z.useState([]),F=t.students||[],K=Wf(t.schoolType),ce=z.useMemo(()=>{let O=[...F].filter(se=>se.status!=="completed");if(r.trim()){const se=r.toLowerCase();O=O.filter(G=>G.name.toLowerCase().includes(se)||(G.registrationNumber||"").toLowerCase().includes(se))}return i!=="All"&&(O=O.filter(se=>se.classId===i)),c==="Paid"&&(O=O.filter(se=>se.feesPaid>=se.feesRequired)),c==="Unpaid"&&(O=O.filter(se=>se.feesPaid<se.feesRequired)),O},[F,r,i,c]),ge=z.useMemo(()=>k?F.filter(O=>O.classId===k&&O.status!=="completed"):[],[F,k]),Re=()=>{S({name:"",registrationNumber:"",classId:"",academicYear:new Date().getFullYear().toString(),term:"Term 1",feesRequired:""}),j(""),p({mode:"add"})},Ie=O=>{S({name:O.name,registrationNumber:O.registrationNumber,classId:O.classId,academicYear:O.academicYear,term:O.term,feesRequired:O.feesRequired,_id:O.id}),j(""),p({mode:"edit"})},et=O=>{const se=wo(O.classId,t.schoolType);m({newClass:se||"",newAcademicYear:(parseInt(O.academicYear)+1).toString(),newFeesRequired:O.feesRequired.toString()}),j(""),P(O)},ze=()=>{R(""),le((new Date().getFullYear()+1).toString()),Q(""),$([]),j(""),I(!0)},U=async()=>{if(!v.name.trim())return j("Full name is required.");if(!v.classId)return j("Please select a class.");if(!v.feesRequired||Number(v.feesRequired)<=0)return j("Fees required must be positive.");if(V(!0),j(""),d.mode==="add"){const O={name:v.name.trim(),registrationNumber:v.registrationNumber.trim(),classId:v.classId,academicYear:v.academicYear,term:v.term,feesRequired:Number(v.feesRequired),status:"active"},se=await rP(e,O);V(!1),se.success?(A({msg:"Student added.",type:"success"}),p(null),n()):j(se.error||"Failed to add student.")}else{const O=F.find(He=>He.id===v._id),se=O&&O.term!==v.term,G={name:v.name.trim(),registrationNumber:v.registrationNumber.trim(),classId:v.classId,academicYear:v.academicYear,term:v.term,feesRequired:Number(v.feesRequired),...se&&{feesPaid:0}},ve=await sP(e,v._id,G);V(!1),ve.success?(A({msg:se?"Student updated. Fees paid reset to 0 for new term.":"Student updated.",type:"success"}),p(null),n()):j(ve.error||"Failed to update student.")}},q=async()=>{if(!x.newClass)return j("Please select the new class.");if(!x.newAcademicYear)return j("Please enter the academic year.");if(!x.newFeesRequired||Number(x.newFeesRequired)<=0)return j("Fees required must be positive.");V(!0),j("");const O=await aP(e,L.id,x.newClass,x.newAcademicYear,Number(x.newFeesRequired));V(!1),O.success?(A({msg:`${L.name} promoted to ${x.newClass} for ${x.newAcademicYear}!`,type:"success"}),P(null),n()):j(O.error||"Failed to promote student.")},N=async O=>{V(!0);const se=await cP(e,O.id);V(!1),se.success?(A({msg:`${O.name} marked as completed/graduated!`,type:"success"}),P(null),n()):A({msg:se.error||"Failed to mark as completed.",type:"error"})},X=async()=>{if(!k)return j("Please select a class to promote.");if(ae.length===0)return j("Please select students to promote.");if(!T)return j("Please enter the academic year.");if(!fe||Number(fe)<=0)return j("Fees required must be positive.");const O=wo(k,t.schoolType);if(!O)return j("Students in this class cannot be promoted further.");V(!0),j("");const se={},G={};ae.forEach(He=>{se[He]=O,G[He]=Number(fe)});const ve=await lP(e,ae,se,T,G);V(!1),ve.success?(A({msg:`${ve.promotedCount} student(s) promoted to ${O} for ${T}!`,type:"success"}),I(!1),n()):j(ve.error||"Failed to promote students.")},Ee=O=>{$(se=>se.includes(O)?se.filter(G=>G!==O):[...se,O])},kt=()=>{ae.length===ge.length?$([]):$(ge.map(O=>O.id))},Lt=async()=>{V(!0);const O=await iP(e,y);V(!1),O.success?(g(null),A({msg:"Student deleted.",type:"success"}),n()):A({msg:O.error||"Failed to delete student.",type:"error"})},tn=O=>je(O),Ct=({children:O,right:se})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:se?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:O}),ht=({children:O,style:se={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...se},children:O});return o.jsxs("div",{children:[o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:310},children:[o.jsx(ca,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ye,{style:{paddingLeft:36},placeholder:"Search name or reg. number",value:r,onChange:O=>s(O.target.value)})]}),o.jsx(ut,{value:i,onChange:O=>a(O.target.value),options:[{value:"All",label:"All Classes"},...K.map(O=>({value:O,label:O}))],width:145}),o.jsx(ut,{value:c,onChange:O=>u(O.target.value),options:[{value:"All",label:"All Status"},{value:"Paid",label:"Paid"},{value:"Unpaid",label:"Unpaid"}],width:135}),o.jsxs(re,{variant:"secondary",onClick:ze,style:{gap:6},children:[o.jsx(Us,{size:15})," Promote Class"]}),o.jsxs(re,{variant:"primary",onClick:Re,children:[o.jsx(ru,{size:15})," Add Student"]})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(Ct,{children:"Student"}),o.jsx(Ct,{children:"Class"}),o.jsx(Ct,{children:"Term / Year"}),o.jsx(Ct,{right:!0,children:"Required"}),o.jsx(Ct,{right:!0,children:"Paid"}),o.jsx(Ct,{right:!0,children:"Balance"}),o.jsx(Ct,{children:"Status"}),o.jsx(Ct,{})]})}),o.jsx("tbody",{children:ce.map(O=>{const se=(O.feesRequired||0)-(O.feesPaid||0),G=se<=0;return gl(O.classId,t.schoolType),o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsxs(ht,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13.5},children:O.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1,fontFamily:"var(--mono)"},children:O.registrationNumber})]}),o.jsx(ht,{style:{fontWeight:500},children:O.classId}),o.jsxs(ht,{children:[O.term," ",O.academicYear]}),o.jsx(ht,{style:{textAlign:"right",fontWeight:700,color:"var(--s800)"},children:tn(O.feesRequired)}),o.jsx(ht,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)"},children:tn(O.feesPaid)}),o.jsx(ht,{style:{textAlign:"right",fontWeight:700,color:G?"var(--g700)":"var(--r500)"},children:tn(se)}),o.jsx(ht,{children:o.jsx(Ti,{type:G?"green":"red",children:G?"Fully Paid":"Unpaid"})}),o.jsx(ht,{children:o.jsxs("div",{style:{display:"flex",gap:5},children:[o.jsx(re,{variant:"ghost",style:{padding:"6px 9px"},onClick:()=>et(O),title:"Promote Student",children:o.jsx(Us,{size:13,color:"var(--g600)"})}),o.jsx(re,{variant:"ghost",style:{padding:"6px 9px"},onClick:()=>Ie(O),children:o.jsx(fE,{size:13})}),o.jsx(re,{variant:"danger",style:{padding:"6px 9px"},onClick:()=>g(O.id),children:o.jsx(ua,{size:13})})]})})]},O.id)})})]}),ce.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:F.length===0?"No students yet. Click Add Student to get started.":"No students match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:490,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:d.mode==="add"?"Add New Student":"Edit Student"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&p(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[_&&o.jsx(_n,{children:_}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Full Name *"}),o.jsx(ye,{value:v.name,onChange:O=>{S({...v,name:O.target.value}),j("")},disabled:C})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Registration Number (optional)"}),o.jsx(ye,{placeholder:"Leave blank if not used",value:v.registrationNumber,onChange:O=>{S({...v,registrationNumber:O.target.value}),j("")},disabled:C})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Class *"}),o.jsx(ut,{value:v.classId,onChange:O=>{S({...v,classId:O.target.value}),j("")},options:[{value:"",label:"Select class"},...K.map(O=>({value:O,label:O}))],disabled:C,placeholder:"Select class"})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Academic Year"}),o.jsx(ye,{value:v.academicYear,onChange:O=>S({...v,academicYear:O.target.value}),disabled:C})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Term"}),o.jsx(ut,{value:v.term,onChange:O=>S({...v,term:O.target.value}),options:di.map(O=>({value:O,label:O})),disabled:C}),(d==null?void 0:d.mode)==="edit"&&(()=>{const O=F.find(se=>se.id===v._id);return O&&O.term!==v.term?o.jsx("p",{style:{fontSize:11,color:"var(--a600)",marginTop:4,background:"var(--a50)",padding:"6px 10px",borderRadius:6,border:"1px solid var(--a200)"},children:"⚠️ Changing term will reset fees paid to 0"}):null})()]}),o.jsxs("div",{children:[o.jsx(te,{children:"Fees Required (UGX) *"}),o.jsx(ye,{type:"number",value:v.feesRequired,onChange:O=>{S({...v,feesRequired:O.target.value}),j("")},disabled:C})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:U,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Saving..."]}):d.mode==="add"?"Add Student":"Save Changes"})]})]})}),L&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&P(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:460,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Us,{size:20,color:"var(--g600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Promote Student"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:L.name})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&P(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[_&&o.jsx(_n,{children:_}),o.jsxs("div",{style:{background:"var(--s50)",borderRadius:10,padding:14,marginBottom:18},children:[o.jsx("p",{style:{fontSize:11,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"Current Status"}),o.jsxs("div",{style:{display:"flex",gap:16},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Class"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:L.classId})]}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Year"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:L.academicYear})]}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Fees"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:tn(L.feesRequired)})]})]})]}),gl(L.classId,t.schoolType)?o.jsxs("div",{children:[o.jsxs(gn,{icon:_h,children:["This student is in the final class (",L.classId,"). They can be marked as completed/graduated."]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",marginTop:16},onClick:()=>N(L),disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Processing..."]}):o.jsxs(o.Fragment,{children:[o.jsx(_h,{size:16})," Mark as Completed"]})})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:18},children:[o.jsx("div",{style:{padding:"8px 16px",background:"var(--s100)",borderRadius:8},children:o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s700)"},children:L.classId})}),o.jsx(gs,{size:20,color:"var(--g600)"}),o.jsx("div",{style:{padding:"8px 16px",background:"var(--g100)",borderRadius:8},children:o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--g700)"},children:wo(L.classId,t.schoolType)})})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"New Class *"}),o.jsx(ut,{value:x.newClass,onChange:O=>m({...x,newClass:O.target.value}),options:[{value:"",label:"Select class"},...K.map(O=>({value:O,label:O}))],disabled:C,placeholder:"Select class"})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Academic Year *"}),o.jsx(ye,{value:x.newAcademicYear,onChange:O=>m({...x,newAcademicYear:O.target.value}),disabled:C})]})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Fees Required (UGX) *"}),o.jsx(ye,{type:"number",value:x.newFeesRequired,onChange:O=>m({...x,newFeesRequired:O.target.value}),disabled:C}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:4},children:"Fees paid will be reset to 0 for the new year."})]})]})]}),!gl(L.classId,t.schoolType)&&o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>P(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:q,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Promoting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Us,{size:15})," Promote Student"]})})]})]})}),E&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&I(!1),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:540,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Is,{size:20,color:"var(--g600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Bulk Promote Class"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Promote multiple students at once"})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&I(!1),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[_&&o.jsx(_n,{children:_}),o.jsx(gn,{icon:Us,children:"Select a class to promote. All selected students will be moved to the next class with new fees for the new academic year."}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Select Class to Promote *"}),o.jsx(ut,{value:k,onChange:O=>{R(O.target.value),$([]),j("")},options:[{value:"",label:"Select class"},...K.filter(O=>!gl(O,t.schoolType)).map(O=>{const se=F.filter(G=>G.classId===O&&G.status!=="completed").length;return{value:O,label:`${O} (${se} student${se!==1?"s":""})`}})],disabled:C,placeholder:"Select class"})]}),k&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:14,padding:"10px 14px",background:"var(--g50)",borderRadius:8},children:[o.jsx("span",{style:{fontSize:13,color:"var(--s600)"},children:"Promoting to:"}),o.jsx(Ti,{type:"green",children:wo(k,t.schoolType)})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"New Academic Year *"}),o.jsx(ye,{value:T,onChange:O=>le(O.target.value),disabled:C})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Fees Required (UGX) *"}),o.jsx(ye,{type:"number",value:fe,onChange:O=>Q(O.target.value),placeholder:"Same for all students",disabled:C})]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[o.jsxs(te,{style:{marginBottom:0},children:["Select Students (",ae.length," selected)"]}),o.jsx("button",{onClick:kt,style:{background:"none",border:"none",color:"var(--g600)",fontSize:12,fontWeight:600,cursor:"pointer"},disabled:C,children:ae.length===ge.length?"Deselect All":"Select All"})]}),o.jsx("div",{className:"student-select-list",style:{maxHeight:200,overflowY:"auto",border:"1px solid var(--s200)",borderRadius:10},children:ge.length===0?o.jsx("p",{style:{padding:20,textAlign:"center",color:"var(--s400)",fontSize:13},children:"No students in this class."}):ge.map(O=>o.jsxs("div",{onClick:()=>!C&&Ee(O.id),style:{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",borderBottom:"1px solid var(--s100)",cursor:C?"not-allowed":"pointer",background:ae.includes(O.id)?"var(--g50)":"transparent",transition:"background .15s"},children:[o.jsx("div",{style:{width:20,height:20,borderRadius:4,border:ae.includes(O.id)?"none":"2px solid var(--s300)",background:ae.includes(O.id)?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:ae.includes(O.id)&&o.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:o.jsx("path",{d:"M2 6L5 9L10 3",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)"},children:O.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s500)"},children:O.registrationNumber||"No reg. number"})]})]},O.id))})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>I(!1),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:X,disabled:C||!k||ae.length===0,children:C?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Promoting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(Us,{size:15})," Promote ",ae.length," Student",ae.length!==1?"s":""]})})]})]})}),y&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&g(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:410,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Delete Student"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&g(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsx("div",{style:{padding:"0 24px 22px"},children:o.jsx("p",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.6},children:"This student and all related records will be permanently deleted. This cannot be undone."})}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>g(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:Lt,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:14,className:"spin"})," Deleting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(ua,{size:14})," Delete"]})})]})]})}),b&&o.jsx(ks,{msg:b.msg,type:b.type,onClose:()=>A(null)})]})}function Mc({size:t=34,letter:e}){return o.jsx("div",{style:{width:t,height:t,background:"linear-gradient(135deg,var(--g200),var(--g300))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:t*.36,fontWeight:700,color:"var(--g800)",flexShrink:0},children:e})}function mP({school:t,schoolKey:e,refresh:n}){const[r,s]=z.useState(""),[i,a]=z.useState("All"),[c,u]=z.useState("All"),[d,p]=z.useState(null),[y,g]=z.useState(null),[b,A]=z.useState(null),[C,V]=z.useState([]),[v,S]=z.useState(!1),[_,j]=z.useState({amount:"",method:"Mobile Money",term:"Term 1",date:new Date().toISOString().split("T")[0]}),[L,P]=z.useState(""),x=t.students||[],m=t.payments||[],E=z.useMemo(()=>{if(!r.trim()||(d==null?void 0:d.mode)!=="payment")return[];const F=r.toLowerCase();return x.filter(K=>K.name.toLowerCase().includes(F)||(K.registrationNumber||"").toLowerCase().includes(F))},[r,x,d]);z.useMemo(()=>{V(E)},[E]);const I=z.useMemo(()=>m.reduce((F,K)=>F+(K.amount||0),0),[m]),k=z.useMemo(()=>{let F=[...m].sort((K,ce)=>new Date(ce.date)-new Date(K.date));return i!=="All"&&(F=F.filter(K=>K.method===i)),c!=="All"&&(F=F.filter(K=>K.term===c)),F},[m,i,c]),R=()=>{s(""),A(null),V([]),j({amount:"",method:"Mobile Money",term:"Term 1",date:new Date().toISOString().split("T")[0]}),P(""),p({mode:"payment"})},T=F=>{A(F),s(F.name),V([])},le=async()=>{if(!b)return P("Please select a student.");if(!_.amount||Number(_.amount)<=0)return P("Amount must be greater than zero.");const F=(b.feesRequired||0)-(b.feesPaid||0),K=Number(_.amount);if(K>F)return P(`Amount exceeds balance. Maximum you can record: ${je(F)}`);S(!0),P("");const ce=wE(),ge={receiptNumber:ce,studentId:b.id,studentName:b.name,amount:K,method:_.method,term:_.term,date:_.date},Re=(b.feesPaid||0)+K,Ie=await oP(e,ge,b.id,Re);S(!1),Ie.success?(g({msg:`Payment recorded. Receipt: ${ce}`,type:"success"}),p(null),n()):P(Ie.error||"Failed to record payment.")},fe=F=>je(F),Q=({children:F,right:K})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:K?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:F}),ae=({children:F,style:K={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...K},children:F}),$=F=>x.find(K=>K.id===F);return o.jsxs("div",{children:[o.jsx("div",{className:"ai",style:{background:"linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",borderRadius:"var(--rl)",padding:"24px",marginBottom:24,color:"#fff",boxShadow:"0 4px 20px rgba(22,163,74,.25)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,opacity:.9,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Total Collected"}),o.jsxs("p",{style:{fontSize:32,fontWeight:700},children:[fe(I)," UGX"]}),o.jsxs("p",{style:{fontSize:11.5,opacity:.85,marginTop:6},children:["From ",m.length," payment",m.length!==1?"s":""]})]}),o.jsx(lE,{size:48,style:{opacity:.3}})]})}),o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:310},children:[o.jsx(ca,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ye,{style:{paddingLeft:36},placeholder:"Search receipt or student",value:d?"":r,onChange:F=>!d&&s(F.target.value),disabled:d!==null})]}),o.jsx(ut,{value:i,onChange:F=>a(F.target.value),options:[{value:"All",label:"All Methods"},...da.map(F=>({value:F,label:F}))],disabled:d!==null,width:155}),o.jsx(ut,{value:c,onChange:F=>u(F.target.value),options:[{value:"All",label:"All Terms"},...di.map(F=>({value:F,label:F}))],disabled:d!==null,width:130}),o.jsxs(re,{variant:"primary",onClick:R,children:[o.jsx(ru,{size:15})," Record Payment"]})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(Q,{children:"Receipt"}),o.jsx(Q,{children:"Student"}),o.jsx(Q,{children:"Term"}),o.jsx(Q,{children:"Method"}),o.jsx(Q,{children:"Date"}),o.jsx(Q,{right:!0,children:"Amount"})]})}),o.jsx("tbody",{children:k.map(F=>{const K=$(F.studentId);return o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsx(ae,{children:o.jsx("span",{style:{fontFamily:"var(--mono)",fontWeight:600,color:"var(--s800)",fontSize:12},children:F.receiptNumber})}),o.jsxs(ae,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:F.studentName}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:(K==null?void 0:K.classId)||"—"})]}),o.jsx(ae,{children:F.term}),o.jsx(ae,{children:o.jsx(Ti,{type:"gray",children:F.method})}),o.jsx(ae,{children:F.date}),o.jsx(ae,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)",fontSize:13.5},children:fe(F.amount)})]},F.id)})})]}),k.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:m.length===0?"No payments yet. Click Record Payment to get started.":"No payments match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!v&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:520,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:F=>F.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Record Payment"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!v&&p(null),disabled:v,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[L&&o.jsx(_n,{children:L}),o.jsxs("div",{style:{marginBottom:18},children:[o.jsx(te,{children:"Select Student *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ca,{size:14,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ye,{style:{paddingLeft:36},placeholder:"Search by name or reg. number",value:r,onChange:F=>{s(F.target.value),A(null),P("")},autoComplete:"off",disabled:v})]}),C.length>0&&o.jsx("div",{className:"autocomplete-dropdown",style:{position:"absolute",top:"100%",left:0,right:0,background:"#fff",border:"1.5px solid var(--s200)",borderTop:"none",borderBottomLeftRadius:9,borderBottomRightRadius:9,maxHeight:240,overflowY:"auto",zIndex:10},children:C.map(F=>{const K=(F.feesRequired||0)-(F.feesPaid||0);return o.jsxs("div",{onClick:()=>T(F),style:{padding:"11px 14px",borderBottom:"1px solid var(--s100)",cursor:"pointer",transition:"background .15s",background:(b==null?void 0:b.id)===F.id?"var(--s50)":"transparent"},onMouseEnter:ce=>ce.currentTarget.style.background="var(--s50)",onMouseLeave:ce=>ce.currentTarget.style.background=(b==null?void 0:b.id)===F.id?"var(--s50)":"transparent",children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:F.name}),o.jsxs("p",{style:{fontSize:11,color:"var(--s400)",marginTop:2,fontFamily:"var(--mono)"},children:["Reg: ",F.registrationNumber||"N/A"," • Class: ",F.classId," • Balance: ",fe(K)]})]},F.id)})})]})]}),b&&o.jsxs("div",{style:{background:"var(--g50)",border:"1.5px solid var(--g200)",borderRadius:10,padding:14,marginBottom:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[o.jsx(Mc,{letter:b.name.charAt(0),size:36}),o.jsxs("div",{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13.5},children:b.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s500)",marginTop:2},children:b.classId})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Required"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:fe(b.feesRequired||0)})]}),o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Paid"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--g700)"},children:fe(b.feesPaid||0)})]}),o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Balance"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--r500)"},children:fe((b.feesRequired||0)-(b.feesPaid||0))})]})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Amount (UGX) *"}),o.jsx(ye,{type:"number",placeholder:"0",value:_.amount,onChange:F=>{j({..._,amount:F.target.value}),P("")},disabled:v})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Payment Method *"}),o.jsx(ut,{value:_.method,onChange:F=>j({..._,method:F.target.value}),options:da.map(F=>({value:F,label:F})),disabled:v})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Term *"}),o.jsx(ut,{value:_.term,onChange:F=>j({..._,term:F.target.value}),options:di.map(F=>({value:F,label:F})),disabled:v})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Date *"}),o.jsx(ye,{type:"date",value:_.date,onChange:F=>j({..._,date:F.target.value}),disabled:v})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:v,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:le,disabled:v,children:v?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Recording..."]}):"Record Payment"})]})]})}),y&&o.jsx(ks,{msg:y.msg,type:y.type,onClose:()=>g(null)})]})}function gP({school:t}){var U,q;const[e,n]=z.useState("overview"),[r,s]=z.useState("All"),[i,a]=z.useState("All"),[c,u]=z.useState("All"),[d,p]=z.useState("All"),[y,g]=z.useState(""),[b,A]=z.useState(!1),C=t.students||[],V=t.payments||[],v=Wf(t.schoolType),S=((U=t.settings)==null?void 0:U.name)||t.displayName||"School",_=((q=t.settings)==null?void 0:q.currency)||"UGX",j=z.useMemo(()=>C.filter(N=>N.status!=="completed"),[C]),L=z.useMemo(()=>{if(!y.trim())return j;const N=y.toLowerCase();return j.filter(X=>X.name.toLowerCase().includes(N)||(X.registrationNumber||"").toLowerCase().includes(N)||X.classId.toLowerCase().includes(N))},[j,y]),P=z.useMemo(()=>d==="All"?null:C.find(N=>N.id===d),[C,d]),x=z.useMemo(()=>["All",...[...new Set(C.map(X=>X.academicYear||"2026"))].sort()],[C]),m=z.useMemo(()=>{let N=[...C].filter(X=>X.status!=="completed");return r!=="All"&&(N=N.filter(X=>X.academicYear===r)),i!=="All"&&(N=N.filter(X=>X.term===i)),c!=="All"&&(N=N.filter(X=>X.classId===c)),d!=="All"&&(N=N.filter(X=>X.id===d)),N},[C,r,i,c,d]),E=z.useMemo(()=>{const N=new Set(m.map(Ee=>Ee.id));let X=V.filter(Ee=>N.has(Ee.studentId));return i!=="All"&&(X=X.filter(Ee=>Ee.term===i)),X},[V,m,i]),I=m.reduce((N,X)=>N+(X.feesPaid||0),0),k=m.reduce((N,X)=>N+(X.feesRequired||0),0),R=k-I,T=k>0?(I/k*100).toFixed(1):0,le=m.filter(N=>(N.feesPaid||0)>=(N.feesRequired||0)).length,fe=m.length-le,Q=z.useMemo(()=>{const N={};return di.forEach(X=>{N[X]=m.filter(Ee=>Ee.term===X).reduce((Ee,kt)=>Ee+(kt.feesPaid||0),0)}),Object.entries(N).filter(([,X])=>X>0).map(([X,Ee])=>({term:X,total:Ee}))},[m]),ae=Math.max(...Q.map(N=>N.total),1),$=[{id:"overview",label:"Overview",icon:bi,desc:"General school fees overview"},{id:"student",label:"Student Report",icon:vE,desc:"Individual student fee history"},{id:"class",label:"Class Report",icon:I1,desc:"Fees by class"},{id:"term",label:"Term Report",icon:iE,desc:"Fees by term"},{id:"year",label:"Annual Report",icon:_h,desc:"Full year summary"}],F=()=>{switch(e){case"student":return P?`Student Report: ${P.name}`:"Student Report";case"class":return c!=="All"?`Class Report: ${c}`:"Class Report";case"term":return i!=="All"?`Term Report: ${i} ${r!=="All"?r:""}`:"Term Report";case"year":return r!=="All"?`Annual Report: ${r}`:"Annual Report";default:return"School Fees Overview"}},K=()=>{const N=[];return r!=="All"&&N.push(`Year: ${r}`),i!=="All"&&N.push(`Term: ${i}`),c!=="All"&&N.push(`Class: ${c}`),P&&N.push(`Student: ${P.name}`),N.length>0?N.join(" | "):"All Records"},ce=[{label:"Total Students",value:m.length,icon:Is,bg:"var(--b50)",clr:"var(--b500)"},{label:"Collected",value:Sh(I),icon:Bf,bg:"var(--g50)",clr:"var(--g700)"},{label:"Outstanding",value:Sh(R),icon:R1,bg:"var(--a50)",clr:"var(--a500)"},{label:"Collection Rate",value:T+"%",icon:bi,bg:"var(--g50)",clr:"var(--g600)"}],ge=N=>{p(N),g(""),A(!1)},Re=()=>{p("All"),g("")},Ie=N=>{n(N),g(""),A(!1),N==="student"?(u("All"),a("All"),s("All")):N==="class"?(p("All"),a("All")):N==="term"?(p("All"),u("All")):N==="year"?(p("All"),a("All"),u("All")):p("All")},et=()=>{var Bn,$i,Fa,cr,Hi;const N=((Bn=t.settings)==null?void 0:Bn.email)||"",X=(($i=t.settings)==null?void 0:$i.phone)||"",Ee=((Fa=t.settings)==null?void 0:Fa.address)||"",kt=((cr=t.settings)==null?void 0:cr.district)||"",Lt=((Hi=t.settings)==null?void 0:Hi.country)||"",tn=t.schoolType||"School",Ct=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}),ht=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}),O=F(),se=K(),G=P?V.filter(pe=>pe.studentId===P.id).sort((pe,Qe)=>new Date(Qe.createdAt||Qe.date)-new Date(pe.createdAt||pe.date)):[],ve=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${O} - ${S}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; color: #1e293b; line-height: 1.5; background: #fff; }
    .page { max-width: 800px; margin: 0 auto; padding: 40px; }
    .header { background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; padding: 30px; border-radius: 12px; margin-bottom: 30px; }
    .header-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; }
    .school-name { font-size: 28px; font-weight: 700; margin-bottom: 4px; }
    .school-type { font-size: 14px; opacity: 0.9; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; display: inline-block; }
    .report-title { font-size: 13px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.9; text-align: right; }
    .report-subtitle { font-size: 18px; font-weight: 600; text-align: right; margin-top: 4px; }
    .report-date { font-size: 12px; opacity: 0.8; text-align: right; margin-top: 8px; }
    .school-details { display: flex; gap: 24px; flex-wrap: wrap; font-size: 13px; opacity: 0.95; }
    .school-details span { display: flex; align-items: center; gap: 6px; }
    .filter-badge { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; padding: 10px 16px; border-radius: 8px; font-size: 13px; margin-bottom: 24px; }
    .filter-badge strong { color: #14532d; }
    .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 30px; }
    .stat-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 16px; text-align: center; }
    .stat-value { font-size: 24px; font-weight: 700; color: #059669; margin-bottom: 4px; }
    .stat-label { font-size: 12px; color: #64748b; text-transform: uppercase; letter-spacing: 0.5px; }
    .section { margin-bottom: 30px; }
    .section-title { font-size: 16px; font-weight: 700; color: #0f172a; padding-bottom: 10px; border-bottom: 2px solid #059669; margin-bottom: 16px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { background: #f1f5f9; color: #475569; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; font-size: 10px; padding: 12px 10px; text-align: left; border-bottom: 2px solid #e2e8f0; }
    th.right { text-align: right; }
    th.center { text-align: center; }
    td { padding: 10px; border-bottom: 1px solid #f1f5f9; color: #334155; }
    td.right { text-align: right; }
    td.center { text-align: center; }
    tr:nth-child(even) { background: #fafafa; }
    .amount-positive { color: #059669; font-weight: 600; }
    .amount-negative { color: #dc2626; font-weight: 600; }
    .status-badge { display: inline-block; padding: 4px 10px; border-radius: 12px; font-size: 10px; font-weight: 600; text-transform: uppercase; }
    .status-paid { background: #dcfce7; color: #166534; }
    .status-unpaid { background: #fee2e2; color: #991b1b; }
    .summary-box { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 20px; }
    .summary-item { text-align: center; }
    .summary-value { font-size: 20px; font-weight: 700; color: #0f172a; }
    .summary-label { font-size: 11px; color: #64748b; margin-top: 4px; }
    .student-profile { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; margin-bottom: 24px; }
    .student-name { font-size: 22px; font-weight: 700; color: #0f172a; margin-bottom: 8px; }
    .student-details { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 16px; }
    .student-detail { text-align: center; padding: 12px; background: white; border-radius: 8px; }
    .student-detail-value { font-size: 16px; font-weight: 700; color: #059669; }
    .student-detail-label { font-size: 10px; color: #64748b; text-transform: uppercase; margin-top: 4px; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #94a3b8; font-size: 11px; }
    .footer-brand { font-weight: 600; color: #059669; }
    @media print {
      body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .page { padding: 20px; }
      .header { background: #059669 !important; -webkit-print-color-adjust: exact; }
    }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div class="header-top">
        <div>
          <div class="school-name">${S}</div>
          <div class="school-type">${tn}</div>
        </div>
        <div>
          <div class="report-title">📊 ${e==="overview"?"School Fees Report":e.charAt(0).toUpperCase()+e.slice(1)+" Report"}</div>
          <div class="report-subtitle">${O}</div>
          <div class="report-date">${Ct}<br/>${ht}</div>
        </div>
      </div>
      <div class="school-details">
        ${N?`<span>✉️ ${N}</span>`:""}
        ${X?`<span>📞 ${X}</span>`:""}
        ${Ee||kt||Lt?`<span>📍 ${[Ee,kt,Lt].filter(Boolean).join(", ")}</span>`:""}
      </div>
    </div>

    <div class="filter-badge">
      <strong>Report Filters:</strong> ${se}
    </div>

    ${e==="student"&&P?`
    <div class="student-profile">
      <div class="student-name">👤 ${P.name}</div>
      <div style="color: #64748b; font-size: 13px;">
        ${P.registrationNumber?`Reg: ${P.registrationNumber} • `:""}
        ${P.classId} • ${P.term} ${P.academicYear}
      </div>
      <div class="student-details">
        <div class="student-detail">
          <div class="student-detail-value">${je(P.feesRequired)}</div>
          <div class="student-detail-label">Fees Required (${_})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: #059669;">${je(P.feesPaid)}</div>
          <div class="student-detail-label">Amount Paid (${_})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: ${P.feesRequired-P.feesPaid<=0?"#059669":"#dc2626"};">
            ${je((P.feesRequired||0)-(P.feesPaid||0))}
          </div>
          <div class="student-detail-label">Balance (${_})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value">${P.feesRequired>0?(P.feesPaid/P.feesRequired*100).toFixed(0):0}%</div>
          <div class="student-detail-label">Payment Progress</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">💳 Payment History</div>
      ${G.length>0?`
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Term</th>
            <th>Method</th>
            <th class="right">Amount (${_})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${G.map(pe=>`
            <tr>
              <td>${new Date(pe.createdAt||pe.date).toLocaleDateString()}</td>
              <td>${pe.term}</td>
              <td>${pe.method}</td>
              <td class="right amount-positive">${je(pe.amount)}</td>
              <td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:10px;">${pe.receiptNumber}</code></td>
            </tr>
          `).join("")}
        </tbody>
        <tfoot>
          <tr style="background: #f0fdf4; font-weight: 600;">
            <td colspan="3" style="text-align: right; padding-right: 20px;">Total Paid:</td>
            <td class="right amount-positive">${je(G.reduce((pe,Qe)=>pe+Qe.amount,0))}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      `:'<p style="text-align:center;color:#94a3b8;padding:20px;">No payment history found for this student.</p>'}
    </div>
    `:`
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-value">${m.length}</div>
        <div class="stat-label">Total Students</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${je(I)}</div>
        <div class="stat-label">Collected (${_})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${je(R)}</div>
        <div class="stat-label">Outstanding (${_})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${T}%</div>
        <div class="stat-label">Collection Rate</div>
      </div>
    </div>

    ${Q.length>0?`
    <div class="section">
      <div class="section-title">💰 Payments by Term</div>
      <div class="summary-box">
        ${Q.map(pe=>`
          <div class="summary-item">
            <div class="summary-value">${je(pe.total)}</div>
            <div class="summary-label">${pe.term}</div>
          </div>
        `).join("")}
      </div>
    </div>
    `:""}

    <div class="section">
      <div class="section-title">📈 Payment Status Summary</div>
      <div class="summary-box">
        <div class="summary-item">
          <div class="summary-value" style="color: #059669;">${le}</div>
          <div class="summary-label">Fully Paid Students</div>
        </div>
        <div class="summary-item">
          <div class="summary-value" style="color: #dc2626;">${fe}</div>
          <div class="summary-label">Outstanding Students</div>
        </div>
        <div class="summary-item">
          <div class="summary-value">${m.length>0?(le/m.length*100).toFixed(0):0}%</div>
          <div class="summary-label">Payment Completion</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">👥 Student Fee Summary</div>
      ${m.length>0?`
      <table>
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Class</th>
            <th>Term</th>
            <th class="right">Required (${_})</th>
            <th class="right">Paid (${_})</th>
            <th class="right">Balance (${_})</th>
            <th class="center">Status</th>
          </tr>
        </thead>
        <tbody>
          ${m.map(pe=>{const Qe=(pe.feesRequired||0)-(pe.feesPaid||0),ss=Qe<=0;return`
              <tr>
                <td><strong>${pe.name}</strong>${pe.registrationNumber?`<br/><small style="color:#94a3b8;">${pe.registrationNumber}</small>`:""}</td>
                <td>${pe.classId}</td>
                <td>${pe.term} ${pe.academicYear}</td>
                <td class="right">${je(pe.feesRequired)}</td>
                <td class="right amount-positive">${je(pe.feesPaid)}</td>
                <td class="right ${ss?"amount-positive":"amount-negative"}">${je(Qe)}</td>
                <td class="center"><span class="status-badge ${ss?"status-paid":"status-unpaid"}">${ss?"Paid":"Unpaid"}</span></td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
      `:'<p style="text-align:center;color:#94a3b8;padding:20px;">No students found.</p>'}
    </div>

    <div class="section">
      <div class="section-title">📋 Recent Payment History</div>
      ${E.length>0?`
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Class</th>
            <th>Method</th>
            <th class="right">Amount (${_})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${[...E].sort((pe,Qe)=>new Date(Qe.createdAt)-new Date(pe.createdAt)).slice(0,30).map(pe=>{const Qe=C.find(ss=>ss.id===pe.studentId);return`
                <tr>
                  <td>${new Date(pe.createdAt||pe.date).toLocaleDateString()}</td>
                  <td>${(Qe==null?void 0:Qe.name)||pe.studentName||"Unknown"}</td>
                  <td>${(Qe==null?void 0:Qe.classId)||"-"}</td>
                  <td>${pe.method}</td>
                  <td class="right amount-positive">${je(pe.amount)}</td>
                  <td><code style="background:#f1f5f9;padding:2px 6px;border-radius:4px;font-size:10px;">${pe.receiptNumber}</code></td>
                </tr>
              `}).join("")}
        </tbody>
      </table>
      ${E.length>30?`<p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:10px;">Showing 30 of ${E.length} payments</p>`:""}
      `:'<p style="text-align:center;color:#94a3b8;padding:20px;">No payment history found.</p>'}
    </div>
    `}

    <div class="footer">
      <p>Generated by <span class="footer-brand">myFeesTracker</span> • ${Ct} at ${ht}</p>
      <p style="margin-top:4px;">© ${new Date().getFullYear()} Geowise Media. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
    `.trim(),He=window.open("","_blank");He&&(He.document.write(ve),He.document.close(),setTimeout(()=>He.print(),500))},ze={width:"100%",padding:"9px 12px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",cursor:"pointer",marginTop:6};return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[o.jsxs("div",{className:"ai ai-0",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Report Type"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:12},children:$.map(N=>{const X=e===N.id;return o.jsxs("button",{onClick:()=>Ie(N.id),style:{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"16px 12px",borderRadius:12,border:X?"2px solid var(--g500)":"1.5px solid var(--s200)",background:X?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx(N.icon,{size:22,color:X?"var(--g600)":"var(--s400)"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:X?"var(--g700)":"var(--s600)"},children:N.label}),o.jsx("span",{style:{fontSize:10,color:"var(--s400)",textAlign:"center"},children:N.desc})]},N.id)})})]}),o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",overflow:"visible",position:"relative",zIndex:100},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Filters"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14},children:[e==="student"&&o.jsxs("div",{style:{position:"relative",gridColumn:"span 2",zIndex:200},children:[o.jsx(te,{children:"Search Student *"}),P?o.jsxs("div",{style:{...ze,display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--g50)",borderColor:"var(--g300)"},children:[o.jsxs("div",{children:[o.jsx("span",{style:{fontWeight:600,color:"var(--s800)"},children:P.name}),o.jsxs("span",{style:{marginLeft:8,fontSize:12,color:"var(--s500)"},children:["(",P.classId,")"]})]}),o.jsx("button",{onClick:Re,style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2,display:"flex",alignItems:"center"},children:o.jsx(Pt,{size:16})})]}):o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ca,{size:16,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)",marginTop:3}}),o.jsx("input",{type:"text",placeholder:"Type to search students...",value:y,onChange:N=>{g(N.target.value),A(!0)},onFocus:()=>A(!0),style:{...ze,paddingLeft:38}}),b&&o.jsx("div",{className:"autocomplete-dropdown",style:{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,background:"#fff",border:"1.5px solid var(--s200)",borderRadius:9,maxHeight:320,overflowY:"auto",zIndex:9999,boxShadow:"0 10px 40px rgba(0,0,0,0.2)"},children:L.length>0?L.map(N=>o.jsxs("div",{onClick:()=>ge(N.id),style:{padding:"12px 14px",cursor:"pointer",borderBottom:"1px solid var(--s100)",transition:"background .15s",display:"flex",alignItems:"center",justifyContent:"space-between"},onMouseEnter:X=>X.currentTarget.style.background="var(--g50)",onMouseLeave:X=>X.currentTarget.style.background="transparent",children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s800)",fontSize:13},children:N.name}),o.jsxs("p",{style:{fontSize:11,color:"var(--s500)",marginTop:2},children:[N.registrationNumber?`${N.registrationNumber} • `:"",N.classId," • ",N.term," ",N.academicYear]})]}),o.jsx("span",{style:{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:6,background:"var(--g100)",color:"var(--g700)"},children:N.classId})]},N.id)):o.jsx("div",{style:{padding:"20px 14px",textAlign:"center",color:"var(--s400)",fontSize:13},children:y?`No students found matching "${y}"`:"Type to search students"})})]}),b&&!P&&o.jsx("div",{style:{position:"fixed",inset:0,zIndex:9998,background:"transparent"},onClick:()=>A(!1)})]}),(e!=="student"||P)&&o.jsxs("div",{children:[o.jsxs(te,{children:["Year ",e==="year"?"*":""]}),o.jsx(ut,{value:r,onChange:N=>s(N.target.value),options:e==="year"?x.filter(N=>N!=="All").map(N=>({value:N,label:N})):x.map(N=>({value:N,label:N})),style:{marginTop:6}})]}),e!=="student"&&e!=="year"&&o.jsxs("div",{children:[o.jsxs(te,{children:["Term ",e==="term"?"*":""]}),o.jsx(ut,{value:i,onChange:N=>a(N.target.value),options:e==="term"?di.map(N=>({value:N,label:N})):[{value:"All",label:"All"},...di.map(N=>({value:N,label:N}))],style:{marginTop:6}})]}),e!=="student"&&o.jsxs("div",{children:[o.jsxs(te,{children:["Class ",e==="class"?"*":""]}),o.jsx(ut,{value:c,onChange:N=>u(N.target.value),options:e==="class"?v.map(N=>({value:N,label:N})):[{value:"All",label:"All"},...v.map(N=>({value:N,label:N}))],style:{marginTop:6}})]}),o.jsx("div",{style:{display:"flex",alignItems:"flex-end"},children:o.jsxs(re,{variant:"primary",onClick:et,style:{width:"100%",justifyContent:"center"},disabled:e==="student"&&!P,children:[o.jsx(C1,{size:15})," Export PDF"]})})]})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16},children:ce.map((N,X)=>o.jsxs("div",{className:"ai ai-2",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",display:"flex",alignItems:"center",gap:14},children:[o.jsx("div",{style:{width:44,height:44,borderRadius:10,background:N.bg,display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(N.icon,{size:20,color:N.clr})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:11,color:"var(--s500)",fontWeight:500,marginBottom:2},children:N.label}),o.jsx("p",{style:{fontSize:18,fontWeight:700,color:"var(--s900)"},children:N.value})]})]},X))}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20},children:[o.jsxs("div",{className:"ai ai-3",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:18,color:"var(--s800)"},children:"Payments by Term"}),Q.length>0?o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Q.map(N=>o.jsxs("div",{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[o.jsx("span",{style:{fontSize:12,fontWeight:500,color:"var(--s600)"},children:N.term}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"var(--s800)"},children:je(N.total)})]}),o.jsx("div",{style:{height:8,background:"var(--s100)",borderRadius:4,overflow:"hidden"},children:o.jsx("div",{style:{height:"100%",background:"var(--g600)",width:`${N.total/ae*100}%`,transition:"width 0.3s"}})})]},N.term))}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"20px 0"},children:"No data available"})]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:18,color:"var(--s800)"},children:"Payment Status"}),m.length>0?o.jsxs("div",{style:{display:"flex",gap:24},children:[o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},children:[o.jsxs("svg",{width:"140",height:"140",viewBox:"0 0 140 140",style:{marginBottom:16},children:[o.jsx("circle",{cx:"70",cy:"70",r:"60",fill:"none",stroke:"var(--s100)",strokeWidth:"20"}),o.jsx("circle",{cx:"70",cy:"70",r:"60",fill:"none",stroke:"var(--g600)",strokeWidth:"20",strokeDasharray:`${le/m.length*376.99} 376.99`,strokeLinecap:"round"}),o.jsx("text",{x:"70",y:"75",textAnchor:"middle",fontSize:"24",fontWeight:"700",fill:"var(--s800)",children:le})]}),o.jsx("p",{style:{fontSize:12,color:"var(--s600)",textAlign:"center"},children:"Fully Paid"})]}),o.jsxs("div",{style:{flex:1},children:[o.jsxs("div",{style:{marginBottom:14},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[o.jsx("div",{style:{width:12,height:12,background:"var(--g600)",borderRadius:2}}),o.jsx("span",{style:{fontSize:12,color:"var(--s600)"},children:"Paid"})]}),o.jsxs("p",{style:{fontSize:14,fontWeight:600,color:"var(--s800)"},children:[le," (",(le/m.length*100).toFixed(0),"%)"]})]}),o.jsxs("div",{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[o.jsx("div",{style:{width:12,height:12,background:"var(--r500)",borderRadius:2}}),o.jsx("span",{style:{fontSize:12,color:"var(--s600)"},children:"Outstanding"})]}),o.jsxs("p",{style:{fontSize:14,fontWeight:600,color:"var(--s800)"},children:[fe," (",(fe/m.length*100).toFixed(0),"%)"]})]})]})]}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"40px 0"},children:"No data available"})]})]}),o.jsxs("div",{className:"ai ai-5",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Student Fee Summary"}),m.length>0?o.jsx("div",{style:{overflowX:"auto"},children:o.jsxs("table",{style:{width:"100%",fontSize:13,borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{style:{borderBottom:"1.5px solid var(--s100)"},children:[o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Name"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Class"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Term"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Required"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Paid"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Balance"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"center",fontWeight:600,color:"var(--s600)"},children:"Status"})]})}),o.jsx("tbody",{children:m.map(N=>{const X=(N.feesRequired||0)-(N.feesPaid||0),Ee=X<=0;return o.jsxs("tr",{style:{borderBottom:"1px solid var(--s50)"},children:[o.jsx("td",{style:{padding:"10px 12px",color:"var(--s800)"},children:N.name}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:N.classId}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:N.term}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--s800)",fontWeight:500},children:je(N.feesRequired)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--g700)",fontWeight:500},children:je(N.feesPaid)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:Ee?"var(--g600)":"var(--r500)",fontWeight:500},children:je(X)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"center"},children:o.jsx(Ti,{type:Ee?"green":"red",children:Ee?"Paid":"Outstanding"})})]},N.id)})})]})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:e==="student"&&!P?"Please search and select a student to view their report.":"No students match the selected filters."})]}),o.jsxs("div",{className:"ai ai-6",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Payment History"}),E.length>0?o.jsx("div",{style:{overflowX:"auto"},children:o.jsxs("table",{style:{width:"100%",fontSize:13,borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{style:{borderBottom:"1.5px solid var(--s100)"},children:[o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Date"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Student"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Term"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Method"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Amount"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Receipt"})]})}),o.jsx("tbody",{children:[...E].sort((N,X)=>new Date(X.createdAt)-new Date(N.createdAt)).map(N=>{const X=C.find(Ee=>Ee.id===N.studentId);return o.jsxs("tr",{style:{borderBottom:"1px solid var(--s50)"},children:[o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:new Date(N.createdAt||N.date).toLocaleDateString()}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s800)"},children:(X==null?void 0:X.name)||N.studentName||"Unknown"}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:N.term}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:N.method}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--g700)",fontWeight:500},children:je(N.amount)}),o.jsx("td",{style:{padding:"10px 12px",fontSize:12,color:"var(--s500)",fontFamily:"var(--mono)"},children:N.receiptNumber})]},N.id)})})]})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:"No payment history available."})]})]})}const yP=["UGX","KES","TZS","GHS","NGN","ZMW","USD","EUR"];function vP({school:t,schoolKey:e,refresh:n,onDeleteSchool:r}){var m,E,I,k,R,T,le,fe;const[s,i]=z.useState("school"),[a,c]=z.useState(null),[u,d]=z.useState(!1),[p,y]=z.useState(""),[g,b]=z.useState(!1),[A,C]=z.useState(!1),[V,v]=z.useState({name:((m=t.settings)==null?void 0:m.name)||t.displayName||"",schoolType:t.schoolType||((E=t.settings)==null?void 0:E.schoolType)||"Primary School, Secondary School",email:((I=t.settings)==null?void 0:I.email)||"",phone:((k=t.settings)==null?void 0:k.phone)||"",currency:((R=t.settings)==null?void 0:R.currency)||"UGX",address:((T=t.settings)==null?void 0:T.address)||"",district:((le=t.settings)==null?void 0:le.district)||"",country:((fe=t.settings)==null?void 0:fe.country)||""}),[S,_]=z.useState(""),j=(Q,ae)=>{v($=>({...$,[Q]:ae})),_("")},L=async()=>{if(!V.name.trim())return _("School name is required.");if(!V.email.trim())return _("Email is required.");if(!V.phone.trim())return _("Phone is required.");b(!0),_("");const Q={name:V.name.trim(),schoolType:V.schoolType,email:V.email.trim(),phone:V.phone.trim(),currency:V.currency,address:V.address.trim(),district:V.district.trim(),country:V.country.trim()},ae=await tP(e,Q);b(!1),ae.success?(c({msg:"Settings saved successfully.",type:"success"}),n()):_(ae.error||"Failed to save settings.")},P=async()=>{if(p.trim().toLowerCase()!==t.displayName.trim().toLowerCase()){_("School name does not match. Please try again.");return}C(!0),await r(e),C(!1)},x=t.admins||[];return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[o.jsx("div",{className:"ai ai-0",style:{display:"flex",gap:8,background:"#fff",padding:"12px 16px",borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",borderBottom:"1px solid var(--s100)"},children:[{id:"school",label:"School",icon:mc},{id:"admins",label:"Admins",icon:Is},{id:"danger",label:"Danger Zone",icon:gh}].map(Q=>{const ae=Q.icon,$=s===Q.id;return o.jsxs("button",{onClick:()=>i(Q.id),style:{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",borderRadius:9,fontSize:13,fontWeight:600,border:"none",background:$?"var(--s100)":"transparent",color:$?"var(--s800)":"var(--s600)",cursor:"pointer",transition:"all var(--tr)"},children:[o.jsx(ae,{size:16}),Q.label]},Q.id)})}),s==="school"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--s800)"},children:"School Information"}),S&&o.jsx(_n,{children:S}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:18,marginBottom:20},children:[o.jsxs("div",{children:[o.jsx(te,{children:"School Name"}),o.jsx(ye,{value:V.name,onChange:Q=>j("name",Q.target.value),placeholder:"Enter school name",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"School Type"}),o.jsx(ye,{value:V.schoolType,style:{marginTop:6,background:"var(--s50)",color:"var(--s500)"},disabled:!0,readOnly:!0}),o.jsx("p",{style:{fontSize:10,color:"var(--s400)",marginTop:4},children:"School type cannot be changed after creation."})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Email"}),o.jsx(ye,{type:"email",value:V.email,onChange:Q=>j("email",Q.target.value),placeholder:"Enter email",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Phone"}),o.jsx(ye,{type:"tel",value:V.phone,onChange:Q=>j("phone",Q.target.value),placeholder:"Enter phone number",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Currency"}),o.jsx(ut,{value:V.currency,onChange:Q=>j("currency",Q.target.value),options:yP.map(Q=>({value:Q,label:Q})),disabled:g,style:{marginTop:6}})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Address"}),o.jsx(ye,{value:V.address,onChange:Q=>j("address",Q.target.value),placeholder:"Enter address",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"District"}),o.jsx(ye,{value:V.district,onChange:Q=>j("district",Q.target.value),placeholder:"Enter district",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{style:{gridColumn:"1 / -1"},children:[o.jsx(te,{children:"Country"}),o.jsx(ye,{value:V.country,onChange:Q=>j("country",Q.target.value),placeholder:"Enter country",style:{marginTop:6},disabled:g})]})]}),o.jsx(re,{variant:"primary",onClick:L,style:{gap:8},disabled:g,children:g?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:16,className:"spin"})," Saving..."]}):o.jsxs(o.Fragment,{children:[o.jsx(pE,{size:16})," Save Settings"]})})]}),s==="admins"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--s800)"},children:"Admin Accounts"}),o.jsx(gn,{icon:A1,children:"Email addresses associated with this school cannot be changed. Each admin account is tied to a unique email for security purposes."}),x.length>0?o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:x.map((Q,ae)=>{var $;return o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:"var(--s50)",borderRadius:12,border:"1px solid var(--s100)"},children:[o.jsx(Mc,{size:40,letter:(($=Q.email)==null?void 0:$.charAt(0).toUpperCase())||"A"}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)"},children:Q.email}),o.jsxs("p",{style:{fontSize:12,color:"var(--s500)",marginTop:2},children:["Added ",new Date(Q.createdAt||Date.now()).toLocaleDateString()]})]}),o.jsx(Ti,{type:"green",children:"Active"})]},ae)})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:"No admin accounts registered yet."})]}),s==="danger"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--r500)"},children:"Danger Zone"}),o.jsx(_n,{children:"Deleting your school will permanently remove all students, payments, and data. This action cannot be undone."}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,padding:16,background:"var(--r50)",border:"1.5px solid var(--r100)",borderRadius:12,marginTop:16},children:[o.jsx("div",{style:{width:48,height:48,background:"var(--r100)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(ua,{size:22,color:"var(--r500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)",marginBottom:4},children:"Delete School"}),o.jsxs("p",{style:{fontSize:12,color:"var(--s600)"},children:["Remove ",t.displayName," and all associated data permanently."]})]}),o.jsx(re,{variant:"red",onClick:()=>d(!0),children:"Delete"})]})]}),u&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:()=>!A&&d(!1),children:o.jsxs("div",{className:"ai",onClick:Q=>Q.stopPropagation(),style:{background:"#fff",borderRadius:"var(--rxl)",padding:28,maxWidth:420,boxShadow:"var(--sh-xl)",display:"flex",flexDirection:"column",gap:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,color:"var(--s800)"},children:"Confirm Deletion"}),o.jsx("button",{onClick:()=>!A&&d(!1),disabled:A,style:{background:"var(--s100)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all .2s"},children:o.jsx(Pt,{size:18,color:"var(--s600)"})})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:12,background:"var(--r50)",border:"1px solid var(--r100)",borderRadius:9},children:[o.jsx(gh,{size:18,color:"var(--r500)",style:{flexShrink:0}}),o.jsxs("span",{style:{fontSize:12,color:"var(--r500)",lineHeight:1.4},children:["This will permanently delete ",o.jsx("strong",{children:t.displayName})," and all data. Type the school name to confirm."]})]}),S&&o.jsx(_n,{children:S}),o.jsxs("div",{children:[o.jsx(te,{children:"School Name"}),o.jsx(ye,{placeholder:"Type school name to confirm",value:p,onChange:Q=>{y(Q.target.value),_("")},style:{marginTop:6},disabled:A})]}),o.jsxs("div",{style:{display:"flex",gap:10},children:[o.jsx(re,{variant:"secondary",onClick:()=>d(!1),style:{flex:1,justifyContent:"center"},disabled:A,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:P,style:{flex:1,justifyContent:"center"},disabled:p.trim().toLowerCase()!==t.displayName.trim().toLowerCase()||A,children:A?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:14,className:"spin"})," Deleting..."]}):"Delete School"})]})]})}),a&&o.jsx(ks,{msg:a.msg,type:a.type,onClose:()=>c(null)})]})}const xP=[{id:"default-1",name:"Construction Fees",description:"Building and infrastructure development"},{id:"default-2",name:"School Trip",description:"Educational trips and excursions"},{id:"default-3",name:"Uniform Fees",description:"School uniforms and attire"},{id:"default-4",name:"Exam Fees",description:"Examination and assessment fees"},{id:"default-5",name:"Sports Fees",description:"Sports activities and equipment"},{id:"default-6",name:"Library Fees",description:"Library membership and resources"},{id:"default-7",name:"Computer Lab Fees",description:"Computer lab usage and maintenance"},{id:"default-8",name:"Development Fund",description:"General school development contributions"},{id:"default-9",name:"Graduation Fees",description:"Graduation ceremony expenses"},{id:"default-10",name:"Other",description:"Miscellaneous payments"}];function _P({school:t,schoolKey:e,refresh:n}){var ze;const[r,s]=z.useState(""),[i,a]=z.useState("All"),[c,u]=z.useState("All"),[d,p]=z.useState(null),[y,g]=z.useState(!1),[b,A]=z.useState(null),[C,V]=z.useState(null),[v,S]=z.useState(null),[_,j]=z.useState(!1),[L,P]=z.useState(""),[x,m]=z.useState({payerName:"",payerContact:"",categoryId:"",description:"",amount:"",method:"Cash",date:new Date().toISOString().split("T")[0],reference:""}),[E,I]=z.useState({name:"",description:""}),k=t.paymentCategories||[],R=[...xP,...k],T=t.otherPayments||[],le=z.useMemo(()=>T.reduce((U,q)=>U+(q.amount||0),0),[T]),fe=z.useMemo(()=>{let U=[...T].sort((q,N)=>new Date(N.createdAt)-new Date(q.createdAt));if(r.trim()){const q=r.toLowerCase();U=U.filter(N=>{var X,Ee,kt,Lt;return((X=N.payerName)==null?void 0:X.toLowerCase().includes(q))||((Ee=N.description)==null?void 0:Ee.toLowerCase().includes(q))||((kt=N.receiptNumber)==null?void 0:kt.toLowerCase().includes(q))||((Lt=N.reference)==null?void 0:Lt.toLowerCase().includes(q))})}return i!=="All"&&(U=U.filter(q=>q.categoryId===i)),c!=="All"&&(U=U.filter(q=>q.method===c)),U},[T,r,i,c]),Q=z.useMemo(()=>{const U={};return T.forEach(q=>{const N=R.find(Ee=>Ee.id===q.categoryId),X=(N==null?void 0:N.name)||"Unknown";U[X]=(U[X]||0)+(q.amount||0)}),Object.entries(U).map(([q,N])=>({name:q,total:N})).sort((q,N)=>N.total-q.total)},[T,R]),ae=()=>{const U="OP",q=Date.now().toString().slice(-8),N=Math.random().toString(36).substring(2,5).toUpperCase();return`${U}-${q}-${N}`},$=()=>{var U;m({payerName:"",payerContact:"",categoryId:((U=R[0])==null?void 0:U.id)||"",description:"",amount:"",method:"Cash",date:new Date().toISOString().split("T")[0],reference:""}),P(""),p({mode:"add"})},F=()=>{I({name:"",description:""}),P(""),g(!0)},K=async()=>{if(!x.payerName.trim())return P("Payer name is required.");if(!x.categoryId)return P("Please select a category.");if(!x.amount||Number(x.amount)<=0)return P("Amount must be greater than zero.");if(!x.date)return P("Please select a date.");j(!0),P("");const U=R.find(Ee=>Ee.id===x.categoryId),q=ae(),N={receiptNumber:q,payerName:x.payerName.trim(),payerContact:x.payerContact.trim(),categoryId:x.categoryId,categoryName:(U==null?void 0:U.name)||"Unknown",description:x.description.trim(),amount:Number(x.amount),method:x.method,date:x.date,reference:x.reference.trim()},X=await hP(e,N);j(!1),X.success?(S({msg:`Payment recorded. Receipt: ${q}`,type:"success"}),p(null),n()):P(X.error||"Failed to record payment.")},ce=async()=>{if(!E.name.trim())return P("Category name is required.");if(R.some(N=>N.name.toLowerCase()===E.name.trim().toLowerCase()))return P("A category with this name already exists.");j(!0),P("");const q=await dP(e,E);j(!1),q.success?(S({msg:`Category "${E.name}" added.`,type:"success"}),g(!1),n()):P(q.error||"Failed to add category.")},ge=async()=>{j(!0);const U=await fP(e,b.id);j(!1),U.success?(S({msg:"Payment deleted.",type:"success"}),A(null),n()):S({msg:U.error||"Failed to delete payment.",type:"error"})},Re=({children:U,right:q})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:q?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:U}),Ie=({children:U,style:q={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...q},children:U}),et=U=>({"Construction Fees":{bg:"var(--a50)",color:"var(--a600)"},"School Trip":{bg:"var(--b50)",color:"var(--b600)"},"Uniform Fees":{bg:"var(--g50)",color:"var(--g600)"},"Exam Fees":{bg:"#fef3c7",color:"#d97706"},"Sports Fees":{bg:"#fce7f3",color:"#db2777"},"Library Fees":{bg:"#e0e7ff",color:"#4f46e5"},"Computer Lab Fees":{bg:"#ccfbf1",color:"#0d9488"},"Development Fund":{bg:"#f3e8ff",color:"#9333ea"},"Graduation Fees":{bg:"#fef9c3",color:"#ca8a04"},Other:{bg:"var(--s100)",color:"var(--s600)"}})[U]||{bg:"var(--s100)",color:"var(--s600)"};return o.jsxs("div",{children:[o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:16,marginBottom:24},children:[o.jsx("div",{className:"ai",style:{background:"linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",borderRadius:"var(--rl)",padding:"24px",color:"#fff",boxShadow:"0 4px 20px rgba(22,163,74,.35)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:13,fontWeight:700,marginBottom:8,textTransform:"uppercase",letterSpacing:1,textShadow:"0 1px 2px rgba(0,0,0,0.2)"},children:"Total Other Payments"}),o.jsxs("p",{style:{fontSize:32,fontWeight:800,textShadow:"0 2px 4px rgba(0,0,0,0.15)"},children:[je(le)," ",o.jsx("span",{style:{fontSize:18,fontWeight:600},children:"UGX"})]}),o.jsxs("p",{style:{fontSize:12,fontWeight:600,marginTop:8,opacity:.95},children:["From ",T.length," transaction",T.length!==1?"s":""]})]}),o.jsx(Bf,{size:48,style:{opacity:.4}})]})}),o.jsx("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:"24px",boxShadow:"var(--sh-sm)",border:"1px solid var(--s100)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,color:"var(--s500)",marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Payment Categories"}),o.jsx("p",{style:{fontSize:28,fontWeight:700,color:"var(--s900)"},children:R.length}),o.jsxs("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:6},children:[k.length," custom categories"]})]}),o.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"var(--b50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(yE,{size:22,color:"var(--b500)"})})]})}),o.jsx("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:"24px",boxShadow:"var(--sh-sm)",border:"1px solid var(--s100)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,color:"var(--s500)",marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Top Category"}),o.jsx("p",{style:{fontSize:18,fontWeight:700,color:"var(--s900)"},children:((ze=Q[0])==null?void 0:ze.name)||"N/A"}),o.jsx("p",{style:{fontSize:13,color:"var(--g600)",fontWeight:600,marginTop:4},children:Q[0]?je(Q[0].total)+" UGX":"-"})]}),o.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(wh,{size:22,color:"var(--g600)"})})]})})]}),o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:280},children:[o.jsx(ca,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ye,{style:{paddingLeft:36},placeholder:"Search payments...",value:r,onChange:U=>s(U.target.value)})]}),o.jsx(ut,{value:i,onChange:U=>a(U.target.value),options:[{value:"All",label:"All Categories"},...R.map(U=>({value:U.id,label:U.name}))],width:170}),o.jsx(ut,{value:c,onChange:U=>u(U.target.value),options:[{value:"All",label:"All Methods"},...da.map(U=>({value:U,label:U}))],width:150}),o.jsxs(re,{variant:"secondary",onClick:F,style:{gap:6},children:[o.jsx(Vg,{size:15})," Add Category"]}),o.jsxs(re,{variant:"primary",onClick:$,children:[o.jsx(ru,{size:15})," Record Payment"]})]}),Q.length>0&&o.jsxs("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:20,marginBottom:20,boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,color:"var(--s800)",marginBottom:16},children:"Payments by Category"}),o.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:Q.map(U=>{const q=et(U.name);return o.jsxs("div",{style:{background:q.bg,padding:"10px 16px",borderRadius:10,display:"flex",alignItems:"center",gap:10},children:[o.jsx("span",{style:{fontSize:12,fontWeight:600,color:q.color},children:U.name}),o.jsx("span",{style:{fontSize:13,fontWeight:700,color:q.color},children:je(U.total)})]},U.name)})})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(Re,{children:"Receipt"}),o.jsx(Re,{children:"Payer"}),o.jsx(Re,{children:"Category"}),o.jsx(Re,{children:"Description"}),o.jsx(Re,{children:"Method"}),o.jsx(Re,{children:"Date"}),o.jsx(Re,{right:!0,children:"Amount"}),o.jsx(Re,{})]})}),o.jsx("tbody",{children:fe.map(U=>{const q=et(U.categoryName);return o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsx(Ie,{children:o.jsx("span",{style:{fontFamily:"var(--mono)",fontWeight:600,color:"var(--s800)",fontSize:11},children:U.receiptNumber})}),o.jsxs(Ie,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:U.payerName}),U.payerContact&&o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:U.payerContact})]}),o.jsx(Ie,{children:o.jsx("span",{style:{background:q.bg,color:q.color,padding:"4px 10px",borderRadius:6,fontSize:11,fontWeight:600},children:U.categoryName})}),o.jsx(Ie,{children:o.jsx("p",{style:{fontSize:12,color:"var(--s600)",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:U.description||"-"})}),o.jsx(Ie,{children:o.jsx(Ti,{type:"gray",children:U.method})}),o.jsx(Ie,{style:{fontSize:12},children:U.date}),o.jsx(Ie,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)",fontSize:13.5},children:je(U.amount)}),o.jsx(Ie,{children:o.jsx(re,{variant:"danger",style:{padding:"6px 9px"},onClick:()=>A(U),children:o.jsx(ua,{size:13})})})]},U.id)})})]}),fe.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:T.length===0?"No payments yet. Click Record Payment to get started.":"No payments match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!_&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:520,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:U=>U.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--a50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(wh,{size:20,color:"var(--a600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Record Other Payment"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Non-fees payment entry"})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!_&&p(null),disabled:_,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[L&&o.jsx(_n,{children:L}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Payer Name *"}),o.jsx(ye,{placeholder:"e.g. John Doe or Parent Name",value:x.payerName,onChange:U=>{m({...x,payerName:U.target.value}),P("")},disabled:_})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Contact (Optional)"}),o.jsx(ye,{placeholder:"Phone or email",value:x.payerContact,onChange:U=>m({...x,payerContact:U.target.value}),disabled:_})]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Payment Category *"}),o.jsx(ut,{value:x.categoryId,onChange:U=>{m({...x,categoryId:U.target.value}),P("")},options:[{value:"",label:"Select category"},...R.map(U=>({value:U.id,label:U.name}))],disabled:_,placeholder:"Select category"})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Description (Optional)"}),o.jsx(ye,{placeholder:"Additional details about this payment",value:x.description,onChange:U=>m({...x,description:U.target.value}),disabled:_})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Amount (UGX) *"}),o.jsx(ye,{type:"number",placeholder:"0",value:x.amount,onChange:U=>{m({...x,amount:U.target.value}),P("")},disabled:_})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Payment Method *"}),o.jsx(ut,{value:x.method,onChange:U=>m({...x,method:U.target.value}),options:da.map(U=>({value:U,label:U})),disabled:_})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Date *"}),o.jsx(ye,{type:"date",value:x.date,onChange:U=>m({...x,date:U.target.value}),disabled:_})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Reference (Optional)"}),o.jsx(ye,{placeholder:"Transaction ID, etc.",value:x.reference,onChange:U=>m({...x,reference:U.target.value}),disabled:_})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:_,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:K,disabled:_,children:_?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Recording..."]}):"Record Payment"})]})]})}),y&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!_&&g(!1),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:420,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:U=>U.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--b50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Vg,{size:20,color:"var(--b600)"})}),o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Add Payment Category"})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!_&&g(!1),disabled:_,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[L&&o.jsx(_n,{children:L}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Category Name *"}),o.jsx(ye,{placeholder:"e.g. PTA Contributions",value:E.name,onChange:U=>{I({...E,name:U.target.value}),P("")},disabled:_})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Description (Optional)"}),o.jsx(ye,{placeholder:"Brief description of this category",value:E.description,onChange:U=>I({...E,description:U.target.value}),disabled:_})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>g(!1),disabled:_,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:ce,disabled:_,children:_?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:15,className:"spin"})," Adding..."]}):"Add Category"})]})]})}),b&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!_&&A(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:410,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:U=>U.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Delete Payment"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!_&&A(null),disabled:_,children:o.jsx(Pt,{size:19})})]}),o.jsx("div",{style:{padding:"0 24px 22px"},children:o.jsxs("p",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.6},children:["Are you sure you want to delete the payment of ",o.jsxs("strong",{children:[je(b.amount)," UGX"]})," from ",o.jsx("strong",{children:b.payerName}),"? This cannot be undone."]})}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>A(null),disabled:_,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:ge,disabled:_,children:_?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:14,className:"spin"})," Deleting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(ua,{size:14})," Delete"]})})]})]})}),v&&o.jsx(ks,{msg:v.msg,type:v.type,onClose:()=>S(null)})]})}function zc({children:t,headerRight:e}){return o.jsxs("div",{className:"auth-shell",style:{width:"100%",minHeight:"100vh",background:"var(--s50)",display:"flex",flexDirection:"column",fontFamily:"var(--font)"},children:[o.jsx("style",{children:P1}),o.jsxs("div",{style:{padding:"0 24px",height:56,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--s100)",background:"#fff",flexShrink:0},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[o.jsx("div",{style:{width:32,height:32,borderRadius:9,overflow:"hidden",boxShadow:"0 2px 8px rgba(22,163,74,.15)"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:16,fontWeight:800,color:"var(--s900)",letterSpacing:"-.2px"},children:"myFeesTracker"})]}),e&&o.jsx("div",{children:e})]}),o.jsx("div",{style:{flex:"1 1 auto",display:"flex",alignItems:"center",justifyContent:"center",width:"100%",padding:"40px 16px"},children:t}),o.jsx("div",{style:{padding:"20px 24px",textAlign:"center",flexShrink:0,borderTop:"1px solid var(--s100)"},children:o.jsx("p",{style:{color:"var(--s400)",fontSize:12.5,fontWeight:500,margin:0},children:"© 2026 myFeesTracker by Geowise Media. All rights reserved."})})]})}const wP={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},SP={width:52,height:52,borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",overflow:"hidden"};function EP({onCreateSchool:t,onSignIn:e}){return o.jsx(zc,{children:o.jsxs("div",{className:"ai",style:wP,children:[o.jsxs("div",{style:{textAlign:"center",marginBottom:22},children:[o.jsx("div",{style:SP,children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:23,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"myFeesTracker"}),o.jsx("p",{style:{fontSize:13,color:"var(--s400)",marginTop:4},children:"What would you like to do?"})]}),o.jsxs(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"13px 0",fontSize:14.5,marginBottom:10},onClick:t,children:[o.jsx(ru,{size:17})," Create a New School"]}),o.jsxs(re,{variant:"secondary",style:{width:"100%",justifyContent:"center",padding:"13px 0",fontSize:14.5},onClick:e,children:[o.jsx(jn,{size:17})," Sign In to Existing School"]})]})})}const Fc=async t=>{if(!t)return!1;try{return await ex(t),t.emailVerified}catch(e){return console.error("Error checking email verification:",e),!1}},$o=async t=>{if(!t)return{success:!1,error:"No user provided"};try{return await lI(t),{success:!0}}catch(e){return console.error("Error sending verification email:",e),e.code==="auth/too-many-requests"?{success:!1,error:"Too many requests. Please wait a moment before trying again."}:{success:!1,error:e.message}}},d0=t=>{const e=[];return t.length<8&&e.push("At least 8 characters"),/[A-Z]/.test(t)||e.push("At least one uppercase letter"),/[a-z]/.test(t)||e.push("At least one lowercase letter"),/[0-9]/.test(t)||e.push("At least one number"),/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(t)||e.push("At least one symbol (!@#$%^&*...)"),{isValid:e.length===0,errors:e,strength:bP(t)}},bP=t=>{let e=0;return t.length>=8&&e++,t.length>=12&&e++,/[A-Z]/.test(t)&&e++,/[a-z]/.test(t)&&e++,/[0-9]/.test(t)&&e++,/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(t)&&e++,e<=2?{level:"weak",color:"var(--r500)",percent:25}:e<=4?{level:"fair",color:"var(--a500)",percent:50}:e<=5?{level:"good",color:"var(--b500)",percent:75}:{level:"strong",color:"var(--g500)",percent:100}},h0={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},TP={width:52,height:52,background:"linear-gradient(135deg,var(--g600),var(--g700))",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",boxShadow:"0 4px 14px rgba(22,163,74,.3)"};function IP({onDone:t,onBack:e}){const[n,r]=z.useState("type"),[s,i]=z.useState(""),[a,c]=z.useState(""),[u,d]=z.useState(""),[p,y]=z.useState(""),[g,b]=z.useState(""),[A,C]=z.useState(""),[V,v]=z.useState(!1),[S,_]=z.useState(!1),[j,L]=z.useState(""),[P,x]=z.useState(null),[m,E]=z.useState(!1),[I,k]=z.useState(!1),[R,T]=z.useState(!1),[le,fe]=z.useState(!1),[Q,ae]=z.useState(!1),[$,F]=z.useState(null),[K,ce]=z.useState(null),[ge,Re]=z.useState(0),Ie={type:"School Type",name:"School Name",email1:"Admin Email 1","verify-email1":"Verify Email 1",email2:"Admin Email 2","verify-email2":"Verify Email 2"},et=["type","name","email1","verify-email1","email2","verify-email2"],ze=et.indexOf(n)/et.length*100,U=G=>{r(G),Re(ve=>ve+1)},q=d0(g),N=d0(A),X=()=>{if(!s)return L("Please select a school type.");L(""),U("name")},Ee=async()=>{if(!a.trim())return L("Please enter your school name.");if(a.trim().length<3)return L("School name must be at least 3 characters.");E(!0),L("");const G=await sw(a);if(E(!1),G.success)return L("This school name is already taken.");U("email1")},kt=async()=>{if(!u.trim())return L("Please enter an email address.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.trim()))return L("Please enter a valid email.");if(!q.isValid)return L("Password must contain: "+q.errors.join(", "));L(""),E(!0);try{const G=await oy(Oc,u.trim(),g);F(G.user);const ve=await $o(G.user);E(!1),ve.success&&(fe(!0),x({msg:"Verification email sent to "+u.trim(),type:"info"})),U("verify-email1")}catch(G){E(!1),G.code==="auth/email-already-in-use"?L("This email is already registered. Please use a different email or sign in."):L(G.message||"Failed to create account.")}},Lt=async()=>{if(!p.trim())return L("Please enter the second email.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return L("Please enter a valid email.");if(p.trim().toLowerCase()===u.trim().toLowerCase())return L("Emails must be different.");if(!N.isValid)return L("Password must contain: "+N.errors.join(", "));L(""),E(!0);try{const G=await oy(Oc,p.trim(),A);ce(G.user);const ve=await $o(G.user);E(!1),ve.success&&(ae(!0),x({msg:"Verification email sent to "+p.trim(),type:"info"})),U("verify-email2")}catch(G){E(!1),G.code==="auth/email-already-in-use"?L("This email is already registered. Please use a different email."):L(G.message||"Failed to create account.")}},tn=async(G,ve,He)=>{T(!0);const Bn=await $o(G);T(!1),Bn.success?(He(!0),x({msg:"Verification email sent to "+ve,type:"info"})):L(Bn.error||"Failed to send verification email.")},Ct=async()=>{E(!0),L("");const G=await ZR(a,u,p,s);if(!G.success){E(!1),L(G.error||"Failed to create school.");return}E(!1),r("done"),setTimeout(()=>t(G.schoolId,u.trim().toLowerCase()),1800)},ht=()=>{L(""),n==="verify-email2"?(ce(null),ae(!1),U("email2")):n==="verify-email1"?(F(null),fe(!1),U("email1")):n==="email2"?U("verify-email1"):n==="email1"?U("name"):n==="name"?U("type"):e()},O=({validation:G})=>o.jsxs("div",{style:{marginTop:8},children:[o.jsx("div",{style:{display:"flex",gap:4,marginBottom:4},children:[1,2,3,4].map(ve=>o.jsx("div",{style:{flex:1,height:4,borderRadius:2,background:ve<=G.strength.percent/25?G.strength.color:"var(--s200)"}},ve))}),o.jsxs("p",{style:{fontSize:11,color:G.strength.color,fontWeight:500},children:["Password strength: ",G.strength.level]})]}),se=({password:G})=>{const ve=[{label:"8+ characters",met:G.length>=8},{label:"Uppercase letter",met:/[A-Z]/.test(G)},{label:"Lowercase letter",met:/[a-z]/.test(G)},{label:"Number",met:/[0-9]/.test(G)},{label:"Symbol (!@#$...)",met:/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(G)}];return o.jsxs("div",{style:{marginTop:8,padding:10,background:"var(--s50)",borderRadius:8},children:[o.jsx("p",{style:{fontSize:11,fontWeight:600,color:"var(--s600)",marginBottom:6},children:"Password requirements:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4},children:ve.map((He,Bn)=>o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[o.jsx("div",{style:{width:14,height:14,borderRadius:"50%",background:He.met?"var(--g500)":"var(--s200)",display:"flex",alignItems:"center",justifyContent:"center"},children:He.met&&o.jsx(mn,{size:10,color:"#fff"})}),o.jsx("span",{style:{fontSize:10,color:He.met?"var(--g700)":"var(--s500)"},children:He.label})]},Bn))})]})};return n==="done"?o.jsxs(zc,{children:[o.jsx("div",{className:"ai",style:h0,children:o.jsxs("div",{style:{textAlign:"center",padding:"44px 0 24px"},children:[o.jsx("div",{className:"pulse",style:{width:78,height:78,background:"linear-gradient(135deg,var(--g100),var(--g200))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",boxShadow:"0 6px 24px rgba(22,163,74,.25)"},children:o.jsx(mn,{size:38,color:"var(--g700)"})}),o.jsx("p",{style:{fontSize:22,fontWeight:800,color:"var(--s900)"},children:"School Created!"}),o.jsxs("p",{style:{fontSize:13.5,color:"var(--s500)",marginTop:8,lineHeight:1.6},children:['"',a.trim(),'" has been set up as a ',s,".",o.jsx("br",{}),"Logging you in…"]}),o.jsx("div",{style:{marginTop:28,display:"flex",justifyContent:"center"},children:o.jsx(Ce,{size:30,color:"var(--g600)",className:"spin"})})]})}),P&&o.jsx(ks,{msg:P.msg,type:P.type,onClose:()=>x(null)})]}):o.jsxs(zc,{headerRight:o.jsxs("button",{onClick:e,style:{background:"none",border:"none",color:"var(--s500)",fontSize:13,cursor:"pointer",fontFamily:"var(--font)"},children:["Already have an account? ",o.jsx("span",{style:{color:"var(--g600)",fontWeight:600,textDecoration:"underline"},children:"Sign In"})]}),children:[P&&o.jsx(ks,{msg:P.msg,type:P.type,onClose:()=>x(null)}),o.jsxs("div",{style:h0,children:[o.jsxs(re,{variant:"ghost",style:{padding:"4px 0",marginBottom:14,fontSize:12.5},onClick:ht,children:[o.jsx(yh,{size:14})," Back"]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:8,height:5,marginBottom:24,overflow:"hidden"},children:o.jsx("div",{className:"pf",style:{width:`${ze}%`,height:"100%",borderRadius:8,transition:"width .5s cubic-bezier(.4,0,.2,1)"}})}),o.jsxs("div",{style:{textAlign:"center",marginBottom:20},children:[o.jsx("div",{style:{...TP,overflow:"hidden",padding:0},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:21,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"Create Your School"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)",marginTop:4},children:Ie[n]})]}),j&&o.jsx(_n,{children:j}),o.jsxs("div",{className:"ai",children:[n==="type"&&o.jsxs("div",{children:[o.jsx(gn,{icon:mc,children:"Select the type of school you are registering."}),o.jsx(te,{children:"School Type *"}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,marginTop:10},children:[o.jsxs("div",{onClick:()=>{i("Primary School"),L("")},style:{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:12,border:s==="Primary School"?"2px solid var(--g500)":"1.5px solid var(--s200)",background:s==="Primary School"?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx("div",{style:{width:48,height:48,borderRadius:12,background:s==="Primary School"?"var(--g100)":"var(--s100)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(mE,{size:24,color:s==="Primary School"?"var(--g600)":"var(--s500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:"Primary School"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s500)",marginTop:2},children:"Baby Class, Middle, Top, P1 - P7"})]}),o.jsx("div",{style:{width:22,height:22,borderRadius:"50%",border:s==="Primary School"?"none":"2px solid var(--s300)",background:s==="Primary School"?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:s==="Primary School"&&o.jsx(mn,{size:14,color:"#fff"})})]}),o.jsxs("div",{onClick:()=>{i("Secondary School"),L("")},style:{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:12,border:s==="Secondary School"?"2px solid var(--g500)":"1.5px solid var(--s200)",background:s==="Secondary School"?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx("div",{style:{width:48,height:48,borderRadius:12,background:s==="Secondary School"?"var(--g100)":"var(--s100)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(I1,{size:24,color:s==="Secondary School"?"var(--g600)":"var(--s500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:"Secondary School"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s500)",marginTop:2},children:"S1 - S6"})]}),o.jsx("div",{style:{width:22,height:22,borderRadius:"50%",border:s==="Secondary School"?"none":"2px solid var(--s300)",background:s==="Secondary School"?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:s==="Secondary School"&&o.jsx(mn,{size:14,color:"#fff"})})]})]}),o.jsxs(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:X,children:["Continue ",o.jsx(gs,{size:16})]})]}),n==="name"&&o.jsxs("div",{children:[o.jsxs(gn,{icon:mc,children:["Enter a unique name for your ",s.toLowerCase(),"."]}),o.jsx(te,{children:"School Name *"}),o.jsx(ye,{placeholder:"e.g. Kampala Academy",value:a,onChange:G=>{c(G.target.value),L("")},onKeyDown:G=>G.key==="Enter"&&Ee()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:Ee,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(gs,{size:16})]})})]}),n==="email1"&&o.jsxs("div",{children:[o.jsx(gn,{icon:jn,children:"Register the first administrator email and create a strong password."}),o.jsx(te,{children:"Administrator Email 1 *"}),o.jsx(ye,{type:"email",placeholder:"admin1@yourschool.com",value:u,onChange:G=>{d(G.target.value),L("")}}),o.jsx(te,{style:{marginTop:12},children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ye,{type:V?"text":"password",placeholder:"Create a strong password",value:g,onChange:G=>{b(G.target.value),L("")},onKeyDown:G=>G.key==="Enter"&&kt(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>v(!V),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:V?o.jsx(vh,{size:18}):o.jsx(xh,{size:18})})]}),g&&o.jsxs(o.Fragment,{children:[o.jsx(O,{validation:q}),o.jsx(se,{password:g})]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:kt,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Creating…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(gs,{size:16})]})})]}),n==="email2"&&o.jsxs("div",{children:[o.jsx(gn,{icon:jn,children:"Register the second administrator email. Only these 2 emails can access this school."}),o.jsx(te,{children:"Administrator Email 2 *"}),o.jsx(ye,{type:"email",placeholder:"admin2@yourschool.com",value:p,onChange:G=>{y(G.target.value),L("")}}),o.jsx(te,{style:{marginTop:12},children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ye,{type:S?"text":"password",placeholder:"Create a strong password",value:A,onChange:G=>{C(G.target.value),L("")},onKeyDown:G=>G.key==="Enter"&&Lt(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>_(!S),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:S?o.jsx(vh,{size:18}):o.jsx(xh,{size:18})})]}),A&&o.jsxs(o.Fragment,{children:[o.jsx(O,{validation:N}),o.jsx(se,{password:A})]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:Lt,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Creating…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(gs,{size:16})]})})]}),n==="verify-email1"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(la,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Verify your first email"}),o.jsx("div",{style:{marginTop:6},children:le?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:u.trim()}),". Click the link in your email to verify this address."]}):o.jsxs(o.Fragment,{children:["Click the button below to send a verification email to ",o.jsx("strong",{children:u.trim()}),"."]})})]})]}),le&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(Ce,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:le?"ghost":"secondary",style:{fontSize:12.5,padding:le?"8px 0":"10px 16px",color:le?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:()=>tn($,u.trim(),fe),disabled:R,children:[R?o.jsx(Ce,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{k(!0);const G=await Fc($);k(!1),G?U("email2"):L("Email not verified yet. Please check your inbox and click the verification link.")},disabled:I,children:I?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["I've Verified My Email ",o.jsx(mn,{size:16})]})})]}),n==="verify-email2"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(la,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Verify your second email"}),o.jsx("div",{style:{marginTop:6},children:Q?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:p.trim()}),". Click the link in your email to verify this address."]}):o.jsxs(o.Fragment,{children:["Click the button below to send a verification email to ",o.jsx("strong",{children:p.trim()}),"."]})})]})]}),Q&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(Ce,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:Q?"ghost":"secondary",style:{fontSize:12.5,padding:Q?"8px 0":"10px 16px",color:Q?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:()=>tn(K,p.trim(),ae),disabled:R,children:[R?o.jsx(Ce,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{k(!0);const G=await Fc(K);k(!1),G?Ct():L("Email not verified yet. Please check your inbox and click the verification link.")},disabled:I||m,children:I||m?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," ",m?"Creating School…":"Checking…"]}):o.jsxs(o.Fragment,{children:["Create School ",o.jsx(mn,{size:16})]})})]})]},ge)]})]})}const kP={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},CP={width:52,height:52,background:"linear-gradient(135deg,var(--g600),var(--g700))",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",boxShadow:"0 4px 14px rgba(22,163,74,.3)"};function AP({onDone:t,onBack:e}){const[n,r]=z.useState("school"),[s,i]=z.useState(""),[a,c]=z.useState(""),[u,d]=z.useState(null),[p,y]=z.useState(""),[g,b]=z.useState(""),[A,C]=z.useState(null),[V,v]=z.useState(!1),[S,_]=z.useState(""),[j,L]=z.useState(!1),[P,x]=z.useState(null),[m,E]=z.useState(!1),[I,k]=z.useState(!1),[R,T]=z.useState(!1),[le,fe]=z.useState(!1),[Q,ae]=z.useState(!1),[$,F]=z.useState(0),K=q=>{r(q),F(N=>N+1)},ce=async()=>{if(!s.trim())return b("Please enter your school name.");v(!0),b("");const q=await sw(s);if(v(!1),!q.success)return b("No school found with that name.");const N=s.trim().toLowerCase().replace(/\s+/g,"-");c(N),d(q.data),K("email")},ge=async()=>{if(!p.trim())return b("Please enter your email.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return b("Please enter a valid email.");v(!0),b("");const q=await eP(a,p);if(v(!1),!q.success)return b("Error checking email. Please try again.");if(!q.authorized)return b("This email is not registered for this school.");K("password")},Re=async()=>{if(!S.trim()||S.length<6)return b("Password must be at least 6 characters.");b(""),v(!0);try{const q=await aI(Oc,p.trim(),S);x(q.user),v(!1),await Fc(q.user)?t(a,p.trim().toLowerCase()):((await $o(q.user)).success&&(T(!0),C({msg:"Verification email sent. Please verify to continue.",type:"info"})),K("email-verify"))}catch(q){v(!1),q.code==="auth/wrong-password"||q.code==="auth/invalid-credential"?b("Incorrect password. Please try again."):q.code==="auth/user-not-found"?b("No account found with this email."):q.code==="auth/too-many-requests"?b("Too many failed attempts. Please try again later."):b(q.message||"Failed to sign in.")}},Ie=async()=>{if(!p.trim())return b("Please enter your email address first.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return b("Please enter a valid email.");v(!0),b("");const q=await uP(p.trim());v(!1),q.success?(ae(!0),C({msg:"Password reset email sent! Check your inbox.",type:"success"})):q.error.includes("user-not-found")?b("No account found with this email."):b(q.error||"Failed to send reset email.")},et=async()=>{k(!0);const q=await $o(P);k(!1),q.success?(T(!0),C({msg:"Verification email sent to "+p.trim(),type:"info"})):b(q.error||"Failed to send verification email.")},ze=()=>{b(""),fe(!1),ae(!1),n==="email-verify"?(x(null),T(!1),K("password")):n==="password"?K("email"):n==="email"?K("school"):e()},U=n==="school"?"Enter your school name":n==="email"?"Enter your registered email":n==="password"?le?"Reset your password":"Enter your password":"Verify your email address";return o.jsxs(zc,{headerRight:o.jsxs("button",{onClick:e,style:{background:"none",border:"none",color:"var(--s500)",fontSize:13,cursor:"pointer",fontFamily:"var(--font)"},children:["Don't have an account? ",o.jsx("span",{style:{color:"var(--g600)",fontWeight:600,textDecoration:"underline"},children:"Create one"})]}),children:[A&&o.jsx(ks,{msg:A.msg,type:A.type,onClose:()=>C(null)}),o.jsxs("div",{style:kP,children:[o.jsxs(re,{variant:"ghost",style:{padding:"4px 0",marginBottom:14,fontSize:12.5},onClick:ze,children:[o.jsx(yh,{size:14})," Back"]}),o.jsxs("div",{style:{textAlign:"center",marginBottom:20},children:[o.jsx("div",{style:{...CP,overflow:"hidden",padding:0},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:21,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"Sign In"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)",marginTop:4},children:U})]}),g&&o.jsx(_n,{children:g}),o.jsxs("div",{className:"ai",children:[n==="school"&&o.jsxs("div",{children:[o.jsx(gn,{icon:mc,children:"Enter the name of the school you registered."}),o.jsx(te,{children:"School Name *"}),o.jsx(ye,{placeholder:"e.g. XXX Academy",value:s,onChange:q=>{i(q.target.value),b("")},onKeyDown:q=>q.key==="Enter"&&ce()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:ce,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(gs,{size:16})]})})]}),n==="email"&&o.jsxs("div",{children:[o.jsxs(gn,{icon:jn,children:["Enter one of the two registered admin emails for ",o.jsx("strong",{children:u==null?void 0:u.displayName}),"."]}),o.jsx(te,{children:"Email Address *"}),o.jsx(ye,{type:"email",placeholder:"admin@yourschool.com",value:p,onChange:q=>{y(q.target.value),b("")},onKeyDown:q=>q.key==="Enter"&&ge()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:ge,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(gs,{size:16})]})})]}),n==="password"&&!le&&o.jsxs("div",{children:[o.jsxs(gn,{icon:cE,children:["Enter your password for ",o.jsx("strong",{children:p.trim()}),"."]}),o.jsx(te,{children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ye,{type:j?"text":"password",placeholder:"Enter your password",value:S,onChange:q=>{_(q.target.value),b("")},onKeyDown:q=>q.key==="Enter"&&Re(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>L(!j),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:j?o.jsx(vh,{size:18}):o.jsx(xh,{size:18})})]}),o.jsx("button",{type:"button",onClick:()=>fe(!0),style:{background:"none",border:"none",color:"var(--g600)",fontSize:12.5,fontWeight:500,cursor:"pointer",marginTop:10,textDecoration:"underline"},children:"Forgot your password?"}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:16},onClick:Re,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Signing in…"]}):o.jsxs(o.Fragment,{children:["Sign In ",o.jsx(mn,{size:16})]})})]}),n==="password"&&le&&o.jsxs("div",{children:[o.jsxs(gn,{icon:dE,children:["We'll send a password reset link to ",o.jsx("strong",{children:p.trim()}),"."]}),Q?o.jsxs("div",{style:{textAlign:"center",padding:"20px 0"},children:[o.jsx("div",{style:{width:64,height:64,background:"var(--g50)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"},children:o.jsx(mn,{size:32,color:"var(--g600)"})}),o.jsx("p",{style:{fontSize:15,fontWeight:600,color:"var(--s800)",marginBottom:8},children:"Reset Email Sent!"}),o.jsxs("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.6},children:["Check your inbox at ",o.jsx("strong",{children:p.trim()})," and click the reset link to create a new password."]}),o.jsxs(re,{variant:"secondary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:()=>{fe(!1),ae(!1)},children:[o.jsx(yh,{size:16})," Back to Sign In"]})]}):o.jsxs(o.Fragment,{children:[o.jsx("div",{style:{background:"var(--b50)",border:"1px solid var(--b200)",borderRadius:10,padding:14,marginBottom:16},children:o.jsxs("p",{style:{fontSize:13,color:"var(--b700)",lineHeight:1.5},children:[o.jsx("strong",{children:"Email:"})," ",p.trim()]})}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:Ie,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Sending…"]}):o.jsxs(o.Fragment,{children:[o.jsx(jn,{size:16})," Send Reset Link"]})}),o.jsx(re,{variant:"ghost",style:{width:"100%",justifyContent:"center",padding:"10px 0",fontSize:13,marginTop:10,color:"var(--s500)"},onClick:()=>fe(!1),children:"Cancel"})]})]}),n==="email-verify"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(la,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Email Verification Required"}),o.jsx("div",{style:{marginTop:6},children:R?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:p.trim()}),". Click the link in your email to verify your account."]}):o.jsx(o.Fragment,{children:"For security, please verify your email address. Click the button below to receive a verification email."})})]})]}),R&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(Ce,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:R?"ghost":"secondary",style:{fontSize:12.5,padding:R?"8px 0":"10px 16px",color:R?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:et,disabled:I,children:[I?o.jsx(Ce,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{E(!0);const q=await Fc(P);E(!1),q?t(a,p.trim().toLowerCase()):b("Email not verified yet. Please check your inbox and click the verification link.")},disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(Ce,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["I've Verified My Email ",o.jsx(mn,{size:16})]})})]})]},$)]})]})}function RP(){var L,P,x,m;const[t,e]=z.useState("welcome"),[n,r]=z.useState(null),[s,i]=z.useState(null),[a,c]=z.useState(null),[u,d]=z.useState("dashboard"),[p,y]=z.useState(!1),[g,b]=z.useState(!1),[A,C]=z.useState(!1),[,V]=z.useState(0),v=z.useCallback(async()=>{if(n){const E=await Jt(n);E.success&&i(E.data)}V(E=>E+1)},[n]);z.useEffect(()=>{n&&t==="app"&&(y(!0),Jt(n).then(E=>{y(!1),E.success?i(E.data):e("welcome")}))},[n,t]);const S=[{id:"dashboard",label:"Dashboard",icon:uE},{id:"students",label:"Students",icon:Is},{id:"payments",label:"Payments",icon:k1},{id:"reports",label:"Reports",icon:bi},{id:"settings",label:"Settings",icon:gE},{id:"other-payments",label:"Other Payments",icon:wh}],_={dashboard:{title:"Dashboard",sub:"Overview of your school's fees"},students:{title:"Students",sub:"Manage student records"},payments:{title:"School Fees",sub:"Record and track fee payments"},"other-payments":{title:"Other Payments",sub:"Construction, trips, uniforms & more"},reports:{title:"Reports",sub:"View financial reports"},settings:{title:"Settings",sub:"School and account settings"}};if(t==="welcome")return o.jsx(xE,{onGetStarted:()=>e("choice")});if(t==="choice")return o.jsx(EP,{onCreateSchool:()=>e("create"),onSignIn:()=>e("signin")});if(t==="create")return o.jsx(IP,{onDone:(E,I)=>{r(E),c(I),e("app"),d("dashboard")},onBack:()=>e("choice")});if(t==="signin")return o.jsx(AP,{onDone:(E,I)=>{r(E),c(I),e("app"),d("dashboard")},onBack:()=>e("choice")});if(p||!s)return o.jsxs("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--g50)",fontFamily:"var(--font)",flexDirection:"column",gap:16},children:[o.jsx(Ce,{size:40,className:"spin",style:{color:"var(--g600)"}}),o.jsx("p",{style:{color:"var(--s500)",fontSize:14},children:"Loading..."})]});const j=()=>{switch(u){case"dashboard":return o.jsx(SE,{school:s});case"students":return o.jsx(pP,{school:s,schoolKey:n,refresh:v});case"payments":return o.jsx(mP,{school:s,schoolKey:n,refresh:v});case"other-payments":return o.jsx(_P,{school:s,schoolKey:n,refresh:v});case"reports":return o.jsx(gP,{school:s});case"settings":return o.jsx(vP,{school:s,schoolKey:n,refresh:v,onDeleteSchool:async E=>{await nP(E),i(null),r(null),c(null),d("dashboard"),e("welcome")}});default:return null}};return o.jsxs("div",{style:{fontFamily:"var(--font)",background:"var(--s50)",minHeight:"100vh",display:"flex",fontSize:14,color:"var(--s800)",overflow:"hidden",height:"100vh",position:"relative"},children:[A&&o.jsx("div",{onClick:()=>C(!1),style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:998,display:window.innerWidth<=768?"block":"none"}}),o.jsxs("div",{style:{width:234,background:"#fff",borderRight:"1px solid var(--s200)",display:"flex",flexDirection:"column",flexShrink:0,height:"100vh",overflowX:"hidden",overflowY:"auto",position:window.innerWidth<=768?"fixed":"relative",left:window.innerWidth<=768?A?0:-234:0,top:0,zIndex:999,transition:"left 0.3s ease"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:11,padding:"22px 18px 18px",borderBottom:"1px solid var(--s100)"},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 3px 10px rgba(22,163,74,.25)",overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14.5,fontWeight:700,color:"var(--s900)",lineHeight:1.2,letterSpacing:"-.2px"},children:"myFeesTracker"}),o.jsx("p",{style:{fontSize:10.5,color:"var(--s400)",marginTop:1},children:s.displayName})]}),window.innerWidth<=768&&o.jsx("button",{onClick:()=>C(!1),style:{background:"transparent",border:"none",color:"var(--s500)",cursor:"pointer",padding:4,display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Pt,{size:20})})]}),o.jsx("nav",{style:{flex:1,padding:"12px 10px",overflowY:"auto"},children:S.map(E=>{const I=u===E.id;return o.jsxs("button",{className:"nb",onClick:()=>{d(E.id),window.innerWidth<=768&&C(!1)},style:{display:"flex",alignItems:"center",gap:11,padding:"10px 14px",borderRadius:9,background:I?"var(--g50)":"transparent",color:I?"var(--g700)":"var(--s600)",fontWeight:I?600:500,cursor:"pointer",border:"none",width:"100%",textAlign:"left",position:"relative",transition:"all .2s cubic-bezier(.4,0,.2,1)",marginBottom:2},children:[I&&o.jsx("div",{style:{position:"absolute",left:0,top:7,bottom:7,width:3,background:"var(--g600)",borderRadius:"0 3px 3px 0"}}),o.jsx(E.icon,{size:17,style:{flexShrink:0}}),E.label]},E.id)})}),o.jsxs("div",{style:{padding:"14px 10px 10px",borderTop:"1px solid var(--s100)"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:9,background:"var(--s50)",border:"1px solid var(--s100)"},children:[o.jsx(Mc,{size:32,letter:((L=a==null?void 0:a[0])==null?void 0:L.toUpperCase())||"U"}),o.jsxs("div",{style:{flex:1,minWidth:0},children:[o.jsx("p",{style:{fontSize:11.5,fontWeight:600,color:"var(--s900)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:a}),o.jsx("p",{style:{fontSize:10,color:"var(--s400)",marginTop:1},children:s.displayName})]})]}),o.jsxs("button",{className:"bg",onClick:()=>b(!0),style:{display:"flex",alignItems:"center",gap:8,width:"100%",justifyContent:"flex-start",marginTop:8,color:"var(--s500)",padding:"8px 12px",borderRadius:9,background:"transparent",border:"none",cursor:"pointer",fontSize:13,fontWeight:500,transition:"all .2s",fontFamily:"var(--font)"},children:[o.jsx(Lg,{size:15})," Sign Out"]}),o.jsx("div",{className:"site-footer",style:{marginTop:10,borderRadius:8},children:o.jsx("p",{children:"All rights reserved © Geowise Media 2026"})})]})]}),o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0},children:[o.jsxs("div",{style:{height:60,background:"#fff",borderBottom:"1px solid var(--s200)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 26px",flexShrink:0},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[o.jsx("button",{onClick:()=>C(!0),style:{display:window.innerWidth<=768?"flex":"none",background:"transparent",border:"none",color:"var(--s700)",cursor:"pointer",padding:8,borderRadius:8,alignItems:"center",justifyContent:"center"},children:o.jsx(hE,{size:24})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:window.innerWidth<=480?16:19,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:(P=_[u])==null?void 0:P.title}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:2,display:window.innerWidth<=480?"none":"block"},children:(x=_[u])==null?void 0:x.sub})]})]}),o.jsx(Mc,{size:36,letter:((m=a==null?void 0:a[0])==null?void 0:m.toUpperCase())||"U"})]}),o.jsx("div",{style:{flex:1,padding:window.innerWidth<=480?"16px 16px":"24px 28px",overflowY:"auto"},children:j()})]}),g&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:"20px"},onClick:()=>b(!1),children:o.jsxs("div",{className:"ai",onClick:E=>E.stopPropagation(),style:{background:"#fff",borderRadius:"var(--rxl)",padding:window.innerWidth<=480?20:28,maxWidth:380,width:"100%",boxShadow:"var(--sh-xl)",display:"flex",flexDirection:"column",gap:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[o.jsx("div",{style:{width:48,height:48,background:"var(--a50)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(Lg,{size:22,color:"var(--a500)"})}),o.jsxs("div",{children:[o.jsx("h3",{style:{fontSize:16,fontWeight:700,color:"var(--s900)",marginBottom:4},children:"Sign Out?"}),o.jsx("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.4},children:"Are you sure you want to sign out of your account?"})]})]}),o.jsxs("div",{style:{display:"flex",gap:10,flexDirection:window.innerWidth<=480?"column":"row"},children:[o.jsx("button",{onClick:()=>b(!1),style:{flex:1,padding:"12px 20px",borderRadius:10,border:"1.5px solid var(--s200)",background:"#fff",color:"var(--s700)",fontSize:14,fontWeight:600,cursor:"pointer",transition:"all .2s",fontFamily:"var(--font)"},children:"Cancel"}),o.jsx("button",{onClick:()=>{b(!1),i(null),r(null),c(null),d("dashboard"),e("welcome")},style:{flex:1,padding:"12px 20px",borderRadius:10,border:"none",background:"linear-gradient(135deg, var(--a500), var(--gold-dark))",color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",transition:"all .2s",fontFamily:"var(--font)",boxShadow:"0 4px 14px rgba(245, 158, 11, 0.3)"},children:"Yes, Sign Out"})]})]})})]})}Ed.createRoot(document.getElementById("root")).render(o.jsx($w.StrictMode,{children:o.jsx(RP,{})}));
