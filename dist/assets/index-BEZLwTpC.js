(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function Iw(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var h0={exports:{}},zc={},f0={exports:{}},ye={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wa=Symbol.for("react.element"),kw=Symbol.for("react.portal"),Cw=Symbol.for("react.fragment"),Aw=Symbol.for("react.strict_mode"),Rw=Symbol.for("react.profiler"),Pw=Symbol.for("react.provider"),jw=Symbol.for("react.context"),Nw=Symbol.for("react.forward_ref"),Dw=Symbol.for("react.suspense"),Vw=Symbol.for("react.memo"),Ow=Symbol.for("react.lazy"),Tm=Symbol.iterator;function Lw(t){return t===null||typeof t!="object"?null:(t=Tm&&t[Tm]||t["@@iterator"],typeof t=="function"?t:null)}var p0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},m0=Object.assign,g0={};function Ni(t,e,n){this.props=t,this.context=e,this.refs=g0,this.updater=n||p0}Ni.prototype.isReactComponent={};Ni.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ni.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function y0(){}y0.prototype=Ni.prototype;function qh(t,e,n){this.props=t,this.context=e,this.refs=g0,this.updater=n||p0}var Gh=qh.prototype=new y0;Gh.constructor=qh;m0(Gh,Ni.prototype);Gh.isPureReactComponent=!0;var bm=Array.isArray,v0=Object.prototype.hasOwnProperty,Kh={current:null},x0={key:!0,ref:!0,__self:!0,__source:!0};function _0(t,e,n){var r,s={},i=null,a=null;if(e!=null)for(r in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(i=""+e.key),e)v0.call(e,r)&&!x0.hasOwnProperty(r)&&(s[r]=e[r]);var c=arguments.length-2;if(c===1)s.children=n;else if(1<c){for(var u=Array(c),d=0;d<c;d++)u[d]=arguments[d+2];s.children=u}if(t&&t.defaultProps)for(r in c=t.defaultProps,c)s[r]===void 0&&(s[r]=c[r]);return{$$typeof:wa,type:t,key:i,ref:a,props:s,_owner:Kh.current}}function Mw(t,e){return{$$typeof:wa,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Yh(t){return typeof t=="object"&&t!==null&&t.$$typeof===wa}function Fw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Im=/\/+/g;function Mu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Fw(""+t.key):e.toString(36)}function Sl(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(i){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case wa:case kw:a=!0}}if(a)return a=t,s=s(a),t=r===""?"."+Mu(a,0):r,bm(s)?(n="",t!=null&&(n=t.replace(Im,"$&/")+"/"),Sl(s,e,n,"",function(d){return d})):s!=null&&(Yh(s)&&(s=Mw(s,n+(!s.key||a&&a.key===s.key?"":(""+s.key).replace(Im,"$&/")+"/")+t)),e.push(s)),1;if(a=0,r=r===""?".":r+":",bm(t))for(var c=0;c<t.length;c++){i=t[c];var u=r+Mu(i,c);a+=Sl(i,e,n,u,s)}else if(u=Lw(t),typeof u=="function")for(t=u.call(t),c=0;!(i=t.next()).done;)i=i.value,u=r+Mu(i,c++),a+=Sl(i,e,n,u,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Xa(t,e,n){if(t==null)return t;var r=[],s=0;return Sl(t,r,"","",function(i){return e.call(n,i,s++)}),r}function zw(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Dt={current:null},El={transition:null},Uw={ReactCurrentDispatcher:Dt,ReactCurrentBatchConfig:El,ReactCurrentOwner:Kh};function w0(){throw Error("act(...) is not supported in production builds of React.")}ye.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!Yh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ye.Component=Ni;ye.Fragment=Cw;ye.Profiler=Rw;ye.PureComponent=qh;ye.StrictMode=Aw;ye.Suspense=Dw;ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Uw;ye.act=w0;ye.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=m0({},t.props),s=t.key,i=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,a=Kh.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var c=t.type.defaultProps;for(u in e)v0.call(e,u)&&!x0.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&c!==void 0?c[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){c=Array(u);for(var d=0;d<u;d++)c[d]=arguments[d+2];r.children=c}return{$$typeof:wa,type:t.type,key:s,ref:i,props:r,_owner:a}};ye.createContext=function(t){return t={$$typeof:jw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Pw,_context:t},t.Consumer=t};ye.createElement=_0;ye.createFactory=function(t){var e=_0.bind(null,t);return e.type=t,e};ye.createRef=function(){return{current:null}};ye.forwardRef=function(t){return{$$typeof:Nw,render:t}};ye.isValidElement=Yh;ye.lazy=function(t){return{$$typeof:Ow,_payload:{_status:-1,_result:t},_init:zw}};ye.memo=function(t,e){return{$$typeof:Vw,type:t,compare:e===void 0?null:e}};ye.startTransition=function(t){var e=El.transition;El.transition={};try{t()}finally{El.transition=e}};ye.unstable_act=w0;ye.useCallback=function(t,e){return Dt.current.useCallback(t,e)};ye.useContext=function(t){return Dt.current.useContext(t)};ye.useDebugValue=function(){};ye.useDeferredValue=function(t){return Dt.current.useDeferredValue(t)};ye.useEffect=function(t,e){return Dt.current.useEffect(t,e)};ye.useId=function(){return Dt.current.useId()};ye.useImperativeHandle=function(t,e,n){return Dt.current.useImperativeHandle(t,e,n)};ye.useInsertionEffect=function(t,e){return Dt.current.useInsertionEffect(t,e)};ye.useLayoutEffect=function(t,e){return Dt.current.useLayoutEffect(t,e)};ye.useMemo=function(t,e){return Dt.current.useMemo(t,e)};ye.useReducer=function(t,e,n){return Dt.current.useReducer(t,e,n)};ye.useRef=function(t){return Dt.current.useRef(t)};ye.useState=function(t){return Dt.current.useState(t)};ye.useSyncExternalStore=function(t,e,n){return Dt.current.useSyncExternalStore(t,e,n)};ye.useTransition=function(){return Dt.current.useTransition()};ye.version="18.3.1";f0.exports=ye;var U=f0.exports;const Bw=Iw(U);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ww=U,$w=Symbol.for("react.element"),Hw=Symbol.for("react.fragment"),qw=Object.prototype.hasOwnProperty,Gw=Ww.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Kw={key:!0,ref:!0,__self:!0,__source:!0};function S0(t,e,n){var r,s={},i=null,a=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(a=e.ref);for(r in e)qw.call(e,r)&&!Kw.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:$w,type:t,key:i,ref:a,props:s,_owner:Gw.current}}zc.Fragment=Hw;zc.jsx=S0;zc.jsxs=S0;h0.exports=zc;var o=h0.exports,Sd={},E0={exports:{}},en={},T0={exports:{}},b0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,X){var z=H.length;H.push(X);e:for(;0<z;){var Z=z-1>>>1,ce=H[Z];if(0<s(ce,X))H[Z]=X,H[z]=ce,z=Z;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var X=H[0],z=H.pop();if(z!==X){H[0]=z;e:for(var Z=0,ce=H.length,Fe=ce>>>1;Z<Fe;){var Te=2*(Z+1)-1,Ae=H[Te],Pe=Te+1,Ie=H[Pe];if(0>s(Ae,z))Pe<ce&&0>s(Ie,Ae)?(H[Z]=Ie,H[Pe]=z,Z=Pe):(H[Z]=Ae,H[Te]=z,Z=Te);else if(Pe<ce&&0>s(Ie,z))H[Z]=Ie,H[Pe]=z,Z=Pe;else break e}}return X}function s(H,X){var z=H.sortIndex-X.sortIndex;return z!==0?z:H.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var a=Date,c=a.now();t.unstable_now=function(){return a.now()-c}}var u=[],d=[],p=1,y=null,g=3,T=!1,R=!1,C=!1,V=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function E(H){for(var X=n(d);X!==null;){if(X.callback===null)r(d);else if(X.startTime<=H)r(d),X.sortIndex=X.expirationTime,e(u,X);else break;X=n(d)}}function N(H){if(C=!1,E(H),!R)if(n(u)!==null)R=!0,Y(M);else{var X=n(d);X!==null&&oe(N,X.startTime-H)}}function M(H,X){R=!1,C&&(C=!1,v(m),m=-1),T=!0;var z=g;try{for(E(X),y=n(u);y!==null&&(!(y.expirationTime>X)||H&&!k());){var Z=y.callback;if(typeof Z=="function"){y.callback=null,g=y.priorityLevel;var ce=Z(y.expirationTime<=X);X=t.unstable_now(),typeof ce=="function"?y.callback=ce:y===n(u)&&r(u),E(X)}else r(u);y=n(u)}if(y!==null)var Fe=!0;else{var Te=n(d);Te!==null&&oe(N,Te.startTime-X),Fe=!1}return Fe}finally{y=null,g=z,T=!1}}var j=!1,x=null,m=-1,S=5,I=-1;function k(){return!(t.unstable_now()-I<S)}function A(){if(x!==null){var H=t.unstable_now();I=H;var X=!0;try{X=x(!0,H)}finally{X?b():(j=!1,x=null)}}else j=!1}var b;if(typeof w=="function")b=function(){w(A)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,fe=le.port2;le.port1.onmessage=A,b=function(){fe.postMessage(null)}}else b=function(){V(A,0)};function Y(H){x=H,j||(j=!0,b())}function oe(H,X){m=V(function(){H(t.unstable_now())},X)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){R||T||(R=!0,Y(M))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return g},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(H){switch(g){case 1:case 2:case 3:var X=3;break;default:X=g}var z=g;g=X;try{return H()}finally{g=z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,X){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var z=g;g=H;try{return X()}finally{g=z}},t.unstable_scheduleCallback=function(H,X,z){var Z=t.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?Z+z:Z):z=Z,H){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=z+ce,H={id:p++,callback:X,priorityLevel:H,startTime:z,expirationTime:ce,sortIndex:-1},z>Z?(H.sortIndex=z,e(d,H),n(u)===null&&H===n(d)&&(C?(v(m),m=-1):C=!0,oe(N,z-Z))):(H.sortIndex=ce,e(u,H),R||T||(R=!0,Y(M))),H},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(H){var X=g;return function(){var z=g;g=X;try{return H.apply(this,arguments)}finally{g=z}}}})(b0);T0.exports=b0;var Yw=T0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qw=U,Jt=Yw;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var I0=new Set,$o={};function js(t,e){gi(t,e),gi(t+"Capture",e)}function gi(t,e){for($o[t]=e,t=0;t<e.length;t++)I0.add(e[t])}var Qn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ed=Object.prototype.hasOwnProperty,Xw=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,km={},Cm={};function Jw(t){return Ed.call(Cm,t)?!0:Ed.call(km,t)?!1:Xw.test(t)?Cm[t]=!0:(km[t]=!0,!1)}function Zw(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function e2(t,e,n,r){if(e===null||typeof e>"u"||Zw(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Vt(t,e,n,r,s,i,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=a}var yt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){yt[t]=new Vt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];yt[e]=new Vt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){yt[t]=new Vt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){yt[t]=new Vt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){yt[t]=new Vt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){yt[t]=new Vt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){yt[t]=new Vt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){yt[t]=new Vt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){yt[t]=new Vt(t,5,!1,t.toLowerCase(),null,!1,!1)});var Qh=/[\-:]([a-z])/g;function Xh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Qh,Xh);yt[e]=new Vt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Qh,Xh);yt[e]=new Vt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Qh,Xh);yt[e]=new Vt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){yt[t]=new Vt(t,1,!1,t.toLowerCase(),null,!1,!1)});yt.xlinkHref=new Vt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){yt[t]=new Vt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Jh(t,e,n,r){var s=yt.hasOwnProperty(e)?yt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(e2(e,n,s,r)&&(n=null),r||s===null?Jw(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var sr=Qw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ja=Symbol.for("react.element"),Hs=Symbol.for("react.portal"),qs=Symbol.for("react.fragment"),Zh=Symbol.for("react.strict_mode"),Td=Symbol.for("react.profiler"),k0=Symbol.for("react.provider"),C0=Symbol.for("react.context"),ef=Symbol.for("react.forward_ref"),bd=Symbol.for("react.suspense"),Id=Symbol.for("react.suspense_list"),tf=Symbol.for("react.memo"),yr=Symbol.for("react.lazy"),A0=Symbol.for("react.offscreen"),Am=Symbol.iterator;function oo(t){return t===null||typeof t!="object"?null:(t=Am&&t[Am]||t["@@iterator"],typeof t=="function"?t:null)}var $e=Object.assign,Fu;function go(t){if(Fu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Fu=e&&e[1]||""}return`
`+Fu+t}var zu=!1;function Uu(t,e){if(!t||zu)return"";zu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),a=s.length-1,c=i.length-1;1<=a&&0<=c&&s[a]!==i[c];)c--;for(;1<=a&&0<=c;a--,c--)if(s[a]!==i[c]){if(a!==1||c!==1)do if(a--,c--,0>c||s[a]!==i[c]){var u=`
`+s[a].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=a&&0<=c);break}}}finally{zu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?go(t):""}function t2(t){switch(t.tag){case 5:return go(t.type);case 16:return go("Lazy");case 13:return go("Suspense");case 19:return go("SuspenseList");case 0:case 2:case 15:return t=Uu(t.type,!1),t;case 11:return t=Uu(t.type.render,!1),t;case 1:return t=Uu(t.type,!0),t;default:return""}}function kd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case qs:return"Fragment";case Hs:return"Portal";case Td:return"Profiler";case Zh:return"StrictMode";case bd:return"Suspense";case Id:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case C0:return(t.displayName||"Context")+".Consumer";case k0:return(t._context.displayName||"Context")+".Provider";case ef:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tf:return e=t.displayName||null,e!==null?e:kd(t.type)||"Memo";case yr:e=t._payload,t=t._init;try{return kd(t(e))}catch{}}return null}function n2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return kd(e);case 8:return e===Zh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ur(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function R0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function r2(t){var e=R0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Za(t){t._valueTracker||(t._valueTracker=r2(t))}function P0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=R0(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function $l(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Cd(t,e){var n=e.checked;return $e({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Rm(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Ur(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function j0(t,e){e=e.checked,e!=null&&Jh(t,"checked",e,!1)}function Ad(t,e){j0(t,e);var n=Ur(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Rd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Rd(t,e.type,Ur(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Pm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Rd(t,e,n){(e!=="number"||$l(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var yo=Array.isArray;function si(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Ur(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Pd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return $e({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function jm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(yo(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ur(n)}}function N0(t,e){var n=Ur(e.value),r=Ur(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Nm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function D0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?D0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var el,V0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(el=el||document.createElement("div"),el.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=el.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ho(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ko={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},s2=["Webkit","ms","Moz","O"];Object.keys(ko).forEach(function(t){s2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ko[e]=ko[t]})});function O0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ko.hasOwnProperty(t)&&ko[t]?(""+e).trim():e+"px"}function L0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=O0(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var i2=$e({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Nd(t,e){if(e){if(i2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function Dd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vd=null;function nf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Od=null,ii=null,oi=null;function Dm(t){if(t=Ta(t)){if(typeof Od!="function")throw Error(q(280));var e=t.stateNode;e&&(e=Hc(e),Od(t.stateNode,t.type,e))}}function M0(t){ii?oi?oi.push(t):oi=[t]:ii=t}function F0(){if(ii){var t=ii,e=oi;if(oi=ii=null,Dm(t),e)for(t=0;t<e.length;t++)Dm(e[t])}}function z0(t,e){return t(e)}function U0(){}var Bu=!1;function B0(t,e,n){if(Bu)return t(e,n);Bu=!0;try{return z0(t,e,n)}finally{Bu=!1,(ii!==null||oi!==null)&&(U0(),F0())}}function qo(t,e){var n=t.stateNode;if(n===null)return null;var r=Hc(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var Ld=!1;if(Qn)try{var ao={};Object.defineProperty(ao,"passive",{get:function(){Ld=!0}}),window.addEventListener("test",ao,ao),window.removeEventListener("test",ao,ao)}catch{Ld=!1}function o2(t,e,n,r,s,i,a,c,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(p){this.onError(p)}}var Co=!1,Hl=null,ql=!1,Md=null,a2={onError:function(t){Co=!0,Hl=t}};function l2(t,e,n,r,s,i,a,c,u){Co=!1,Hl=null,o2.apply(a2,arguments)}function c2(t,e,n,r,s,i,a,c,u){if(l2.apply(this,arguments),Co){if(Co){var d=Hl;Co=!1,Hl=null}else throw Error(q(198));ql||(ql=!0,Md=d)}}function Ns(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function W0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Vm(t){if(Ns(t)!==t)throw Error(q(188))}function u2(t){var e=t.alternate;if(!e){if(e=Ns(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return Vm(s),t;if(i===r)return Vm(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var a=!1,c=s.child;c;){if(c===n){a=!0,n=s,r=i;break}if(c===r){a=!0,r=s,n=i;break}c=c.sibling}if(!a){for(c=i.child;c;){if(c===n){a=!0,n=i,r=s;break}if(c===r){a=!0,r=i,n=s;break}c=c.sibling}if(!a)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function $0(t){return t=u2(t),t!==null?H0(t):null}function H0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=H0(t);if(e!==null)return e;t=t.sibling}return null}var q0=Jt.unstable_scheduleCallback,Om=Jt.unstable_cancelCallback,d2=Jt.unstable_shouldYield,h2=Jt.unstable_requestPaint,Ye=Jt.unstable_now,f2=Jt.unstable_getCurrentPriorityLevel,rf=Jt.unstable_ImmediatePriority,G0=Jt.unstable_UserBlockingPriority,Gl=Jt.unstable_NormalPriority,p2=Jt.unstable_LowPriority,K0=Jt.unstable_IdlePriority,Uc=null,Nn=null;function m2(t){if(Nn&&typeof Nn.onCommitFiberRoot=="function")try{Nn.onCommitFiberRoot(Uc,t,void 0,(t.current.flags&128)===128)}catch{}}var vn=Math.clz32?Math.clz32:v2,g2=Math.log,y2=Math.LN2;function v2(t){return t>>>=0,t===0?32:31-(g2(t)/y2|0)|0}var tl=64,nl=4194304;function vo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Kl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,a=n&268435455;if(a!==0){var c=a&~s;c!==0?r=vo(c):(i&=a,i!==0&&(r=vo(i)))}else a=n&~s,a!==0?r=vo(a):i!==0&&(r=vo(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-vn(e),s=1<<n,r|=t[n],e&=~s;return r}function x2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var a=31-vn(i),c=1<<a,u=s[a];u===-1?(!(c&n)||c&r)&&(s[a]=x2(c,e)):u<=e&&(t.expiredLanes|=c),i&=~c}}function Fd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Y0(){var t=tl;return tl<<=1,!(tl&4194240)&&(tl=64),t}function Wu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Sa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-vn(e),t[e]=n}function w2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-vn(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function sf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-vn(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Ce=0;function Q0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var X0,of,J0,Z0,ev,zd=!1,rl=[],Cr=null,Ar=null,Rr=null,Go=new Map,Ko=new Map,xr=[],S2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Lm(t,e){switch(t){case"focusin":case"focusout":Cr=null;break;case"dragenter":case"dragleave":Ar=null;break;case"mouseover":case"mouseout":Rr=null;break;case"pointerover":case"pointerout":Go.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ko.delete(e.pointerId)}}function lo(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Ta(e),e!==null&&of(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function E2(t,e,n,r,s){switch(e){case"focusin":return Cr=lo(Cr,t,e,n,r,s),!0;case"dragenter":return Ar=lo(Ar,t,e,n,r,s),!0;case"mouseover":return Rr=lo(Rr,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Go.set(i,lo(Go.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Ko.set(i,lo(Ko.get(i)||null,t,e,n,r,s)),!0}return!1}function tv(t){var e=hs(t.target);if(e!==null){var n=Ns(e);if(n!==null){if(e=n.tag,e===13){if(e=W0(n),e!==null){t.blockedOn=e,ev(t.priority,function(){J0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ud(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Vd=r,n.target.dispatchEvent(r),Vd=null}else return e=Ta(n),e!==null&&of(e),t.blockedOn=n,!1;e.shift()}return!0}function Mm(t,e,n){Tl(t)&&n.delete(e)}function T2(){zd=!1,Cr!==null&&Tl(Cr)&&(Cr=null),Ar!==null&&Tl(Ar)&&(Ar=null),Rr!==null&&Tl(Rr)&&(Rr=null),Go.forEach(Mm),Ko.forEach(Mm)}function co(t,e){t.blockedOn===e&&(t.blockedOn=null,zd||(zd=!0,Jt.unstable_scheduleCallback(Jt.unstable_NormalPriority,T2)))}function Yo(t){function e(s){return co(s,t)}if(0<rl.length){co(rl[0],t);for(var n=1;n<rl.length;n++){var r=rl[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Cr!==null&&co(Cr,t),Ar!==null&&co(Ar,t),Rr!==null&&co(Rr,t),Go.forEach(e),Ko.forEach(e),n=0;n<xr.length;n++)r=xr[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<xr.length&&(n=xr[0],n.blockedOn===null);)tv(n),n.blockedOn===null&&xr.shift()}var ai=sr.ReactCurrentBatchConfig,Yl=!0;function b2(t,e,n,r){var s=Ce,i=ai.transition;ai.transition=null;try{Ce=1,af(t,e,n,r)}finally{Ce=s,ai.transition=i}}function I2(t,e,n,r){var s=Ce,i=ai.transition;ai.transition=null;try{Ce=4,af(t,e,n,r)}finally{Ce=s,ai.transition=i}}function af(t,e,n,r){if(Yl){var s=Ud(t,e,n,r);if(s===null)Zu(t,e,r,Ql,n),Lm(t,r);else if(E2(s,t,e,n,r))r.stopPropagation();else if(Lm(t,r),e&4&&-1<S2.indexOf(t)){for(;s!==null;){var i=Ta(s);if(i!==null&&X0(i),i=Ud(t,e,n,r),i===null&&Zu(t,e,r,Ql,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Zu(t,e,r,null,n)}}var Ql=null;function Ud(t,e,n,r){if(Ql=null,t=nf(r),t=hs(t),t!==null)if(e=Ns(t),e===null)t=null;else if(n=e.tag,n===13){if(t=W0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ql=t,null}function nv(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(f2()){case rf:return 1;case G0:return 4;case Gl:case p2:return 16;case K0:return 536870912;default:return 16}default:return 16}}var br=null,lf=null,bl=null;function rv(){if(bl)return bl;var t,e=lf,n=e.length,r,s="value"in br?br.value:br.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var a=n-t;for(r=1;r<=a&&e[n-r]===s[i-r];r++);return bl=s.slice(t,1<r?1-r:void 0)}function Il(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function sl(){return!0}function Fm(){return!1}function tn(t){function e(n,r,s,i,a){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(n=t[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?sl:Fm,this.isPropagationStopped=Fm,this}return $e(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),e}var Di={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},cf=tn(Di),Ea=$e({},Di,{view:0,detail:0}),k2=tn(Ea),$u,Hu,uo,Bc=$e({},Ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==uo&&(uo&&t.type==="mousemove"?($u=t.screenX-uo.screenX,Hu=t.screenY-uo.screenY):Hu=$u=0,uo=t),$u)},movementY:function(t){return"movementY"in t?t.movementY:Hu}}),zm=tn(Bc),C2=$e({},Bc,{dataTransfer:0}),A2=tn(C2),R2=$e({},Ea,{relatedTarget:0}),qu=tn(R2),P2=$e({},Di,{animationName:0,elapsedTime:0,pseudoElement:0}),j2=tn(P2),N2=$e({},Di,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),D2=tn(N2),V2=$e({},Di,{data:0}),Um=tn(V2),O2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},L2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},M2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function F2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=M2[t])?!!e[t]:!1}function uf(){return F2}var z2=$e({},Ea,{key:function(t){if(t.key){var e=O2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?L2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uf,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),U2=tn(z2),B2=$e({},Bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bm=tn(B2),W2=$e({},Ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uf}),$2=tn(W2),H2=$e({},Di,{propertyName:0,elapsedTime:0,pseudoElement:0}),q2=tn(H2),G2=$e({},Bc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),K2=tn(G2),Y2=[9,13,27,32],df=Qn&&"CompositionEvent"in window,Ao=null;Qn&&"documentMode"in document&&(Ao=document.documentMode);var Q2=Qn&&"TextEvent"in window&&!Ao,sv=Qn&&(!df||Ao&&8<Ao&&11>=Ao),Wm=" ",$m=!1;function iv(t,e){switch(t){case"keyup":return Y2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ov(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function X2(t,e){switch(t){case"compositionend":return ov(e);case"keypress":return e.which!==32?null:($m=!0,Wm);case"textInput":return t=e.data,t===Wm&&$m?null:t;default:return null}}function J2(t,e){if(Gs)return t==="compositionend"||!df&&iv(t,e)?(t=rv(),bl=lf=br=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return sv&&e.locale!=="ko"?null:e.data;default:return null}}var Z2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Z2[t.type]:e==="textarea"}function av(t,e,n,r){M0(r),e=Xl(e,"onChange"),0<e.length&&(n=new cf("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Ro=null,Qo=null;function eS(t){vv(t,0)}function Wc(t){var e=Qs(t);if(P0(e))return t}function tS(t,e){if(t==="change")return e}var lv=!1;if(Qn){var Gu;if(Qn){var Ku="oninput"in document;if(!Ku){var qm=document.createElement("div");qm.setAttribute("oninput","return;"),Ku=typeof qm.oninput=="function"}Gu=Ku}else Gu=!1;lv=Gu&&(!document.documentMode||9<document.documentMode)}function Gm(){Ro&&(Ro.detachEvent("onpropertychange",cv),Qo=Ro=null)}function cv(t){if(t.propertyName==="value"&&Wc(Qo)){var e=[];av(e,Qo,t,nf(t)),B0(eS,e)}}function nS(t,e,n){t==="focusin"?(Gm(),Ro=e,Qo=n,Ro.attachEvent("onpropertychange",cv)):t==="focusout"&&Gm()}function rS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wc(Qo)}function sS(t,e){if(t==="click")return Wc(e)}function iS(t,e){if(t==="input"||t==="change")return Wc(e)}function oS(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var En=typeof Object.is=="function"?Object.is:oS;function Xo(t,e){if(En(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Ed.call(e,s)||!En(t[s],e[s]))return!1}return!0}function Km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ym(t,e){var n=Km(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Km(n)}}function uv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?uv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function dv(){for(var t=window,e=$l();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=$l(t.document)}return e}function hf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function aS(t){var e=dv(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&uv(n.ownerDocument.documentElement,n)){if(r!==null&&hf(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Ym(n,i);var a=Ym(n,r);s&&a&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var lS=Qn&&"documentMode"in document&&11>=document.documentMode,Ks=null,Bd=null,Po=null,Wd=!1;function Qm(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wd||Ks==null||Ks!==$l(r)||(r=Ks,"selectionStart"in r&&hf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Xo(Po,r)||(Po=r,r=Xl(Bd,"onSelect"),0<r.length&&(e=new cf("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Ks)))}function il(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ys={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},Yu={},hv={};Qn&&(hv=document.createElement("div").style,"AnimationEvent"in window||(delete Ys.animationend.animation,delete Ys.animationiteration.animation,delete Ys.animationstart.animation),"TransitionEvent"in window||delete Ys.transitionend.transition);function $c(t){if(Yu[t])return Yu[t];if(!Ys[t])return t;var e=Ys[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in hv)return Yu[t]=e[n];return t}var fv=$c("animationend"),pv=$c("animationiteration"),mv=$c("animationstart"),gv=$c("transitionend"),yv=new Map,Xm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xr(t,e){yv.set(t,e),js(e,[t])}for(var Qu=0;Qu<Xm.length;Qu++){var Xu=Xm[Qu],cS=Xu.toLowerCase(),uS=Xu[0].toUpperCase()+Xu.slice(1);Xr(cS,"on"+uS)}Xr(fv,"onAnimationEnd");Xr(pv,"onAnimationIteration");Xr(mv,"onAnimationStart");Xr("dblclick","onDoubleClick");Xr("focusin","onFocus");Xr("focusout","onBlur");Xr(gv,"onTransitionEnd");gi("onMouseEnter",["mouseout","mouseover"]);gi("onMouseLeave",["mouseout","mouseover"]);gi("onPointerEnter",["pointerout","pointerover"]);gi("onPointerLeave",["pointerout","pointerover"]);js("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));js("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));js("onBeforeInput",["compositionend","keypress","textInput","paste"]);js("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));js("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));js("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),dS=new Set("cancel close invalid load scroll toggle".split(" ").concat(xo));function Jm(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,c2(r,e,void 0,t),t.currentTarget=null}function vv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var a=r.length-1;0<=a;a--){var c=r[a],u=c.instance,d=c.currentTarget;if(c=c.listener,u!==i&&s.isPropagationStopped())break e;Jm(s,c,d),i=u}else for(a=0;a<r.length;a++){if(c=r[a],u=c.instance,d=c.currentTarget,c=c.listener,u!==i&&s.isPropagationStopped())break e;Jm(s,c,d),i=u}}}if(ql)throw t=Md,ql=!1,Md=null,t}function Ve(t,e){var n=e[Kd];n===void 0&&(n=e[Kd]=new Set);var r=t+"__bubble";n.has(r)||(xv(e,t,2,!1),n.add(r))}function Ju(t,e,n){var r=0;e&&(r|=4),xv(n,t,r,e)}var ol="_reactListening"+Math.random().toString(36).slice(2);function Jo(t){if(!t[ol]){t[ol]=!0,I0.forEach(function(n){n!=="selectionchange"&&(dS.has(n)||Ju(n,!1,t),Ju(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ol]||(e[ol]=!0,Ju("selectionchange",!1,e))}}function xv(t,e,n,r){switch(nv(e)){case 1:var s=b2;break;case 4:s=I2;break;default:s=af}n=s.bind(null,e,n,t),s=void 0,!Ld||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Zu(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var c=r.stateNode.containerInfo;if(c===s||c.nodeType===8&&c.parentNode===s)break;if(a===4)for(a=r.return;a!==null;){var u=a.tag;if((u===3||u===4)&&(u=a.stateNode.containerInfo,u===s||u.nodeType===8&&u.parentNode===s))return;a=a.return}for(;c!==null;){if(a=hs(c),a===null)return;if(u=a.tag,u===5||u===6){r=i=a;continue e}c=c.parentNode}}r=r.return}B0(function(){var d=i,p=nf(n),y=[];e:{var g=yv.get(t);if(g!==void 0){var T=cf,R=t;switch(t){case"keypress":if(Il(n)===0)break e;case"keydown":case"keyup":T=U2;break;case"focusin":R="focus",T=qu;break;case"focusout":R="blur",T=qu;break;case"beforeblur":case"afterblur":T=qu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=A2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=$2;break;case fv:case pv:case mv:T=j2;break;case gv:T=q2;break;case"scroll":T=k2;break;case"wheel":T=K2;break;case"copy":case"cut":case"paste":T=D2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Bm}var C=(e&4)!==0,V=!C&&t==="scroll",v=C?g!==null?g+"Capture":null:g;C=[];for(var w=d,E;w!==null;){E=w;var N=E.stateNode;if(E.tag===5&&N!==null&&(E=N,v!==null&&(N=qo(w,v),N!=null&&C.push(Zo(w,N,E)))),V)break;w=w.return}0<C.length&&(g=new T(g,R,null,n,p),y.push({event:g,listeners:C}))}}if(!(e&7)){e:{if(g=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",g&&n!==Vd&&(R=n.relatedTarget||n.fromElement)&&(hs(R)||R[Xn]))break e;if((T||g)&&(g=p.window===p?p:(g=p.ownerDocument)?g.defaultView||g.parentWindow:window,T?(R=n.relatedTarget||n.toElement,T=d,R=R?hs(R):null,R!==null&&(V=Ns(R),R!==V||R.tag!==5&&R.tag!==6)&&(R=null)):(T=null,R=d),T!==R)){if(C=zm,N="onMouseLeave",v="onMouseEnter",w="mouse",(t==="pointerout"||t==="pointerover")&&(C=Bm,N="onPointerLeave",v="onPointerEnter",w="pointer"),V=T==null?g:Qs(T),E=R==null?g:Qs(R),g=new C(N,w+"leave",T,n,p),g.target=V,g.relatedTarget=E,N=null,hs(p)===d&&(C=new C(v,w+"enter",R,n,p),C.target=E,C.relatedTarget=V,N=C),V=N,T&&R)t:{for(C=T,v=R,w=0,E=C;E;E=Fs(E))w++;for(E=0,N=v;N;N=Fs(N))E++;for(;0<w-E;)C=Fs(C),w--;for(;0<E-w;)v=Fs(v),E--;for(;w--;){if(C===v||v!==null&&C===v.alternate)break t;C=Fs(C),v=Fs(v)}C=null}else C=null;T!==null&&Zm(y,g,T,C,!1),R!==null&&V!==null&&Zm(y,V,R,C,!0)}}e:{if(g=d?Qs(d):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var M=tS;else if(Hm(g))if(lv)M=iS;else{M=rS;var j=nS}else(T=g.nodeName)&&T.toLowerCase()==="input"&&(g.type==="checkbox"||g.type==="radio")&&(M=sS);if(M&&(M=M(t,d))){av(y,M,n,p);break e}j&&j(t,g,d),t==="focusout"&&(j=g._wrapperState)&&j.controlled&&g.type==="number"&&Rd(g,"number",g.value)}switch(j=d?Qs(d):window,t){case"focusin":(Hm(j)||j.contentEditable==="true")&&(Ks=j,Bd=d,Po=null);break;case"focusout":Po=Bd=Ks=null;break;case"mousedown":Wd=!0;break;case"contextmenu":case"mouseup":case"dragend":Wd=!1,Qm(y,n,p);break;case"selectionchange":if(lS)break;case"keydown":case"keyup":Qm(y,n,p)}var x;if(df)e:{switch(t){case"compositionstart":var m="onCompositionStart";break e;case"compositionend":m="onCompositionEnd";break e;case"compositionupdate":m="onCompositionUpdate";break e}m=void 0}else Gs?iv(t,n)&&(m="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(m="onCompositionStart");m&&(sv&&n.locale!=="ko"&&(Gs||m!=="onCompositionStart"?m==="onCompositionEnd"&&Gs&&(x=rv()):(br=p,lf="value"in br?br.value:br.textContent,Gs=!0)),j=Xl(d,m),0<j.length&&(m=new Um(m,t,null,n,p),y.push({event:m,listeners:j}),x?m.data=x:(x=ov(n),x!==null&&(m.data=x)))),(x=Q2?X2(t,n):J2(t,n))&&(d=Xl(d,"onBeforeInput"),0<d.length&&(p=new Um("onBeforeInput","beforeinput",null,n,p),y.push({event:p,listeners:d}),p.data=x))}vv(y,e)})}function Zo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Xl(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=qo(t,n),i!=null&&r.unshift(Zo(t,i,s)),i=qo(t,e),i!=null&&r.push(Zo(t,i,s))),t=t.return}return r}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Zm(t,e,n,r,s){for(var i=e._reactName,a=[];n!==null&&n!==r;){var c=n,u=c.alternate,d=c.stateNode;if(u!==null&&u===r)break;c.tag===5&&d!==null&&(c=d,s?(u=qo(n,i),u!=null&&a.unshift(Zo(n,u,c))):s||(u=qo(n,i),u!=null&&a.push(Zo(n,u,c)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var hS=/\r\n?/g,fS=/\u0000|\uFFFD/g;function eg(t){return(typeof t=="string"?t:""+t).replace(hS,`
`).replace(fS,"")}function al(t,e,n){if(e=eg(e),eg(t)!==e&&n)throw Error(q(425))}function Jl(){}var $d=null,Hd=null;function qd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gd=typeof setTimeout=="function"?setTimeout:void 0,pS=typeof clearTimeout=="function"?clearTimeout:void 0,tg=typeof Promise=="function"?Promise:void 0,mS=typeof queueMicrotask=="function"?queueMicrotask:typeof tg<"u"?function(t){return tg.resolve(null).then(t).catch(gS)}:Gd;function gS(t){setTimeout(function(){throw t})}function ed(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Yo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Yo(e)}function Pr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ng(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Vi=Math.random().toString(36).slice(2),Pn="__reactFiber$"+Vi,ea="__reactProps$"+Vi,Xn="__reactContainer$"+Vi,Kd="__reactEvents$"+Vi,yS="__reactListeners$"+Vi,vS="__reactHandles$"+Vi;function hs(t){var e=t[Pn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Xn]||n[Pn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ng(t);t!==null;){if(n=t[Pn])return n;t=ng(t)}return e}t=n,n=t.parentNode}return null}function Ta(t){return t=t[Pn]||t[Xn],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Qs(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function Hc(t){return t[ea]||null}var Yd=[],Xs=-1;function Jr(t){return{current:t}}function Le(t){0>Xs||(t.current=Yd[Xs],Yd[Xs]=null,Xs--)}function Ne(t,e){Xs++,Yd[Xs]=t.current,t.current=e}var Br={},bt=Jr(Br),Ut=Jr(!1),_s=Br;function yi(t,e){var n=t.type.contextTypes;if(!n)return Br;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Bt(t){return t=t.childContextTypes,t!=null}function Zl(){Le(Ut),Le(bt)}function rg(t,e,n){if(bt.current!==Br)throw Error(q(168));Ne(bt,e),Ne(Ut,n)}function _v(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,n2(t)||"Unknown",s));return $e({},n,r)}function ec(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Br,_s=bt.current,Ne(bt,t),Ne(Ut,Ut.current),!0}function sg(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=_v(t,e,_s),r.__reactInternalMemoizedMergedChildContext=t,Le(Ut),Le(bt),Ne(bt,t)):Le(Ut),Ne(Ut,n)}var Wn=null,qc=!1,td=!1;function wv(t){Wn===null?Wn=[t]:Wn.push(t)}function xS(t){qc=!0,wv(t)}function Zr(){if(!td&&Wn!==null){td=!0;var t=0,e=Ce;try{var n=Wn;for(Ce=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Wn=null,qc=!1}catch(s){throw Wn!==null&&(Wn=Wn.slice(t+1)),q0(rf,Zr),s}finally{Ce=e,td=!1}}return null}var Js=[],Zs=0,tc=null,nc=0,nn=[],rn=0,ws=null,$n=1,Hn="";function cs(t,e){Js[Zs++]=nc,Js[Zs++]=tc,tc=t,nc=e}function Sv(t,e,n){nn[rn++]=$n,nn[rn++]=Hn,nn[rn++]=ws,ws=t;var r=$n;t=Hn;var s=32-vn(r)-1;r&=~(1<<s),n+=1;var i=32-vn(e)+s;if(30<i){var a=s-s%5;i=(r&(1<<a)-1).toString(32),r>>=a,s-=a,$n=1<<32-vn(e)+s|n<<s|r,Hn=i+t}else $n=1<<i|n<<s|r,Hn=t}function ff(t){t.return!==null&&(cs(t,1),Sv(t,1,0))}function pf(t){for(;t===tc;)tc=Js[--Zs],Js[Zs]=null,nc=Js[--Zs],Js[Zs]=null;for(;t===ws;)ws=nn[--rn],nn[rn]=null,Hn=nn[--rn],nn[rn]=null,$n=nn[--rn],nn[rn]=null}var Xt=null,Yt=null,Me=!1,pn=null;function Ev(t,e){var n=an(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ig(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Xt=t,Yt=Pr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Xt=t,Yt=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ws!==null?{id:$n,overflow:Hn}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=an(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Xt=t,Yt=null,!0):!1;default:return!1}}function Qd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Xd(t){if(Me){var e=Yt;if(e){var n=e;if(!ig(t,e)){if(Qd(t))throw Error(q(418));e=Pr(n.nextSibling);var r=Xt;e&&ig(t,e)?Ev(r,n):(t.flags=t.flags&-4097|2,Me=!1,Xt=t)}}else{if(Qd(t))throw Error(q(418));t.flags=t.flags&-4097|2,Me=!1,Xt=t}}}function og(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Xt=t}function ll(t){if(t!==Xt)return!1;if(!Me)return og(t),Me=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!qd(t.type,t.memoizedProps)),e&&(e=Yt)){if(Qd(t))throw Tv(),Error(q(418));for(;e;)Ev(t,e),e=Pr(e.nextSibling)}if(og(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Yt=Pr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Yt=null}}else Yt=Xt?Pr(t.stateNode.nextSibling):null;return!0}function Tv(){for(var t=Yt;t;)t=Pr(t.nextSibling)}function vi(){Yt=Xt=null,Me=!1}function mf(t){pn===null?pn=[t]:pn.push(t)}var _S=sr.ReactCurrentBatchConfig;function ho(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(a){var c=s.refs;a===null?delete c[i]:c[i]=a},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function cl(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function ag(t){var e=t._init;return e(t._payload)}function bv(t){function e(v,w){if(t){var E=v.deletions;E===null?(v.deletions=[w],v.flags|=16):E.push(w)}}function n(v,w){if(!t)return null;for(;w!==null;)e(v,w),w=w.sibling;return null}function r(v,w){for(v=new Map;w!==null;)w.key!==null?v.set(w.key,w):v.set(w.index,w),w=w.sibling;return v}function s(v,w){return v=Vr(v,w),v.index=0,v.sibling=null,v}function i(v,w,E){return v.index=E,t?(E=v.alternate,E!==null?(E=E.index,E<w?(v.flags|=2,w):E):(v.flags|=2,w)):(v.flags|=1048576,w)}function a(v){return t&&v.alternate===null&&(v.flags|=2),v}function c(v,w,E,N){return w===null||w.tag!==6?(w=ld(E,v.mode,N),w.return=v,w):(w=s(w,E),w.return=v,w)}function u(v,w,E,N){var M=E.type;return M===qs?p(v,w,E.props.children,N,E.key):w!==null&&(w.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===yr&&ag(M)===w.type)?(N=s(w,E.props),N.ref=ho(v,w,E),N.return=v,N):(N=Nl(E.type,E.key,E.props,null,v.mode,N),N.ref=ho(v,w,E),N.return=v,N)}function d(v,w,E,N){return w===null||w.tag!==4||w.stateNode.containerInfo!==E.containerInfo||w.stateNode.implementation!==E.implementation?(w=cd(E,v.mode,N),w.return=v,w):(w=s(w,E.children||[]),w.return=v,w)}function p(v,w,E,N,M){return w===null||w.tag!==7?(w=vs(E,v.mode,N,M),w.return=v,w):(w=s(w,E),w.return=v,w)}function y(v,w,E){if(typeof w=="string"&&w!==""||typeof w=="number")return w=ld(""+w,v.mode,E),w.return=v,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Ja:return E=Nl(w.type,w.key,w.props,null,v.mode,E),E.ref=ho(v,null,w),E.return=v,E;case Hs:return w=cd(w,v.mode,E),w.return=v,w;case yr:var N=w._init;return y(v,N(w._payload),E)}if(yo(w)||oo(w))return w=vs(w,v.mode,E,null),w.return=v,w;cl(v,w)}return null}function g(v,w,E,N){var M=w!==null?w.key:null;if(typeof E=="string"&&E!==""||typeof E=="number")return M!==null?null:c(v,w,""+E,N);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Ja:return E.key===M?u(v,w,E,N):null;case Hs:return E.key===M?d(v,w,E,N):null;case yr:return M=E._init,g(v,w,M(E._payload),N)}if(yo(E)||oo(E))return M!==null?null:p(v,w,E,N,null);cl(v,E)}return null}function T(v,w,E,N,M){if(typeof N=="string"&&N!==""||typeof N=="number")return v=v.get(E)||null,c(w,v,""+N,M);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Ja:return v=v.get(N.key===null?E:N.key)||null,u(w,v,N,M);case Hs:return v=v.get(N.key===null?E:N.key)||null,d(w,v,N,M);case yr:var j=N._init;return T(v,w,E,j(N._payload),M)}if(yo(N)||oo(N))return v=v.get(E)||null,p(w,v,N,M,null);cl(w,N)}return null}function R(v,w,E,N){for(var M=null,j=null,x=w,m=w=0,S=null;x!==null&&m<E.length;m++){x.index>m?(S=x,x=null):S=x.sibling;var I=g(v,x,E[m],N);if(I===null){x===null&&(x=S);break}t&&x&&I.alternate===null&&e(v,x),w=i(I,w,m),j===null?M=I:j.sibling=I,j=I,x=S}if(m===E.length)return n(v,x),Me&&cs(v,m),M;if(x===null){for(;m<E.length;m++)x=y(v,E[m],N),x!==null&&(w=i(x,w,m),j===null?M=x:j.sibling=x,j=x);return Me&&cs(v,m),M}for(x=r(v,x);m<E.length;m++)S=T(x,v,m,E[m],N),S!==null&&(t&&S.alternate!==null&&x.delete(S.key===null?m:S.key),w=i(S,w,m),j===null?M=S:j.sibling=S,j=S);return t&&x.forEach(function(k){return e(v,k)}),Me&&cs(v,m),M}function C(v,w,E,N){var M=oo(E);if(typeof M!="function")throw Error(q(150));if(E=M.call(E),E==null)throw Error(q(151));for(var j=M=null,x=w,m=w=0,S=null,I=E.next();x!==null&&!I.done;m++,I=E.next()){x.index>m?(S=x,x=null):S=x.sibling;var k=g(v,x,I.value,N);if(k===null){x===null&&(x=S);break}t&&x&&k.alternate===null&&e(v,x),w=i(k,w,m),j===null?M=k:j.sibling=k,j=k,x=S}if(I.done)return n(v,x),Me&&cs(v,m),M;if(x===null){for(;!I.done;m++,I=E.next())I=y(v,I.value,N),I!==null&&(w=i(I,w,m),j===null?M=I:j.sibling=I,j=I);return Me&&cs(v,m),M}for(x=r(v,x);!I.done;m++,I=E.next())I=T(x,v,m,I.value,N),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?m:I.key),w=i(I,w,m),j===null?M=I:j.sibling=I,j=I);return t&&x.forEach(function(A){return e(v,A)}),Me&&cs(v,m),M}function V(v,w,E,N){if(typeof E=="object"&&E!==null&&E.type===qs&&E.key===null&&(E=E.props.children),typeof E=="object"&&E!==null){switch(E.$$typeof){case Ja:e:{for(var M=E.key,j=w;j!==null;){if(j.key===M){if(M=E.type,M===qs){if(j.tag===7){n(v,j.sibling),w=s(j,E.props.children),w.return=v,v=w;break e}}else if(j.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===yr&&ag(M)===j.type){n(v,j.sibling),w=s(j,E.props),w.ref=ho(v,j,E),w.return=v,v=w;break e}n(v,j);break}else e(v,j);j=j.sibling}E.type===qs?(w=vs(E.props.children,v.mode,N,E.key),w.return=v,v=w):(N=Nl(E.type,E.key,E.props,null,v.mode,N),N.ref=ho(v,w,E),N.return=v,v=N)}return a(v);case Hs:e:{for(j=E.key;w!==null;){if(w.key===j)if(w.tag===4&&w.stateNode.containerInfo===E.containerInfo&&w.stateNode.implementation===E.implementation){n(v,w.sibling),w=s(w,E.children||[]),w.return=v,v=w;break e}else{n(v,w);break}else e(v,w);w=w.sibling}w=cd(E,v.mode,N),w.return=v,v=w}return a(v);case yr:return j=E._init,V(v,w,j(E._payload),N)}if(yo(E))return R(v,w,E,N);if(oo(E))return C(v,w,E,N);cl(v,E)}return typeof E=="string"&&E!==""||typeof E=="number"?(E=""+E,w!==null&&w.tag===6?(n(v,w.sibling),w=s(w,E),w.return=v,v=w):(n(v,w),w=ld(E,v.mode,N),w.return=v,v=w),a(v)):n(v,w)}return V}var xi=bv(!0),Iv=bv(!1),rc=Jr(null),sc=null,ei=null,gf=null;function yf(){gf=ei=sc=null}function vf(t){var e=rc.current;Le(rc),t._currentValue=e}function Jd(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function li(t,e){sc=t,gf=ei=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(zt=!0),t.firstContext=null)}function cn(t){var e=t._currentValue;if(gf!==t)if(t={context:t,memoizedValue:e,next:null},ei===null){if(sc===null)throw Error(q(308));ei=t,sc.dependencies={lanes:0,firstContext:t}}else ei=ei.next=t;return e}var fs=null;function xf(t){fs===null?fs=[t]:fs.push(t)}function kv(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,xf(e)):(n.next=s.next,s.next=n),e.interleaved=n,Jn(t,r)}function Jn(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var vr=!1;function _f(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Cv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Kn(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function jr(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ee&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Jn(t,n)}return s=r.interleaved,s===null?(e.next=e,xf(r)):(e.next=s.next,s.next=e),r.interleaved=e,Jn(t,n)}function kl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,sf(t,n)}}function lg(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ic(t,e,n,r){var s=t.updateQueue;vr=!1;var i=s.firstBaseUpdate,a=s.lastBaseUpdate,c=s.shared.pending;if(c!==null){s.shared.pending=null;var u=c,d=u.next;u.next=null,a===null?i=d:a.next=d,a=u;var p=t.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==a&&(c===null?p.firstBaseUpdate=d:c.next=d,p.lastBaseUpdate=u))}if(i!==null){var y=s.baseState;a=0,p=d=u=null,c=i;do{var g=c.lane,T=c.eventTime;if((r&g)===g){p!==null&&(p=p.next={eventTime:T,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var R=t,C=c;switch(g=e,T=n,C.tag){case 1:if(R=C.payload,typeof R=="function"){y=R.call(T,y,g);break e}y=R;break e;case 3:R.flags=R.flags&-65537|128;case 0:if(R=C.payload,g=typeof R=="function"?R.call(T,y,g):R,g==null)break e;y=$e({},y,g);break e;case 2:vr=!0}}c.callback!==null&&c.lane!==0&&(t.flags|=64,g=s.effects,g===null?s.effects=[c]:g.push(c))}else T={eventTime:T,lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(d=p=T,u=y):p=p.next=T,a|=g;if(c=c.next,c===null){if(c=s.shared.pending,c===null)break;g=c,c=g.next,g.next=null,s.lastBaseUpdate=g,s.shared.pending=null}}while(!0);if(p===null&&(u=y),s.baseState=u,s.firstBaseUpdate=d,s.lastBaseUpdate=p,e=s.shared.interleaved,e!==null){s=e;do a|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);Es|=a,t.lanes=a,t.memoizedState=y}}function cg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var ba={},Dn=Jr(ba),ta=Jr(ba),na=Jr(ba);function ps(t){if(t===ba)throw Error(q(174));return t}function wf(t,e){switch(Ne(na,e),Ne(ta,t),Ne(Dn,ba),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=jd(e,t)}Le(Dn),Ne(Dn,e)}function _i(){Le(Dn),Le(ta),Le(na)}function Av(t){ps(na.current);var e=ps(Dn.current),n=jd(e,t.type);e!==n&&(Ne(ta,t),Ne(Dn,n))}function Sf(t){ta.current===t&&(Le(Dn),Le(ta))}var Ue=Jr(0);function oc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nd=[];function Ef(){for(var t=0;t<nd.length;t++)nd[t]._workInProgressVersionPrimary=null;nd.length=0}var Cl=sr.ReactCurrentDispatcher,rd=sr.ReactCurrentBatchConfig,Ss=0,We=null,nt=null,ut=null,ac=!1,jo=!1,ra=0,wS=0;function xt(){throw Error(q(321))}function Tf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!En(t[n],e[n]))return!1;return!0}function bf(t,e,n,r,s,i){if(Ss=i,We=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Cl.current=t===null||t.memoizedState===null?bS:IS,t=n(r,s),jo){i=0;do{if(jo=!1,ra=0,25<=i)throw Error(q(301));i+=1,ut=nt=null,e.updateQueue=null,Cl.current=kS,t=n(r,s)}while(jo)}if(Cl.current=lc,e=nt!==null&&nt.next!==null,Ss=0,ut=nt=We=null,ac=!1,e)throw Error(q(300));return t}function If(){var t=ra!==0;return ra=0,t}function An(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ut===null?We.memoizedState=ut=t:ut=ut.next=t,ut}function un(){if(nt===null){var t=We.alternate;t=t!==null?t.memoizedState:null}else t=nt.next;var e=ut===null?We.memoizedState:ut.next;if(e!==null)ut=e,nt=t;else{if(t===null)throw Error(q(310));nt=t,t={memoizedState:nt.memoizedState,baseState:nt.baseState,baseQueue:nt.baseQueue,queue:nt.queue,next:null},ut===null?We.memoizedState=ut=t:ut=ut.next=t}return ut}function sa(t,e){return typeof e=="function"?e(t):e}function sd(t){var e=un(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=nt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var a=s.next;s.next=i.next,i.next=a}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var c=a=null,u=null,d=i;do{var p=d.lane;if((Ss&p)===p)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var y={lane:p,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(c=u=y,a=r):u=u.next=y,We.lanes|=p,Es|=p}d=d.next}while(d!==null&&d!==i);u===null?a=r:u.next=c,En(r,e.memoizedState)||(zt=!0),e.memoizedState=r,e.baseState=a,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,We.lanes|=i,Es|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function id(t){var e=un(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do i=t(i,a.action),a=a.next;while(a!==s);En(i,e.memoizedState)||(zt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function Rv(){}function Pv(t,e){var n=We,r=un(),s=e(),i=!En(r.memoizedState,s);if(i&&(r.memoizedState=s,zt=!0),r=r.queue,kf(Dv.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||ut!==null&&ut.memoizedState.tag&1){if(n.flags|=2048,ia(9,Nv.bind(null,n,r,s,e),void 0,null),dt===null)throw Error(q(349));Ss&30||jv(n,e,s)}return s}function jv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=We.updateQueue,e===null?(e={lastEffect:null,stores:null},We.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Nv(t,e,n,r){e.value=n,e.getSnapshot=r,Vv(e)&&Ov(t)}function Dv(t,e,n){return n(function(){Vv(e)&&Ov(t)})}function Vv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!En(t,n)}catch{return!0}}function Ov(t){var e=Jn(t,1);e!==null&&xn(e,t,1,-1)}function ug(t){var e=An();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},e.queue=t,t=t.dispatch=TS.bind(null,We,t),[e.memoizedState,t]}function ia(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=We.updateQueue,e===null?(e={lastEffect:null,stores:null},We.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function Lv(){return un().memoizedState}function Al(t,e,n,r){var s=An();We.flags|=t,s.memoizedState=ia(1|e,n,void 0,r===void 0?null:r)}function Gc(t,e,n,r){var s=un();r=r===void 0?null:r;var i=void 0;if(nt!==null){var a=nt.memoizedState;if(i=a.destroy,r!==null&&Tf(r,a.deps)){s.memoizedState=ia(e,n,i,r);return}}We.flags|=t,s.memoizedState=ia(1|e,n,i,r)}function dg(t,e){return Al(8390656,8,t,e)}function kf(t,e){return Gc(2048,8,t,e)}function Mv(t,e){return Gc(4,2,t,e)}function Fv(t,e){return Gc(4,4,t,e)}function zv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Uv(t,e,n){return n=n!=null?n.concat([t]):null,Gc(4,4,zv.bind(null,e,t),n)}function Cf(){}function Bv(t,e){var n=un();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Tf(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function Wv(t,e){var n=un();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Tf(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function $v(t,e,n){return Ss&21?(En(n,e)||(n=Y0(),We.lanes|=n,Es|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,zt=!0),t.memoizedState=n)}function SS(t,e){var n=Ce;Ce=n!==0&&4>n?n:4,t(!0);var r=rd.transition;rd.transition={};try{t(!1),e()}finally{Ce=n,rd.transition=r}}function Hv(){return un().memoizedState}function ES(t,e,n){var r=Dr(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},qv(t))Gv(e,n);else if(n=kv(t,e,n,r),n!==null){var s=jt();xn(n,t,r,s),Kv(n,e,r)}}function TS(t,e,n){var r=Dr(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(qv(t))Gv(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var a=e.lastRenderedState,c=i(a,n);if(s.hasEagerState=!0,s.eagerState=c,En(c,a)){var u=e.interleaved;u===null?(s.next=s,xf(e)):(s.next=u.next,u.next=s),e.interleaved=s;return}}catch{}finally{}n=kv(t,e,s,r),n!==null&&(s=jt(),xn(n,t,r,s),Kv(n,e,r))}}function qv(t){var e=t.alternate;return t===We||e!==null&&e===We}function Gv(t,e){jo=ac=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Kv(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,sf(t,n)}}var lc={readContext:cn,useCallback:xt,useContext:xt,useEffect:xt,useImperativeHandle:xt,useInsertionEffect:xt,useLayoutEffect:xt,useMemo:xt,useReducer:xt,useRef:xt,useState:xt,useDebugValue:xt,useDeferredValue:xt,useTransition:xt,useMutableSource:xt,useSyncExternalStore:xt,useId:xt,unstable_isNewReconciler:!1},bS={readContext:cn,useCallback:function(t,e){return An().memoizedState=[t,e===void 0?null:e],t},useContext:cn,useEffect:dg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Al(4194308,4,zv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Al(4194308,4,t,e)},useInsertionEffect:function(t,e){return Al(4,2,t,e)},useMemo:function(t,e){var n=An();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=An();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=ES.bind(null,We,t),[r.memoizedState,t]},useRef:function(t){var e=An();return t={current:t},e.memoizedState=t},useState:ug,useDebugValue:Cf,useDeferredValue:function(t){return An().memoizedState=t},useTransition:function(){var t=ug(!1),e=t[0];return t=SS.bind(null,t[1]),An().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=We,s=An();if(Me){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),dt===null)throw Error(q(349));Ss&30||jv(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,dg(Dv.bind(null,r,i,t),[t]),r.flags|=2048,ia(9,Nv.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=An(),e=dt.identifierPrefix;if(Me){var n=Hn,r=$n;n=(r&~(1<<32-vn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=ra++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=wS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},IS={readContext:cn,useCallback:Bv,useContext:cn,useEffect:kf,useImperativeHandle:Uv,useInsertionEffect:Mv,useLayoutEffect:Fv,useMemo:Wv,useReducer:sd,useRef:Lv,useState:function(){return sd(sa)},useDebugValue:Cf,useDeferredValue:function(t){var e=un();return $v(e,nt.memoizedState,t)},useTransition:function(){var t=sd(sa)[0],e=un().memoizedState;return[t,e]},useMutableSource:Rv,useSyncExternalStore:Pv,useId:Hv,unstable_isNewReconciler:!1},kS={readContext:cn,useCallback:Bv,useContext:cn,useEffect:kf,useImperativeHandle:Uv,useInsertionEffect:Mv,useLayoutEffect:Fv,useMemo:Wv,useReducer:id,useRef:Lv,useState:function(){return id(sa)},useDebugValue:Cf,useDeferredValue:function(t){var e=un();return nt===null?e.memoizedState=t:$v(e,nt.memoizedState,t)},useTransition:function(){var t=id(sa)[0],e=un().memoizedState;return[t,e]},useMutableSource:Rv,useSyncExternalStore:Pv,useId:Hv,unstable_isNewReconciler:!1};function hn(t,e){if(t&&t.defaultProps){e=$e({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Zd(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:$e({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Kc={isMounted:function(t){return(t=t._reactInternals)?Ns(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=jt(),s=Dr(t),i=Kn(r,s);i.payload=e,n!=null&&(i.callback=n),e=jr(t,i,s),e!==null&&(xn(e,t,s,r),kl(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=jt(),s=Dr(t),i=Kn(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=jr(t,i,s),e!==null&&(xn(e,t,s,r),kl(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=jt(),r=Dr(t),s=Kn(n,r);s.tag=2,e!=null&&(s.callback=e),e=jr(t,s,r),e!==null&&(xn(e,t,r,n),kl(e,t,r))}};function hg(t,e,n,r,s,i,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,a):e.prototype&&e.prototype.isPureReactComponent?!Xo(n,r)||!Xo(s,i):!0}function Yv(t,e,n){var r=!1,s=Br,i=e.contextType;return typeof i=="object"&&i!==null?i=cn(i):(s=Bt(e)?_s:bt.current,r=e.contextTypes,i=(r=r!=null)?yi(t,s):Br),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Kc,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function fg(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Kc.enqueueReplaceState(e,e.state,null)}function eh(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},_f(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=cn(i):(i=Bt(e)?_s:bt.current,s.context=yi(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Zd(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Kc.enqueueReplaceState(s,s.state,null),ic(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function wi(t,e){try{var n="",r=e;do n+=t2(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function od(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function th(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var CS=typeof WeakMap=="function"?WeakMap:Map;function Qv(t,e,n){n=Kn(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){uc||(uc=!0,dh=r),th(t,e)},n}function Xv(t,e,n){n=Kn(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){th(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){th(t,e),typeof r!="function"&&(Nr===null?Nr=new Set([this]):Nr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function pg(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new CS;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=BS.bind(null,t,e,n),e.then(t,t))}function mg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function gg(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Kn(-1,1),e.tag=2,jr(n,e,1))),n.lanes|=1),t)}var AS=sr.ReactCurrentOwner,zt=!1;function Rt(t,e,n,r){e.child=t===null?Iv(e,null,n,r):xi(e,t.child,n,r)}function yg(t,e,n,r,s){n=n.render;var i=e.ref;return li(e,s),r=bf(t,e,n,r,i,s),n=If(),t!==null&&!zt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Zn(t,e,s)):(Me&&n&&ff(e),e.flags|=1,Rt(t,e,r,s),e.child)}function vg(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Of(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,Jv(t,e,i,r,s)):(t=Nl(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:Xo,n(a,r)&&t.ref===e.ref)return Zn(t,e,s)}return e.flags|=1,t=Vr(i,r),t.ref=e.ref,t.return=e,e.child=t}function Jv(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Xo(i,r)&&t.ref===e.ref)if(zt=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(zt=!0);else return e.lanes=t.lanes,Zn(t,e,s)}return nh(t,e,n,r,s)}function Zv(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ne(ni,Kt),Kt|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ne(ni,Kt),Kt|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ne(ni,Kt),Kt|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Ne(ni,Kt),Kt|=r;return Rt(t,e,s,n),e.child}function e1(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function nh(t,e,n,r,s){var i=Bt(n)?_s:bt.current;return i=yi(e,i),li(e,s),n=bf(t,e,n,r,i,s),r=If(),t!==null&&!zt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Zn(t,e,s)):(Me&&r&&ff(e),e.flags|=1,Rt(t,e,n,s),e.child)}function xg(t,e,n,r,s){if(Bt(n)){var i=!0;ec(e)}else i=!1;if(li(e,s),e.stateNode===null)Rl(t,e),Yv(e,n,r),eh(e,n,r,s),r=!0;else if(t===null){var a=e.stateNode,c=e.memoizedProps;a.props=c;var u=a.context,d=n.contextType;typeof d=="object"&&d!==null?d=cn(d):(d=Bt(n)?_s:bt.current,d=yi(e,d));var p=n.getDerivedStateFromProps,y=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function";y||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==r||u!==d)&&fg(e,a,r,d),vr=!1;var g=e.memoizedState;a.state=g,ic(e,r,a,s),u=e.memoizedState,c!==r||g!==u||Ut.current||vr?(typeof p=="function"&&(Zd(e,n,p,r),u=e.memoizedState),(c=vr||hg(e,n,c,r,g,u,d))?(y||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),a.props=r,a.state=u,a.context=d,r=c):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{a=e.stateNode,Cv(t,e),c=e.memoizedProps,d=e.type===e.elementType?c:hn(e.type,c),a.props=d,y=e.pendingProps,g=a.context,u=n.contextType,typeof u=="object"&&u!==null?u=cn(u):(u=Bt(n)?_s:bt.current,u=yi(e,u));var T=n.getDerivedStateFromProps;(p=typeof T=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==y||g!==u)&&fg(e,a,r,u),vr=!1,g=e.memoizedState,a.state=g,ic(e,r,a,s);var R=e.memoizedState;c!==y||g!==R||Ut.current||vr?(typeof T=="function"&&(Zd(e,n,T,r),R=e.memoizedState),(d=vr||hg(e,n,d,r,g,R,u)||!1)?(p||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,R,u),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,R,u)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=R),a.props=r,a.state=R,a.context=u,r=d):(typeof a.componentDidUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&g===t.memoizedState||(e.flags|=1024),r=!1)}return rh(t,e,n,r,i,s)}function rh(t,e,n,r,s,i){e1(t,e);var a=(e.flags&128)!==0;if(!r&&!a)return s&&sg(e,n,!1),Zn(t,e,i);r=e.stateNode,AS.current=e;var c=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&a?(e.child=xi(e,t.child,null,i),e.child=xi(e,null,c,i)):Rt(t,e,c,i),e.memoizedState=r.state,s&&sg(e,n,!0),e.child}function t1(t){var e=t.stateNode;e.pendingContext?rg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&rg(t,e.context,!1),wf(t,e.containerInfo)}function _g(t,e,n,r,s){return vi(),mf(s),e.flags|=256,Rt(t,e,n,r),e.child}var sh={dehydrated:null,treeContext:null,retryLane:0};function ih(t){return{baseLanes:t,cachePool:null,transitions:null}}function n1(t,e,n){var r=e.pendingProps,s=Ue.current,i=!1,a=(e.flags&128)!==0,c;if((c=a)||(c=t!==null&&t.memoizedState===null?!1:(s&2)!==0),c?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Ne(Ue,s&1),t===null)return Xd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=r.children,t=r.fallback,i?(r=e.mode,i=e.child,a={mode:"hidden",children:a},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=a):i=Xc(a,r,0,null),t=vs(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=ih(n),e.memoizedState=sh,t):Af(e,a));if(s=t.memoizedState,s!==null&&(c=s.dehydrated,c!==null))return RS(t,e,a,r,c,s,n);if(i){i=r.fallback,a=e.mode,s=t.child,c=s.sibling;var u={mode:"hidden",children:r.children};return!(a&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Vr(s,u),r.subtreeFlags=s.subtreeFlags&14680064),c!==null?i=Vr(c,i):(i=vs(i,a,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,a=t.child.memoizedState,a=a===null?ih(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=t.childLanes&~n,e.memoizedState=sh,r}return i=t.child,t=i.sibling,r=Vr(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Af(t,e){return e=Xc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ul(t,e,n,r){return r!==null&&mf(r),xi(e,t.child,null,n),t=Af(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function RS(t,e,n,r,s,i,a){if(n)return e.flags&256?(e.flags&=-257,r=od(Error(q(422))),ul(t,e,a,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Xc({mode:"visible",children:r.children},s,0,null),i=vs(i,s,a,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&xi(e,t.child,null,a),e.child.memoizedState=ih(a),e.memoizedState=sh,i);if(!(e.mode&1))return ul(t,e,a,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var c=r.dgst;return r=c,i=Error(q(419)),r=od(i,r,void 0),ul(t,e,a,r)}if(c=(a&t.childLanes)!==0,zt||c){if(r=dt,r!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|a)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Jn(t,s),xn(r,t,s,-1))}return Vf(),r=od(Error(q(421))),ul(t,e,a,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=WS.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Yt=Pr(s.nextSibling),Xt=e,Me=!0,pn=null,t!==null&&(nn[rn++]=$n,nn[rn++]=Hn,nn[rn++]=ws,$n=t.id,Hn=t.overflow,ws=e),e=Af(e,r.children),e.flags|=4096,e)}function wg(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Jd(t.return,e,n)}function ad(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function r1(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(Rt(t,e,r.children,n),r=Ue.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&wg(t,n,e);else if(t.tag===19)wg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Ne(Ue,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&oc(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),ad(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&oc(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}ad(e,!0,n,null,i);break;case"together":ad(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Rl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Zn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Es|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=Vr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Vr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function PS(t,e,n){switch(e.tag){case 3:t1(e),vi();break;case 5:Av(e);break;case 1:Bt(e.type)&&ec(e);break;case 4:wf(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Ne(rc,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Ne(Ue,Ue.current&1),e.flags|=128,null):n&e.child.childLanes?n1(t,e,n):(Ne(Ue,Ue.current&1),t=Zn(t,e,n),t!==null?t.sibling:null);Ne(Ue,Ue.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return r1(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ne(Ue,Ue.current),r)break;return null;case 22:case 23:return e.lanes=0,Zv(t,e,n)}return Zn(t,e,n)}var s1,oh,i1,o1;s1=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};oh=function(){};i1=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,ps(Dn.current);var i=null;switch(n){case"input":s=Cd(t,s),r=Cd(t,r),i=[];break;case"select":s=$e({},s,{value:void 0}),r=$e({},r,{value:void 0}),i=[];break;case"textarea":s=Pd(t,s),r=Pd(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Jl)}Nd(n,r);var a;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var c=s[d];for(a in c)c.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&($o.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var u=r[d];if(c=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&u!==c&&(u!=null||c!=null))if(d==="style")if(c){for(a in c)!c.hasOwnProperty(a)||u&&u.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in u)u.hasOwnProperty(a)&&c[a]!==u[a]&&(n||(n={}),n[a]=u[a])}else n||(i||(i=[]),i.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,c=c?c.__html:void 0,u!=null&&c!==u&&(i=i||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&($o.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&Ve("scroll",t),i||c===u||(i=[])):(i=i||[]).push(d,u))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};o1=function(t,e,n,r){n!==r&&(e.flags|=4)};function fo(t,e){if(!Me)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function _t(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function jS(t,e,n){var r=e.pendingProps;switch(pf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _t(e),null;case 1:return Bt(e.type)&&Zl(),_t(e),null;case 3:return r=e.stateNode,_i(),Le(Ut),Le(bt),Ef(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(ll(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,pn!==null&&(ph(pn),pn=null))),oh(t,e),_t(e),null;case 5:Sf(e);var s=ps(na.current);if(n=e.type,t!==null&&e.stateNode!=null)i1(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return _t(e),null}if(t=ps(Dn.current),ll(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Pn]=e,r[ea]=i,t=(e.mode&1)!==0,n){case"dialog":Ve("cancel",r),Ve("close",r);break;case"iframe":case"object":case"embed":Ve("load",r);break;case"video":case"audio":for(s=0;s<xo.length;s++)Ve(xo[s],r);break;case"source":Ve("error",r);break;case"img":case"image":case"link":Ve("error",r),Ve("load",r);break;case"details":Ve("toggle",r);break;case"input":Rm(r,i),Ve("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ve("invalid",r);break;case"textarea":jm(r,i),Ve("invalid",r)}Nd(n,i),s=null;for(var a in i)if(i.hasOwnProperty(a)){var c=i[a];a==="children"?typeof c=="string"?r.textContent!==c&&(i.suppressHydrationWarning!==!0&&al(r.textContent,c,t),s=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(i.suppressHydrationWarning!==!0&&al(r.textContent,c,t),s=["children",""+c]):$o.hasOwnProperty(a)&&c!=null&&a==="onScroll"&&Ve("scroll",r)}switch(n){case"input":Za(r),Pm(r,i,!0);break;case"textarea":Za(r),Nm(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Jl)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=D0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=a.createElement(n,{is:r.is}):(t=a.createElement(n),n==="select"&&(a=t,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):t=a.createElementNS(t,n),t[Pn]=e,t[ea]=r,s1(t,e,!1,!1),e.stateNode=t;e:{switch(a=Dd(n,r),n){case"dialog":Ve("cancel",t),Ve("close",t),s=r;break;case"iframe":case"object":case"embed":Ve("load",t),s=r;break;case"video":case"audio":for(s=0;s<xo.length;s++)Ve(xo[s],t);s=r;break;case"source":Ve("error",t),s=r;break;case"img":case"image":case"link":Ve("error",t),Ve("load",t),s=r;break;case"details":Ve("toggle",t),s=r;break;case"input":Rm(t,r),s=Cd(t,r),Ve("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=$e({},r,{value:void 0}),Ve("invalid",t);break;case"textarea":jm(t,r),s=Pd(t,r),Ve("invalid",t);break;default:s=r}Nd(n,s),c=s;for(i in c)if(c.hasOwnProperty(i)){var u=c[i];i==="style"?L0(t,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&V0(t,u)):i==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Ho(t,u):typeof u=="number"&&Ho(t,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&($o.hasOwnProperty(i)?u!=null&&i==="onScroll"&&Ve("scroll",t):u!=null&&Jh(t,i,u,a))}switch(n){case"input":Za(t),Pm(t,r,!1);break;case"textarea":Za(t),Nm(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Ur(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?si(t,!!r.multiple,i,!1):r.defaultValue!=null&&si(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Jl)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _t(e),null;case 6:if(t&&e.stateNode!=null)o1(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=ps(na.current),ps(Dn.current),ll(e)){if(r=e.stateNode,n=e.memoizedProps,r[Pn]=e,(i=r.nodeValue!==n)&&(t=Xt,t!==null))switch(t.tag){case 3:al(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&al(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pn]=e,e.stateNode=r}return _t(e),null;case 13:if(Le(Ue),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Me&&Yt!==null&&e.mode&1&&!(e.flags&128))Tv(),vi(),e.flags|=98560,i=!1;else if(i=ll(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[Pn]=e}else vi(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_t(e),i=!1}else pn!==null&&(ph(pn),pn=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||Ue.current&1?st===0&&(st=3):Vf())),e.updateQueue!==null&&(e.flags|=4),_t(e),null);case 4:return _i(),oh(t,e),t===null&&Jo(e.stateNode.containerInfo),_t(e),null;case 10:return vf(e.type._context),_t(e),null;case 17:return Bt(e.type)&&Zl(),_t(e),null;case 19:if(Le(Ue),i=e.memoizedState,i===null)return _t(e),null;if(r=(e.flags&128)!==0,a=i.rendering,a===null)if(r)fo(i,!1);else{if(st!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=oc(t),a!==null){for(e.flags|=128,fo(i,!1),r=a.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,t=a.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ne(Ue,Ue.current&1|2),e.child}t=t.sibling}i.tail!==null&&Ye()>Si&&(e.flags|=128,r=!0,fo(i,!1),e.lanes=4194304)}else{if(!r)if(t=oc(a),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),fo(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!Me)return _t(e),null}else 2*Ye()-i.renderingStartTime>Si&&n!==1073741824&&(e.flags|=128,r=!0,fo(i,!1),e.lanes=4194304);i.isBackwards?(a.sibling=e.child,e.child=a):(n=i.last,n!==null?n.sibling=a:e.child=a,i.last=a)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ye(),e.sibling=null,n=Ue.current,Ne(Ue,r?n&1|2:n&1),e):(_t(e),null);case 22:case 23:return Df(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Kt&1073741824&&(_t(e),e.subtreeFlags&6&&(e.flags|=8192)):_t(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function NS(t,e){switch(pf(e),e.tag){case 1:return Bt(e.type)&&Zl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _i(),Le(Ut),Le(bt),Ef(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Sf(e),null;case 13:if(Le(Ue),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));vi()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Le(Ue),null;case 4:return _i(),null;case 10:return vf(e.type._context),null;case 22:case 23:return Df(),null;case 24:return null;default:return null}}var dl=!1,Et=!1,DS=typeof WeakSet=="function"?WeakSet:Set,J=null;function ti(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ge(t,e,r)}else n.current=null}function ah(t,e,n){try{n()}catch(r){Ge(t,e,r)}}var Sg=!1;function VS(t,e){if($d=Yl,t=dv(),hf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,c=-1,u=-1,d=0,p=0,y=t,g=null;t:for(;;){for(var T;y!==n||s!==0&&y.nodeType!==3||(c=a+s),y!==i||r!==0&&y.nodeType!==3||(u=a+r),y.nodeType===3&&(a+=y.nodeValue.length),(T=y.firstChild)!==null;)g=y,y=T;for(;;){if(y===t)break t;if(g===n&&++d===s&&(c=a),g===i&&++p===r&&(u=a),(T=y.nextSibling)!==null)break;y=g,g=y.parentNode}y=T}n=c===-1||u===-1?null:{start:c,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Hd={focusedElem:t,selectionRange:n},Yl=!1,J=e;J!==null;)if(e=J,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,J=t;else for(;J!==null;){e=J;try{var R=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(R!==null){var C=R.memoizedProps,V=R.memoizedState,v=e.stateNode,w=v.getSnapshotBeforeUpdate(e.elementType===e.type?C:hn(e.type,C),V);v.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var E=e.stateNode.containerInfo;E.nodeType===1?E.textContent="":E.nodeType===9&&E.documentElement&&E.removeChild(E.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(N){Ge(e,e.return,N)}if(t=e.sibling,t!==null){t.return=e.return,J=t;break}J=e.return}return R=Sg,Sg=!1,R}function No(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&ah(e,n,i)}s=s.next}while(s!==r)}}function Yc(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function lh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function a1(t){var e=t.alternate;e!==null&&(t.alternate=null,a1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Pn],delete e[ea],delete e[Kd],delete e[yS],delete e[vS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function l1(t){return t.tag===5||t.tag===3||t.tag===4}function Eg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||l1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ch(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Jl));else if(r!==4&&(t=t.child,t!==null))for(ch(t,e,n),t=t.sibling;t!==null;)ch(t,e,n),t=t.sibling}function uh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(uh(t,e,n),t=t.sibling;t!==null;)uh(t,e,n),t=t.sibling}var ft=null,fn=!1;function mr(t,e,n){for(n=n.child;n!==null;)c1(t,e,n),n=n.sibling}function c1(t,e,n){if(Nn&&typeof Nn.onCommitFiberUnmount=="function")try{Nn.onCommitFiberUnmount(Uc,n)}catch{}switch(n.tag){case 5:Et||ti(n,e);case 6:var r=ft,s=fn;ft=null,mr(t,e,n),ft=r,fn=s,ft!==null&&(fn?(t=ft,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):ft.removeChild(n.stateNode));break;case 18:ft!==null&&(fn?(t=ft,n=n.stateNode,t.nodeType===8?ed(t.parentNode,n):t.nodeType===1&&ed(t,n),Yo(t)):ed(ft,n.stateNode));break;case 4:r=ft,s=fn,ft=n.stateNode.containerInfo,fn=!0,mr(t,e,n),ft=r,fn=s;break;case 0:case 11:case 14:case 15:if(!Et&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,a=i.destroy;i=i.tag,a!==void 0&&(i&2||i&4)&&ah(n,e,a),s=s.next}while(s!==r)}mr(t,e,n);break;case 1:if(!Et&&(ti(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){Ge(n,e,c)}mr(t,e,n);break;case 21:mr(t,e,n);break;case 22:n.mode&1?(Et=(r=Et)||n.memoizedState!==null,mr(t,e,n),Et=r):mr(t,e,n);break;default:mr(t,e,n)}}function Tg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new DS),e.forEach(function(r){var s=$S.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function dn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,a=e,c=a;e:for(;c!==null;){switch(c.tag){case 5:ft=c.stateNode,fn=!1;break e;case 3:ft=c.stateNode.containerInfo,fn=!0;break e;case 4:ft=c.stateNode.containerInfo,fn=!0;break e}c=c.return}if(ft===null)throw Error(q(160));c1(i,a,s),ft=null,fn=!1;var u=s.alternate;u!==null&&(u.return=null),s.return=null}catch(d){Ge(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)u1(e,t),e=e.sibling}function u1(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(dn(e,t),Cn(t),r&4){try{No(3,t,t.return),Yc(3,t)}catch(C){Ge(t,t.return,C)}try{No(5,t,t.return)}catch(C){Ge(t,t.return,C)}}break;case 1:dn(e,t),Cn(t),r&512&&n!==null&&ti(n,n.return);break;case 5:if(dn(e,t),Cn(t),r&512&&n!==null&&ti(n,n.return),t.flags&32){var s=t.stateNode;try{Ho(s,"")}catch(C){Ge(t,t.return,C)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,a=n!==null?n.memoizedProps:i,c=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{c==="input"&&i.type==="radio"&&i.name!=null&&j0(s,i),Dd(c,a);var d=Dd(c,i);for(a=0;a<u.length;a+=2){var p=u[a],y=u[a+1];p==="style"?L0(s,y):p==="dangerouslySetInnerHTML"?V0(s,y):p==="children"?Ho(s,y):Jh(s,p,y,d)}switch(c){case"input":Ad(s,i);break;case"textarea":N0(s,i);break;case"select":var g=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var T=i.value;T!=null?si(s,!!i.multiple,T,!1):g!==!!i.multiple&&(i.defaultValue!=null?si(s,!!i.multiple,i.defaultValue,!0):si(s,!!i.multiple,i.multiple?[]:"",!1))}s[ea]=i}catch(C){Ge(t,t.return,C)}}break;case 6:if(dn(e,t),Cn(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(C){Ge(t,t.return,C)}}break;case 3:if(dn(e,t),Cn(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Yo(e.containerInfo)}catch(C){Ge(t,t.return,C)}break;case 4:dn(e,t),Cn(t);break;case 13:dn(e,t),Cn(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(jf=Ye())),r&4&&Tg(t);break;case 22:if(p=n!==null&&n.memoizedState!==null,t.mode&1?(Et=(d=Et)||p,dn(e,t),Et=d):dn(e,t),Cn(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!p&&t.mode&1)for(J=t,p=t.child;p!==null;){for(y=J=p;J!==null;){switch(g=J,T=g.child,g.tag){case 0:case 11:case 14:case 15:No(4,g,g.return);break;case 1:ti(g,g.return);var R=g.stateNode;if(typeof R.componentWillUnmount=="function"){r=g,n=g.return;try{e=r,R.props=e.memoizedProps,R.state=e.memoizedState,R.componentWillUnmount()}catch(C){Ge(r,n,C)}}break;case 5:ti(g,g.return);break;case 22:if(g.memoizedState!==null){Ig(y);continue}}T!==null?(T.return=g,J=T):Ig(y)}p=p.sibling}e:for(p=null,y=t;;){if(y.tag===5){if(p===null){p=y;try{s=y.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(c=y.stateNode,u=y.memoizedProps.style,a=u!=null&&u.hasOwnProperty("display")?u.display:null,c.style.display=O0("display",a))}catch(C){Ge(t,t.return,C)}}}else if(y.tag===6){if(p===null)try{y.stateNode.nodeValue=d?"":y.memoizedProps}catch(C){Ge(t,t.return,C)}}else if((y.tag!==22&&y.tag!==23||y.memoizedState===null||y===t)&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===t)break e;for(;y.sibling===null;){if(y.return===null||y.return===t)break e;p===y&&(p=null),y=y.return}p===y&&(p=null),y.sibling.return=y.return,y=y.sibling}}break;case 19:dn(e,t),Cn(t),r&4&&Tg(t);break;case 21:break;default:dn(e,t),Cn(t)}}function Cn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(l1(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Ho(s,""),r.flags&=-33);var i=Eg(t);uh(t,i,s);break;case 3:case 4:var a=r.stateNode.containerInfo,c=Eg(t);ch(t,c,a);break;default:throw Error(q(161))}}catch(u){Ge(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function OS(t,e,n){J=t,d1(t)}function d1(t,e,n){for(var r=(t.mode&1)!==0;J!==null;){var s=J,i=s.child;if(s.tag===22&&r){var a=s.memoizedState!==null||dl;if(!a){var c=s.alternate,u=c!==null&&c.memoizedState!==null||Et;c=dl;var d=Et;if(dl=a,(Et=u)&&!d)for(J=s;J!==null;)a=J,u=a.child,a.tag===22&&a.memoizedState!==null?kg(s):u!==null?(u.return=a,J=u):kg(s);for(;i!==null;)J=i,d1(i),i=i.sibling;J=s,dl=c,Et=d}bg(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,J=i):bg(t)}}function bg(t){for(;J!==null;){var e=J;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Et||Yc(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Et)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:hn(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&cg(e,i,r);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}cg(e,a,n)}break;case 5:var c=e.stateNode;if(n===null&&e.flags&4){n=c;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var p=d.memoizedState;if(p!==null){var y=p.dehydrated;y!==null&&Yo(y)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}Et||e.flags&512&&lh(e)}catch(g){Ge(e,e.return,g)}}if(e===t){J=null;break}if(n=e.sibling,n!==null){n.return=e.return,J=n;break}J=e.return}}function Ig(t){for(;J!==null;){var e=J;if(e===t){J=null;break}var n=e.sibling;if(n!==null){n.return=e.return,J=n;break}J=e.return}}function kg(t){for(;J!==null;){var e=J;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Yc(4,e)}catch(u){Ge(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(u){Ge(e,s,u)}}var i=e.return;try{lh(e)}catch(u){Ge(e,i,u)}break;case 5:var a=e.return;try{lh(e)}catch(u){Ge(e,a,u)}}}catch(u){Ge(e,e.return,u)}if(e===t){J=null;break}var c=e.sibling;if(c!==null){c.return=e.return,J=c;break}J=e.return}}var LS=Math.ceil,cc=sr.ReactCurrentDispatcher,Rf=sr.ReactCurrentOwner,ln=sr.ReactCurrentBatchConfig,Ee=0,dt=null,Je=null,gt=0,Kt=0,ni=Jr(0),st=0,oa=null,Es=0,Qc=0,Pf=0,Do=null,Mt=null,jf=0,Si=1/0,Bn=null,uc=!1,dh=null,Nr=null,hl=!1,Ir=null,dc=0,Vo=0,hh=null,Pl=-1,jl=0;function jt(){return Ee&6?Ye():Pl!==-1?Pl:Pl=Ye()}function Dr(t){return t.mode&1?Ee&2&&gt!==0?gt&-gt:_S.transition!==null?(jl===0&&(jl=Y0()),jl):(t=Ce,t!==0||(t=window.event,t=t===void 0?16:nv(t.type)),t):1}function xn(t,e,n,r){if(50<Vo)throw Vo=0,hh=null,Error(q(185));Sa(t,n,r),(!(Ee&2)||t!==dt)&&(t===dt&&(!(Ee&2)&&(Qc|=n),st===4&&_r(t,gt)),Wt(t,r),n===1&&Ee===0&&!(e.mode&1)&&(Si=Ye()+500,qc&&Zr()))}function Wt(t,e){var n=t.callbackNode;_2(t,e);var r=Kl(t,t===dt?gt:0);if(r===0)n!==null&&Om(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&Om(n),e===1)t.tag===0?xS(Cg.bind(null,t)):wv(Cg.bind(null,t)),mS(function(){!(Ee&6)&&Zr()}),n=null;else{switch(Q0(r)){case 1:n=rf;break;case 4:n=G0;break;case 16:n=Gl;break;case 536870912:n=K0;break;default:n=Gl}n=x1(n,h1.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function h1(t,e){if(Pl=-1,jl=0,Ee&6)throw Error(q(327));var n=t.callbackNode;if(ci()&&t.callbackNode!==n)return null;var r=Kl(t,t===dt?gt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=hc(t,r);else{e=r;var s=Ee;Ee|=2;var i=p1();(dt!==t||gt!==e)&&(Bn=null,Si=Ye()+500,ys(t,e));do try{zS();break}catch(c){f1(t,c)}while(!0);yf(),cc.current=i,Ee=s,Je!==null?e=0:(dt=null,gt=0,e=st)}if(e!==0){if(e===2&&(s=Fd(t),s!==0&&(r=s,e=fh(t,s))),e===1)throw n=oa,ys(t,0),_r(t,r),Wt(t,Ye()),n;if(e===6)_r(t,r);else{if(s=t.current.alternate,!(r&30)&&!MS(s)&&(e=hc(t,r),e===2&&(i=Fd(t),i!==0&&(r=i,e=fh(t,i))),e===1))throw n=oa,ys(t,0),_r(t,r),Wt(t,Ye()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:us(t,Mt,Bn);break;case 3:if(_r(t,r),(r&130023424)===r&&(e=jf+500-Ye(),10<e)){if(Kl(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){jt(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Gd(us.bind(null,t,Mt,Bn),e);break}us(t,Mt,Bn);break;case 4:if(_r(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var a=31-vn(r);i=1<<a,a=e[a],a>s&&(s=a),r&=~i}if(r=s,r=Ye()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*LS(r/1960))-r,10<r){t.timeoutHandle=Gd(us.bind(null,t,Mt,Bn),r);break}us(t,Mt,Bn);break;case 5:us(t,Mt,Bn);break;default:throw Error(q(329))}}}return Wt(t,Ye()),t.callbackNode===n?h1.bind(null,t):null}function fh(t,e){var n=Do;return t.current.memoizedState.isDehydrated&&(ys(t,e).flags|=256),t=hc(t,e),t!==2&&(e=Mt,Mt=n,e!==null&&ph(e)),t}function ph(t){Mt===null?Mt=t:Mt.push.apply(Mt,t)}function MS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!En(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function _r(t,e){for(e&=~Pf,e&=~Qc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-vn(e),r=1<<n;t[n]=-1,e&=~r}}function Cg(t){if(Ee&6)throw Error(q(327));ci();var e=Kl(t,0);if(!(e&1))return Wt(t,Ye()),null;var n=hc(t,e);if(t.tag!==0&&n===2){var r=Fd(t);r!==0&&(e=r,n=fh(t,r))}if(n===1)throw n=oa,ys(t,0),_r(t,e),Wt(t,Ye()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,us(t,Mt,Bn),Wt(t,Ye()),null}function Nf(t,e){var n=Ee;Ee|=1;try{return t(e)}finally{Ee=n,Ee===0&&(Si=Ye()+500,qc&&Zr())}}function Ts(t){Ir!==null&&Ir.tag===0&&!(Ee&6)&&ci();var e=Ee;Ee|=1;var n=ln.transition,r=Ce;try{if(ln.transition=null,Ce=1,t)return t()}finally{Ce=r,ln.transition=n,Ee=e,!(Ee&6)&&Zr()}}function Df(){Kt=ni.current,Le(ni)}function ys(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,pS(n)),Je!==null)for(n=Je.return;n!==null;){var r=n;switch(pf(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Zl();break;case 3:_i(),Le(Ut),Le(bt),Ef();break;case 5:Sf(r);break;case 4:_i();break;case 13:Le(Ue);break;case 19:Le(Ue);break;case 10:vf(r.type._context);break;case 22:case 23:Df()}n=n.return}if(dt=t,Je=t=Vr(t.current,null),gt=Kt=e,st=0,oa=null,Pf=Qc=Es=0,Mt=Do=null,fs!==null){for(e=0;e<fs.length;e++)if(n=fs[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=s,r.next=a}n.pending=r}fs=null}return t}function f1(t,e){do{var n=Je;try{if(yf(),Cl.current=lc,ac){for(var r=We.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}ac=!1}if(Ss=0,ut=nt=We=null,jo=!1,ra=0,Rf.current=null,n===null||n.return===null){st=1,oa=e,Je=null;break}e:{var i=t,a=n.return,c=n,u=e;if(e=gt,c.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,p=c,y=p.tag;if(!(p.mode&1)&&(y===0||y===11||y===15)){var g=p.alternate;g?(p.updateQueue=g.updateQueue,p.memoizedState=g.memoizedState,p.lanes=g.lanes):(p.updateQueue=null,p.memoizedState=null)}var T=mg(a);if(T!==null){T.flags&=-257,gg(T,a,c,i,e),T.mode&1&&pg(i,d,e),e=T,u=d;var R=e.updateQueue;if(R===null){var C=new Set;C.add(u),e.updateQueue=C}else R.add(u);break e}else{if(!(e&1)){pg(i,d,e),Vf();break e}u=Error(q(426))}}else if(Me&&c.mode&1){var V=mg(a);if(V!==null){!(V.flags&65536)&&(V.flags|=256),gg(V,a,c,i,e),mf(wi(u,c));break e}}i=u=wi(u,c),st!==4&&(st=2),Do===null?Do=[i]:Do.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var v=Qv(i,u,e);lg(i,v);break e;case 1:c=u;var w=i.type,E=i.stateNode;if(!(i.flags&128)&&(typeof w.getDerivedStateFromError=="function"||E!==null&&typeof E.componentDidCatch=="function"&&(Nr===null||!Nr.has(E)))){i.flags|=65536,e&=-e,i.lanes|=e;var N=Xv(i,c,e);lg(i,N);break e}}i=i.return}while(i!==null)}g1(n)}catch(M){e=M,Je===n&&n!==null&&(Je=n=n.return);continue}break}while(!0)}function p1(){var t=cc.current;return cc.current=lc,t===null?lc:t}function Vf(){(st===0||st===3||st===2)&&(st=4),dt===null||!(Es&268435455)&&!(Qc&268435455)||_r(dt,gt)}function hc(t,e){var n=Ee;Ee|=2;var r=p1();(dt!==t||gt!==e)&&(Bn=null,ys(t,e));do try{FS();break}catch(s){f1(t,s)}while(!0);if(yf(),Ee=n,cc.current=r,Je!==null)throw Error(q(261));return dt=null,gt=0,st}function FS(){for(;Je!==null;)m1(Je)}function zS(){for(;Je!==null&&!d2();)m1(Je)}function m1(t){var e=v1(t.alternate,t,Kt);t.memoizedProps=t.pendingProps,e===null?g1(t):Je=e,Rf.current=null}function g1(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=NS(n,e),n!==null){n.flags&=32767,Je=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{st=6,Je=null;return}}else if(n=jS(n,e,Kt),n!==null){Je=n;return}if(e=e.sibling,e!==null){Je=e;return}Je=e=t}while(e!==null);st===0&&(st=5)}function us(t,e,n){var r=Ce,s=ln.transition;try{ln.transition=null,Ce=1,US(t,e,n,r)}finally{ln.transition=s,Ce=r}return null}function US(t,e,n,r){do ci();while(Ir!==null);if(Ee&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(w2(t,i),t===dt&&(Je=dt=null,gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||hl||(hl=!0,x1(Gl,function(){return ci(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=ln.transition,ln.transition=null;var a=Ce;Ce=1;var c=Ee;Ee|=4,Rf.current=null,VS(t,n),u1(n,t),aS(Hd),Yl=!!$d,Hd=$d=null,t.current=n,OS(n),h2(),Ee=c,Ce=a,ln.transition=i}else t.current=n;if(hl&&(hl=!1,Ir=t,dc=s),i=t.pendingLanes,i===0&&(Nr=null),m2(n.stateNode),Wt(t,Ye()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(uc)throw uc=!1,t=dh,dh=null,t;return dc&1&&t.tag!==0&&ci(),i=t.pendingLanes,i&1?t===hh?Vo++:(Vo=0,hh=t):Vo=0,Zr(),null}function ci(){if(Ir!==null){var t=Q0(dc),e=ln.transition,n=Ce;try{if(ln.transition=null,Ce=16>t?16:t,Ir===null)var r=!1;else{if(t=Ir,Ir=null,dc=0,Ee&6)throw Error(q(331));var s=Ee;for(Ee|=4,J=t.current;J!==null;){var i=J,a=i.child;if(J.flags&16){var c=i.deletions;if(c!==null){for(var u=0;u<c.length;u++){var d=c[u];for(J=d;J!==null;){var p=J;switch(p.tag){case 0:case 11:case 15:No(8,p,i)}var y=p.child;if(y!==null)y.return=p,J=y;else for(;J!==null;){p=J;var g=p.sibling,T=p.return;if(a1(p),p===d){J=null;break}if(g!==null){g.return=T,J=g;break}J=T}}}var R=i.alternate;if(R!==null){var C=R.child;if(C!==null){R.child=null;do{var V=C.sibling;C.sibling=null,C=V}while(C!==null)}}J=i}}if(i.subtreeFlags&2064&&a!==null)a.return=i,J=a;else e:for(;J!==null;){if(i=J,i.flags&2048)switch(i.tag){case 0:case 11:case 15:No(9,i,i.return)}var v=i.sibling;if(v!==null){v.return=i.return,J=v;break e}J=i.return}}var w=t.current;for(J=w;J!==null;){a=J;var E=a.child;if(a.subtreeFlags&2064&&E!==null)E.return=a,J=E;else e:for(a=w;J!==null;){if(c=J,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Yc(9,c)}}catch(M){Ge(c,c.return,M)}if(c===a){J=null;break e}var N=c.sibling;if(N!==null){N.return=c.return,J=N;break e}J=c.return}}if(Ee=s,Zr(),Nn&&typeof Nn.onPostCommitFiberRoot=="function")try{Nn.onPostCommitFiberRoot(Uc,t)}catch{}r=!0}return r}finally{Ce=n,ln.transition=e}}return!1}function Ag(t,e,n){e=wi(n,e),e=Qv(t,e,1),t=jr(t,e,1),e=jt(),t!==null&&(Sa(t,1,e),Wt(t,e))}function Ge(t,e,n){if(t.tag===3)Ag(t,t,n);else for(;e!==null;){if(e.tag===3){Ag(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Nr===null||!Nr.has(r))){t=wi(n,t),t=Xv(e,t,1),e=jr(e,t,1),t=jt(),e!==null&&(Sa(e,1,t),Wt(e,t));break}}e=e.return}}function BS(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=jt(),t.pingedLanes|=t.suspendedLanes&n,dt===t&&(gt&n)===n&&(st===4||st===3&&(gt&130023424)===gt&&500>Ye()-jf?ys(t,0):Pf|=n),Wt(t,e)}function y1(t,e){e===0&&(t.mode&1?(e=nl,nl<<=1,!(nl&130023424)&&(nl=4194304)):e=1);var n=jt();t=Jn(t,e),t!==null&&(Sa(t,e,n),Wt(t,n))}function WS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),y1(t,n)}function $S(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),y1(t,n)}var v1;v1=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ut.current)zt=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return zt=!1,PS(t,e,n);zt=!!(t.flags&131072)}else zt=!1,Me&&e.flags&1048576&&Sv(e,nc,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Rl(t,e),t=e.pendingProps;var s=yi(e,bt.current);li(e,n),s=bf(null,e,r,t,s,n);var i=If();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Bt(r)?(i=!0,ec(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,_f(e),s.updater=Kc,e.stateNode=s,s._reactInternals=e,eh(e,r,t,n),e=rh(null,e,r,!0,i,n)):(e.tag=0,Me&&i&&ff(e),Rt(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Rl(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=qS(r),t=hn(r,t),s){case 0:e=nh(null,e,r,t,n);break e;case 1:e=xg(null,e,r,t,n);break e;case 11:e=yg(null,e,r,t,n);break e;case 14:e=vg(null,e,r,hn(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),nh(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),xg(t,e,r,s,n);case 3:e:{if(t1(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,Cv(t,e),ic(e,r,null,n);var a=e.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=wi(Error(q(423)),e),e=_g(t,e,r,n,s);break e}else if(r!==s){s=wi(Error(q(424)),e),e=_g(t,e,r,n,s);break e}else for(Yt=Pr(e.stateNode.containerInfo.firstChild),Xt=e,Me=!0,pn=null,n=Iv(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(vi(),r===s){e=Zn(t,e,n);break e}Rt(t,e,r,n)}e=e.child}return e;case 5:return Av(e),t===null&&Xd(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,a=s.children,qd(r,s)?a=null:i!==null&&qd(r,i)&&(e.flags|=32),e1(t,e),Rt(t,e,a,n),e.child;case 6:return t===null&&Xd(e),null;case 13:return n1(t,e,n);case 4:return wf(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=xi(e,null,r,n):Rt(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),yg(t,e,r,s,n);case 7:return Rt(t,e,e.pendingProps,n),e.child;case 8:return Rt(t,e,e.pendingProps.children,n),e.child;case 12:return Rt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,a=s.value,Ne(rc,r._currentValue),r._currentValue=a,i!==null)if(En(i.value,a)){if(i.children===s.children&&!Ut.current){e=Zn(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var c=i.dependencies;if(c!==null){a=i.child;for(var u=c.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=Kn(-1,n&-n),u.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var p=d.pending;p===null?u.next=u:(u.next=p.next,p.next=u),d.pending=u}}i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Jd(i.return,n,e),c.lanes|=n;break}u=u.next}}else if(i.tag===10)a=i.type===e.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(q(341));a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Jd(a,n,e),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===e){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}Rt(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,li(e,n),s=cn(s),r=r(s),e.flags|=1,Rt(t,e,r,n),e.child;case 14:return r=e.type,s=hn(r,e.pendingProps),s=hn(r.type,s),vg(t,e,r,s,n);case 15:return Jv(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hn(r,s),Rl(t,e),e.tag=1,Bt(r)?(t=!0,ec(e)):t=!1,li(e,n),Yv(e,r,s),eh(e,r,s,n),rh(null,e,r,!0,t,n);case 19:return r1(t,e,n);case 22:return Zv(t,e,n)}throw Error(q(156,e.tag))};function x1(t,e){return q0(t,e)}function HS(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function an(t,e,n,r){return new HS(t,e,n,r)}function Of(t){return t=t.prototype,!(!t||!t.isReactComponent)}function qS(t){if(typeof t=="function")return Of(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ef)return 11;if(t===tf)return 14}return 2}function Vr(t,e){var n=t.alternate;return n===null?(n=an(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Nl(t,e,n,r,s,i){var a=2;if(r=t,typeof t=="function")Of(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case qs:return vs(n.children,s,i,e);case Zh:a=8,s|=8;break;case Td:return t=an(12,n,e,s|2),t.elementType=Td,t.lanes=i,t;case bd:return t=an(13,n,e,s),t.elementType=bd,t.lanes=i,t;case Id:return t=an(19,n,e,s),t.elementType=Id,t.lanes=i,t;case A0:return Xc(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case k0:a=10;break e;case C0:a=9;break e;case ef:a=11;break e;case tf:a=14;break e;case yr:a=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=an(a,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function vs(t,e,n,r){return t=an(7,t,r,e),t.lanes=n,t}function Xc(t,e,n,r){return t=an(22,t,r,e),t.elementType=A0,t.lanes=n,t.stateNode={isHidden:!1},t}function ld(t,e,n){return t=an(6,t,null,e),t.lanes=n,t}function cd(t,e,n){return e=an(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function GS(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Wu(0),this.expirationTimes=Wu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Wu(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Lf(t,e,n,r,s,i,a,c,u){return t=new GS(t,e,n,c,u),e===1?(e=1,i===!0&&(e|=8)):e=0,i=an(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},_f(i),t}function KS(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Hs,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function _1(t){if(!t)return Br;t=t._reactInternals;e:{if(Ns(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Bt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(Bt(n))return _v(t,n,e)}return e}function w1(t,e,n,r,s,i,a,c,u){return t=Lf(n,r,!0,t,s,i,a,c,u),t.context=_1(null),n=t.current,r=jt(),s=Dr(n),i=Kn(r,s),i.callback=e??null,jr(n,i,s),t.current.lanes=s,Sa(t,s,r),Wt(t,r),t}function Jc(t,e,n,r){var s=e.current,i=jt(),a=Dr(s);return n=_1(n),e.context===null?e.context=n:e.pendingContext=n,e=Kn(i,a),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=jr(s,e,a),t!==null&&(xn(t,s,a,i),kl(t,s,a)),a}function fc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Rg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Mf(t,e){Rg(t,e),(t=t.alternate)&&Rg(t,e)}function YS(){return null}var S1=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ff(t){this._internalRoot=t}Zc.prototype.render=Ff.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));Jc(t,e,null,null)};Zc.prototype.unmount=Ff.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ts(function(){Jc(null,t,null,null)}),e[Xn]=null}};function Zc(t){this._internalRoot=t}Zc.prototype.unstable_scheduleHydration=function(t){if(t){var e=Z0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<xr.length&&e!==0&&e<xr[n].priority;n++);xr.splice(n,0,t),n===0&&tv(t)}};function zf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function eu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Pg(){}function QS(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=fc(a);i.call(d)}}var a=w1(e,r,t,0,null,!1,!1,"",Pg);return t._reactRootContainer=a,t[Xn]=a.current,Jo(t.nodeType===8?t.parentNode:t),Ts(),a}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var c=r;r=function(){var d=fc(u);c.call(d)}}var u=Lf(t,0,!1,null,null,!1,!1,"",Pg);return t._reactRootContainer=u,t[Xn]=u.current,Jo(t.nodeType===8?t.parentNode:t),Ts(function(){Jc(e,u,n,r)}),u}function tu(t,e,n,r,s){var i=n._reactRootContainer;if(i){var a=i;if(typeof s=="function"){var c=s;s=function(){var u=fc(a);c.call(u)}}Jc(e,a,t,s)}else a=QS(n,e,t,s,r);return fc(a)}X0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=vo(e.pendingLanes);n!==0&&(sf(e,n|1),Wt(e,Ye()),!(Ee&6)&&(Si=Ye()+500,Zr()))}break;case 13:Ts(function(){var r=Jn(t,1);if(r!==null){var s=jt();xn(r,t,1,s)}}),Mf(t,1)}};of=function(t){if(t.tag===13){var e=Jn(t,134217728);if(e!==null){var n=jt();xn(e,t,134217728,n)}Mf(t,134217728)}};J0=function(t){if(t.tag===13){var e=Dr(t),n=Jn(t,e);if(n!==null){var r=jt();xn(n,t,e,r)}Mf(t,e)}};Z0=function(){return Ce};ev=function(t,e){var n=Ce;try{return Ce=t,e()}finally{Ce=n}};Od=function(t,e,n){switch(e){case"input":if(Ad(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Hc(r);if(!s)throw Error(q(90));P0(r),Ad(r,s)}}}break;case"textarea":N0(t,n);break;case"select":e=n.value,e!=null&&si(t,!!n.multiple,e,!1)}};z0=Nf;U0=Ts;var XS={usingClientEntryPoint:!1,Events:[Ta,Qs,Hc,M0,F0,Nf]},po={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},JS={bundleType:po.bundleType,version:po.version,rendererPackageName:po.rendererPackageName,rendererConfig:po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:sr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=$0(t),t===null?null:t.stateNode},findFiberByHostInstance:po.findFiberByHostInstance||YS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fl.isDisabled&&fl.supportsFiber)try{Uc=fl.inject(JS),Nn=fl}catch{}}en.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=XS;en.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!zf(e))throw Error(q(200));return KS(t,e,null,n)};en.createRoot=function(t,e){if(!zf(t))throw Error(q(299));var n=!1,r="",s=S1;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Lf(t,1,!1,null,null,n,!1,r,s),t[Xn]=e.current,Jo(t.nodeType===8?t.parentNode:t),new Ff(e)};en.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=$0(e),t=t===null?null:t.stateNode,t};en.flushSync=function(t){return Ts(t)};en.hydrate=function(t,e,n){if(!eu(e))throw Error(q(200));return tu(null,t,e,!0,n)};en.hydrateRoot=function(t,e,n){if(!zf(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",a=S1;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=w1(e,null,t,1,n??null,s,!1,i,a),t[Xn]=e.current,Jo(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Zc(e)};en.render=function(t,e,n){if(!eu(e))throw Error(q(200));return tu(null,t,e,!1,n)};en.unmountComponentAtNode=function(t){if(!eu(t))throw Error(q(40));return t._reactRootContainer?(Ts(function(){tu(null,null,t,!1,function(){t._reactRootContainer=null,t[Xn]=null})}),!0):!1};en.unstable_batchedUpdates=Nf;en.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!eu(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return tu(t,e,n,!1,r)};en.version="18.3.1-next-f1338f8080-20240426";function E1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(E1)}catch(t){console.error(t)}}E1(),E0.exports=en;var ZS=E0.exports,jg=ZS;Sd.createRoot=jg.createRoot,Sd.hydrateRoot=jg.hydrateRoot;var eE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const tE=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),nE=(t,e)=>{const n=U.forwardRef(({color:r="currentColor",size:s=24,strokeWidth:i=2,absoluteStrokeWidth:a,children:c,...u},d)=>U.createElement("svg",{ref:d,...eE,width:s,height:s,stroke:r,strokeWidth:a?Number(i)*24/Number(s):i,className:`lucide lucide-${tE(t)}`,...u},[...e.map(([p,y])=>U.createElement(p,y)),...(Array.isArray(c)?c:[c])||[]]));return n.displayName=`${t}`,n};var he=nE;const aa=he("AlertCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]),mh=he("AlertTriangle",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z",key:"c3ski4"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]),gh=he("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]),zs=he("ArrowUpCircle",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 12-4-4-4 4",key:"177agl"}],["path",{d:"M12 16V8",key:"1sbj14"}]]),rE=he("ArrowUp",[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]),Ei=he("BarChart3",[["path",{d:"M3 3v18h18",key:"1s2lah"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]),T1=he("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]),pc=he("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]),sE=he("Calendar",[["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",ry:"2",key:"eu3xkr"}],["line",{x1:"16",x2:"16",y1:"2",y2:"6",key:"m3sa8f"}],["line",{x1:"8",x2:"8",y1:"2",y2:"6",key:"18kwsl"}],["line",{x1:"3",x2:"21",y1:"10",y2:"10",key:"xt86sb"}]]),mn=he("CheckCircle",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["polyline",{points:"22 4 12 14.01 9 11.01",key:"6xbx8j"}]]),ms=he("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),Ng=he("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]),b1=he("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]),iE=he("DollarSign",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]),yh=he("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]),vh=he("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),I1=he("FileText",[["path",{d:"M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z",key:"1nnpy2"}],["polyline",{points:"14 2 14 8 20 8",key:"1ew0cm"}],["line",{x1:"16",x2:"8",y1:"13",y2:"13",key:"14keom"}],["line",{x1:"16",x2:"8",y1:"17",y2:"17",key:"17nazh"}],["line",{x1:"10",x2:"8",y1:"9",y2:"9",key:"1a5vjj"}]]),Dg=he("FolderPlus",[["path",{d:"M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z",key:"1fr9dc"}],["line",{x1:"12",x2:"12",y1:"10",y2:"16",key:"3c25pp"}],["line",{x1:"9",x2:"15",y1:"13",y2:"13",key:"10hoct"}]]),xh=he("GraduationCap",[["path",{d:"M22 10v6M2 10l10-5 10 5-10 5z",key:"1ef52a"}],["path",{d:"M6 12v5c3 3 9 3 12 0v-5",key:"1f75yj"}]]),oE=he("KeySquare",[["path",{d:"M12.4 2.7c.9-.9 2.5-.9 3.4 0l5.5 5.5c.9.9.9 2.5 0 3.4l-3.7 3.7c-.9.9-2.5.9-3.4 0L8.7 9.8c-.9-.9-.9-2.5 0-3.4Z",key:"9li5bk"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M9.4 10.6 2 18v3c0 .6.4 1 1 1h4v-3h3v-3h2l1.4-1.4",key:"1ym3zm"}]]),aE=he("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]),ke=he("Loader2",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]),lE=he("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]),Vg=he("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]),jn=he("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]),cE=he("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]),uE=he("Pencil",[["path",{d:"M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z",key:"5qss01"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]),nu=he("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]),_h=he("Receipt",[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z",key:"wqdwcb"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17V7",key:"pyj7ub"}]]),dE=he("Save",[["path",{d:"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z",key:"1owoqh"}],["polyline",{points:"17 21 17 13 7 13 7 21",key:"1md35c"}],["polyline",{points:"7 3 7 8 15 8",key:"8nz8an"}]]),hE=he("School",[["path",{d:"m4 6 8-4 8 4",key:"1q0ilc"}],["path",{d:"m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2",key:"1vwozw"}],["path",{d:"M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4",key:"cpkuc4"}],["path",{d:"M18 5v17",key:"1sw6gf"}],["path",{d:"M6 5v17",key:"1xfsm0"}],["circle",{cx:"12",cy:"9",r:"2",key:"1092wv"}]]),la=he("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]),fE=he("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]),k1=he("Shield",[["path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",key:"3xmgem"}]]),pE=he("Tag",[["path",{d:"M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z",key:"14b2ls"}],["path",{d:"M7 7h.01",key:"7u93v4"}]]),ca=he("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]),C1=he("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]),mE=he("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]),bs=he("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]),Uf=he("Wallet",[["path",{d:"M21 12V7H5a2 2 0 0 1 0-4h14v4",key:"195gfw"}],["path",{d:"M3 5v14a2 2 0 0 0 2 2h16v-5",key:"195n9w"}],["path",{d:"M18 12a2 2 0 0 0 0 4h4v-4Z",key:"vllfpd"}]]),Pt=he("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),A1=`/* Copy everything from the original globals.css up to the WELCOME PAGE STYLES section */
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

select,
select.inp {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 40px !important;
  cursor: pointer;
}

select:hover {
  border-color: var(--g400) !important;
  background-color: var(--g50) !important;
}

select:focus {
  border-color: var(--g500) !important;
  box-shadow: 0 0 0 3px rgba(22, 163, 74, 0.14);
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%2316a34a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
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
}`;function pl(t=.15){const e=U.useRef(null),[n,r]=U.useState(!1);return U.useEffect(()=>{const s=e.current;if(!s)return;const i=new IntersectionObserver(([a])=>{a.isIntersecting&&(r(!0),i.unobserve(s))},{threshold:t});return i.observe(s),()=>i.disconnect()},[t]),[e,n]}function gE({onGetStarted:t}){const[e,n]=U.useState(!1),[r,s]=U.useState(!1),[i,a]=U.useState(!1),[c,u]=U.useState(0),[d,p]=U.useState(!1),[y,g]=pl(.1),[T,R]=pl(.15),[C,V]=pl(.15),[v,w]=pl(.1);U.useEffect(()=>{const j=()=>{u(window.scrollY),p(window.scrollY>40)};return window.addEventListener("scroll",j,{passive:!0}),()=>window.removeEventListener("scroll",j)},[]);const E=U.useCallback(()=>{window.scrollTo({top:0,behavior:"smooth"})},[]),N=[{icon:Ei,title:"Real-time Tracking",desc:"Monitor student balances and payment history in real-time with our intuitive administrative dashboard."},{icon:b1,title:"Seamless Payments",desc:"Record payments via Mobile Money, Cash, or Bank Transfer with instant digital receipts for every transaction."},{icon:I1,title:"Automated Reports",desc:"One-click financial summaries and PDF export. Filter by class, term, or student for complete transparency."}],M=[{icon:k1,text:"OTP Email Verification"},{icon:bs,text:"Multi-Admin Support"},{icon:Ng,text:"Instant Balance Updates"},{icon:mn,text:"Any School Type"}];return o.jsxs("div",{style:{fontFamily:"var(--font)",background:"#fff",overflowX:"hidden"},children:[o.jsx("style",{children:A1}),o.jsxs("nav",{className:`lp-nav ${d?"lp-nav-solid":""}`,children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[o.jsx("div",{className:"lp-nav-logo",style:{width:36,height:36,borderRadius:10,overflow:"hidden",boxShadow:"0 2px 8px rgba(22,163,74,.2)"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:18,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"myFeesTracker"})]}),o.jsxs("div",{className:"lp-nav-links",children:[o.jsx("button",{onClick:()=>{var j;return(j=document.getElementById("features"))==null?void 0:j.scrollIntoView({behavior:"smooth"})},className:"lp-nav-btn",children:"Features"}),o.jsx("button",{onClick:()=>n(!0),className:"lp-nav-btn",children:"Pricing"}),o.jsx("div",{style:{width:1,height:24,background:"var(--s200)",margin:"0 8px"}}),o.jsx("button",{onClick:t,className:"lp-nav-btn",style:{color:"var(--g700)",fontWeight:600},children:"Sign In"}),o.jsx("button",{onClick:t,className:"lp-cta-sm",children:"Get Started"})]}),o.jsxs("button",{className:"lp-hamburger",onClick:()=>a(!i),children:[o.jsx("div",{}),o.jsx("div",{}),o.jsx("div",{style:{width:16}})]})]}),i&&o.jsx("div",{className:"lp-mobile-overlay",style:{position:"fixed",inset:0,zIndex:200,background:"rgba(0,0,0,.4)"},onClick:()=>a(!1),children:o.jsxs("div",{className:"lp-mobile-menu",style:{background:"#fff",padding:"20px 24px"},onClick:j=>j.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12},children:[o.jsx("span",{style:{fontSize:16,fontWeight:700},children:"Menu"}),o.jsx("button",{onClick:()=>a(!1),style:{background:"none",border:"none",cursor:"pointer"},children:o.jsx(Pt,{size:20})})]}),["Features","Pricing"].map(j=>o.jsx("button",{onClick:()=>{var x;a(!1),j==="Pricing"?n(!0):j==="About"?window.open("https://geowisemedia.com/","_blank"):(x=document.getElementById(j.toLowerCase()))==null||x.scrollIntoView({behavior:"smooth"})},style:{background:"none",border:"none",display:"block",width:"100%",textAlign:"left",padding:"12px 0",fontSize:15,fontWeight:500,color:"var(--s700)",cursor:"pointer",borderBottom:"1px solid var(--s100)",fontFamily:"var(--font)"},children:j},j)),o.jsx("button",{onClick:()=>{a(!1),t()},style:{background:"var(--g600)",color:"#fff",border:"none",fontSize:15,fontWeight:600,cursor:"pointer",padding:"14px 0",borderRadius:12,marginTop:12,width:"100%",fontFamily:"var(--font)"},children:"Get Started"})]})}),o.jsxs("section",{className:"lp-hero",children:[o.jsxs("div",{className:"lp-hero-text",style:{flex:"1 1 400px",minWidth:280},children:[o.jsx("div",{className:"lp-badge",style:{display:"inline-block",background:"var(--g50)",border:"1px solid var(--g200)",borderRadius:20,padding:"6px 16px",marginBottom:24},children:o.jsx("span",{style:{fontSize:12,fontWeight:700,color:"var(--g700)",letterSpacing:".5px",textTransform:"uppercase"},children:"School Fees Records Management"})}),o.jsxs("h1",{className:"lp-hero-title",style:{fontSize:"clamp(32px, 5vw, 52px)",fontWeight:900,lineHeight:1.08,color:"var(--s900)",letterSpacing:"-1.5px",marginBottom:20},children:["Simplify School Fee Management with"," ",o.jsx("span",{className:"lp-gradient-text",children:"myFeesTracker"})]}),o.jsx("p",{className:"lp-hero-desc",style:{fontSize:"clamp(15px, 1.8vw, 18px)",color:"var(--s500)",lineHeight:1.7,marginBottom:32,maxWidth:480},children:"The all-in-one platform for tracking collections, processing payments, and generating financial reports with ease. Modernize your bursary and give parents peace of mind."}),o.jsx("div",{className:"lp-hero-buttons",style:{display:"flex",gap:14,flexWrap:"wrap"},children:o.jsx("button",{onClick:t,className:"lp-btn-hero bp",style:{background:"var(--g600)",color:"#fff",border:"none",fontSize:15,fontWeight:700,cursor:"pointer",padding:"14px 28px",borderRadius:12,fontFamily:"var(--font)",boxShadow:"0 4px 16px rgba(22,163,74,.35)",display:"flex",alignItems:"center",gap:8},children:"Start Free Trial"})})]}),o.jsx("div",{className:"lp-hero-visual",style:{flex:"1 1 400px",minWidth:280,transform:`translateY(${c*-.04}px)`},children:o.jsxs("div",{className:"lp-mockup",style:{background:"linear-gradient(135deg, var(--g50) 0%, #fff 100%)",borderRadius:20,border:"1px solid var(--s100)",padding:20,boxShadow:"0 20px 60px rgba(0,0,0,.08)"},children:[o.jsxs("div",{style:{display:"flex",gap:6,marginBottom:16},children:[o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#ef4444"}}),o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#f59e0b"}}),o.jsx("div",{className:"lp-dot",style:{width:12,height:12,borderRadius:"50%",background:"#22c55e"}})]}),o.jsxs("div",{style:{background:"#fff",borderRadius:14,padding:24,border:"1px solid var(--s100)"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:11,color:"var(--s400)",fontWeight:600,textTransform:"uppercase",letterSpacing:".5px"},children:"Total Collected"}),o.jsx("p",{className:"lp-counter",style:{fontSize:28,fontWeight:800,color:"var(--g700)"},children:"UGX 51.7M"})]}),o.jsx("div",{className:"lp-icon-pulse",style:{width:48,height:48,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Ei,{size:24,color:"var(--g600)"})})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12},children:[{label:"Students",val:"342"},{label:"Paid",val:"78%"},{label:"Pending",val:"22%"}].map((j,x)=>o.jsxs("div",{className:"lp-mockup-stat",style:{background:"var(--s50)",borderRadius:10,padding:"12px 10px",textAlign:"center"},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",fontWeight:600},children:j.label}),o.jsx("p",{style:{fontSize:18,fontWeight:800,color:"var(--s800)",marginTop:2},children:j.val})]},x))})]})]})})]}),o.jsx("section",{id:"features",ref:y,style:{background:"var(--s50)",padding:"80px 24px"},children:o.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[o.jsxs("div",{className:`lp-section-header ${g?"lp-visible":"lp-hidden"}`,style:{textAlign:"center",marginBottom:56},children:[o.jsx("p",{style:{fontSize:12,fontWeight:700,color:"var(--g600)",letterSpacing:"1.5px",textTransform:"uppercase",marginBottom:12},children:"Built for Efficiency"}),o.jsx("h2",{style:{fontSize:"clamp(26px, 3.5vw, 38px)",fontWeight:900,color:"var(--s900)",letterSpacing:"-.5px",marginBottom:16},children:"Everything you need to manage school finances"}),o.jsx("p",{style:{fontSize:16,color:"var(--s500)",maxWidth:520,margin:"0 auto",lineHeight:1.7},children:"Stop chasing paper receipts and manual spreadsheets. Our platform automates the tedious work so you can focus on education."})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(280px, 1fr))",gap:24},children:N.map((j,x)=>o.jsxs("div",{className:`lp-feature-card ${g?"lp-visible":"lp-hidden"}`,style:{background:"#fff",borderRadius:16,padding:"32px 28px",border:"1px solid var(--s100)",cursor:"default",transitionDelay:`${x*.15}s`},children:[o.jsx("div",{className:"lp-feature-icon",style:{width:50,height:50,borderRadius:14,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20},children:o.jsx(j.icon,{size:24,color:"var(--g600)"})}),o.jsx("h3",{style:{fontSize:18,fontWeight:700,color:"var(--s900)",marginBottom:10},children:j.title}),o.jsx("p",{style:{fontSize:14.5,color:"var(--s500)",lineHeight:1.7},children:j.desc})]},x))})]})}),o.jsx("section",{ref:T,style:{padding:"60px 24px",maxWidth:1200,margin:"0 auto"},children:o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:20},children:M.map((j,x)=>o.jsxs("div",{className:`lp-highlight ${R?"lp-visible":"lp-hidden"}`,style:{display:"flex",alignItems:"center",gap:14,padding:"20px 18px",borderRadius:14,border:"1px solid var(--s100)",background:"#fff",transitionDelay:`${x*.12}s`},children:[o.jsx("div",{className:"lp-highlight-icon",style:{width:42,height:42,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(j.icon,{size:20,color:"var(--g600)"})}),o.jsx("span",{style:{fontSize:14.5,fontWeight:600,color:"var(--s800)"},children:j.text})]},x))})}),o.jsx("section",{id:"about",ref:C,style:{padding:"40px 24px 80px",maxWidth:1200,margin:"0 auto"},children:o.jsxs("div",{className:`lp-cta-section ${V?"lp-visible":"lp-hidden"}`,style:{background:"linear-gradient(135deg, var(--g700) 0%, var(--g600) 50%, var(--g500) 100%)",borderRadius:24,padding:"60px 40px",textAlign:"center",position:"relative",overflow:"hidden"},children:[o.jsx("div",{className:"lp-orb lp-orb-1",style:{top:-60,right:-60,width:200,height:200,background:"rgba(255,255,255,.06)"}}),o.jsx("div",{className:"lp-orb lp-orb-2",style:{bottom:-40,left:-40,width:150,height:150,background:"rgba(255,255,255,.04)"}}),o.jsx("h2",{style:{fontSize:"clamp(24px, 3.5vw, 36px)",fontWeight:900,color:"#fff",marginBottom:16,position:"relative"},children:"Ready to transform your school's billing?"}),o.jsx("p",{style:{fontSize:16,color:"rgba(255,255,255,.8)",maxWidth:480,margin:"0 auto 32px",lineHeight:1.7,position:"relative"},children:"Join hundreds of schools across the country simplifying their fee collection process today. No hidden costs."}),o.jsxs("div",{style:{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap",position:"relative"},children:[o.jsx("button",{onClick:t,className:"lp-cta-btn",style:{background:"#fff",color:"var(--g700)",border:"none",fontSize:15,fontWeight:700,cursor:"pointer",padding:"14px 28px",borderRadius:12,fontFamily:"var(--font)",boxShadow:"0 4px 16px rgba(0,0,0,.15)"},children:"Get Started Now"}),o.jsx("button",{onClick:()=>{var j;return(j=document.getElementById("features"))==null?void 0:j.scrollIntoView({behavior:"smooth"})},style:{background:"transparent",color:"#fff",border:"none",fontSize:15,fontWeight:600,cursor:"pointer",padding:"14px 20px",fontFamily:"var(--font)",textDecoration:"underline",textUnderlineOffset:3,transition:"all .3s"},children:"Learn more →"})]})]})}),o.jsx("footer",{ref:v,style:{borderTop:"1px solid var(--s100)",padding:"48px 24px 24px",background:"#fff"},children:o.jsxs("div",{style:{maxWidth:1200,margin:"0 auto"},children:[o.jsxs("div",{className:`lp-footer-grid ${w?"lp-visible":"lp-hidden"}`,children:[o.jsxs("div",{style:{minWidth:180},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14},children:[o.jsx("div",{style:{width:32,height:32,borderRadius:9,overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:16,fontWeight:800,color:"var(--s900)"},children:"myFeesTracker"})]}),o.jsx("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.6},children:"The most reliable platform for modern school financial management. Trusted by educators worldwide."})]}),[{title:"Product",items:["Features","Pricing"]},{title:"Support",items:["Help Center","Contact"]},{title:"Company",items:["About Us","Privacy Policy"]}].map((j,x)=>o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,fontWeight:700,color:"var(--s900)",letterSpacing:".5px",textTransform:"uppercase",marginBottom:14},children:j.title}),o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:j.items.map((m,S)=>o.jsx("button",{className:"lp-footer-link",onClick:()=>{var I;m==="Features"?(I=document.getElementById("features"))==null||I.scrollIntoView({behavior:"smooth"}):m==="About Us"?window.open("https://geowisemedia.com/","_blank"):m==="Help Center"?window.open("mailto:info@geowisemedia.com?subject=myFeesTracker%20Support%20Request&body=Hello%20Geowise%20Media%20Team%2C%0A%0AI%20need%20help%20with%20myFeesTracker.%0A%0ASchool%20Name%3A%20%0AIssue%3A%20%0A%0AThank%20you.","_blank"):m==="Contact"?window.open("tel:+256200909909"):m==="Privacy Policy"?s(!0):n(!0)},style:{background:"none",border:"none",color:"var(--s500)",fontSize:13.5,cursor:"pointer",textAlign:"left",padding:0,fontFamily:"var(--font)",display:"inline-block"},children:m},S))})]},x))]}),o.jsx("div",{style:{borderTop:"1px solid var(--s100)",paddingTop:20,textAlign:"center"},children:o.jsx("p",{style:{fontSize:12.5,color:"var(--s400)"},children:"© 2026 myFeesTracker by Geowise Media. All rights reserved. Built with precision for the modern school."})})]})}),o.jsx("button",{onClick:E,className:"lp-scroll-top",style:{position:"fixed",bottom:28,right:28,width:44,height:44,borderRadius:12,background:"var(--g600)",color:"#fff",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 16px rgba(22,163,74,.35)",zIndex:90,opacity:c>400?1:0,transform:c>400?"translateY(0) scale(1)":"translateY(16px) scale(0.8)",transition:"all .35s cubic-bezier(.22,1,.36,1)",pointerEvents:c>400?"auto":"none"},children:o.jsx(rE,{size:20})}),e&&o.jsx("div",{className:"lp-modal-overlay",style:{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:24},onClick:()=>n(!1),children:o.jsxs("div",{className:"lp-modal-card",style:{background:"#fff",borderRadius:20,padding:"40px 36px",maxWidth:420,width:"100%",textAlign:"center",position:"relative"},onClick:j=>j.stopPropagation(),children:[o.jsx("button",{onClick:()=>n(!1),style:{position:"absolute",top:16,right:16,background:"var(--s50)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all .2s"},children:o.jsx(Pt,{size:16})}),o.jsx("div",{className:"lp-modal-icon",style:{width:64,height:64,borderRadius:"50%",background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px"},children:o.jsx(Ng,{size:30,color:"var(--g600)"})}),o.jsx("h3",{style:{fontSize:22,fontWeight:800,color:"var(--s900)",marginBottom:10},children:"Feature Yet to Come"}),o.jsx("p",{style:{fontSize:14.5,color:"var(--s500)",lineHeight:1.7},children:"We're working hard on this feature. It will be available soon. Stay tuned for updates!"}),o.jsx("button",{onClick:()=>n(!1),className:"lp-btn-hero",style:{marginTop:24,background:"var(--g600)",color:"#fff",border:"none",fontSize:14,fontWeight:600,cursor:"pointer",padding:"12px 32px",borderRadius:10,fontFamily:"var(--font)",boxShadow:"0 2px 8px rgba(22,163,74,.3)"},children:"Got it"})]})}),r&&o.jsx("div",{className:"lp-modal-overlay",style:{position:"fixed",inset:0,zIndex:300,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",padding:16},onClick:()=>s(!1),children:o.jsxs("div",{className:"lp-modal-card",style:{background:"#fff",borderRadius:20,padding:"36px 32px",maxWidth:640,width:"100%",maxHeight:"85vh",overflowY:"auto",position:"relative",textAlign:"left"},onClick:j=>j.stopPropagation(),children:[o.jsx("button",{onClick:()=>s(!1),style:{position:"sticky",top:0,float:"right",background:"var(--s50)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",zIndex:2},children:o.jsx(Pt,{size:16})}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:20},children:[o.jsx("div",{style:{width:36,height:36,borderRadius:10,overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:18,fontWeight:800,color:"var(--s900)"},children:"Privacy Policy"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"Last updated: February 2026"})]})]}),o.jsxs("div",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.8},children:[o.jsx("p",{style:{marginBottom:16},children:'Geowise Media ("we", "us", "our") operates the myFeesTracker platform. This Privacy Policy explains how we collect, use, store, and protect your information when you use our school fees management service.'}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"1. Information We Collect"}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"School Information:"})," School name, school type (primary or secondary), and class/term structure configured during registration."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Administrator Information:"})," Two administrator email addresses and encrypted passwords registered per school account. These are the only individuals who can access your school's data."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Student Records:"})," Student names, classes, academic years, terms, and fee obligations as entered by your school's administrators."]}),o.jsxs("p",{style:{marginBottom:8},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Payment Records:"})," Payment amounts, payment methods (Mobile Money, Cash, Bank Transfer, Cheque), receipt numbers, dates, and associated student information."]}),o.jsxs("p",{style:{marginBottom:16},children:[o.jsx("strong",{style:{color:"var(--s800)"},children:"Usage Data:"})," We may collect basic usage data such as login times and feature usage to improve our service."]}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"2. How We Use Your Information"}),o.jsx("p",{style:{marginBottom:8},children:"We use the information collected to:"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Provide and maintain the myFeesTracker service"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Enable fee tracking, payment recording, and report generation"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Send email verification codes (OTP) for account security"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Generate PDF receipts and financial reports"}),o.jsx("p",{style:{marginBottom:16,paddingLeft:16},children:"• Improve and develop new features for the platform"}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"3. Data Storage & Security"}),o.jsx("p",{style:{marginBottom:8},children:"Your data is stored securely on Google Firebase infrastructure, which provides enterprise-grade security including encryption at rest and in transit."}),o.jsx("p",{style:{marginBottom:8},children:"Access to each school's data is strictly limited to the two registered administrator email addresses. No other users can view, edit, or access your school's records."}),o.jsx("p",{style:{marginBottom:16},children:"Passwords are securely hashed by Firebase Authentication and are never stored in plain text. We do not have access to your passwords."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"4. Data Sharing"}),o.jsxs("p",{style:{marginBottom:8},children:["We do ",o.jsx("strong",{style:{color:"var(--s900)"},children:"not"})," sell, trade, rent, or share your personal information or school data with any third parties."]}),o.jsx("p",{style:{marginBottom:16},children:"We may disclose information only if required by law or to protect the rights, property, or safety of Geowise Media, our users, or others."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"5. Data Retention"}),o.jsx("p",{style:{marginBottom:8},children:"Your school's data is retained for as long as your account is active. If you wish to delete your school account and all associated data, you may do so through the Settings page within the application."}),o.jsx("p",{style:{marginBottom:16},children:"Upon account deletion, all school data including student records, payment history, and administrator information is permanently removed from our servers."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"6. Your Rights"}),o.jsx("p",{style:{marginBottom:8},children:"As a school administrator, you have the right to:"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Access all data stored about your school at any time through the dashboard"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Edit or correct any student or payment records"}),o.jsx("p",{style:{marginBottom:4,paddingLeft:16},children:"• Export your data as PDF reports"}),o.jsx("p",{style:{marginBottom:16,paddingLeft:16},children:"• Delete your school account and all associated data"}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"7. Children's Privacy"}),o.jsx("p",{style:{marginBottom:16},children:"myFeesTracker is designed for use by school administrators, not students. While the platform stores student names and fee information as entered by administrators, it does not directly collect information from children or allow student access."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"8. Changes to This Policy"}),o.jsx("p",{style:{marginBottom:16},children:"We may update this Privacy Policy from time to time. Any changes will be reflected on this page with an updated revision date. Continued use of the platform after changes constitutes acceptance of the updated policy."}),o.jsx("p",{style:{fontSize:15,fontWeight:700,color:"var(--s900)",marginBottom:8,marginTop:24},children:"9. Contact Us"}),o.jsx("p",{style:{marginBottom:8},children:"If you have any questions or concerns about this Privacy Policy or how your data is handled, please contact us:"}),o.jsxs("div",{style:{background:"var(--s50)",borderRadius:12,padding:"16px 20px",marginTop:10},children:[o.jsx("p",{style:{marginBottom:6},children:o.jsx("strong",{style:{color:"var(--s800)"},children:"Geowise Media"})}),o.jsxs("p",{style:{marginBottom:4},children:["Email: ",o.jsx("a",{href:"mailto:info@geowisemedia.com",style:{color:"var(--g600)",textDecoration:"underline"},children:"info@geowisemedia.com"})]}),o.jsxs("p",{children:["Phone: ",o.jsx("a",{href:"tel:+256200909909",style:{color:"var(--g600)",textDecoration:"underline"},children:"+256 200 909 909"})]})]})]}),o.jsx("button",{onClick:()=>s(!1),className:"lp-btn-hero",style:{marginTop:28,background:"var(--g600)",color:"#fff",border:"none",fontSize:14,fontWeight:600,cursor:"pointer",padding:"12px 32px",borderRadius:10,fontFamily:"var(--font)",boxShadow:"0 2px 8px rgba(22,163,74,.3)",display:"block",width:"100%"},children:"I Understand"})]})})]})}function Ti({type:t="green",children:e}){const n={green:{background:"var(--g100)",color:"var(--g800)"},red:{background:"var(--r100)",color:"var(--r500)"},blue:{background:"var(--b100)",color:"var(--b500)"}};return o.jsx("span",{style:{display:"inline-flex",alignItems:"center",padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:600,...n[t]},children:e})}const R1=["Baby Class","Middle Class","Top Class","P1","P2","P3","P4","P5","P6","P7"],P1=["S1","S2","S3","S4","S5","S6"],yE=[...R1,...P1],Bf=t=>t==="Primary School"?R1:t==="Secondary School"?P1:yE,Og={"Baby Class":"Middle Class","Middle Class":"Top Class","Top Class":"P1",P1:"P2",P2:"P3",P3:"P4",P4:"P5",P5:"P6",P6:"P7",P7:null},Lg={S1:"S2",S2:"S3",S3:"S4",S4:"S5",S5:"S6",S6:null},_o=(t,e)=>e==="Primary School"?Og[t]||null:e==="Secondary School"?Lg[t]||null:Og[t]||Lg[t]||null,ml=(t,e)=>_o(t,e)===null,ui=["Term 1","Term 2","Term 3"],ua=["Mobile Money","Cash","Bank Transfer","Check"];function je(t){return Number(t||0).toLocaleString()}function wh(t){return t>=1e6?(t/1e6).toFixed(1)+"M":t>=1e3?(t/1e3).toFixed(0)+"K":String(t)}function vE(){return"RCP-"+Math.floor(1e7+Math.random()*9e7)}function xE({school:t}){const e=t.students||[],n=t.payments||[],r=Bf(t.schoolType),s=e.reduce((v,w)=>v+(w.feesPaid||0),0),i=e.reduce((v,w)=>v+(w.feesRequired||0),0),a=i-s,c=e.filter(v=>(v.feesPaid||0)<(v.feesRequired||0)).length,u=[...n].sort((v,w)=>new Date(w.createdAt)-new Date(v.createdAt)).slice(0,5),d=v=>je(v),p=v=>wh(v),y=ua.map(v=>({method:v,total:n.filter(w=>w.method===v).reduce((w,E)=>w+(E.amount||0),0)})).filter(v=>v.total>0),g=Math.max(...y.map(v=>v.total),1),T=r.map(v=>({class:v,total:e.filter(w=>w.classId===v).reduce((w,E)=>w+(E.feesPaid||0),0)})).filter(v=>v.total>0).slice(0,8),R=Math.max(...T.map(v=>v.total),1),C=[{label:"Total Students",value:e.length,icon:bs,bg:"var(--b50)",clr:"var(--b500)",bar:"var(--b500)"},{label:"Total Collected",value:p(s),icon:Uf,bg:"var(--g50)",clr:"var(--g700)",bar:"var(--g600)"},{label:"Outstanding",value:p(a),icon:C1,bg:"var(--a50)",clr:"var(--a500)",bar:"var(--a500)"},{label:"With Balance",value:c,icon:mh,bg:"var(--r50)",clr:"var(--r500)",bar:"var(--r500)"}],V=i>0?(s/i*100).toFixed(1):0;return o.jsxs("div",{children:[o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:24},children:C.map((v,w)=>o.jsxs("div",{className:`ai ai-${w} cl`,style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 20px 0",position:"relative",overflow:"hidden",transition:"all .25s cubic-bezier(.4,0,.2,1)"},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:10.5,fontWeight:600,textTransform:"uppercase",letterSpacing:.5,color:"var(--s400)",marginBottom:8},children:v.label}),o.jsx("p",{style:{fontSize:26,fontWeight:800,color:"var(--s900)",lineHeight:1},children:v.value})]}),o.jsx("div",{style:{width:42,height:42,background:v.bg,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",color:v.clr},children:o.jsx(v.icon,{size:19})})]}),o.jsx("div",{style:{height:20}}),o.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:4,background:v.bar,borderRadius:"0 0 16px 16px"}})]},w))}),e.length===0&&o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:52,textAlign:"center"},children:[o.jsx("div",{style:{width:68,height:68,background:"var(--g50)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 18px",border:"2px solid var(--g100)"},children:o.jsx(bs,{size:30,color:"var(--g600)"})}),o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"No students yet"}),o.jsx("p",{style:{fontSize:13,color:"var(--s400)",marginTop:5},children:"Go to Students to add your first student record."})]}),e.length>0&&o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16},children:[o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5},children:"Collection Rate"}),o.jsxs("p",{style:{fontSize:28,fontWeight:800,color:"var(--g700)",marginTop:4},children:[V,"%"]})]}),o.jsx("div",{style:{width:52,height:52,background:"var(--g50)",borderRadius:13,display:"flex",alignItems:"center",justifyContent:"center",border:"1px solid var(--g100)"},children:o.jsx(Ei,{size:24,color:"var(--g600)"})})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:8,height:12,overflow:"hidden"},children:o.jsx("div",{style:{width:`${V}%`,height:"100%",background:"linear-gradient(90deg,var(--g600),var(--g500))",borderRadius:8,transition:"width .8s cubic-bezier(.4,0,.2,1)"}})}),o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginTop:12,fontSize:11,color:"var(--s500)"},children:[o.jsxs("span",{children:["Collected: ",d(s)]}),o.jsxs("span",{children:["Required: ",d(i)]})]})]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:16},children:"Payment Methods"}),y.length===0?o.jsx("p",{style:{color:"var(--s400)",fontSize:13,textAlign:"center",padding:"20px 0"},children:"No payments yet"}):y.map((v,w)=>o.jsxs("div",{style:{marginBottom:w<y.length-1?14:0},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[o.jsx("span",{style:{fontSize:12.5,fontWeight:600,color:"var(--s700)"},children:v.method}),o.jsx("span",{style:{fontSize:12.5,fontWeight:700,color:"var(--g700)"},children:d(v.total)})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:6,height:8,overflow:"hidden"},children:o.jsx("div",{style:{width:`${v.total/g*100}%`,height:"100%",background:"var(--g500)",borderRadius:6,transition:"width .6s cubic-bezier(.4,0,.2,1)"}})})]},w))]})]}),e.length>0&&o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16},children:[o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",padding:"20px 24px"},children:[o.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:16},children:"Collections by Class"}),T.length===0?o.jsx("p",{style:{color:"var(--s400)",fontSize:13,textAlign:"center",padding:"20px 0"},children:"No data yet"}):T.map((v,w)=>o.jsxs("div",{style:{marginBottom:w<T.length-1?12:0},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:5},children:[o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"var(--s700)"},children:v.class}),o.jsx("span",{style:{fontSize:12,fontWeight:700,color:"var(--b600)"},children:d(v.total)})]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:6,height:7,overflow:"hidden"},children:o.jsx("div",{style:{width:`${v.total/R*100}%`,height:"100%",background:"var(--b500)",borderRadius:6,transition:"width .6s cubic-bezier(.4,0,.2,1)"}})})]},w))]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("div",{style:{padding:"18px 20px",borderBottom:"1px solid var(--s100)"},children:[o.jsx("p",{style:{fontSize:14.5,fontWeight:700,color:"var(--s900)"},children:"Recent Payments"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:1},children:"Latest transactions"})]}),o.jsx("div",{style:{maxHeight:280,overflowY:"auto"},children:u.length===0?o.jsx("p",{style:{padding:"22px 20px",color:"var(--s400)",fontSize:13},children:"No payments yet."}):u.map((v,w)=>o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 20px",borderBottom:w<u.length-1?"1px solid var(--s100)":"none"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:13.5,fontWeight:600,color:"var(--s900)"},children:v.studentName}),o.jsxs("p",{style:{fontSize:11,color:"var(--s400)",marginTop:2,fontFamily:"var(--mono)"},children:[v.receiptNumber," · ",v.method]})]}),o.jsxs("div",{style:{textAlign:"right"},children:[o.jsxs("p",{style:{fontSize:13.5,fontWeight:700,color:"var(--g700)"},children:[d(v.amount)," UGX"]}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:v.date})]})]},v.id))})]})]})]})}function re({variant:t="primary",children:e,style:n={},...r}){const s={display:"inline-flex",alignItems:"center",gap:7,padding:"9px 18px",borderRadius:9,fontSize:13.5,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",transition:"all var(--tr)",border:"none",fontFamily:"var(--font)"},i={primary:{background:"var(--g600)",color:"#fff",boxShadow:"0 3px 12px rgba(22,163,74,.28)"},secondary:{background:"#fff",color:"var(--s600)",border:"1.5px solid var(--s200)",boxShadow:"var(--sh-sm)"},ghost:{background:"transparent",color:"var(--s500)"},danger:{background:"var(--r50)",color:"var(--r500)"},red:{background:"var(--r500)",color:"#fff",boxShadow:"0 3px 10px rgba(239,68,68,.28)"}},a={primary:"bp",secondary:"bs",ghost:"bg",danger:"bd",red:"br"};return o.jsx("button",{className:a[t],style:{...s,...i[t],...n},...r,children:e})}function ge({style:t={},...e}){return o.jsx("input",{className:"inp",style:{width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",transition:"all .2s",...t},...e})}function te({children:t,style:e={}}){return o.jsx("label",{style:{display:"block",fontSize:12.5,fontWeight:600,color:"var(--s600)",marginBottom:6,letterSpacing:.2,...e},children:t})}function Is({msg:t,type:e="error",onClose:n}){const r=e==="info"?15e3:3200;U.useEffect(()=>{const a=setTimeout(n,r);return()=>clearTimeout(a)},[n,r]);const s=e==="success"?mn:e==="info"?jn:aa,i=e==="success"?"var(--g800)":e==="info"?"var(--b500)":"var(--r500)";return o.jsxs("div",{className:"toast-a",onClick:n,style:{position:"fixed",top:20,right:20,background:i,color:"#fff",padding:"13px 18px",borderRadius:12,fontSize:13,fontWeight:500,display:"flex",alignItems:"center",gap:10,zIndex:2e3,boxShadow:"0 8px 28px rgba(0,0,0,.22)",maxWidth:360,cursor:"pointer",border:"1px solid rgba(255,255,255,.12)"},children:[o.jsx(s,{size:17,style:{flexShrink:0}}),o.jsx("span",{style:{flex:1,lineHeight:1.4},children:t}),o.jsx(Pt,{size:14,style:{flexShrink:0,opacity:.6}})]})}function _n({children:t}){return o.jsxs("div",{style:{background:"var(--r50)",border:"1px solid var(--r100)",color:"var(--r500)",borderRadius:9,padding:"10px 14px",fontSize:12.5,display:"flex",alignItems:"center",gap:8,marginBottom:16,lineHeight:1.4},children:[o.jsx(aa,{size:15,style:{flexShrink:0}}),t]})}function gn({children:t,icon:e=jn}){return o.jsxs("div",{style:{background:"var(--b50)",border:"1px solid var(--b100)",color:"#1d4ed8",borderRadius:9,padding:"11px 15px",fontSize:12.5,display:"flex",alignItems:"center",gap:9,marginBottom:18,lineHeight:1.45},children:[o.jsx(e,{size:16,style:{flexShrink:0}}),o.jsx("span",{children:t})]})}const _E=()=>{};var Mg={};/**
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
 */const j1=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},wE=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],a=t[n++],c=t[n++],u=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const i=t[n++],a=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},N1={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],a=s+1<t.length,c=a?t[s+1]:0,u=s+2<t.length,d=u?t[s+2]:0,p=i>>2,y=(i&3)<<4|c>>4;let g=(c&15)<<2|d>>6,T=d&63;u||(T=64,a||(g=64)),r.push(n[p],n[y],n[g],n[T])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(j1(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):wE(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],c=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const y=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||c==null||d==null||y==null)throw new SE;const g=i<<2|c>>4;if(r.push(g),d!==64){const T=c<<4&240|d>>2;if(r.push(T),y!==64){const R=d<<6&192|y;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class SE extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const EE=function(t){const e=j1(t);return N1.encodeByteArray(e,!0)},mc=function(t){return EE(t).replace(/\./g,"")},D1=function(t){try{return N1.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function TE(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const bE=()=>TE().__FIREBASE_DEFAULTS__,IE=()=>{if(typeof process>"u"||typeof Mg>"u")return;const t=Mg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},kE=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&D1(t[1]);return e&&JSON.parse(e)},ru=()=>{try{return _E()||bE()||IE()||kE()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},V1=t=>{var e,n;return(n=(e=ru())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},CE=t=>{const e=V1(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},O1=()=>{var t;return(t=ru())==null?void 0:t.config},L1=t=>{var e;return(e=ru())==null?void 0:e[`_${t}`]};/**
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
 */class AE{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function Oi(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function M1(t){return(await fetch(t,{credentials:"include"})).ok}/**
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
 */function RE(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const a={iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...t};return[mc(JSON.stringify(n)),mc(JSON.stringify(a)),""].join(".")}const Oo={};function PE(){const t={prod:[],emulator:[]};for(const e of Object.keys(Oo))Oo[e]?t.emulator.push(e):t.prod.push(e);return t}function jE(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Fg=!1;function F1(t,e){if(typeof window>"u"||typeof document>"u"||!Oi(window.location.host)||Oo[t]===e||Oo[t]||Fg)return;Oo[t]=e;function n(g){return`__firebase__banner__${g}`}const r="__firebase__banner",i=PE().prod.length>0;function a(){const g=document.getElementById(r);g&&g.remove()}function c(g){g.style.display="flex",g.style.background="#7faaf0",g.style.position="fixed",g.style.bottom="5px",g.style.left="5px",g.style.padding=".5em",g.style.borderRadius="5px",g.style.alignItems="center"}function u(g,T){g.setAttribute("width","24"),g.setAttribute("id",T),g.setAttribute("height","24"),g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("fill","none"),g.style.marginLeft="-6px"}function d(){const g=document.createElement("span");return g.style.cursor="pointer",g.style.marginLeft="16px",g.style.fontSize="24px",g.innerHTML=" &times;",g.onclick=()=>{Fg=!0,a()},g}function p(g,T){g.setAttribute("id",T),g.innerText="Learn more",g.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",g.setAttribute("target","__blank"),g.style.paddingLeft="5px",g.style.textDecoration="underline"}function y(){const g=jE(r),T=n("text"),R=document.getElementById(T)||document.createElement("span"),C=n("learnmore"),V=document.getElementById(C)||document.createElement("a"),v=n("preprendIcon"),w=document.getElementById(v)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(g.created){const E=g.element;c(E),p(V,C);const N=d();u(w,v),E.append(w,R,V,N),document.body.appendChild(E)}i?(R.innerText="Preview backend disconnected.",w.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(w.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,R.innerText="Preview backend running in this workspace."),R.setAttribute("id",T)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}/**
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
 */function It(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function NE(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(It())}function DE(){var e;const t=(e=ru())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function VE(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function OE(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function LE(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ME(){const t=It();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function FE(){return!DE()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function zE(){try{return typeof indexedDB=="object"}catch{return!1}}function UE(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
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
 */const BE="FirebaseError";class ir extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=BE,Object.setPrototypeOf(this,ir.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ia.prototype.create)}}class Ia{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?WE(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new ir(s,c,r)}}function WE(t,e){return t.replace($E,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const $E=/\{\$([^}]+)}/g;function HE(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Wr(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],a=e[s];if(zg(i)&&zg(a)){if(!Wr(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function zg(t){return t!==null&&typeof t=="object"}/**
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
 */function ka(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function wo(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function So(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function qE(t,e){const n=new GE(t,e);return n.subscribe.bind(n)}class GE{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");KE(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=ud),s.error===void 0&&(s.error=ud),s.complete===void 0&&(s.complete=ud);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function KE(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function ud(){}/**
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
 */function Nt(t){return t&&t._delegate?t._delegate:t}class ks{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const ds="[DEFAULT]";/**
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
 */class YE{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new AE;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(XE(e))try{this.getOrInitializeService({instanceIdentifier:ds})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=ds){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ds){return this.instances.has(e)}getOptions(e=ds){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:QE(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=ds){return this.component?this.component.multipleInstances?e:ds:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function QE(t){return t===ds?void 0:t}function XE(t){return t.instantiationMode==="EAGER"}/**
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
 */class JE{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new YE(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var xe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(xe||(xe={}));const ZE={debug:xe.DEBUG,verbose:xe.VERBOSE,info:xe.INFO,warn:xe.WARN,error:xe.ERROR,silent:xe.SILENT},eT=xe.INFO,tT={[xe.DEBUG]:"log",[xe.VERBOSE]:"log",[xe.INFO]:"info",[xe.WARN]:"warn",[xe.ERROR]:"error"},nT=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=tT[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Wf{constructor(e){this.name=e,this._logLevel=eT,this._logHandler=nT,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in xe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ZE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,xe.DEBUG,...e),this._logHandler(this,xe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,xe.VERBOSE,...e),this._logHandler(this,xe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,xe.INFO,...e),this._logHandler(this,xe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,xe.WARN,...e),this._logHandler(this,xe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,xe.ERROR,...e),this._logHandler(this,xe.ERROR,...e)}}const rT=(t,e)=>e.some(n=>t instanceof n);let Ug,Bg;function sT(){return Ug||(Ug=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function iT(){return Bg||(Bg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const z1=new WeakMap,Sh=new WeakMap,U1=new WeakMap,dd=new WeakMap,$f=new WeakMap;function oT(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",a)},i=()=>{n(Or(t.result)),s()},a=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",a)});return e.then(n=>{n instanceof IDBCursor&&z1.set(n,t)}).catch(()=>{}),$f.set(e,t),e}function aT(t){if(Sh.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",a),t.removeEventListener("abort",a)},i=()=>{n(),s()},a=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",a),t.addEventListener("abort",a)});Sh.set(t,e)}let Eh={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Sh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||U1.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Or(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function lT(t){Eh=t(Eh)}function cT(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(hd(this),e,...n);return U1.set(r,e.sort?e.sort():[e]),Or(r)}:iT().includes(t)?function(...e){return t.apply(hd(this),e),Or(z1.get(this))}:function(...e){return Or(t.apply(hd(this),e))}}function uT(t){return typeof t=="function"?cT(t):(t instanceof IDBTransaction&&aT(t),rT(t,sT())?new Proxy(t,Eh):t)}function Or(t){if(t instanceof IDBRequest)return oT(t);if(dd.has(t))return dd.get(t);const e=uT(t);return e!==t&&(dd.set(t,e),$f.set(e,t)),e}const hd=t=>$f.get(t);function dT(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(t,e),c=Or(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Or(a.result),u.oldVersion,u.newVersion,Or(a.transaction),u)}),n&&a.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const hT=["get","getKey","getAll","getAllKeys","count"],fT=["put","add","delete","clear"],fd=new Map;function Wg(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(fd.get(e))return fd.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=fT.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||hT.includes(n)))return;const i=async function(a,...c){const u=this.transaction(a,s?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[n](...c),s&&u.done]))[0]};return fd.set(e,i),i}lT(t=>({...t,get:(e,n,r)=>Wg(e,n)||t.get(e,n,r),has:(e,n)=>!!Wg(e,n)||t.has(e,n)}));/**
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
 */class pT{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(mT(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function mT(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Th="@firebase/app",$g="0.14.7";/**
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
 */const er=new Wf("@firebase/app"),gT="@firebase/app-compat",yT="@firebase/analytics-compat",vT="@firebase/analytics",xT="@firebase/app-check-compat",_T="@firebase/app-check",wT="@firebase/auth",ST="@firebase/auth-compat",ET="@firebase/database",TT="@firebase/data-connect",bT="@firebase/database-compat",IT="@firebase/functions",kT="@firebase/functions-compat",CT="@firebase/installations",AT="@firebase/installations-compat",RT="@firebase/messaging",PT="@firebase/messaging-compat",jT="@firebase/performance",NT="@firebase/performance-compat",DT="@firebase/remote-config",VT="@firebase/remote-config-compat",OT="@firebase/storage",LT="@firebase/storage-compat",MT="@firebase/firestore",FT="@firebase/ai",zT="@firebase/firestore-compat",UT="firebase",BT="12.8.0";/**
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
 */const bh="[DEFAULT]",WT={[Th]:"fire-core",[gT]:"fire-core-compat",[vT]:"fire-analytics",[yT]:"fire-analytics-compat",[_T]:"fire-app-check",[xT]:"fire-app-check-compat",[wT]:"fire-auth",[ST]:"fire-auth-compat",[ET]:"fire-rtdb",[TT]:"fire-data-connect",[bT]:"fire-rtdb-compat",[IT]:"fire-fn",[kT]:"fire-fn-compat",[CT]:"fire-iid",[AT]:"fire-iid-compat",[RT]:"fire-fcm",[PT]:"fire-fcm-compat",[jT]:"fire-perf",[NT]:"fire-perf-compat",[DT]:"fire-rc",[VT]:"fire-rc-compat",[OT]:"fire-gcs",[LT]:"fire-gcs-compat",[MT]:"fire-fst",[zT]:"fire-fst-compat",[FT]:"fire-vertex","fire-js":"fire-js",[UT]:"fire-js-all"};/**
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
 */const gc=new Map,$T=new Map,Ih=new Map;function Hg(t,e){try{t.container.addComponent(e)}catch(n){er.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function bi(t){const e=t.name;if(Ih.has(e))return er.debug(`There were multiple attempts to register component ${e}.`),!1;Ih.set(e,t);for(const n of gc.values())Hg(n,t);for(const n of $T.values())Hg(n,t);return!0}function Hf(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function sn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const HT={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Lr=new Ia("app","Firebase",HT);/**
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
 */class qT{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ks("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Lr.create("app-deleted",{appName:this._name})}}/**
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
 */const Li=BT;function B1(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:bh,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Lr.create("bad-app-name",{appName:String(s)});if(n||(n=O1()),!n)throw Lr.create("no-options");const i=gc.get(s);if(i){if(Wr(n,i.options)&&Wr(r,i.config))return i;throw Lr.create("duplicate-app",{appName:s})}const a=new JE(s);for(const u of Ih.values())a.addComponent(u);const c=new qT(n,r,a);return gc.set(s,c),c}function W1(t=bh){const e=gc.get(t);if(!e&&t===bh&&O1())return B1();if(!e)throw Lr.create("no-app",{appName:t});return e}function Mr(t,e,n){let r=WT[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const a=[`Unable to register library "${r}" with version "${e}":`];s&&a.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&a.push("and"),i&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),er.warn(a.join(" "));return}bi(new ks(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const GT="firebase-heartbeat-database",KT=1,da="firebase-heartbeat-store";let pd=null;function $1(){return pd||(pd=dT(GT,KT,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(da)}catch(n){console.warn(n)}}}}).catch(t=>{throw Lr.create("idb-open",{originalErrorMessage:t.message})})),pd}async function YT(t){try{const n=(await $1()).transaction(da),r=await n.objectStore(da).get(H1(t));return await n.done,r}catch(e){if(e instanceof ir)er.warn(e.message);else{const n=Lr.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});er.warn(n.message)}}}async function qg(t,e){try{const r=(await $1()).transaction(da,"readwrite");await r.objectStore(da).put(e,H1(t)),await r.done}catch(n){if(n instanceof ir)er.warn(n.message);else{const r=Lr.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});er.warn(r.message)}}}function H1(t){return`${t.name}!${t.options.appId}`}/**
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
 */const QT=1024,XT=30;class JT{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new eb(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Gg();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>XT){const a=tb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){er.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Gg(),{heartbeatsToSend:r,unsentEntries:s}=ZT(this._heartbeatsCache.heartbeats),i=mc(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return er.warn(n),""}}}function Gg(){return new Date().toISOString().substring(0,10)}function ZT(t,e=QT){const n=[];let r=t.slice();for(const s of t){const i=n.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Kg(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Kg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class eb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return zE()?UE().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await YT(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return qg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return qg(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Kg(t){return mc(JSON.stringify({version:2,heartbeats:t})).length}function tb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function nb(t){bi(new ks("platform-logger",e=>new pT(e),"PRIVATE")),bi(new ks("heartbeat",e=>new JT(e),"PRIVATE")),Mr(Th,$g,t),Mr(Th,$g,"esm2020"),Mr("fire-js","")}nb("");var rb="firebase",sb="12.8.0";/**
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
 */Mr(rb,sb,"app");function q1(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const ib=q1,G1=new Ia("auth","Firebase",q1());/**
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
 */const yc=new Wf("@firebase/auth");function ob(t,...e){yc.logLevel<=xe.WARN&&yc.warn(`Auth (${Li}): ${t}`,...e)}function Dl(t,...e){yc.logLevel<=xe.ERROR&&yc.error(`Auth (${Li}): ${t}`,...e)}/**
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
 */function Tn(t,...e){throw qf(t,...e)}function Vn(t,...e){return qf(t,...e)}function K1(t,e,n){const r={...ib(),[e]:n};return new Ia("auth","Firebase",r).create(e,{appName:t.name})}function Yn(t){return K1(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function qf(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return G1.create(t,...e)}function se(t,e,...n){if(!t)throw qf(e,...n)}function qn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Dl(e),new Error(e)}function tr(t,e){t||qn(e)}/**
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
 */function kh(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function ab(){return Yg()==="http:"||Yg()==="https:"}function Yg(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */function lb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(ab()||OE()||"connection"in navigator)?navigator.onLine:!0}function cb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class Ca{constructor(e,n){this.shortDelay=e,this.longDelay=n,tr(n>e,"Short delay should be less than long delay!"),this.isMobile=NE()||LE()}get(){return lb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Gf(t,e){tr(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class Y1{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const ub={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const db=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],hb=new Ca(3e4,6e4);function or(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ar(t,e,n,r,s={}){return Q1(t,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const c=ka({key:t.config.apiKey,...a}).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:u,...i};return VE()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Oi(t.emulatorConfig.host)&&(d.credentials="include"),Y1.fetch()(await X1(t,t.config.apiHost,n,c),d)})}async function Q1(t,e,n){t._canInitEmulator=!1;const r={...ub,...e};try{const s=new pb(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw gl(t,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw gl(t,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw gl(t,"email-already-in-use",a);if(u==="USER_DISABLED")throw gl(t,"user-disabled",a);const p=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw K1(t,p,d);Tn(t,p)}}catch(s){if(s instanceof ir)throw s;Tn(t,"network-request-failed",{message:String(s)})}}async function Aa(t,e,n,r,s={}){const i=await ar(t,e,n,r,s);return"mfaPendingCredential"in i&&Tn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function X1(t,e,n,r){const s=`${e}${n}?${r}`,i=t,a=i.config.emulator?Gf(t.config,s):`${t.config.apiScheme}://${s}`;return db.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function fb(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class pb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Vn(this.auth,"network-request-failed")),hb.get())})}}function gl(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Vn(t,e,r);return s.customData._tokenResponse=n,s}function Qg(t){return t!==void 0&&t.enterprise!==void 0}class mb{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return fb(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function gb(t,e){return ar(t,"GET","/v2/recaptchaConfig",or(t,e))}/**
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
 */async function yb(t,e){return ar(t,"POST","/v1/accounts:delete",e)}async function vc(t,e){return ar(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Lo(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function vb(t,e=!1){const n=Nt(t),r=await n.getIdToken(e),s=Kf(r);se(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Lo(md(s.auth_time)),issuedAtTime:Lo(md(s.iat)),expirationTime:Lo(md(s.exp)),signInProvider:a||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function md(t){return Number(t)*1e3}function Kf(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Dl("JWT malformed, contained fewer than 3 sections"),null;try{const s=D1(n);return s?JSON.parse(s):(Dl("Failed to decode base64 JWT payload"),null)}catch(s){return Dl("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Xg(t){const e=Kf(t);return se(e,"internal-error"),se(typeof e.exp<"u","internal-error"),se(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ha(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ir&&xb(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function xb({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class _b{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Ch{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Lo(this.lastLoginAt),this.creationTime=Lo(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function xc(t){var y;const e=t.auth,n=await t.getIdToken(),r=await ha(t,vc(e,{idToken:n}));se(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(y=s.providerUserInfo)!=null&&y.length?Z1(s.providerUserInfo):[],a=wb(t.providerData,i),c=t.isAnonymous,u=!(t.email&&s.passwordHash)&&!(a!=null&&a.length),d=c?u:!1,p={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Ch(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,p)}async function J1(t){const e=Nt(t);await xc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function wb(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Z1(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function Sb(t,e){const n=await Q1(t,{},async()=>{const r=ka({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,a=await X1(t,s,"/v1/token",`key=${i}`),c=await t._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";const u={method:"POST",headers:c,body:r};return t.emulatorConfig&&Oi(t.emulatorConfig.host)&&(u.credentials="include"),Y1.fetch()(a,u)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Eb(t,e){return ar(t,"POST","/v2/accounts:revokeToken",or(t,e))}/**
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
 */class di{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){se(e.idToken,"internal-error"),se(typeof e.idToken<"u","internal-error"),se(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Xg(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){se(e.length!==0,"internal-error");const n=Xg(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(se(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await Sb(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,a=new di;return r&&(se(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(se(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(se(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new di,this.toJSON())}_performRefresh(){return qn("not implemented")}}/**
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
 */function gr(t,e){se(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class yn{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new _b(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Ch(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ha(this,this.stsTokenManager.getToken(this.auth,e));return se(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return vb(this,e)}reload(){return J1(this)}_assign(e){this!==e&&(se(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new yn({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){se(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await xc(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(sn(this.auth.app))return Promise.reject(Yn(this.auth));const e=await this.getIdToken();return await ha(this,yb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,a=n.photoURL??void 0,c=n.tenantId??void 0,u=n._redirectEventId??void 0,d=n.createdAt??void 0,p=n.lastLoginAt??void 0,{uid:y,emailVerified:g,isAnonymous:T,providerData:R,stsTokenManager:C}=n;se(y&&C,e,"internal-error");const V=di.fromJSON(this.name,C);se(typeof y=="string",e,"internal-error"),gr(r,e.name),gr(s,e.name),se(typeof g=="boolean",e,"internal-error"),se(typeof T=="boolean",e,"internal-error"),gr(i,e.name),gr(a,e.name),gr(c,e.name),gr(u,e.name),gr(d,e.name),gr(p,e.name);const v=new yn({uid:y,auth:e,email:s,emailVerified:g,displayName:r,isAnonymous:T,photoURL:a,phoneNumber:i,tenantId:c,stsTokenManager:V,createdAt:d,lastLoginAt:p});return R&&Array.isArray(R)&&(v.providerData=R.map(w=>({...w}))),u&&(v._redirectEventId=u),v}static async _fromIdTokenResponse(e,n,r=!1){const s=new di;s.updateFromServerResponse(n);const i=new yn({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await xc(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];se(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Z1(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),c=new di;c.updateFromIdToken(r);const u=new yn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Ch(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(u,d),u}}/**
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
 */const Jg=new Map;function Gn(t){tr(t instanceof Function,"Expected a class definition");let e=Jg.get(t);return e?(tr(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Jg.set(t,e),e)}/**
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
 */class ex{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}ex.type="NONE";const Zg=ex;/**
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
 */function Vl(t,e,n){return`firebase:${t}:${e}:${n}`}class hi{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Vl(this.userKey,s.apiKey,i),this.fullPersistenceKey=Vl("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await vc(this.auth,{idToken:e}).catch(()=>{});return n?yn._fromGetAccountInfoResponse(this.auth,n,e):null}return yn._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new hi(Gn(Zg),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Gn(Zg);const a=Vl(r,e.config.apiKey,e.name);let c=null;for(const d of n)try{const p=await d._get(a);if(p){let y;if(typeof p=="string"){const g=await vc(e,{idToken:p}).catch(()=>{});if(!g)break;y=await yn._fromGetAccountInfoResponse(e,g,p)}else y=yn._fromJSON(e,p);d!==i&&(c=y),i=d;break}}catch{}const u=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new hi(i,e,r):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new hi(i,e,r))}}/**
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
 */function ey(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(sx(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(tx(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ox(e))return"Blackberry";if(ax(e))return"Webos";if(nx(e))return"Safari";if((e.includes("chrome/")||rx(e))&&!e.includes("edge/"))return"Chrome";if(ix(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function tx(t=It()){return/firefox\//i.test(t)}function nx(t=It()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function rx(t=It()){return/crios\//i.test(t)}function sx(t=It()){return/iemobile/i.test(t)}function ix(t=It()){return/android/i.test(t)}function ox(t=It()){return/blackberry/i.test(t)}function ax(t=It()){return/webos/i.test(t)}function Yf(t=It()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Tb(t=It()){var e;return Yf(t)&&!!((e=window.navigator)!=null&&e.standalone)}function bb(){return ME()&&document.documentMode===10}function lx(t=It()){return Yf(t)||ix(t)||ax(t)||ox(t)||/windows phone/i.test(t)||sx(t)}/**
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
 */function cx(t,e=[]){let n;switch(t){case"Browser":n=ey(It());break;case"Worker":n=`${ey(It())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Li}/${r}`}/**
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
 */class Ib{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((a,c)=>{try{const u=e(i);a(u)}catch(u){c(u)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function kb(t,e={}){return ar(t,"GET","/v2/passwordPolicy",or(t,e))}/**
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
 */const Cb=6;class Ab{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??Cb,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class Rb{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ty(this),this.idTokenSubscription=new ty(this),this.beforeStateQueue=new Ib(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=G1,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Gn(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await hi.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await vc(this,{idToken:e}),r=await yn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(sn(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(i=this.redirectUser)==null?void 0:i._redirectEventId,c=r==null?void 0:r._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&(u!=null&&u.user)&&(r=u.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return se(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await xc(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=cb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(sn(this.app))return Promise.reject(Yn(this));const n=e?Nt(e):null;return n&&se(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&se(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return sn(this.app)?Promise.reject(Yn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return sn(this.app)?Promise.reject(Yn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Gn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await kb(this),n=new Ab(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Ia("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await Eb(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Gn(e)||this._popupRedirectResolver;se(n,this,"argument-error"),this.redirectPersistenceManager=await hi.create(this,[Gn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(se(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,s);return()=>{a=!0,u()}}else{const u=e.addObserver(n);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return se(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cx(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(sn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&ob(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function es(t){return Nt(t)}class ty{constructor(e){this.auth=e,this.observer=null,this.addObserver=qE(n=>this.observer=n)}get next(){return se(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let su={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Pb(t){su=t}function ux(t){return su.loadJS(t)}function jb(){return su.recaptchaEnterpriseScript}function Nb(){return su.gapiScript}function Db(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class Vb{constructor(){this.enterprise=new Ob}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class Ob{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const Lb="recaptcha-enterprise",dx="NO_RECAPTCHA";class Mb{constructor(e){this.type=Lb,this.auth=es(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{gb(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{const d=new mb(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(u=>{c(u)})})}function s(i,a,c){const u=window.grecaptcha;Qg(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(dx)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Vb().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(c=>{if(!n&&Qg(window.grecaptcha))s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=jb();u.length!==0&&(u+=c),ux(u).then(()=>{s(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}}async function ny(t,e,n,r=!1,s=!1){const i=new Mb(t);let a;if(s)a=dx;else try{a=await i.verify(n)}catch{a=await i.verify(n,!0)}const c={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){const u=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){const u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function _c(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const a=await ny(t,e,n,n==="getOobCode");return r(t,a)}else return r(t,e).catch(async a=>{if(a.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const c=await ny(t,e,n,n==="getOobCode");return r(t,c)}else return Promise.reject(a)})}/**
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
 */function Fb(t,e){const n=Hf(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(Wr(i,e??{}))return s;Tn(s,"already-initialized")}return n.initialize({options:e})}function zb(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Gn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function Ub(t,e,n){const r=es(t);se(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=hx(e),{host:a,port:c}=Bb(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},p=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){se(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),se(Wr(d,r.config.emulator)&&Wr(p,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,Oi(a)?(M1(`${i}//${a}${u}`),F1("Auth",!0)):Wb()}function hx(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Bb(t){const e=hx(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:ry(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:ry(a)}}}function ry(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Wb(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class Qf{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return qn("not implemented")}_getIdTokenResponse(e){return qn("not implemented")}_linkToIdToken(e,n){return qn("not implemented")}_getReauthenticationResolver(e){return qn("not implemented")}}async function $b(t,e){return ar(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function Hb(t,e){return Aa(t,"POST","/v1/accounts:signInWithPassword",or(t,e))}async function fx(t,e){return ar(t,"POST","/v1/accounts:sendOobCode",or(t,e))}async function qb(t,e){return fx(t,e)}async function Gb(t,e){return fx(t,e)}/**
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
 */async function Kb(t,e){return Aa(t,"POST","/v1/accounts:signInWithEmailLink",or(t,e))}async function Yb(t,e){return Aa(t,"POST","/v1/accounts:signInWithEmailLink",or(t,e))}/**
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
 */class fa extends Qf{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new fa(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new fa(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _c(e,n,"signInWithPassword",Hb);case"emailLink":return Kb(e,{email:this._email,oobCode:this._password});default:Tn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return _c(e,r,"signUpPassword",$b);case"emailLink":return Yb(e,{idToken:n,email:this._email,oobCode:this._password});default:Tn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function fi(t,e){return Aa(t,"POST","/v1/accounts:signInWithIdp",or(t,e))}/**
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
 */const Qb="http://localhost";class Cs extends Qf{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Cs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Tn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const a=new Cs(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const n=this.buildRequest();return fi(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,fi(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,fi(e,n)}buildRequest(){const e={requestUri:Qb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ka(n)}return e}}/**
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
 */function Xb(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function Jb(t){const e=wo(So(t)).link,n=e?wo(So(e)).deep_link_id:null,r=wo(So(t)).deep_link_id;return(r?wo(So(r)).link:null)||r||n||e||t}class Xf{constructor(e){const n=wo(So(e)),r=n.apiKey??null,s=n.oobCode??null,i=Xb(n.mode??null);se(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=Jb(e);try{return new Xf(n)}catch{return null}}}/**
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
 */class Mi{constructor(){this.providerId=Mi.PROVIDER_ID}static credential(e,n){return fa._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=Xf.parseLink(n);return se(r,"argument-error"),fa._fromEmailAndCode(e,r.code,r.tenantId)}}Mi.PROVIDER_ID="password";Mi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Mi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class px{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ra extends px{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class wr extends Ra{constructor(){super("facebook.com")}static credential(e){return Cs._fromParams({providerId:wr.PROVIDER_ID,signInMethod:wr.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return wr.credentialFromTaggedObject(e)}static credentialFromError(e){return wr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return wr.credential(e.oauthAccessToken)}catch{return null}}}wr.FACEBOOK_SIGN_IN_METHOD="facebook.com";wr.PROVIDER_ID="facebook.com";/**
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
 */class Sr extends Ra{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Cs._fromParams({providerId:Sr.PROVIDER_ID,signInMethod:Sr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Sr.credentialFromTaggedObject(e)}static credentialFromError(e){return Sr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Sr.credential(n,r)}catch{return null}}}Sr.GOOGLE_SIGN_IN_METHOD="google.com";Sr.PROVIDER_ID="google.com";/**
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
 */class Er extends Ra{constructor(){super("github.com")}static credential(e){return Cs._fromParams({providerId:Er.PROVIDER_ID,signInMethod:Er.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Er.credentialFromTaggedObject(e)}static credentialFromError(e){return Er.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Er.credential(e.oauthAccessToken)}catch{return null}}}Er.GITHUB_SIGN_IN_METHOD="github.com";Er.PROVIDER_ID="github.com";/**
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
 */class Tr extends Ra{constructor(){super("twitter.com")}static credential(e,n){return Cs._fromParams({providerId:Tr.PROVIDER_ID,signInMethod:Tr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Tr.credentialFromTaggedObject(e)}static credentialFromError(e){return Tr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Tr.credential(n,r)}catch{return null}}}Tr.TWITTER_SIGN_IN_METHOD="twitter.com";Tr.PROVIDER_ID="twitter.com";/**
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
 */async function Zb(t,e){return Aa(t,"POST","/v1/accounts:signUp",or(t,e))}/**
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
 */class As{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await yn._fromIdTokenResponse(e,r,s),a=sy(r);return new As({user:i,providerId:a,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=sy(r);return new As({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function sy(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class wc extends ir{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,wc.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new wc(e,n,r,s)}}function mx(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?wc._fromErrorAndOperation(t,i,e,r):i})}async function eI(t,e,n=!1){const r=await ha(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return As._forOperation(t,"link",r)}/**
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
 */async function tI(t,e,n=!1){const{auth:r}=t;if(sn(r.app))return Promise.reject(Yn(r));const s="reauthenticate";try{const i=await ha(t,mx(r,s,e,t),n);se(i.idToken,r,"internal-error");const a=Kf(i.idToken);se(a,r,"internal-error");const{sub:c}=a;return se(t.uid===c,r,"user-mismatch"),As._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Tn(r,"user-mismatch"),i}}/**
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
 */async function gx(t,e,n=!1){if(sn(t.app))return Promise.reject(Yn(t));const r="signIn",s=await mx(t,r,e),i=await As._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function nI(t,e){return gx(es(t),e)}/**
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
 */async function yx(t){const e=es(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function rI(t,e,n){const r=es(t);await _c(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",Gb)}async function iy(t,e,n){if(sn(t.app))return Promise.reject(Yn(t));const r=es(t),a=await _c(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Zb).catch(u=>{throw u.code==="auth/password-does-not-meet-requirements"&&yx(t),u}),c=await As._fromIdTokenResponse(r,"signIn",a);return await r._updateCurrentUser(c.user),c}function sI(t,e,n){return sn(t.app)?Promise.reject(Yn(t)):nI(Nt(t),Mi.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&yx(t),r})}async function iI(t,e){const n=Nt(t),s={requestType:"VERIFY_EMAIL",idToken:await t.getIdToken()},{email:i}=await qb(n.auth,s);i!==t.email&&await t.reload()}function oI(t,e,n,r){return Nt(t).onIdTokenChanged(e,n,r)}function aI(t,e,n){return Nt(t).beforeAuthStateChanged(e,n)}const Sc="__sak";/**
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
 */class vx{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Sc,"1"),this.storage.removeItem(Sc),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const lI=1e3,cI=10;class xx extends vx{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=lx(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!n&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);bb()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,cI):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},lI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}xx.type="LOCAL";const uI=xx;/**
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
 */class _x extends vx{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}_x.type="SESSION";const wx=_x;/**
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
 */function dI(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class iu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new iu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,a=this.handlersMap[s];if(!(a!=null&&a.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(a).map(async d=>d(n.origin,i)),u=await dI(c);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}iu.receivers=[];/**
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
 */function Jf(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class hI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{const d=Jf("",20);s.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(y){const g=y;if(g.data.eventId===d)switch(g.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(g.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function On(){return window}function fI(t){On().location.href=t}/**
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
 */function Sx(){return typeof On().WorkerGlobalScope<"u"&&typeof On().importScripts=="function"}async function pI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function mI(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function gI(){return Sx()?self:null}/**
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
 */const Ex="firebaseLocalStorageDb",yI=1,Ec="firebaseLocalStorage",Tx="fbase_key";class Pa{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function ou(t,e){return t.transaction([Ec],e?"readwrite":"readonly").objectStore(Ec)}function vI(){const t=indexedDB.deleteDatabase(Ex);return new Pa(t).toPromise()}function Ah(){const t=indexedDB.open(Ex,yI);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Ec,{keyPath:Tx})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Ec)?e(r):(r.close(),await vI(),e(await Ah()))})})}async function oy(t,e,n){const r=ou(t,!0).put({[Tx]:e,value:n});return new Pa(r).toPromise()}async function xI(t,e){const n=ou(t,!1).get(e),r=await new Pa(n).toPromise();return r===void 0?null:r.value}function ay(t,e){const n=ou(t,!0).delete(e);return new Pa(n).toPromise()}const _I=800,wI=3;class bx{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ah(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>wI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Sx()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=iu._getInstance(gI()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await pI(),!this.activeServiceWorker)return;this.sender=new hI(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||mI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ah();return await oy(e,Sc,"1"),await ay(e,Sc),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>oy(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>xI(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>ay(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=ou(s,!1).getAll();return new Pa(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),_I)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}bx.type="LOCAL";const SI=bx;new Ca(3e4,6e4);/**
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
 */function EI(t,e){return e?Gn(e):(se(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class Zf extends Qf{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return fi(e,this._buildIdpRequest())}_linkToIdToken(e,n){return fi(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return fi(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function TI(t){return gx(t.auth,new Zf(t),t.bypassAuthState)}function bI(t){const{auth:e,user:n}=t;return se(n,e,"internal-error"),tI(n,new Zf(t),t.bypassAuthState)}async function II(t){const{auth:e,user:n}=t;return se(n,e,"internal-error"),eI(n,new Zf(t),t.bypassAuthState)}/**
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
 */class Ix{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return TI;case"linkViaPopup":case"linkViaRedirect":return II;case"reauthViaPopup":case"reauthViaRedirect":return bI;default:Tn(this.auth,"internal-error")}}resolve(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const kI=new Ca(2e3,1e4);class ri extends Ix{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,ri.currentPopupAction&&ri.currentPopupAction.cancel(),ri.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return se(e,this.auth,"internal-error"),e}async onExecution(){tr(this.filter.length===1,"Popup operations only handle one event");const e=Jf();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Vn(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Vn(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ri.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Vn(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,kI.get())};e()}}ri.currentPopupAction=null;/**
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
 */const CI="pendingRedirect",Ol=new Map;class AI extends Ix{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Ol.get(this.auth._key());if(!e){try{const r=await RI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Ol.set(this.auth._key(),e)}return this.bypassAuthState||Ol.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function RI(t,e){const n=NI(e),r=jI(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function PI(t,e){Ol.set(t._key(),e)}function jI(t){return Gn(t._redirectPersistence)}function NI(t){return Vl(CI,t.config.apiKey,t.name)}async function DI(t,e,n=!1){if(sn(t.app))return Promise.reject(Yn(t));const r=es(t),s=EI(r,e),a=await new AI(r,s,n).execute();return a&&!n&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const VI=10*60*1e3;class OI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!LI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!kx(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(Vn(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=VI&&this.cachedEventUids.clear(),this.cachedEventUids.has(ly(e))}saveEventToCache(e){this.cachedEventUids.add(ly(e)),this.lastProcessedEventTime=Date.now()}}function ly(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function kx({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function LI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return kx(t);default:return!1}}/**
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
 */async function MI(t,e={}){return ar(t,"GET","/v1/projects",e)}/**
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
 */const FI=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,zI=/^https?/;async function UI(t){if(t.config.emulator)return;const{authorizedDomains:e}=await MI(t);for(const n of e)try{if(BI(n))return}catch{}Tn(t,"unauthorized-domain")}function BI(t){const e=kh(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const a=new URL(t);return a.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&a.hostname===r}if(!zI.test(n))return!1;if(FI.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const WI=new Ca(3e4,6e4);function cy(){const t=On().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function $I(t){return new Promise((e,n)=>{var s,i,a;function r(){cy(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{cy(),n(Vn(t,"network-request-failed"))},timeout:WI.get()})}if((i=(s=On().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((a=On().gapi)!=null&&a.load)r();else{const c=Db("iframefcb");return On()[c]=()=>{gapi.load?r():n(Vn(t,"network-request-failed"))},ux(`${Nb()}?onload=${c}`).catch(u=>n(u))}}).catch(e=>{throw Ll=null,e})}let Ll=null;function HI(t){return Ll=Ll||$I(t),Ll}/**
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
 */const qI=new Ca(5e3,15e3),GI="__/auth/iframe",KI="emulator/auth/iframe",YI={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},QI=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function XI(t){const e=t.config;se(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Gf(e,KI):`https://${t.config.authDomain}/${GI}`,r={apiKey:e.apiKey,appName:t.name,v:Li},s=QI.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${ka(r).slice(1)}`}async function JI(t){const e=await HI(t),n=On().gapi;return se(n,t,"internal-error"),e.open({where:document.body,url:XI(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:YI,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=Vn(t,"network-request-failed"),c=On().setTimeout(()=>{i(a)},qI.get());function u(){On().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(a)})}))}/**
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
 */const ZI={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ek=500,tk=600,nk="_blank",rk="http://localhost";class uy{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function sk(t,e,n,r=ek,s=tk){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const u={...ZI,width:r.toString(),height:s.toString(),top:i,left:a},d=It().toLowerCase();n&&(c=rx(d)?nk:n),tx(d)&&(e=e||rk,u.scrollbars="yes");const p=Object.entries(u).reduce((g,[T,R])=>`${g}${T}=${R},`,"");if(Tb(d)&&c!=="_self")return ik(e||"",c),new uy(null);const y=window.open(e||"",c,p);se(y,t,"popup-blocked");try{y.focus()}catch{}return new uy(y)}function ik(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const ok="__/auth/handler",ak="emulator/auth/handler",lk=encodeURIComponent("fac");async function dy(t,e,n,r,s,i){se(t.config.authDomain,t,"auth-domain-config-required"),se(t.config.apiKey,t,"invalid-api-key");const a={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Li,eventId:s};if(e instanceof px){e.setDefaultLanguage(t.languageCode),a.providerId=e.providerId||"",HE(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,y]of Object.entries({}))a[p]=y}if(e instanceof Ra){const p=e.getScopes().filter(y=>y!=="");p.length>0&&(a.scopes=p.join(","))}t.tenantId&&(a.tid=t.tenantId);const c=a;for(const p of Object.keys(c))c[p]===void 0&&delete c[p];const u=await t._getAppCheckToken(),d=u?`#${lk}=${encodeURIComponent(u)}`:"";return`${ck(t)}?${ka(c).slice(1)}${d}`}function ck({config:t}){return t.emulator?Gf(t,ak):`https://${t.authDomain}/${ok}`}/**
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
 */const gd="webStorageSupport";class uk{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wx,this._completeRedirectFn=DI,this._overrideRedirectResult=PI}async _openPopup(e,n,r,s){var a;tr((a=this.eventManagers[e._key()])==null?void 0:a.manager,"_initialize() not called before _openPopup()");const i=await dy(e,n,r,kh(),s);return sk(e,i,Jf())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await dy(e,n,r,kh(),s);return fI(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(tr(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await JI(e),r=new OI(e);return n.register("authEvent",s=>(se(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(gd,{type:gd},s=>{var a;const i=(a=s==null?void 0:s[0])==null?void 0:a[gd];i!==void 0&&n(!!i),Tn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=UI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return lx()||nx()||Yf()}}const dk=uk;var hy="@firebase/auth",fy="1.12.0";/**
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
 */class hk{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){se(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function fk(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function pk(t){bi(new ks("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;se(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:a,authDomain:c,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cx(t)},d=new Rb(r,s,i,u);return zb(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),bi(new ks("auth-internal",e=>{const n=es(e.getProvider("auth").getImmediate());return(r=>new hk(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Mr(hy,fy,fk(t)),Mr(hy,fy,"esm2020")}/**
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
 */const mk=5*60,gk=L1("authIdTokenMaxAge")||mk;let py=null;const yk=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>gk)return;const s=n==null?void 0:n.token;py!==s&&(py=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function vk(t=W1()){const e=Hf(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Fb(t,{popupRedirectResolver:dk,persistence:[SI,uI,wx]}),r=L1("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=yk(i.toString());aI(n,a,()=>a(n.currentUser)),oI(n,c=>a(c))}}const s=V1("auth");return s&&Ub(n,`http://${s}`),n}function xk(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}Pb({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=Vn("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",xk().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});pk("Browser");var my=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Fr,Cx;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,m){function S(){}S.prototype=m.prototype,x.F=m.prototype,x.prototype=new S,x.prototype.constructor=x,x.D=function(I,k,A){for(var b=Array(arguments.length-2),le=2;le<arguments.length;le++)b[le-2]=arguments[le];return m.prototype[k].apply(I,b)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(x,m,S){S||(S=0);const I=Array(16);if(typeof m=="string")for(var k=0;k<16;++k)I[k]=m.charCodeAt(S++)|m.charCodeAt(S++)<<8|m.charCodeAt(S++)<<16|m.charCodeAt(S++)<<24;else for(k=0;k<16;++k)I[k]=m[S++]|m[S++]<<8|m[S++]<<16|m[S++]<<24;m=x.g[0],S=x.g[1],k=x.g[2];let A=x.g[3],b;b=m+(A^S&(k^A))+I[0]+3614090360&4294967295,m=S+(b<<7&4294967295|b>>>25),b=A+(k^m&(S^k))+I[1]+3905402710&4294967295,A=m+(b<<12&4294967295|b>>>20),b=k+(S^A&(m^S))+I[2]+606105819&4294967295,k=A+(b<<17&4294967295|b>>>15),b=S+(m^k&(A^m))+I[3]+3250441966&4294967295,S=k+(b<<22&4294967295|b>>>10),b=m+(A^S&(k^A))+I[4]+4118548399&4294967295,m=S+(b<<7&4294967295|b>>>25),b=A+(k^m&(S^k))+I[5]+1200080426&4294967295,A=m+(b<<12&4294967295|b>>>20),b=k+(S^A&(m^S))+I[6]+2821735955&4294967295,k=A+(b<<17&4294967295|b>>>15),b=S+(m^k&(A^m))+I[7]+4249261313&4294967295,S=k+(b<<22&4294967295|b>>>10),b=m+(A^S&(k^A))+I[8]+1770035416&4294967295,m=S+(b<<7&4294967295|b>>>25),b=A+(k^m&(S^k))+I[9]+2336552879&4294967295,A=m+(b<<12&4294967295|b>>>20),b=k+(S^A&(m^S))+I[10]+4294925233&4294967295,k=A+(b<<17&4294967295|b>>>15),b=S+(m^k&(A^m))+I[11]+2304563134&4294967295,S=k+(b<<22&4294967295|b>>>10),b=m+(A^S&(k^A))+I[12]+1804603682&4294967295,m=S+(b<<7&4294967295|b>>>25),b=A+(k^m&(S^k))+I[13]+4254626195&4294967295,A=m+(b<<12&4294967295|b>>>20),b=k+(S^A&(m^S))+I[14]+2792965006&4294967295,k=A+(b<<17&4294967295|b>>>15),b=S+(m^k&(A^m))+I[15]+1236535329&4294967295,S=k+(b<<22&4294967295|b>>>10),b=m+(k^A&(S^k))+I[1]+4129170786&4294967295,m=S+(b<<5&4294967295|b>>>27),b=A+(S^k&(m^S))+I[6]+3225465664&4294967295,A=m+(b<<9&4294967295|b>>>23),b=k+(m^S&(A^m))+I[11]+643717713&4294967295,k=A+(b<<14&4294967295|b>>>18),b=S+(A^m&(k^A))+I[0]+3921069994&4294967295,S=k+(b<<20&4294967295|b>>>12),b=m+(k^A&(S^k))+I[5]+3593408605&4294967295,m=S+(b<<5&4294967295|b>>>27),b=A+(S^k&(m^S))+I[10]+38016083&4294967295,A=m+(b<<9&4294967295|b>>>23),b=k+(m^S&(A^m))+I[15]+3634488961&4294967295,k=A+(b<<14&4294967295|b>>>18),b=S+(A^m&(k^A))+I[4]+3889429448&4294967295,S=k+(b<<20&4294967295|b>>>12),b=m+(k^A&(S^k))+I[9]+568446438&4294967295,m=S+(b<<5&4294967295|b>>>27),b=A+(S^k&(m^S))+I[14]+3275163606&4294967295,A=m+(b<<9&4294967295|b>>>23),b=k+(m^S&(A^m))+I[3]+4107603335&4294967295,k=A+(b<<14&4294967295|b>>>18),b=S+(A^m&(k^A))+I[8]+1163531501&4294967295,S=k+(b<<20&4294967295|b>>>12),b=m+(k^A&(S^k))+I[13]+2850285829&4294967295,m=S+(b<<5&4294967295|b>>>27),b=A+(S^k&(m^S))+I[2]+4243563512&4294967295,A=m+(b<<9&4294967295|b>>>23),b=k+(m^S&(A^m))+I[7]+1735328473&4294967295,k=A+(b<<14&4294967295|b>>>18),b=S+(A^m&(k^A))+I[12]+2368359562&4294967295,S=k+(b<<20&4294967295|b>>>12),b=m+(S^k^A)+I[5]+4294588738&4294967295,m=S+(b<<4&4294967295|b>>>28),b=A+(m^S^k)+I[8]+2272392833&4294967295,A=m+(b<<11&4294967295|b>>>21),b=k+(A^m^S)+I[11]+1839030562&4294967295,k=A+(b<<16&4294967295|b>>>16),b=S+(k^A^m)+I[14]+4259657740&4294967295,S=k+(b<<23&4294967295|b>>>9),b=m+(S^k^A)+I[1]+2763975236&4294967295,m=S+(b<<4&4294967295|b>>>28),b=A+(m^S^k)+I[4]+1272893353&4294967295,A=m+(b<<11&4294967295|b>>>21),b=k+(A^m^S)+I[7]+4139469664&4294967295,k=A+(b<<16&4294967295|b>>>16),b=S+(k^A^m)+I[10]+3200236656&4294967295,S=k+(b<<23&4294967295|b>>>9),b=m+(S^k^A)+I[13]+681279174&4294967295,m=S+(b<<4&4294967295|b>>>28),b=A+(m^S^k)+I[0]+3936430074&4294967295,A=m+(b<<11&4294967295|b>>>21),b=k+(A^m^S)+I[3]+3572445317&4294967295,k=A+(b<<16&4294967295|b>>>16),b=S+(k^A^m)+I[6]+76029189&4294967295,S=k+(b<<23&4294967295|b>>>9),b=m+(S^k^A)+I[9]+3654602809&4294967295,m=S+(b<<4&4294967295|b>>>28),b=A+(m^S^k)+I[12]+3873151461&4294967295,A=m+(b<<11&4294967295|b>>>21),b=k+(A^m^S)+I[15]+530742520&4294967295,k=A+(b<<16&4294967295|b>>>16),b=S+(k^A^m)+I[2]+3299628645&4294967295,S=k+(b<<23&4294967295|b>>>9),b=m+(k^(S|~A))+I[0]+4096336452&4294967295,m=S+(b<<6&4294967295|b>>>26),b=A+(S^(m|~k))+I[7]+1126891415&4294967295,A=m+(b<<10&4294967295|b>>>22),b=k+(m^(A|~S))+I[14]+2878612391&4294967295,k=A+(b<<15&4294967295|b>>>17),b=S+(A^(k|~m))+I[5]+4237533241&4294967295,S=k+(b<<21&4294967295|b>>>11),b=m+(k^(S|~A))+I[12]+1700485571&4294967295,m=S+(b<<6&4294967295|b>>>26),b=A+(S^(m|~k))+I[3]+2399980690&4294967295,A=m+(b<<10&4294967295|b>>>22),b=k+(m^(A|~S))+I[10]+4293915773&4294967295,k=A+(b<<15&4294967295|b>>>17),b=S+(A^(k|~m))+I[1]+2240044497&4294967295,S=k+(b<<21&4294967295|b>>>11),b=m+(k^(S|~A))+I[8]+1873313359&4294967295,m=S+(b<<6&4294967295|b>>>26),b=A+(S^(m|~k))+I[15]+4264355552&4294967295,A=m+(b<<10&4294967295|b>>>22),b=k+(m^(A|~S))+I[6]+2734768916&4294967295,k=A+(b<<15&4294967295|b>>>17),b=S+(A^(k|~m))+I[13]+1309151649&4294967295,S=k+(b<<21&4294967295|b>>>11),b=m+(k^(S|~A))+I[4]+4149444226&4294967295,m=S+(b<<6&4294967295|b>>>26),b=A+(S^(m|~k))+I[11]+3174756917&4294967295,A=m+(b<<10&4294967295|b>>>22),b=k+(m^(A|~S))+I[2]+718787259&4294967295,k=A+(b<<15&4294967295|b>>>17),b=S+(A^(k|~m))+I[9]+3951481745&4294967295,x.g[0]=x.g[0]+m&4294967295,x.g[1]=x.g[1]+(k+(b<<21&4294967295|b>>>11))&4294967295,x.g[2]=x.g[2]+k&4294967295,x.g[3]=x.g[3]+A&4294967295}r.prototype.v=function(x,m){m===void 0&&(m=x.length);const S=m-this.blockSize,I=this.C;let k=this.h,A=0;for(;A<m;){if(k==0)for(;A<=S;)s(this,x,A),A+=this.blockSize;if(typeof x=="string"){for(;A<m;)if(I[k++]=x.charCodeAt(A++),k==this.blockSize){s(this,I),k=0;break}}else for(;A<m;)if(I[k++]=x[A++],k==this.blockSize){s(this,I),k=0;break}}this.h=k,this.o+=m},r.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var m=1;m<x.length-8;++m)x[m]=0;m=this.o*8;for(var S=x.length-8;S<x.length;++S)x[S]=m&255,m/=256;for(this.v(x),x=Array(16),m=0,S=0;S<4;++S)for(let I=0;I<32;I+=8)x[m++]=this.g[S]>>>I&255;return x};function i(x,m){var S=c;return Object.prototype.hasOwnProperty.call(S,x)?S[x]:S[x]=m(x)}function a(x,m){this.h=m;const S=[];let I=!0;for(let k=x.length-1;k>=0;k--){const A=x[k]|0;I&&A==m||(S[k]=A,I=!1)}this.g=S}var c={};function u(x){return-128<=x&&x<128?i(x,function(m){return new a([m|0],m<0?-1:0)}):new a([x|0],x<0?-1:0)}function d(x){if(isNaN(x)||!isFinite(x))return y;if(x<0)return V(d(-x));const m=[];let S=1;for(let I=0;x>=S;I++)m[I]=x/S|0,S*=4294967296;return new a(m,0)}function p(x,m){if(x.length==0)throw Error("number format error: empty string");if(m=m||10,m<2||36<m)throw Error("radix out of range: "+m);if(x.charAt(0)=="-")return V(p(x.substring(1),m));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');const S=d(Math.pow(m,8));let I=y;for(let A=0;A<x.length;A+=8){var k=Math.min(8,x.length-A);const b=parseInt(x.substring(A,A+k),m);k<8?(k=d(Math.pow(m,k)),I=I.j(k).add(d(b))):(I=I.j(S),I=I.add(d(b)))}return I}var y=u(0),g=u(1),T=u(16777216);t=a.prototype,t.m=function(){if(C(this))return-V(this).m();let x=0,m=1;for(let S=0;S<this.g.length;S++){const I=this.i(S);x+=(I>=0?I:4294967296+I)*m,m*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(R(this))return"0";if(C(this))return"-"+V(this).toString(x);const m=d(Math.pow(x,6));var S=this;let I="";for(;;){const k=N(S,m).g;S=v(S,k.j(m));let A=((S.g.length>0?S.g[0]:S.h)>>>0).toString(x);if(S=k,R(S))return A+I;for(;A.length<6;)A="0"+A;I=A+I}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function R(x){if(x.h!=0)return!1;for(let m=0;m<x.g.length;m++)if(x.g[m]!=0)return!1;return!0}function C(x){return x.h==-1}t.l=function(x){return x=v(this,x),C(x)?-1:R(x)?0:1};function V(x){const m=x.g.length,S=[];for(let I=0;I<m;I++)S[I]=~x.g[I];return new a(S,~x.h).add(g)}t.abs=function(){return C(this)?V(this):this},t.add=function(x){const m=Math.max(this.g.length,x.g.length),S=[];let I=0;for(let k=0;k<=m;k++){let A=I+(this.i(k)&65535)+(x.i(k)&65535),b=(A>>>16)+(this.i(k)>>>16)+(x.i(k)>>>16);I=b>>>16,A&=65535,b&=65535,S[k]=b<<16|A}return new a(S,S[S.length-1]&-2147483648?-1:0)};function v(x,m){return x.add(V(m))}t.j=function(x){if(R(this)||R(x))return y;if(C(this))return C(x)?V(this).j(V(x)):V(V(this).j(x));if(C(x))return V(this.j(V(x)));if(this.l(T)<0&&x.l(T)<0)return d(this.m()*x.m());const m=this.g.length+x.g.length,S=[];for(var I=0;I<2*m;I++)S[I]=0;for(I=0;I<this.g.length;I++)for(let k=0;k<x.g.length;k++){const A=this.i(I)>>>16,b=this.i(I)&65535,le=x.i(k)>>>16,fe=x.i(k)&65535;S[2*I+2*k]+=b*fe,w(S,2*I+2*k),S[2*I+2*k+1]+=A*fe,w(S,2*I+2*k+1),S[2*I+2*k+1]+=b*le,w(S,2*I+2*k+1),S[2*I+2*k+2]+=A*le,w(S,2*I+2*k+2)}for(x=0;x<m;x++)S[x]=S[2*x+1]<<16|S[2*x];for(x=m;x<2*m;x++)S[x]=0;return new a(S,0)};function w(x,m){for(;(x[m]&65535)!=x[m];)x[m+1]+=x[m]>>>16,x[m]&=65535,m++}function E(x,m){this.g=x,this.h=m}function N(x,m){if(R(m))throw Error("division by zero");if(R(x))return new E(y,y);if(C(x))return m=N(V(x),m),new E(V(m.g),V(m.h));if(C(m))return m=N(x,V(m)),new E(V(m.g),m.h);if(x.g.length>30){if(C(x)||C(m))throw Error("slowDivide_ only works with positive integers.");for(var S=g,I=m;I.l(x)<=0;)S=M(S),I=M(I);var k=j(S,1),A=j(I,1);for(I=j(I,2),S=j(S,2);!R(I);){var b=A.add(I);b.l(x)<=0&&(k=k.add(S),A=b),I=j(I,1),S=j(S,1)}return m=v(x,k.j(m)),new E(k,m)}for(k=y;x.l(m)>=0;){for(S=Math.max(1,Math.floor(x.m()/m.m())),I=Math.ceil(Math.log(S)/Math.LN2),I=I<=48?1:Math.pow(2,I-48),A=d(S),b=A.j(m);C(b)||b.l(x)>0;)S-=I,A=d(S),b=A.j(m);R(A)&&(A=g),k=k.add(A),x=v(x,b)}return new E(k,x)}t.B=function(x){return N(this,x).h},t.and=function(x){const m=Math.max(this.g.length,x.g.length),S=[];for(let I=0;I<m;I++)S[I]=this.i(I)&x.i(I);return new a(S,this.h&x.h)},t.or=function(x){const m=Math.max(this.g.length,x.g.length),S=[];for(let I=0;I<m;I++)S[I]=this.i(I)|x.i(I);return new a(S,this.h|x.h)},t.xor=function(x){const m=Math.max(this.g.length,x.g.length),S=[];for(let I=0;I<m;I++)S[I]=this.i(I)^x.i(I);return new a(S,this.h^x.h)};function M(x){const m=x.g.length+1,S=[];for(let I=0;I<m;I++)S[I]=x.i(I)<<1|x.i(I-1)>>>31;return new a(S,x.h)}function j(x,m){const S=m>>5;m%=32;const I=x.g.length-S,k=[];for(let A=0;A<I;A++)k[A]=m>0?x.i(A+S)>>>m|x.i(A+S+1)<<32-m:x.i(A+S);return new a(k,x.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,Cx=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.B,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=p,Fr=a}).apply(typeof my<"u"?my:typeof self<"u"?self:typeof window<"u"?window:{});var yl=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Ax,Eo,Rx,Ml,Rh,Px,jx,Nx;(function(){var t,e=Object.defineProperty;function n(l){l=[typeof globalThis=="object"&&globalThis,l,typeof window=="object"&&window,typeof self=="object"&&self,typeof yl=="object"&&yl];for(var h=0;h<l.length;++h){var f=l[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=n(this);function s(l,h){if(h)e:{var f=r;l=l.split(".");for(var _=0;_<l.length-1;_++){var D=l[_];if(!(D in f))break e;f=f[D]}l=l[l.length-1],_=f[l],h=h(_),h!=_&&h!=null&&e(f,l,{configurable:!0,writable:!0,value:h})}}s("Symbol.dispose",function(l){return l||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(l){return l||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(l){return l||function(h){var f=[],_;for(_ in h)Object.prototype.hasOwnProperty.call(h,_)&&f.push([_,h[_]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},a=this||self;function c(l){var h=typeof l;return h=="object"&&l!=null||h=="function"}function u(l,h,f){return l.call.apply(l.bind,arguments)}function d(l,h,f){return d=u,d.apply(null,arguments)}function p(l,h){var f=Array.prototype.slice.call(arguments,1);return function(){var _=f.slice();return _.push.apply(_,arguments),l.apply(this,_)}}function y(l,h){function f(){}f.prototype=h.prototype,l.Z=h.prototype,l.prototype=new f,l.prototype.constructor=l,l.Ob=function(_,D,F){for(var K=Array(arguments.length-2),me=2;me<arguments.length;me++)K[me-2]=arguments[me];return h.prototype[D].apply(_,K)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?l=>l&&AsyncContext.Snapshot.wrap(l):l=>l;function T(l){const h=l.length;if(h>0){const f=Array(h);for(let _=0;_<h;_++)f[_]=l[_];return f}return[]}function R(l,h){for(let _=1;_<arguments.length;_++){const D=arguments[_];var f=typeof D;if(f=f!="object"?f:D?Array.isArray(D)?"array":f:"null",f=="array"||f=="object"&&typeof D.length=="number"){f=l.length||0;const F=D.length||0;l.length=f+F;for(let K=0;K<F;K++)l[f+K]=D[K]}else l.push(D)}}class C{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return this.h>0?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function V(l){a.setTimeout(()=>{throw l},0)}function v(){var l=x;let h=null;return l.g&&(h=l.g,l.g=l.g.next,l.g||(l.h=null),h.next=null),h}class w{constructor(){this.h=this.g=null}add(h,f){const _=E.get();_.set(h,f),this.h?this.h.next=_:this.g=_,this.h=_}}var E=new C(()=>new N,l=>l.reset());class N{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let M,j=!1,x=new w,m=()=>{const l=Promise.resolve(void 0);M=()=>{l.then(S)}};function S(){for(var l;l=v();){try{l.h.call(l.g)}catch(f){V(f)}var h=E;h.j(l),h.h<100&&(h.h++,l.next=h.g,h.g=l)}j=!1}function I(){this.u=this.u,this.C=this.C}I.prototype.u=!1,I.prototype.dispose=function(){this.u||(this.u=!0,this.N())},I.prototype[Symbol.dispose]=function(){this.dispose()},I.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(l,h){this.type=l,this.g=this.target=h,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var A=function(){if(!a.addEventListener||!Object.defineProperty)return!1;var l=!1,h=Object.defineProperty({},"passive",{get:function(){l=!0}});try{const f=()=>{};a.addEventListener("test",f,h),a.removeEventListener("test",f,h)}catch{}return l}();function b(l){return/^[\s\xa0]*$/.test(l)}function le(l,h){k.call(this,l?l.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,l&&this.init(l,h)}y(le,k),le.prototype.init=function(l,h){const f=this.type=l.type,_=l.changedTouches&&l.changedTouches.length?l.changedTouches[0]:null;this.target=l.target||l.srcElement,this.g=h,h=l.relatedTarget,h||(f=="mouseover"?h=l.fromElement:f=="mouseout"&&(h=l.toElement)),this.relatedTarget=h,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=l.clientX!==void 0?l.clientX:l.pageX,this.clientY=l.clientY!==void 0?l.clientY:l.pageY,this.screenX=l.screenX||0,this.screenY=l.screenY||0),this.button=l.button,this.key=l.key||"",this.ctrlKey=l.ctrlKey,this.altKey=l.altKey,this.shiftKey=l.shiftKey,this.metaKey=l.metaKey,this.pointerId=l.pointerId||0,this.pointerType=l.pointerType,this.state=l.state,this.i=l,l.defaultPrevented&&le.Z.h.call(this)},le.prototype.h=function(){le.Z.h.call(this);const l=this.i;l.preventDefault?l.preventDefault():l.returnValue=!1};var fe="closure_listenable_"+(Math.random()*1e6|0),Y=0;function oe(l,h,f,_,D){this.listener=l,this.proxy=null,this.src=h,this.type=f,this.capture=!!_,this.ha=D,this.key=++Y,this.da=this.fa=!1}function H(l){l.da=!0,l.listener=null,l.proxy=null,l.src=null,l.ha=null}function X(l,h,f){for(const _ in l)h.call(f,l[_],_,l)}function z(l,h){for(const f in l)h.call(void 0,l[f],f,l)}function Z(l){const h={};for(const f in l)h[f]=l[f];return h}const ce="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Fe(l,h){let f,_;for(let D=1;D<arguments.length;D++){_=arguments[D];for(f in _)l[f]=_[f];for(let F=0;F<ce.length;F++)f=ce[F],Object.prototype.hasOwnProperty.call(_,f)&&(l[f]=_[f])}}function Te(l){this.src=l,this.g={},this.h=0}Te.prototype.add=function(l,h,f,_,D){const F=l.toString();l=this.g[F],l||(l=this.g[F]=[],this.h++);const K=Pe(l,h,_,D);return K>-1?(h=l[K],f||(h.fa=!1)):(h=new oe(h,this.src,F,!!_,D),h.fa=f,l.push(h)),h};function Ae(l,h){const f=h.type;if(f in l.g){var _=l.g[f],D=Array.prototype.indexOf.call(_,h,void 0),F;(F=D>=0)&&Array.prototype.splice.call(_,D,1),F&&(H(h),l.g[f].length==0&&(delete l.g[f],l.h--))}}function Pe(l,h,f,_){for(let D=0;D<l.length;++D){const F=l[D];if(!F.da&&F.listener==h&&F.capture==!!f&&F.ha==_)return D}return-1}var Ie="closure_lm_"+(Math.random()*1e6|0),L={};function P(l,h,f,_,D){if(Array.isArray(h)){for(let F=0;F<h.length;F++)P(l,h[F],f,_,D);return null}return f=O(f),l&&l[fe]?l.J(h,f,c(_)?!!_.capture:!1,D):G(l,h,f,!1,_,D)}function G(l,h,f,_,D,F){if(!h)throw Error("Invalid event type");const K=c(D)?!!D.capture:!!D;let me=ht(l);if(me||(l[Ie]=me=new Te(l)),f=me.add(h,f,_,K,F),f.proxy)return f;if(_=ve(),f.proxy=_,_.src=l,_.listener=f,l.addEventListener)A||(D=K),D===void 0&&(D=!1),l.addEventListener(h.toString(),_,D);else if(l.attachEvent)l.attachEvent(kt(h.toString()),_);else if(l.addListener&&l.removeListener)l.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return f}function ve(){function l(f){return h.call(l.src,l.listener,f)}const h=qt;return l}function et(l,h,f,_,D){if(Array.isArray(h))for(var F=0;F<h.length;F++)et(l,h[F],f,_,D);else _=c(_)?!!_.capture:!!_,f=O(f),l&&l[fe]?(l=l.i,F=String(h).toString(),F in l.g&&(h=l.g[F],f=Pe(h,f,_,D),f>-1&&(H(h[f]),Array.prototype.splice.call(h,f,1),h.length==0&&(delete l.g[F],l.h--)))):l&&(l=ht(l))&&(h=l.g[h.toString()],l=-1,h&&(l=Pe(h,f,_,D)),(f=l>-1?h[l]:null)&&Ot(f))}function Ot(l){if(typeof l!="number"&&l&&!l.da){var h=l.src;if(h&&h[fe])Ae(h.i,l);else{var f=l.type,_=l.proxy;h.removeEventListener?h.removeEventListener(f,_,l.capture):h.detachEvent?h.detachEvent(kt(f),_):h.addListener&&h.removeListener&&h.removeListener(_),(f=ht(h))?(Ae(f,l),f.h==0&&(f.src=null,h[Ie]=null)):H(l)}}}function kt(l){return l in L?L[l]:L[l]="on"+l}function qt(l,h){if(l.da)l=!0;else{h=new le(h,this);const f=l.listener,_=l.ha||l.src;l.fa&&Ot(l),l=f.call(_,h)}return l}function ht(l){return l=l[Ie],l instanceof Te?l:null}var at="__closure_events_fn_"+(Math.random()*1e9>>>0);function O(l){return typeof l=="function"?l:(l[at]||(l[at]=function(h){return l.handleEvent(h)}),l[at])}function B(){I.call(this),this.i=new Te(this),this.M=this,this.G=null}y(B,I),B.prototype[fe]=!0,B.prototype.removeEventListener=function(l,h,f,_){et(this,l,h,f,_)};function ae(l,h){var f,_=l.G;if(_)for(f=[];_;_=_.G)f.push(_);if(l=l.M,_=h.type||h,typeof h=="string")h=new k(h,l);else if(h instanceof k)h.target=h.target||l;else{var D=h;h=new k(_,l),Fe(h,D)}D=!0;let F,K;if(f)for(K=f.length-1;K>=0;K--)F=h.g=f[K],D=ze(F,_,!0,h)&&D;if(F=h.g=l,D=ze(F,_,!0,h)&&D,D=ze(F,_,!1,h)&&D,f)for(K=0;K<f.length;K++)F=h.g=f[K],D=ze(F,_,!1,h)&&D}B.prototype.N=function(){if(B.Z.N.call(this),this.i){var l=this.i;for(const h in l.g){const f=l.g[h];for(let _=0;_<f.length;_++)H(f[_]);delete l.g[h],l.h--}}this.G=null},B.prototype.J=function(l,h,f,_){return this.i.add(String(l),h,!1,f,_)},B.prototype.K=function(l,h,f,_){return this.i.add(String(l),h,!0,f,_)};function ze(l,h,f,_){if(h=l.i.g[String(h)],!h)return!0;h=h.concat();let D=!0;for(let F=0;F<h.length;++F){const K=h[F];if(K&&!K.da&&K.capture==f){const me=K.listener,tt=K.ha||K.src;K.fa&&Ae(l.i,K),D=me.call(tt,_)!==!1&&D}}return D&&!_.defaultPrevented}function Ct(l,h){if(typeof l!="function")if(l&&typeof l.handleEvent=="function")l=d(l.handleEvent,l);else throw Error("Invalid listener argument");return Number(h)>2147483647?-1:a.setTimeout(l,h||0)}function Wi(l){l.g=Ct(()=>{l.g=null,l.i&&(l.i=!1,Wi(l))},l.l);const h=l.h;l.h=null,l.m.apply(null,h)}class Fa extends I{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Wi(this)}N(){super.N(),this.g&&(a.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function lr(l){I.call(this),this.h=l,this.g={}}y(lr,I);var $i=[];function pe(l){X(l.g,function(h,f){this.g.hasOwnProperty(f)&&Ot(h)},l),l.g={}}lr.prototype.N=function(){lr.Z.N.call(this),pe(this)},lr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Qe=a.JSON.stringify,rs=a.JSON.parse,rw=class{stringify(l){return a.JSON.stringify(l,void 0)}parse(l){return a.JSON.parse(l,void 0)}};function Np(){}function Dp(){}var Hi={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Su(){k.call(this,"d")}y(Su,k);function Eu(){k.call(this,"c")}y(Eu,k);var ss={},Vp=null;function za(){return Vp=Vp||new B}ss.Ia="serverreachability";function Op(l){k.call(this,ss.Ia,l)}y(Op,k);function qi(l){const h=za();ae(h,new Op(h))}ss.STAT_EVENT="statevent";function Lp(l,h){k.call(this,ss.STAT_EVENT,l),this.stat=h}y(Lp,k);function At(l){const h=za();ae(h,new Lp(h,l))}ss.Ja="timingevent";function Mp(l,h){k.call(this,ss.Ja,l),this.size=h}y(Mp,k);function Gi(l,h){if(typeof l!="function")throw Error("Fn must not be null and must be a function");return a.setTimeout(function(){l()},h)}function Ki(){this.g=!0}Ki.prototype.ua=function(){this.g=!1};function sw(l,h,f,_,D,F){l.info(function(){if(l.g)if(F){var K="",me=F.split("&");for(let Re=0;Re<me.length;Re++){var tt=me[Re].split("=");if(tt.length>1){const lt=tt[0];tt=tt[1];const kn=lt.split("_");K=kn.length>=2&&kn[1]=="type"?K+(lt+"="+tt+"&"):K+(lt+"=redacted&")}}}else K=null;else K=F;return"XMLHTTP REQ ("+_+") [attempt "+D+"]: "+h+`
`+f+`
`+K})}function iw(l,h,f,_,D,F,K){l.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+D+"]: "+h+`
`+f+`
`+F+" "+K})}function Os(l,h,f,_){l.info(function(){return"XMLHTTP TEXT ("+h+"): "+aw(l,f)+(_?" "+_:"")})}function ow(l,h){l.info(function(){return"TIMEOUT: "+h})}Ki.prototype.info=function(){};function aw(l,h){if(!l.g)return h;if(!h)return null;try{const F=JSON.parse(h);if(F){for(l=0;l<F.length;l++)if(Array.isArray(F[l])){var f=F[l];if(!(f.length<2)){var _=f[1];if(Array.isArray(_)&&!(_.length<1)){var D=_[0];if(D!="noop"&&D!="stop"&&D!="close")for(let K=1;K<_.length;K++)_[K]=""}}}}return Qe(F)}catch{return h}}var Ua={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Fp={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},zp;function Tu(){}y(Tu,Np),Tu.prototype.g=function(){return new XMLHttpRequest},zp=new Tu;function Yi(l){return encodeURIComponent(String(l))}function lw(l){var h=1;l=l.split(":");const f=[];for(;h>0&&l.length;)f.push(l.shift()),h--;return l.length&&f.push(l.join(":")),f}function cr(l,h,f,_){this.j=l,this.i=h,this.l=f,this.S=_||1,this.V=new lr(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new Up}function Up(){this.i=null,this.g="",this.h=!1}var Bp={},bu={};function Iu(l,h,f){l.M=1,l.A=Wa(In(h)),l.u=f,l.R=!0,Wp(l,null)}function Wp(l,h){l.F=Date.now(),Ba(l),l.B=In(l.A);var f=l.B,_=l.S;Array.isArray(_)||(_=[String(_)]),nm(f.i,"t",_),l.C=0,f=l.j.L,l.h=new Up,l.g=_m(l.j,f?h:null,!l.u),l.P>0&&(l.O=new Fa(d(l.Y,l,l.g),l.P)),h=l.V,f=l.g,_=l.ba;var D="readystatechange";Array.isArray(D)||(D&&($i[0]=D.toString()),D=$i);for(let F=0;F<D.length;F++){const K=P(f,D[F],_||h.handleEvent,!1,h.h||h);if(!K)break;h.g[K.key]=K}h=l.J?Z(l.J):{},l.u?(l.v||(l.v="POST"),h["Content-Type"]="application/x-www-form-urlencoded",l.g.ea(l.B,l.v,l.u,h)):(l.v="GET",l.g.ea(l.B,l.v,null,h)),qi(),sw(l.i,l.v,l.B,l.l,l.S,l.u)}cr.prototype.ba=function(l){l=l.target;const h=this.O;h&&hr(l)==3?h.j():this.Y(l)},cr.prototype.Y=function(l){try{if(l==this.g)e:{const me=hr(this.g),tt=this.g.ya(),Re=this.g.ca();if(!(me<3)&&(me!=3||this.g&&(this.h.h||this.g.la()||cm(this.g)))){this.K||me!=4||tt==7||(tt==8||Re<=0?qi(3):qi(2)),ku(this);var h=this.g.ca();this.X=h;var f=cw(this);if(this.o=h==200,iw(this.i,this.v,this.B,this.l,this.S,me,h),this.o){if(this.U&&!this.L){t:{if(this.g){var _,D=this.g;if((_=D.g?D.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!b(_)){var F=_;break t}}F=null}if(l=F)Os(this.i,this.l,l,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Cu(this,l);else{this.o=!1,this.m=3,At(12),is(this),Qi(this);break e}}if(this.R){l=!0;let lt;for(;!this.K&&this.C<f.length;)if(lt=uw(this,f),lt==bu){me==4&&(this.m=4,At(14),l=!1),Os(this.i,this.l,null,"[Incomplete Response]");break}else if(lt==Bp){this.m=4,At(15),Os(this.i,this.l,f,"[Invalid Chunk]"),l=!1;break}else Os(this.i,this.l,lt,null),Cu(this,lt);if($p(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),me!=4||f.length!=0||this.h.h||(this.m=1,At(16),l=!1),this.o=this.o&&l,!l)Os(this.i,this.l,f,"[Invalid Chunked Response]"),is(this),Qi(this);else if(f.length>0&&!this.W){this.W=!0;var K=this.j;K.g==this&&K.aa&&!K.P&&(K.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Ou(K),K.P=!0,At(11))}}else Os(this.i,this.l,f,null),Cu(this,f);me==4&&is(this),this.o&&!this.K&&(me==4?gm(this.j,this):(this.o=!1,Ba(this)))}else Tw(this.g),h==400&&f.indexOf("Unknown SID")>0?(this.m=3,At(12)):(this.m=0,At(13)),is(this),Qi(this)}}}catch{}finally{}};function cw(l){if(!$p(l))return l.g.la();const h=cm(l.g);if(h==="")return"";let f="";const _=h.length,D=hr(l.g)==4;if(!l.h.i){if(typeof TextDecoder>"u")return is(l),Qi(l),"";l.h.i=new a.TextDecoder}for(let F=0;F<_;F++)l.h.h=!0,f+=l.h.i.decode(h[F],{stream:!(D&&F==_-1)});return h.length=0,l.h.g+=f,l.C=0,l.h.g}function $p(l){return l.g?l.v=="GET"&&l.M!=2&&l.j.Aa:!1}function uw(l,h){var f=l.C,_=h.indexOf(`
`,f);return _==-1?bu:(f=Number(h.substring(f,_)),isNaN(f)?Bp:(_+=1,_+f>h.length?bu:(h=h.slice(_,_+f),l.C=_+f,h)))}cr.prototype.cancel=function(){this.K=!0,is(this)};function Ba(l){l.T=Date.now()+l.H,Hp(l,l.H)}function Hp(l,h){if(l.D!=null)throw Error("WatchDog timer not null");l.D=Gi(d(l.aa,l),h)}function ku(l){l.D&&(a.clearTimeout(l.D),l.D=null)}cr.prototype.aa=function(){this.D=null;const l=Date.now();l-this.T>=0?(ow(this.i,this.B),this.M!=2&&(qi(),At(17)),is(this),this.m=2,Qi(this)):Hp(this,this.T-l)};function Qi(l){l.j.I==0||l.K||gm(l.j,l)}function is(l){ku(l);var h=l.O;h&&typeof h.dispose=="function"&&h.dispose(),l.O=null,pe(l.V),l.g&&(h=l.g,l.g=null,h.abort(),h.dispose())}function Cu(l,h){try{var f=l.j;if(f.I!=0&&(f.g==l||Au(f.h,l))){if(!l.L&&Au(f.h,l)&&f.I==3){try{var _=f.Ba.g.parse(h)}catch{_=null}if(Array.isArray(_)&&_.length==3){var D=_;if(D[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<l.F)Ka(f),qa(f);else break e;Vu(f),At(18)}}else f.xa=D[1],0<f.xa-f.K&&D[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=Gi(d(f.Va,f),6e3));Kp(f.h)<=1&&f.ta&&(f.ta=void 0)}else as(f,11)}else if((l.L||f.g==l)&&Ka(f),!b(h))for(D=f.Ba.g.parse(h),h=0;h<D.length;h++){let Re=D[h];const lt=Re[0];if(!(lt<=f.K))if(f.K=lt,Re=Re[1],f.I==2)if(Re[0]=="c"){f.M=Re[1],f.ba=Re[2];const kn=Re[3];kn!=null&&(f.ka=kn,f.j.info("VER="+f.ka));const ls=Re[4];ls!=null&&(f.za=ls,f.j.info("SVER="+f.za));const fr=Re[5];fr!=null&&typeof fr=="number"&&fr>0&&(_=1.5*fr,f.O=_,f.j.info("backChannelRequestTimeoutMs_="+_)),_=f;const pr=l.g;if(pr){const Qa=pr.g?pr.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Qa){var F=_.h;F.g||Qa.indexOf("spdy")==-1&&Qa.indexOf("quic")==-1&&Qa.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(Ru(F,F.h),F.h=null))}if(_.G){const Lu=pr.g?pr.g.getResponseHeader("X-HTTP-Session-Id"):null;Lu&&(_.wa=Lu,De(_.J,_.G,Lu))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-l.F,f.j.info("Handshake RTT: "+f.T+"ms")),_=f;var K=l;if(_.na=xm(_,_.L?_.ba:null,_.W),K.L){Yp(_.h,K);var me=K,tt=_.O;tt&&(me.H=tt),me.D&&(ku(me),Ba(me)),_.g=K}else pm(_);f.i.length>0&&Ga(f)}else Re[0]!="stop"&&Re[0]!="close"||as(f,7);else f.I==3&&(Re[0]=="stop"||Re[0]=="close"?Re[0]=="stop"?as(f,7):Du(f):Re[0]!="noop"&&f.l&&f.l.qa(Re),f.A=0)}}qi(4)}catch{}}var dw=class{constructor(l,h){this.g=l,this.map=h}};function qp(l){this.l=l||10,a.PerformanceNavigationTiming?(l=a.performance.getEntriesByType("navigation"),l=l.length>0&&(l[0].nextHopProtocol=="hq"||l[0].nextHopProtocol=="h2")):l=!!(a.chrome&&a.chrome.loadTimes&&a.chrome.loadTimes()&&a.chrome.loadTimes().wasFetchedViaSpdy),this.j=l?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function Gp(l){return l.h?!0:l.g?l.g.size>=l.j:!1}function Kp(l){return l.h?1:l.g?l.g.size:0}function Au(l,h){return l.h?l.h==h:l.g?l.g.has(h):!1}function Ru(l,h){l.g?l.g.add(h):l.h=h}function Yp(l,h){l.h&&l.h==h?l.h=null:l.g&&l.g.has(h)&&l.g.delete(h)}qp.prototype.cancel=function(){if(this.i=Qp(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const l of this.g.values())l.cancel();this.g.clear()}};function Qp(l){if(l.h!=null)return l.i.concat(l.h.G);if(l.g!=null&&l.g.size!==0){let h=l.i;for(const f of l.g.values())h=h.concat(f.G);return h}return T(l.i)}var Xp=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hw(l,h){if(l){l=l.split("&");for(let f=0;f<l.length;f++){const _=l[f].indexOf("=");let D,F=null;_>=0?(D=l[f].substring(0,_),F=l[f].substring(_+1)):D=l[f],h(D,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function ur(l){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let h;l instanceof ur?(this.l=l.l,Xi(this,l.j),this.o=l.o,this.g=l.g,Ji(this,l.u),this.h=l.h,Pu(this,rm(l.i)),this.m=l.m):l&&(h=String(l).match(Xp))?(this.l=!1,Xi(this,h[1]||"",!0),this.o=Zi(h[2]||""),this.g=Zi(h[3]||"",!0),Ji(this,h[4]),this.h=Zi(h[5]||"",!0),Pu(this,h[6]||"",!0),this.m=Zi(h[7]||"")):(this.l=!1,this.i=new to(null,this.l))}ur.prototype.toString=function(){const l=[];var h=this.j;h&&l.push(eo(h,Jp,!0),":");var f=this.g;return(f||h=="file")&&(l.push("//"),(h=this.o)&&l.push(eo(h,Jp,!0),"@"),l.push(Yi(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&l.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&l.push("/"),l.push(eo(f,f.charAt(0)=="/"?mw:pw,!0))),(f=this.i.toString())&&l.push("?",f),(f=this.m)&&l.push("#",eo(f,yw)),l.join("")},ur.prototype.resolve=function(l){const h=In(this);let f=!!l.j;f?Xi(h,l.j):f=!!l.o,f?h.o=l.o:f=!!l.g,f?h.g=l.g:f=l.u!=null;var _=l.h;if(f)Ji(h,l.u);else if(f=!!l.h){if(_.charAt(0)!="/")if(this.g&&!this.h)_="/"+_;else{var D=h.h.lastIndexOf("/");D!=-1&&(_=h.h.slice(0,D+1)+_)}if(D=_,D==".."||D==".")_="";else if(D.indexOf("./")!=-1||D.indexOf("/.")!=-1){_=D.lastIndexOf("/",0)==0,D=D.split("/");const F=[];for(let K=0;K<D.length;){const me=D[K++];me=="."?_&&K==D.length&&F.push(""):me==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),_&&K==D.length&&F.push("")):(F.push(me),_=!0)}_=F.join("/")}else _=D}return f?h.h=_:f=l.i.toString()!=="",f?Pu(h,rm(l.i)):f=!!l.m,f&&(h.m=l.m),h};function In(l){return new ur(l)}function Xi(l,h,f){l.j=f?Zi(h,!0):h,l.j&&(l.j=l.j.replace(/:$/,""))}function Ji(l,h){if(h){if(h=Number(h),isNaN(h)||h<0)throw Error("Bad port number "+h);l.u=h}else l.u=null}function Pu(l,h,f){h instanceof to?(l.i=h,vw(l.i,l.l)):(f||(h=eo(h,gw)),l.i=new to(h,l.l))}function De(l,h,f){l.i.set(h,f)}function Wa(l){return De(l,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),l}function Zi(l,h){return l?h?decodeURI(l.replace(/%25/g,"%2525")):decodeURIComponent(l):""}function eo(l,h,f){return typeof l=="string"?(l=encodeURI(l).replace(h,fw),f&&(l=l.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),l):null}function fw(l){return l=l.charCodeAt(0),"%"+(l>>4&15).toString(16)+(l&15).toString(16)}var Jp=/[#\/\?@]/g,pw=/[#\?:]/g,mw=/[#\?]/g,gw=/[#\?@]/g,yw=/#/g;function to(l,h){this.h=this.g=null,this.i=l||null,this.j=!!h}function os(l){l.g||(l.g=new Map,l.h=0,l.i&&hw(l.i,function(h,f){l.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}t=to.prototype,t.add=function(l,h){os(this),this.i=null,l=Ls(this,l);let f=this.g.get(l);return f||this.g.set(l,f=[]),f.push(h),this.h+=1,this};function Zp(l,h){os(l),h=Ls(l,h),l.g.has(h)&&(l.i=null,l.h-=l.g.get(h).length,l.g.delete(h))}function em(l,h){return os(l),h=Ls(l,h),l.g.has(h)}t.forEach=function(l,h){os(this),this.g.forEach(function(f,_){f.forEach(function(D){l.call(h,D,_,this)},this)},this)};function tm(l,h){os(l);let f=[];if(typeof h=="string")em(l,h)&&(f=f.concat(l.g.get(Ls(l,h))));else for(l=Array.from(l.g.values()),h=0;h<l.length;h++)f=f.concat(l[h]);return f}t.set=function(l,h){return os(this),this.i=null,l=Ls(this,l),em(this,l)&&(this.h-=this.g.get(l).length),this.g.set(l,[h]),this.h+=1,this},t.get=function(l,h){return l?(l=tm(this,l),l.length>0?String(l[0]):h):h};function nm(l,h,f){Zp(l,h),f.length>0&&(l.i=null,l.g.set(Ls(l,h),T(f)),l.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const l=[],h=Array.from(this.g.keys());for(let _=0;_<h.length;_++){var f=h[_];const D=Yi(f);f=tm(this,f);for(let F=0;F<f.length;F++){let K=D;f[F]!==""&&(K+="="+Yi(f[F])),l.push(K)}}return this.i=l.join("&")};function rm(l){const h=new to;return h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),h}function Ls(l,h){return h=String(h),l.j&&(h=h.toLowerCase()),h}function vw(l,h){h&&!l.j&&(os(l),l.i=null,l.g.forEach(function(f,_){const D=_.toLowerCase();_!=D&&(Zp(this,_),nm(this,D,f))},l)),l.j=h}function xw(l,h){const f=new Ki;if(a.Image){const _=new Image;_.onload=p(dr,f,"TestLoadImage: loaded",!0,h,_),_.onerror=p(dr,f,"TestLoadImage: error",!1,h,_),_.onabort=p(dr,f,"TestLoadImage: abort",!1,h,_),_.ontimeout=p(dr,f,"TestLoadImage: timeout",!1,h,_),a.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=l}else h(!1)}function _w(l,h){const f=new Ki,_=new AbortController,D=setTimeout(()=>{_.abort(),dr(f,"TestPingServer: timeout",!1,h)},1e4);fetch(l,{signal:_.signal}).then(F=>{clearTimeout(D),F.ok?dr(f,"TestPingServer: ok",!0,h):dr(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(D),dr(f,"TestPingServer: error",!1,h)})}function dr(l,h,f,_,D){try{D&&(D.onload=null,D.onerror=null,D.onabort=null,D.ontimeout=null),_(f)}catch{}}function ww(){this.g=new rw}function ju(l){this.i=l.Sb||null,this.h=l.ab||!1}y(ju,Np),ju.prototype.g=function(){return new $a(this.i,this.h)};function $a(l,h){B.call(this),this.H=l,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}y($a,B),t=$a.prototype,t.open=function(l,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=l,this.D=h,this.readyState=1,ro(this)},t.send=function(l){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const h={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};l&&(h.body=l),(this.H||a).fetch(new Request(this.D,h)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,no(this)),this.readyState=0},t.Pa=function(l){if(this.g&&(this.l=l,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=l.headers,this.readyState=2,ro(this)),this.g&&(this.readyState=3,ro(this),this.g)))if(this.responseType==="arraybuffer")l.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof a.ReadableStream<"u"&&"body"in l){if(this.j=l.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;sm(this)}else l.text().then(this.Oa.bind(this),this.ga.bind(this))};function sm(l){l.j.read().then(l.Ma.bind(l)).catch(l.ga.bind(l))}t.Ma=function(l){if(this.g){if(this.o&&l.value)this.response.push(l.value);else if(!this.o){var h=l.value?l.value:new Uint8Array(0);(h=this.B.decode(h,{stream:!l.done}))&&(this.response=this.responseText+=h)}l.done?no(this):ro(this),this.readyState==3&&sm(this)}},t.Oa=function(l){this.g&&(this.response=this.responseText=l,no(this))},t.Na=function(l){this.g&&(this.response=l,no(this))},t.ga=function(){this.g&&no(this)};function no(l){l.readyState=4,l.l=null,l.j=null,l.B=null,ro(l)}t.setRequestHeader=function(l,h){this.A.append(l,h)},t.getResponseHeader=function(l){return this.h&&this.h.get(l.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const l=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,l.push(f[0]+": "+f[1]),f=h.next();return l.join(`\r
`)};function ro(l){l.onreadystatechange&&l.onreadystatechange.call(l)}Object.defineProperty($a.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(l){this.m=l?"include":"same-origin"}});function im(l){let h="";return X(l,function(f,_){h+=_,h+=":",h+=f,h+=`\r
`}),h}function Nu(l,h,f){e:{for(_ in f){var _=!1;break e}_=!0}_||(f=im(f),typeof l=="string"?f!=null&&Yi(f):De(l,h,f))}function qe(l){B.call(this),this.headers=new Map,this.L=l||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}y(qe,B);var Sw=/^https?$/i,Ew=["POST","PUT"];t=qe.prototype,t.Fa=function(l){this.H=l},t.ea=function(l,h,f,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+l);h=h?h.toUpperCase():"GET",this.D=l,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():zp.g(),this.g.onreadystatechange=g(d(this.Ca,this));try{this.B=!0,this.g.open(h,String(l),!0),this.B=!1}catch(F){om(this,F);return}if(l=f||"",f=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var D in _)f.set(D,_[D]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(const F of _.keys())f.set(F,_.get(F));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(f.keys()).find(F=>F.toLowerCase()=="content-type"),D=a.FormData&&l instanceof a.FormData,!(Array.prototype.indexOf.call(Ew,h,void 0)>=0)||_||D||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[F,K]of f)this.g.setRequestHeader(F,K);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(l),this.v=!1}catch(F){om(this,F)}};function om(l,h){l.h=!1,l.g&&(l.j=!0,l.g.abort(),l.j=!1),l.l=h,l.o=5,am(l),Ha(l)}function am(l){l.A||(l.A=!0,ae(l,"complete"),ae(l,"error"))}t.abort=function(l){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=l||7,ae(this,"complete"),ae(this,"abort"),Ha(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ha(this,!0)),qe.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?lm(this):this.Xa())},t.Xa=function(){lm(this)};function lm(l){if(l.h&&typeof i<"u"){if(l.v&&hr(l)==4)setTimeout(l.Ca.bind(l),0);else if(ae(l,"readystatechange"),hr(l)==4){l.h=!1;try{const F=l.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var _;if(_=F===0){let K=String(l.D).match(Xp)[1]||null;!K&&a.self&&a.self.location&&(K=a.self.location.protocol.slice(0,-1)),_=!Sw.test(K?K.toLowerCase():"")}f=_}if(f)ae(l,"complete"),ae(l,"success");else{l.o=6;try{var D=hr(l)>2?l.g.statusText:""}catch{D=""}l.l=D+" ["+l.ca()+"]",am(l)}}finally{Ha(l)}}}}function Ha(l,h){if(l.g){l.m&&(clearTimeout(l.m),l.m=null);const f=l.g;l.g=null,h||ae(l,"ready");try{f.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function hr(l){return l.g?l.g.readyState:0}t.ca=function(){try{return hr(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(l){if(this.g){var h=this.g.responseText;return l&&h.indexOf(l)==0&&(h=h.substring(l.length)),rs(h)}};function cm(l){try{if(!l.g)return null;if("response"in l.g)return l.g.response;switch(l.F){case"":case"text":return l.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in l.g)return l.g.mozResponseArrayBuffer}return null}catch{return null}}function Tw(l){const h={};l=(l.g&&hr(l)>=2&&l.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<l.length;_++){if(b(l[_]))continue;var f=lw(l[_]);const D=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const F=h[D]||[];h[D]=F,F.push(f)}z(h,function(_){return _.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function so(l,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[l]||h}function um(l){this.za=0,this.i=[],this.j=new Ki,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=so("failFast",!1,l),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=so("baseRetryDelayMs",5e3,l),this.Za=so("retryDelaySeedMs",1e4,l),this.Ta=so("forwardChannelMaxRetries",2,l),this.va=so("forwardChannelRequestTimeoutMs",2e4,l),this.ma=l&&l.xmlHttpFactory||void 0,this.Ua=l&&l.Rb||void 0,this.Aa=l&&l.useFetchStreams||!1,this.O=void 0,this.L=l&&l.supportsCrossDomainXhr||!1,this.M="",this.h=new qp(l&&l.concurrentRequestLimit),this.Ba=new ww,this.S=l&&l.fastHandshake||!1,this.R=l&&l.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=l&&l.Pb||!1,l&&l.ua&&this.j.ua(),l&&l.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&l&&l.detectBufferingProxy||!1,this.ia=void 0,l&&l.longPollingTimeout&&l.longPollingTimeout>0&&(this.ia=l.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=um.prototype,t.ka=8,t.I=1,t.connect=function(l,h,f,_){At(0),this.W=l,this.H=h||{},f&&_!==void 0&&(this.H.OSID=f,this.H.OAID=_),this.F=this.X,this.J=xm(this,null,this.W),Ga(this)};function Du(l){if(dm(l),l.I==3){var h=l.V++,f=In(l.J);if(De(f,"SID",l.M),De(f,"RID",h),De(f,"TYPE","terminate"),io(l,f),h=new cr(l,l.j,h),h.M=2,h.A=Wa(In(f)),f=!1,a.navigator&&a.navigator.sendBeacon)try{f=a.navigator.sendBeacon(h.A.toString(),"")}catch{}!f&&a.Image&&(new Image().src=h.A,f=!0),f||(h.g=_m(h.j,null),h.g.ea(h.A)),h.F=Date.now(),Ba(h)}vm(l)}function qa(l){l.g&&(Ou(l),l.g.cancel(),l.g=null)}function dm(l){qa(l),l.v&&(a.clearTimeout(l.v),l.v=null),Ka(l),l.h.cancel(),l.m&&(typeof l.m=="number"&&a.clearTimeout(l.m),l.m=null)}function Ga(l){if(!Gp(l.h)&&!l.m){l.m=!0;var h=l.Ea;M||m(),j||(M(),j=!0),x.add(h,l),l.D=0}}function bw(l,h){return Kp(l.h)>=l.h.j-(l.m?1:0)?!1:l.m?(l.i=h.G.concat(l.i),!0):l.I==1||l.I==2||l.D>=(l.Sa?0:l.Ta)?!1:(l.m=Gi(d(l.Ea,l,h),ym(l,l.D)),l.D++,!0)}t.Ea=function(l){if(this.m)if(this.m=null,this.I==1){if(!l){this.V=Math.floor(Math.random()*1e5),l=this.V++;const D=new cr(this,this.j,l);let F=this.o;if(this.U&&(F?(F=Z(F),Fe(F,this.U)):F=this.U),this.u!==null||this.R||(D.J=F,F=null),this.S)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var _=this.i[f];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(h+=_,h>4096){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=fm(this,D,h),f=In(this.J),De(f,"RID",l),De(f,"CVER",22),this.G&&De(f,"X-HTTP-Session-Id",this.G),io(this,f),F&&(this.R?h="headers="+Yi(im(F))+"&"+h:this.u&&Nu(f,this.u,F)),Ru(this.h,D),this.Ra&&De(f,"TYPE","init"),this.S?(De(f,"$req",h),De(f,"SID","null"),D.U=!0,Iu(D,f,null)):Iu(D,f,h),this.I=2}}else this.I==3&&(l?hm(this,l):this.i.length==0||Gp(this.h)||hm(this))};function hm(l,h){var f;h?f=h.l:f=l.V++;const _=In(l.J);De(_,"SID",l.M),De(_,"RID",f),De(_,"AID",l.K),io(l,_),l.u&&l.o&&Nu(_,l.u,l.o),f=new cr(l,l.j,f,l.D+1),l.u===null&&(f.J=l.o),h&&(l.i=h.G.concat(l.i)),h=fm(l,f,1e3),f.H=Math.round(l.va*.5)+Math.round(l.va*.5*Math.random()),Ru(l.h,f),Iu(f,_,h)}function io(l,h){l.H&&X(l.H,function(f,_){De(h,_,f)}),l.l&&X({},function(f,_){De(h,_,f)})}function fm(l,h,f){f=Math.min(l.i.length,f);const _=l.l?d(l.l.Ka,l.l,l):null;e:{var D=l.i;let me=-1;for(;;){const tt=["count="+f];me==-1?f>0?(me=D[0].g,tt.push("ofs="+me)):me=0:tt.push("ofs="+me);let Re=!0;for(let lt=0;lt<f;lt++){var F=D[lt].g;const kn=D[lt].map;if(F-=me,F<0)me=Math.max(0,D[lt].g-100),Re=!1;else try{F="req"+F+"_"||"";try{var K=kn instanceof Map?kn:Object.entries(kn);for(const[ls,fr]of K){let pr=fr;c(fr)&&(pr=Qe(fr)),tt.push(F+ls+"="+encodeURIComponent(pr))}}catch(ls){throw tt.push(F+"type="+encodeURIComponent("_badmap")),ls}}catch{_&&_(kn)}}if(Re){K=tt.join("&");break e}}K=void 0}return l=l.i.splice(0,f),h.G=l,K}function pm(l){if(!l.g&&!l.v){l.Y=1;var h=l.Da;M||m(),j||(M(),j=!0),x.add(h,l),l.A=0}}function Vu(l){return l.g||l.v||l.A>=3?!1:(l.Y++,l.v=Gi(d(l.Da,l),ym(l,l.A)),l.A++,!0)}t.Da=function(){if(this.v=null,mm(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var l=4*this.T;this.j.info("BP detection timer enabled: "+l),this.B=Gi(d(this.Wa,this),l)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,At(10),qa(this),mm(this))};function Ou(l){l.B!=null&&(a.clearTimeout(l.B),l.B=null)}function mm(l){l.g=new cr(l,l.j,"rpc",l.Y),l.u===null&&(l.g.J=l.o),l.g.P=0;var h=In(l.na);De(h,"RID","rpc"),De(h,"SID",l.M),De(h,"AID",l.K),De(h,"CI",l.F?"0":"1"),!l.F&&l.ia&&De(h,"TO",l.ia),De(h,"TYPE","xmlhttp"),io(l,h),l.u&&l.o&&Nu(h,l.u,l.o),l.O&&(l.g.H=l.O);var f=l.g;l=l.ba,f.M=1,f.A=Wa(In(h)),f.u=null,f.R=!0,Wp(f,l)}t.Va=function(){this.C!=null&&(this.C=null,qa(this),Vu(this),At(19))};function Ka(l){l.C!=null&&(a.clearTimeout(l.C),l.C=null)}function gm(l,h){var f=null;if(l.g==h){Ka(l),Ou(l),l.g=null;var _=2}else if(Au(l.h,h))f=h.G,Yp(l.h,h),_=1;else return;if(l.I!=0){if(h.o)if(_==1){f=h.u?h.u.length:0,h=Date.now()-h.F;var D=l.D;_=za(),ae(_,new Mp(_,f)),Ga(l)}else pm(l);else if(D=h.m,D==3||D==0&&h.X>0||!(_==1&&bw(l,h)||_==2&&Vu(l)))switch(f&&f.length>0&&(h=l.h,h.i=h.i.concat(f)),D){case 1:as(l,5);break;case 4:as(l,10);break;case 3:as(l,6);break;default:as(l,2)}}}function ym(l,h){let f=l.Qa+Math.floor(Math.random()*l.Za);return l.isActive()||(f*=2),f*h}function as(l,h){if(l.j.info("Error code "+h),h==2){var f=d(l.bb,l),_=l.Ua;const D=!_;_=new ur(_||"//www.google.com/images/cleardot.gif"),a.location&&a.location.protocol=="http"||Xi(_,"https"),Wa(_),D?xw(_.toString(),f):_w(_.toString(),f)}else At(2);l.I=0,l.l&&l.l.pa(h),vm(l),dm(l)}t.bb=function(l){l?(this.j.info("Successfully pinged google.com"),At(2)):(this.j.info("Failed to ping google.com"),At(1))};function vm(l){if(l.I=0,l.ja=[],l.l){const h=Qp(l.h);(h.length!=0||l.i.length!=0)&&(R(l.ja,h),R(l.ja,l.i),l.h.i.length=0,T(l.i),l.i.length=0),l.l.oa()}}function xm(l,h,f){var _=f instanceof ur?In(f):new ur(f);if(_.g!="")h&&(_.g=h+"."+_.g),Ji(_,_.u);else{var D=a.location;_=D.protocol,h=h?h+"."+D.hostname:D.hostname,D=+D.port;const F=new ur(null);_&&Xi(F,_),h&&(F.g=h),D&&Ji(F,D),f&&(F.h=f),_=F}return f=l.G,h=l.wa,f&&h&&De(_,f,h),De(_,"VER",l.ka),io(l,_),_}function _m(l,h,f){if(h&&!l.L)throw Error("Can't create secondary domain capable XhrIo object.");return h=l.Aa&&!l.ma?new qe(new ju({ab:f})):new qe(l.ma),h.Fa(l.L),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function wm(){}t=wm.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Ya(){}Ya.prototype.g=function(l,h){return new Gt(l,h)};function Gt(l,h){B.call(this),this.g=new um(h),this.l=l,this.h=h&&h.messageUrlParams||null,l=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(l?l["X-Client-Protocol"]="webchannel":l={"X-Client-Protocol":"webchannel"}),this.g.o=l,l=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(l?l["X-WebChannel-Content-Type"]=h.messageContentType:l={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.sa&&(l?l["X-WebChannel-Client-Profile"]=h.sa:l={"X-WebChannel-Client-Profile":h.sa}),this.g.U=l,(l=h&&h.Qb)&&!b(l)&&(this.g.u=l),this.A=h&&h.supportsCrossDomainXhr||!1,this.v=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!b(h)&&(this.g.G=h,l=this.h,l!==null&&h in l&&(l=this.h,h in l&&delete l[h])),this.j=new Ms(this)}y(Gt,B),Gt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Gt.prototype.close=function(){Du(this.g)},Gt.prototype.o=function(l){var h=this.g;if(typeof l=="string"){var f={};f.__data__=l,l=f}else this.v&&(f={},f.__data__=Qe(l),l=f);h.i.push(new dw(h.Ya++,l)),h.I==3&&Ga(h)},Gt.prototype.N=function(){this.g.l=null,delete this.j,Du(this.g),delete this.g,Gt.Z.N.call(this)};function Sm(l){Su.call(this),l.__headers__&&(this.headers=l.__headers__,this.statusCode=l.__status__,delete l.__headers__,delete l.__status__);var h=l.__sm__;if(h){e:{for(const f in h){l=f;break e}l=void 0}(this.i=l)&&(l=this.i,h=h!==null&&l in h?h[l]:void 0),this.data=h}else this.data=l}y(Sm,Su);function Em(){Eu.call(this),this.status=1}y(Em,Eu);function Ms(l){this.g=l}y(Ms,wm),Ms.prototype.ra=function(){ae(this.g,"a")},Ms.prototype.qa=function(l){ae(this.g,new Sm(l))},Ms.prototype.pa=function(l){ae(this.g,new Em)},Ms.prototype.oa=function(){ae(this.g,"b")},Ya.prototype.createWebChannel=Ya.prototype.g,Gt.prototype.send=Gt.prototype.o,Gt.prototype.open=Gt.prototype.m,Gt.prototype.close=Gt.prototype.close,Nx=function(){return new Ya},jx=function(){return za()},Px=ss,Rh={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Ua.NO_ERROR=0,Ua.TIMEOUT=8,Ua.HTTP_ERROR=6,Ml=Ua,Fp.COMPLETE="complete",Rx=Fp,Dp.EventType=Hi,Hi.OPEN="a",Hi.CLOSE="b",Hi.ERROR="c",Hi.MESSAGE="d",B.prototype.listen=B.prototype.J,Eo=Dp,qe.prototype.listenOnce=qe.prototype.K,qe.prototype.getLastError=qe.prototype.Ha,qe.prototype.getLastErrorCode=qe.prototype.ya,qe.prototype.getStatus=qe.prototype.ca,qe.prototype.getResponseJson=qe.prototype.La,qe.prototype.getResponseText=qe.prototype.la,qe.prototype.send=qe.prototype.ea,qe.prototype.setWithCredentials=qe.prototype.Fa,Ax=qe}).apply(typeof yl<"u"?yl:typeof self<"u"?self:typeof window<"u"?window:{});/**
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
 */let Fi="12.8.0";function _k(t){Fi=t}/**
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
 */const Rs=new Wf("@firebase/firestore");function Us(){return Rs.logLevel}function Q(t,...e){if(Rs.logLevel<=xe.DEBUG){const n=e.map(ep);Rs.debug(`Firestore (${Fi}): ${t}`,...n)}}function nr(t,...e){if(Rs.logLevel<=xe.ERROR){const n=e.map(ep);Rs.error(`Firestore (${Fi}): ${t}`,...n)}}function Ii(t,...e){if(Rs.logLevel<=xe.WARN){const n=e.map(ep);Rs.warn(`Firestore (${Fi}): ${t}`,...n)}}function ep(t){if(typeof t=="string")return t;try{return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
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
 */function ie(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Dx(t,r,n)}function Dx(t,e,n){let r=`FIRESTORE (${Fi}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw nr(r),new Error(r)}function be(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Dx(e,s,r)}function de(t,e){return t}/**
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
 */const $={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class ee extends ir{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class zr{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class Vx{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class wk{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(St.UNAUTHENTICATED))}shutdown(){}}class Sk{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class Ek{constructor(e){this.t=e,this.currentUser=St.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){be(this.o===void 0,42304);let r=this.i;const s=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let i=new zr;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new zr,e.enqueueRetryable(()=>s(this.currentUser))};const a=()=>{const u=i;e.enqueueRetryable(async()=>{await u.promise,await s(this.currentUser)})},c=u=>{Q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(u=>c(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?c(u):(Q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new zr)}},0),a()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(Q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(be(typeof r.accessToken=="string",31837,{l:r}),new Vx(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return be(e===null||typeof e=="string",2055,{h:e}),new St(e)}}class Tk{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=St.FIRST_PARTY,this.R=new Map}A(){return this.I?this.I():null}get headers(){this.R.set("X-Goog-AuthUser",this.P);const e=this.A();return e&&this.R.set("Authorization",e),this.T&&this.R.set("X-Goog-Iam-Authorization-Token",this.T),this.R}}class bk{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new Tk(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(St.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class gy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Ik{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,sn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){be(this.o===void 0,3512);const r=i=>{i.error!=null&&Q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.m;return this.m=i.token,Q("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{Q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):Q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new gy(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(be(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new gy(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function kk(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class tp{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=kk(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function _e(t,e){return t<e?-1:t>e?1:0}function Ph(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return yd(s)===yd(i)?_e(s,i):yd(s)?1:-1}return _e(t.length,e.length)}const Ck=55296,Ak=57343;function yd(t){const e=t.charCodeAt(0);return e>=Ck&&e<=Ak}function ki(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}/**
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
 */const yy="__name__";class Rn{constructor(e,n,r){n===void 0?n=0:n>e.length&&ie(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ie(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Rn.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Rn?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Rn.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return _e(e.length,n.length)}static compareSegments(e,n){const r=Rn.isNumericId(e),s=Rn.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Rn.extractNumericId(e).compare(Rn.extractNumericId(n)):Ph(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Fr.fromString(e.substring(4,e.length-2))}}class Be extends Rn{construct(e,n,r){return new Be(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new ee($.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Be(n)}static emptyPath(){return new Be([])}}const Rk=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class mt extends Rn{construct(e,n,r){return new mt(e,n,r)}static isValidIdentifier(e){return Rk.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),mt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===yy}static keyField(){return new mt([yy])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new ee($.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let a=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new ee($.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new ee($.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new ee($.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new mt(n)}static emptyPath(){return new mt([])}}/**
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
 */class ne{constructor(e){this.path=e}static fromPath(e){return new ne(Be.fromString(e))}static fromName(e){return new ne(Be.fromString(e).popFirst(5))}static empty(){return new ne(Be.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Be.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Be.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ne(new Be(e.slice()))}}/**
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
 */function Pk(t,e,n){if(!n)throw new ee($.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function jk(t,e,n,r){if(e===!0&&r===!0)throw new ee($.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function vy(t){if(!ne.isDocumentKey(t))throw new ee($.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Ox(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function np(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ie(12329,{type:typeof t})}function $r(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new ee($.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=np(t);throw new ee($.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Ze(t,e){const n={typeString:t};return e&&(n.value=e),n}function ja(t,e){if(!Ox(t))throw new ee($.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const a=t[r];if(s&&typeof a!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new ee($.INVALID_ARGUMENT,n);return!0}/**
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
 */const xy=-62135596800,_y=1e6;class Oe{static now(){return Oe.fromMillis(Date.now())}static fromDate(e){return Oe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*_y);return new Oe(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new ee($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new ee($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<xy)throw new ee($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new ee($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/_y}_compareTo(e){return this.seconds===e.seconds?_e(this.nanoseconds,e.nanoseconds):_e(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Oe._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ja(e,Oe._jsonSchema))return new Oe(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-xy;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Oe._jsonSchemaVersion="firestore/timestamp/1.0",Oe._jsonSchema={type:Ze("string",Oe._jsonSchemaVersion),seconds:Ze("number"),nanoseconds:Ze("number")};/**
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
 */class ue{static fromTimestamp(e){return new ue(e)}static min(){return new ue(new Oe(0,0))}static max(){return new ue(new Oe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const pa=-1;function Nk(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ue.fromTimestamp(r===1e9?new Oe(n+1,0):new Oe(n,r));return new Hr(s,ne.empty(),e)}function Dk(t){return new Hr(t.readTime,t.key,pa)}class Hr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Hr(ue.min(),ne.empty(),pa)}static max(){return new Hr(ue.max(),ne.empty(),pa)}}function Vk(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ne.comparator(t.documentKey,e.documentKey),n!==0?n:_e(t.largestBatchId,e.largestBatchId))}/**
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
 */const Ok="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Lk{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function zi(t){if(t.code!==$.FAILED_PRECONDITION||t.message!==Ok)throw t;Q("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class W{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ie(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new W((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof W?n:W.resolve(n)}catch(n){return W.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):W.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):W.reject(n)}static resolve(e){return new W((n,r)=>{n(e)})}static reject(e){return new W((n,r)=>{r(e)})}static waitFor(e){return new W((n,r)=>{let s=0,i=0,a=!1;e.forEach(c=>{++s,c.next(()=>{++i,a&&i===s&&n()},u=>r(u))}),a=!0,i===s&&n()})}static or(e){let n=W.resolve(!1);for(const r of e)n=n.next(s=>s?W.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new W((r,s)=>{const i=e.length,a=new Array(i);let c=0;for(let u=0;u<i;u++){const d=u;n(e[d]).next(p=>{a[d]=p,++c,c===i&&r(a)},p=>s(p))}})}static doWhile(e,n){return new W((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}function Mk(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Ui(t){return t.name==="IndexedDbTransactionError"}/**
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
 */class au{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}au.ce=-1;/**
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
 */const rp=-1;function lu(t){return t==null}function Tc(t){return t===0&&1/t==-1/0}function Fk(t){return typeof t=="number"&&Number.isInteger(t)&&!Tc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */const Lx="";function zk(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=wy(e)),e=Uk(t.get(n),e);return wy(e)}function Uk(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Lx:n+="";break;default:n+=i}}return n}function wy(t){return t+Lx+""}/**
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
 */function Sy(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ts(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Mx(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class He{constructor(e,n){this.comparator=e,this.root=n||pt.EMPTY}insert(e,n){return new He(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,pt.BLACK,null,null))}remove(e){return new He(this.comparator,this.root.remove(e,this.comparator).copy(null,null,pt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new vl(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new vl(this.root,e,this.comparator,!1)}getReverseIterator(){return new vl(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new vl(this.root,e,this.comparator,!0)}}class vl{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class pt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??pt.RED,this.left=s??pt.EMPTY,this.right=i??pt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new pt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return pt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return pt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,pt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,pt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ie(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ie(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ie(27949);return e+(this.isRed()?0:1)}}pt.EMPTY=null,pt.RED=!0,pt.BLACK=!1;pt.EMPTY=new class{constructor(){this.size=0}get key(){throw ie(57766)}get value(){throw ie(16141)}get color(){throw ie(16727)}get left(){throw ie(29726)}get right(){throw ie(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new pt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class ot{constructor(e){this.comparator=e,this.data=new He(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Ey(this.data.getIterator())}getIteratorFrom(e){return new Ey(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof ot)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new ot(this.comparator);return n.data=e,n}}class Ey{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Qt{constructor(e){this.fields=e,e.sort(mt.comparator)}static empty(){return new Qt([])}unionWith(e){let n=new ot(mt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Qt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return ki(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Fx extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class vt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Fx("Invalid base64 string: "+i):i}}(e);return new vt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i}(e);return new vt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return _e(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}vt.EMPTY_BYTE_STRING=new vt("");const Bk=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function qr(t){if(be(!!t,39018),typeof t=="string"){let e=0;const n=Bk.exec(t);if(be(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ke(t.seconds),nanos:Ke(t.nanos)}}function Ke(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function Gr(t){return typeof t=="string"?vt.fromBase64String(t):vt.fromUint8Array(t)}/**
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
 */const zx="server_timestamp",Ux="__type__",Bx="__previous_value__",Wx="__local_write_time__";function sp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Ux])==null?void 0:r.stringValue)===zx}function cu(t){const e=t.mapValue.fields[Bx];return sp(e)?cu(e):e}function ma(t){const e=qr(t.mapValue.fields[Wx].timestampValue);return new Oe(e.seconds,e.nanos)}/**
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
 */class Wk{constructor(e,n,r,s,i,a,c,u,d,p,y){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p,this.apiKey=y}}const bc="(default)";class ga{constructor(e,n){this.projectId=e,this.database=n||bc}static empty(){return new ga("","")}get isDefaultDatabase(){return this.database===bc}isEqual(e){return e instanceof ga&&e.projectId===this.projectId&&e.database===this.database}}function $k(t,e){if(!Object.prototype.hasOwnProperty.apply(t.options,["projectId"]))throw new ee($.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ga(t.options.projectId,e)}/**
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
 */const $x="__type__",Hk="__max__",xl={mapValue:{}},Hx="__vector__",Ic="value";function Kr(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?sp(t)?4:Gk(t)?9007199254740991:qk(t)?10:11:ie(28295,{value:t})}function zn(t,e){if(t===e)return!0;const n=Kr(t);if(n!==Kr(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return ma(t).isEqual(ma(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=qr(s.timestampValue),c=qr(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return Gr(s.bytesValue).isEqual(Gr(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Ke(s.geoPointValue.latitude)===Ke(i.geoPointValue.latitude)&&Ke(s.geoPointValue.longitude)===Ke(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ke(s.integerValue)===Ke(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=Ke(s.doubleValue),c=Ke(i.doubleValue);return a===c?Tc(a)===Tc(c):isNaN(a)&&isNaN(c)}return!1}(t,e);case 9:return ki(t.arrayValue.values||[],e.arrayValue.values||[],zn);case 10:case 11:return function(s,i){const a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Sy(a)!==Sy(c))return!1;for(const u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!zn(a[u],c[u])))return!1;return!0}(t,e);default:return ie(52216,{left:t})}}function ya(t,e){return(t.values||[]).find(n=>zn(n,e))!==void 0}function Ci(t,e){if(t===e)return 0;const n=Kr(t),r=Kr(e);if(n!==r)return _e(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return _e(t.booleanValue,e.booleanValue);case 2:return function(i,a){const c=Ke(i.integerValue||i.doubleValue),u=Ke(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1}(t,e);case 3:return Ty(t.timestampValue,e.timestampValue);case 4:return Ty(ma(t),ma(e));case 5:return Ph(t.stringValue,e.stringValue);case 6:return function(i,a){const c=Gr(i),u=Gr(a);return c.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(i,a){const c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){const p=_e(c[d],u[d]);if(p!==0)return p}return _e(c.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,a){const c=_e(Ke(i.latitude),Ke(a.latitude));return c!==0?c:_e(Ke(i.longitude),Ke(a.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return by(t.arrayValue,e.arrayValue);case 10:return function(i,a){var g,T,R,C;const c=i.fields||{},u=a.fields||{},d=(g=c[Ic])==null?void 0:g.arrayValue,p=(T=u[Ic])==null?void 0:T.arrayValue,y=_e(((R=d==null?void 0:d.values)==null?void 0:R.length)||0,((C=p==null?void 0:p.values)==null?void 0:C.length)||0);return y!==0?y:by(d,p)}(t.mapValue,e.mapValue);case 11:return function(i,a){if(i===xl.mapValue&&a===xl.mapValue)return 0;if(i===xl.mapValue)return 1;if(a===xl.mapValue)return-1;const c=i.fields||{},u=Object.keys(c),d=a.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let y=0;y<u.length&&y<p.length;++y){const g=Ph(u[y],p[y]);if(g!==0)return g;const T=Ci(c[u[y]],d[p[y]]);if(T!==0)return T}return _e(u.length,p.length)}(t.mapValue,e.mapValue);default:throw ie(23264,{he:n})}}function Ty(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return _e(t,e);const n=qr(t),r=qr(e),s=_e(n.seconds,r.seconds);return s!==0?s:_e(n.nanos,r.nanos)}function by(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Ci(n[s],r[s]);if(i)return i}return _e(n.length,r.length)}function Ai(t){return jh(t)}function jh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=qr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return Gr(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ne.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=jh(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const a of r)i?i=!1:s+=",",s+=`${a}:${jh(n.fields[a])}`;return s+"}"}(t.mapValue):ie(61005,{value:t})}function Fl(t){switch(Kr(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=cu(t);return e?16+Fl(e):16;case 5:return 2*t.stringValue.length;case 6:return Gr(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Fl(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return ts(r.fields,(i,a)=>{s+=i.length+Fl(a)}),s}(t.mapValue);default:throw ie(13486,{value:t})}}function Nh(t){return!!t&&"integerValue"in t}function ip(t){return!!t&&"arrayValue"in t}function Iy(t){return!!t&&"nullValue"in t}function ky(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function zl(t){return!!t&&"mapValue"in t}function qk(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[$x])==null?void 0:r.stringValue)===Hx}function Mo(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return ts(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Mo(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Mo(t.arrayValue.values[n]);return e}return{...t}}function Gk(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Hk}/**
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
 */class Ft{constructor(e){this.value=e}static empty(){return new Ft({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!zl(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Mo(n)}setAll(e){let n=mt.emptyPath(),r={},s=[];e.forEach((a,c)=>{if(!n.isImmediateParentOf(c)){const u=this.getFieldsMap(n);this.applyChanges(u,r,s),r={},s=[],n=c.popLast()}a?r[c.lastSegment()]=Mo(a):s.push(c.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());zl(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return zn(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];zl(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){ts(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ft(Mo(this.value))}}function qx(t){const e=[];return ts(t.fields,(n,r)=>{const s=new mt([n]);if(zl(r)){const i=qx(r.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)}),new Qt(e)}/**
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
 */class Tt{constructor(e,n,r,s,i,a,c){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new Tt(e,0,ue.min(),ue.min(),ue.min(),Ft.empty(),0)}static newFoundDocument(e,n,r,s){return new Tt(e,1,n,ue.min(),r,s,0)}static newNoDocument(e,n){return new Tt(e,2,n,ue.min(),ue.min(),Ft.empty(),0)}static newUnknownDocument(e,n){return new Tt(e,3,n,ue.min(),ue.min(),Ft.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ft.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ft.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Tt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Tt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class kc{constructor(e,n){this.position=e,this.inclusive=n}}function Cy(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],a=t.position[s];if(i.field.isKeyField()?r=ne.comparator(ne.fromName(a.referenceValue),n.key):r=Ci(a,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Ay(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!zn(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class Cc{constructor(e,n="asc"){this.field=e,this.dir=n}}function Kk(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Gx{}class rt extends Gx{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new Qk(e,n,r):n==="array-contains"?new Zk(e,r):n==="in"?new eC(e,r):n==="not-in"?new tC(e,r):n==="array-contains-any"?new nC(e,r):new rt(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new Xk(e,r):new Jk(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Ci(n,this.value)):n!==null&&Kr(this.value)===Kr(n)&&this.matchesComparison(Ci(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ie(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Un extends Gx{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Un(e,n)}matches(e){return Kx(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Kx(t){return t.op==="and"}function Yx(t){return Yk(t)&&Kx(t)}function Yk(t){for(const e of t.filters)if(e instanceof Un)return!1;return!0}function Dh(t){if(t instanceof rt)return t.field.canonicalString()+t.op.toString()+Ai(t.value);if(Yx(t))return t.filters.map(e=>Dh(e)).join(",");{const e=t.filters.map(n=>Dh(n)).join(",");return`${t.op}(${e})`}}function Qx(t,e){return t instanceof rt?function(r,s){return s instanceof rt&&r.op===s.op&&r.field.isEqual(s.field)&&zn(r.value,s.value)}(t,e):t instanceof Un?function(r,s){return s instanceof Un&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,a,c)=>i&&Qx(a,s.filters[c]),!0):!1}(t,e):void ie(19439)}function Xx(t){return t instanceof rt?function(n){return`${n.field.canonicalString()} ${n.op} ${Ai(n.value)}`}(t):t instanceof Un?function(n){return n.op.toString()+" {"+n.getFilters().map(Xx).join(" ,")+"}"}(t):"Filter"}class Qk extends rt{constructor(e,n,r){super(e,n,r),this.key=ne.fromName(r.referenceValue)}matches(e){const n=ne.comparator(e.key,this.key);return this.matchesComparison(n)}}class Xk extends rt{constructor(e,n){super(e,"in",n),this.keys=Jx("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class Jk extends rt{constructor(e,n){super(e,"not-in",n),this.keys=Jx("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Jx(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ne.fromName(r.referenceValue))}class Zk extends rt{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return ip(n)&&ya(n.arrayValue,this.value)}}class eC extends rt{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&ya(this.value.arrayValue,n)}}class tC extends rt{constructor(e,n){super(e,"not-in",n)}matches(e){if(ya(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!ya(this.value.arrayValue,n)}}class nC extends rt{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!ip(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>ya(this.value.arrayValue,r))}}/**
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
 */class rC{constructor(e,n=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Te=null}}function Ry(t,e=null,n=[],r=[],s=null,i=null,a=null){return new rC(t,e,n,r,s,i,a)}function op(t){const e=de(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Dh(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),lu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ai(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ai(r)).join(",")),e.Te=n}return e.Te}function ap(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!Kk(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Qx(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Ay(t.startAt,e.startAt)&&Ay(t.endAt,e.endAt)}function Vh(t){return ne.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class uu{constructor(e,n=null,r=[],s=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Ie=null,this.Ee=null,this.Re=null,this.startAt,this.endAt}}function sC(t,e,n,r,s,i,a,c){return new uu(t,e,n,r,s,i,a,c)}function lp(t){return new uu(t)}function Py(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function iC(t){return ne.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function oC(t){return t.collectionGroup!==null}function Fo(t){const e=de(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new ot(mt.comparator);return a.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new Cc(i,r))}),n.has(mt.keyField().canonicalString())||e.Ie.push(new Cc(mt.keyField(),r))}return e.Ie}function Ln(t){const e=de(t);return e.Ee||(e.Ee=aC(e,Fo(t))),e.Ee}function aC(t,e){if(t.limitType==="F")return Ry(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Cc(s.field,i)});const n=t.endAt?new kc(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new kc(t.startAt.position,t.startAt.inclusive):null;return Ry(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Oh(t,e,n){return new uu(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function du(t,e){return ap(Ln(t),Ln(e))&&t.limitType===e.limitType}function Zx(t){return`${op(Ln(t))}|lt:${t.limitType}`}function Bs(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Xx(s)).join(", ")}]`),lu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ai(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ai(s)).join(",")),`Target(${r})`}(Ln(t))}; limitType=${t.limitType})`}function hu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ne.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of Fo(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(a,c,u){const d=Cy(a,c,u);return a.inclusive?d<=0:d<0}(r.startAt,Fo(r),s)||r.endAt&&!function(a,c,u){const d=Cy(a,c,u);return a.inclusive?d>=0:d>0}(r.endAt,Fo(r),s))}(t,e)}function lC(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function e_(t){return(e,n)=>{let r=!1;for(const s of Fo(t)){const i=cC(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function cC(t,e,n){const r=t.field.isKeyField()?ne.comparator(e.key,n.key):function(i,a,c){const u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Ci(u,d):ie(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ie(19790,{direction:t.dir})}}/**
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
 */class Ds{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ts(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Mx(this.inner)}size(){return this.innerSize}}/**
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
 */const uC=new He(ne.comparator);function rr(){return uC}const t_=new He(ne.comparator);function To(...t){let e=t_;for(const n of t)e=e.insert(n.key,n);return e}function n_(t){let e=t_;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function gs(){return zo()}function r_(){return zo()}function zo(){return new Ds(t=>t.toString(),(t,e)=>t.isEqual(e))}const dC=new He(ne.comparator),hC=new ot(ne.comparator);function we(...t){let e=hC;for(const n of t)e=e.add(n);return e}const fC=new ot(_e);function pC(){return fC}/**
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
 */function cp(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Tc(e)?"-0":e}}function s_(t){return{integerValue:""+t}}function mC(t,e){return Fk(e)?s_(e):cp(t,e)}/**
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
 */class fu{constructor(){this._=void 0}}function gC(t,e,n){return t instanceof Ac?function(s,i){const a={fields:{[Ux]:{stringValue:zx},[Wx]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&sp(i)&&(i=cu(i)),i&&(a.fields[Bx]=i),{mapValue:a}}(n,e):t instanceof Ri?o_(t,e):t instanceof va?a_(t,e):function(s,i){const a=i_(s,i),c=jy(a)+jy(s.Ae);return Nh(a)&&Nh(s.Ae)?s_(c):cp(s.serializer,c)}(t,e)}function yC(t,e,n){return t instanceof Ri?o_(t,e):t instanceof va?a_(t,e):n}function i_(t,e){return t instanceof Rc?function(r){return Nh(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Ac extends fu{}class Ri extends fu{constructor(e){super(),this.elements=e}}function o_(t,e){const n=l_(e);for(const r of t.elements)n.some(s=>zn(s,r))||n.push(r);return{arrayValue:{values:n}}}class va extends fu{constructor(e){super(),this.elements=e}}function a_(t,e){let n=l_(e);for(const r of t.elements)n=n.filter(s=>!zn(s,r));return{arrayValue:{values:n}}}class Rc extends fu{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function jy(t){return Ke(t.integerValue||t.doubleValue)}function l_(t){return ip(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class vC{constructor(e,n){this.field=e,this.transform=n}}function xC(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Ri&&s instanceof Ri||r instanceof va&&s instanceof va?ki(r.elements,s.elements,zn):r instanceof Rc&&s instanceof Rc?zn(r.Ae,s.Ae):r instanceof Ac&&s instanceof Ac}(t.transform,e.transform)}class _C{constructor(e,n){this.version=e,this.transformResults=n}}class wn{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new wn}static exists(e){return new wn(void 0,e)}static updateTime(e){return new wn(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ul(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class pu{}function c_(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new up(t.key,wn.none()):new Na(t.key,t.data,wn.none());{const n=t.data,r=Ft.empty();let s=new ot(mt.comparator);for(let i of e.fields)if(!s.has(i)){let a=n.field(i);a===null&&i.length>1&&(i=i.popLast(),a=n.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new ns(t.key,r,new Qt(s.toArray()),wn.none())}}function wC(t,e,n){t instanceof Na?function(s,i,a){const c=s.value.clone(),u=Dy(s.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(t,e,n):t instanceof ns?function(s,i,a){if(!Ul(s.precondition,i))return void i.convertToUnknownDocument(a.version);const c=Dy(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(u_(s)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()}(t,e,n):function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,n)}function Uo(t,e,n,r){return t instanceof Na?function(i,a,c,u){if(!Ul(i.precondition,a))return c;const d=i.value.clone(),p=Vy(i.fieldTransforms,u,a);return d.setAll(p),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof ns?function(i,a,c,u){if(!Ul(i.precondition,a))return c;const d=Vy(i.fieldTransforms,u,a),p=a.data;return p.setAll(u_(i)),p.setAll(d),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(y=>y.field))}(t,e,n,r):function(i,a,c){return Ul(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c}(t,e,n)}function SC(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=i_(r.transform,s||null);i!=null&&(n===null&&(n=Ft.empty()),n.set(r.field,i))}return n||null}function Ny(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&ki(r,s,(i,a)=>xC(i,a))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Na extends pu{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ns extends pu{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function u_(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function Dy(t,e,n){const r=new Map;be(t.length===n.length,32656,{Ve:n.length,de:t.length});for(let s=0;s<n.length;s++){const i=t[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,yC(a,c,n[s]))}return r}function Vy(t,e,n){const r=new Map;for(const s of t){const i=s.transform,a=n.data.field(s.field);r.set(s.field,gC(i,a,e))}return r}class up extends pu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class EC extends pu{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class TC{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&wC(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Uo(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Uo(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=r_();return this.mutations.forEach(s=>{const i=e.get(s.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=n.has(s.key)?null:c;const u=c_(a,c);u!==null&&r.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(ue.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),we())}isEqual(e){return this.batchId===e.batchId&&ki(this.mutations,e.mutations,(n,r)=>Ny(n,r))&&ki(this.baseMutations,e.baseMutations,(n,r)=>Ny(n,r))}}class dp{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){be(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return dC}();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new dp(e,n,r,s)}}/**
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
 */class bC{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class IC{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var Xe,Se;function kC(t){switch(t){case $.OK:return ie(64938);case $.CANCELLED:case $.UNKNOWN:case $.DEADLINE_EXCEEDED:case $.RESOURCE_EXHAUSTED:case $.INTERNAL:case $.UNAVAILABLE:case $.UNAUTHENTICATED:return!1;case $.INVALID_ARGUMENT:case $.NOT_FOUND:case $.ALREADY_EXISTS:case $.PERMISSION_DENIED:case $.FAILED_PRECONDITION:case $.ABORTED:case $.OUT_OF_RANGE:case $.UNIMPLEMENTED:case $.DATA_LOSS:return!0;default:return ie(15467,{code:t})}}function d_(t){if(t===void 0)return nr("GRPC error has no .code"),$.UNKNOWN;switch(t){case Xe.OK:return $.OK;case Xe.CANCELLED:return $.CANCELLED;case Xe.UNKNOWN:return $.UNKNOWN;case Xe.DEADLINE_EXCEEDED:return $.DEADLINE_EXCEEDED;case Xe.RESOURCE_EXHAUSTED:return $.RESOURCE_EXHAUSTED;case Xe.INTERNAL:return $.INTERNAL;case Xe.UNAVAILABLE:return $.UNAVAILABLE;case Xe.UNAUTHENTICATED:return $.UNAUTHENTICATED;case Xe.INVALID_ARGUMENT:return $.INVALID_ARGUMENT;case Xe.NOT_FOUND:return $.NOT_FOUND;case Xe.ALREADY_EXISTS:return $.ALREADY_EXISTS;case Xe.PERMISSION_DENIED:return $.PERMISSION_DENIED;case Xe.FAILED_PRECONDITION:return $.FAILED_PRECONDITION;case Xe.ABORTED:return $.ABORTED;case Xe.OUT_OF_RANGE:return $.OUT_OF_RANGE;case Xe.UNIMPLEMENTED:return $.UNIMPLEMENTED;case Xe.DATA_LOSS:return $.DATA_LOSS;default:return ie(39323,{code:t})}}(Se=Xe||(Xe={}))[Se.OK=0]="OK",Se[Se.CANCELLED=1]="CANCELLED",Se[Se.UNKNOWN=2]="UNKNOWN",Se[Se.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Se[Se.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Se[Se.NOT_FOUND=5]="NOT_FOUND",Se[Se.ALREADY_EXISTS=6]="ALREADY_EXISTS",Se[Se.PERMISSION_DENIED=7]="PERMISSION_DENIED",Se[Se.UNAUTHENTICATED=16]="UNAUTHENTICATED",Se[Se.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Se[Se.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Se[Se.ABORTED=10]="ABORTED",Se[Se.OUT_OF_RANGE=11]="OUT_OF_RANGE",Se[Se.UNIMPLEMENTED=12]="UNIMPLEMENTED",Se[Se.INTERNAL=13]="INTERNAL",Se[Se.UNAVAILABLE=14]="UNAVAILABLE",Se[Se.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function CC(){return new TextEncoder}/**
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
 */const AC=new Fr([4294967295,4294967295],0);function Oy(t){const e=CC().encode(t),n=new Cx;return n.update(e),new Uint8Array(n.digest())}function Ly(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Fr([n,r],0),new Fr([s,i],0)]}class hp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new bo(`Invalid padding: ${n}`);if(r<0)throw new bo(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new bo(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new bo(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=Fr.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(Fr.fromNumber(r)));return s.compare(AC)===1&&(s=new Fr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=Oy(e),[r,s]=Ly(n);for(let i=0;i<this.hashCount;i++){const a=this.ye(r,s,i);if(!this.we(a))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new hp(i,s,n);return r.forEach(c=>a.insert(c)),a}insert(e){if(this.ge===0)return;const n=Oy(e),[r,s]=Ly(n);for(let i=0;i<this.hashCount;i++){const a=this.ye(r,s,i);this.be(a)}}be(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class bo extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class mu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Da.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new mu(ue.min(),s,new He(_e),rr(),we())}}class Da{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Da(r,n,we(),we(),we())}}/**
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
 */class Bl{constructor(e,n,r,s){this.Se=e,this.removedTargetIds=n,this.key=r,this.De=s}}class h_{constructor(e,n){this.targetId=e,this.Ce=n}}class f_{constructor(e,n,r=vt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class My{constructor(){this.ve=0,this.Fe=Fy(),this.Me=vt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=we(),n=we(),r=we();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ie(38017,{changeType:i})}}),new Da(this.Me,this.xe,e,n,r)}Ke(){this.Oe=!1,this.Fe=Fy()}qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}Ue(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}$e(){this.ve+=1}We(){this.ve-=1,be(this.ve>=0,3241,{ve:this.ve})}Qe(){this.Oe=!0,this.xe=!0}}class RC{constructor(e){this.Ge=e,this.ze=new Map,this.je=rr(),this.He=_l(),this.Je=_l(),this.Ze=new He(_e)}Xe(e){for(const n of e.Se)e.De&&e.De.isFoundDocument()?this.Ye(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.We(),r.Ne||r.Ke(),r.Le(e.resumeToken);break;case 2:r.We(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.Qe(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ie(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(Vh(i))if(r===0){const a=new ne(i.path);this.et(n,a,Tt.newNoDocument(a,ue.min()))}else be(r===1,20013,{expectedCount:r});else{const a=this._t(n);if(a!==r){const c=this.ut(e),u=c?this.ct(c,e,a):1;if(u!==0){this.it(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ze=this.Ze.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let a,c;try{a=Gr(r).toUint8Array()}catch(u){if(u instanceof Fx)return Ii("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new hp(a,s,i)}catch(u){return Ii(u instanceof bo?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.ge===0?null:c}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const a=this.Ge.ht(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,a)=>{const c=this.ot(a);if(c){if(i.current&&Vh(c.target)){const u=new ne(c.target.path);this.It(u).has(a)||this.Et(a,u)||this.et(a,u,Tt.newNoDocument(u,e))}i.Be&&(n.set(a,i.ke()),i.Ke())}});let r=we();this.Je.forEach((i,a)=>{let c=!0;a.forEachWhile(u=>{const d=this.ot(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.je.forEach((i,a)=>a.setReadTime(e));const s=new mu(e,n,this.Ze,this.je,r);return this.je=rr(),this.He=_l(),this.Je=_l(),this.Ze=new He(_e),s}Ye(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).qe(n.key,r),this.je=this.je.insert(n.key,n),this.He=this.He.insert(n.key,this.It(n.key).add(e)),this.Je=this.Je.insert(n.key,this.Rt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.qe(n,1):s.Ue(n),this.Je=this.Je.insert(n,this.Rt(n).delete(e)),this.Je=this.Je.insert(n,this.Rt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}$e(e){this.nt(e).$e()}nt(e){let n=this.ze.get(e);return n||(n=new My,this.ze.set(e,n)),n}Rt(e){let n=this.Je.get(e);return n||(n=new ot(_e),this.Je=this.Je.insert(e,n)),n}It(e){let n=this.He.get(e);return n||(n=new ot(_e),this.He=this.He.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||Q("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new My),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function _l(){return new He(ne.comparator)}function Fy(){return new He(ne.comparator)}const PC={asc:"ASCENDING",desc:"DESCENDING"},jC={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},NC={and:"AND",or:"OR"};class DC{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Lh(t,e){return t.useProto3Json||lu(e)?e:{value:e}}function Pc(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function p_(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function VC(t,e){return Pc(t,e.toTimestamp())}function Mn(t){return be(!!t,49232),ue.fromTimestamp(function(n){const r=qr(n);return new Oe(r.seconds,r.nanos)}(t))}function fp(t,e){return Mh(t,e).canonicalString()}function Mh(t,e){const n=function(s){return new Be(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function m_(t){const e=Be.fromString(t);return be(__(e),10190,{key:e.toString()}),e}function Fh(t,e){return fp(t.databaseId,e.path)}function vd(t,e){const n=m_(e);if(n.get(1)!==t.databaseId.projectId)throw new ee($.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new ee($.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ne(y_(n))}function g_(t,e){return fp(t.databaseId,e)}function OC(t){const e=m_(t);return e.length===4?Be.emptyPath():y_(e)}function zh(t){return new Be(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function y_(t){return be(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function zy(t,e,n){return{name:Fh(t,e),fields:n.value.mapValue.fields}}function LC(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ie(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,p){return d.useProto3Json?(be(p===void 0||typeof p=="string",58123),vt.fromBase64String(p||"")):(be(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),vt.fromUint8Array(p||new Uint8Array))}(t,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&function(d){const p=d.code===void 0?$.UNKNOWN:d_(d.code);return new ee(p,d.message||"")}(a);n=new f_(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=vd(t,r.document.name),i=Mn(r.document.updateTime),a=r.document.createTime?Mn(r.document.createTime):ue.min(),c=new Ft({mapValue:{fields:r.document.fields}}),u=Tt.newFoundDocument(s,i,a,c),d=r.targetIds||[],p=r.removedTargetIds||[];n=new Bl(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=vd(t,r.document),i=r.readTime?Mn(r.readTime):ue.min(),a=Tt.newNoDocument(s,i),c=r.removedTargetIds||[];n=new Bl([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=vd(t,r.document),i=r.removedTargetIds||[];n=new Bl([],i,s,null)}else{if(!("filter"in e))return ie(11601,{Vt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,a=new IC(s,i),c=r.targetId;n=new h_(c,a)}}return n}function MC(t,e){let n;if(e instanceof Na)n={update:zy(t,e.key,e.value)};else if(e instanceof up)n={delete:Fh(t,e.key)};else if(e instanceof ns)n={update:zy(t,e.key,e.data),updateMask:GC(e.fieldMask)};else{if(!(e instanceof EC))return ie(16599,{dt:e.type});n={verify:Fh(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,a){const c=a.transform;if(c instanceof Ac)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ri)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof va)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Rc)return{fieldPath:a.field.canonicalString(),increment:c.Ae};throw ie(20930,{transform:a.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:VC(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ie(27497)}(t,e.precondition)),n}function FC(t,e){return t&&t.length>0?(be(e!==void 0,14353),t.map(n=>function(s,i){let a=s.updateTime?Mn(s.updateTime):Mn(i);return a.isEqual(ue.min())&&(a=Mn(i)),new _C(a,s.transformResults||[])}(n,e))):[]}function zC(t,e){return{documents:[g_(t,e.path)]}}function UC(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=g_(t,s);const i=function(d){if(d.length!==0)return x_(Un.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const a=function(d){if(d.length!==0)return d.map(p=>function(g){return{field:Ws(g.field),direction:$C(g.dir)}}(p))}(e.orderBy);a&&(n.structuredQuery.orderBy=a);const c=Lh(t,e.limit);return c!==null&&(n.structuredQuery.limit=c),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function BC(t){let e=OC(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){be(r===1,65062);const p=n.from[0];p.allDescendants?s=p.collectionId:e=e.child(p.collectionId)}let i=[];n.where&&(i=function(y){const g=v_(y);return g instanceof Un&&Yx(g)?g.getFilters():[g]}(n.where));let a=[];n.orderBy&&(a=function(y){return y.map(g=>function(R){return new Cc($s(R.field),function(V){switch(V){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(g))}(n.orderBy));let c=null;n.limit&&(c=function(y){let g;return g=typeof y=="object"?y.value:y,lu(g)?null:g}(n.limit));let u=null;n.startAt&&(u=function(y){const g=!!y.before,T=y.values||[];return new kc(T,g)}(n.startAt));let d=null;return n.endAt&&(d=function(y){const g=!y.before,T=y.values||[];return new kc(T,g)}(n.endAt)),sC(e,s,a,i,c,"F",u,d)}function WC(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ie(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function v_(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=$s(n.unaryFilter.field);return rt.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=$s(n.unaryFilter.field);return rt.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=$s(n.unaryFilter.field);return rt.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=$s(n.unaryFilter.field);return rt.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ie(61313);default:return ie(60726)}}(t):t.fieldFilter!==void 0?function(n){return rt.create($s(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ie(58110);default:return ie(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Un.create(n.compositeFilter.filters.map(r=>v_(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ie(1026)}}(n.compositeFilter.op))}(t):ie(30097,{filter:t})}function $C(t){return PC[t]}function HC(t){return jC[t]}function qC(t){return NC[t]}function Ws(t){return{fieldPath:t.canonicalString()}}function $s(t){return mt.fromServerFormat(t.fieldPath)}function x_(t){return t instanceof rt?function(n){if(n.op==="=="){if(ky(n.value))return{unaryFilter:{field:Ws(n.field),op:"IS_NAN"}};if(Iy(n.value))return{unaryFilter:{field:Ws(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(ky(n.value))return{unaryFilter:{field:Ws(n.field),op:"IS_NOT_NAN"}};if(Iy(n.value))return{unaryFilter:{field:Ws(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ws(n.field),op:HC(n.op),value:n.value}}}(t):t instanceof Un?function(n){const r=n.getFilters().map(s=>x_(s));return r.length===1?r[0]:{compositeFilter:{op:qC(n.op),filters:r}}}(t):ie(54877,{filter:t})}function GC(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function __(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}function w_(t){return!!t&&typeof t._toProto=="function"&&t._protoValueType==="ProtoValue"}/**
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
 */class kr{constructor(e,n,r,s,i=ue.min(),a=ue.min(),c=vt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new kr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class KC{constructor(e){this.yt=e}}function YC(t){const e=BC({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Oh(e,e.limit,"L"):e}/**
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
 */class QC{constructor(){this.Sn=new XC}addToCollectionParentIndex(e,n){return this.Sn.add(n),W.resolve()}getCollectionParents(e,n){return W.resolve(this.Sn.getEntries(n))}addFieldIndex(e,n){return W.resolve()}deleteFieldIndex(e,n){return W.resolve()}deleteAllFieldIndexes(e){return W.resolve()}createTargetIndexes(e,n){return W.resolve()}getDocumentsMatchingTarget(e,n){return W.resolve(null)}getIndexType(e,n){return W.resolve(0)}getFieldIndexes(e,n){return W.resolve([])}getNextCollectionGroupToUpdate(e){return W.resolve(null)}getMinOffset(e,n){return W.resolve(Hr.min())}getMinOffsetFromCollectionGroup(e,n){return W.resolve(Hr.min())}updateCollectionGroup(e,n,r){return W.resolve()}updateIndexEntries(e,n){return W.resolve()}}class XC{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new ot(Be.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new ot(Be.comparator)).toArray()}}/**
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
 */const Uy={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},S_=41943040;class Lt{static withCacheSize(e){return new Lt(e,Lt.DEFAULT_COLLECTION_PERCENTILE,Lt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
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
 */Lt.DEFAULT_COLLECTION_PERCENTILE=10,Lt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Lt.DEFAULT=new Lt(S_,Lt.DEFAULT_COLLECTION_PERCENTILE,Lt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Lt.DISABLED=new Lt(-1,0,0);/**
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
 */class Pi{constructor(e){this.sr=e}next(){return this.sr+=2,this.sr}static _r(){return new Pi(0)}static ar(){return new Pi(-1)}}/**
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
 */const By="LruGarbageCollector",JC=1048576;function Wy([t,e],[n,r]){const s=_e(t,n);return s===0?_e(e,r):s}class ZC{constructor(e){this.Pr=e,this.buffer=new ot(Wy),this.Tr=0}Ir(){return++this.Tr}Er(e){const n=[e,this.Ir()];if(this.buffer.size<this.Pr)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();Wy(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class eA{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ar(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Ar(e){Q(By,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Ui(n)?Q(By,"Ignoring IndexedDB error during garbage collection: ",n):await zi(n)}await this.Ar(3e5)})}}class tA{constructor(e,n){this.Vr=e,this.params=n}calculateTargetCount(e,n){return this.Vr.dr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return W.resolve(au.ce);const r=new ZC(n);return this.Vr.forEachTarget(e,s=>r.Er(s.sequenceNumber)).next(()=>this.Vr.mr(e,s=>r.Er(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.Vr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.Vr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(Q("LruGarbageCollector","Garbage collection skipped; disabled"),W.resolve(Uy)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(Q("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Uy):this.gr(e,n))}getCacheSize(e){return this.Vr.getCacheSize(e)}gr(e,n){let r,s,i,a,c,u,d;const p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(y=>(y>this.params.maximumSequenceNumbersToCollect?(Q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),s=this.params.maximumSequenceNumbersToCollect):s=y,a=Date.now(),this.nthSequenceNumber(e,s))).next(y=>(r=y,c=Date.now(),this.removeTargets(e,r,n))).next(y=>(i=y,u=Date.now(),this.removeOrphanedDocuments(e,r))).next(y=>(d=Date.now(),Us()<=xe.DEBUG&&Q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),W.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:y})))}}function nA(t,e){return new tA(t,e)}/**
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
 */class rA{constructor(){this.changes=new Ds(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,Tt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?W.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class sA{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class iA{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Uo(r.mutation,s,Qt.empty(),Oe.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,we()).next(()=>r))}getLocalViewOfDocuments(e,n,r=we()){const s=gs();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let a=To();return i.forEach((c,u)=>{a=a.insert(c,u.overlayedDocument)}),a}))}getOverlayedDocuments(e,n){const r=gs();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,we()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,c)=>{n.set(a,c)})})}computeViews(e,n,r,s){let i=rr();const a=zo(),c=function(){return zo()}();return n.forEach((u,d)=>{const p=r.get(d.key);s.has(d.key)&&(p===void 0||p.mutation instanceof ns)?i=i.insert(d.key,d):p!==void 0?(a.set(d.key,p.mutation.getFieldMask()),Uo(p.mutation,d,p.mutation.getFieldMask(),Oe.now())):a.set(d.key,Qt.empty())}),this.recalculateAndSaveOverlays(e,i).next(u=>(u.forEach((d,p)=>a.set(d,p)),n.forEach((d,p)=>c.set(d,new sA(p,a.get(d)??null))),c))}recalculateAndSaveOverlays(e,n){const r=zo();let s=new He((a,c)=>a-c),i=we();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(a=>{for(const c of a)c.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let p=r.get(u)||Qt.empty();p=c.applyToLocalView(d,p),r.set(u,p);const y=(s.get(c.batchId)||we()).add(u);s=s.insert(c.batchId,y)})}).next(()=>{const a=[],c=s.getReverseIterator();for(;c.hasNext();){const u=c.getNext(),d=u.key,p=u.value,y=r_();p.forEach(g=>{if(!i.has(g)){const T=c_(n.get(g),r.get(g));T!==null&&y.set(g,T),i=i.add(g)}}),a.push(this.documentOverlayCache.saveOverlays(e,d,y))}return W.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return iC(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):oC(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):W.resolve(gs());let c=pa,u=i;return a.next(d=>W.forEach(d,(p,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),i.get(p)?W.resolve():this.remoteDocumentCache.getEntry(e,p).next(g=>{u=u.insert(p,g)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,u,d,we())).next(p=>({batchId:c,changes:n_(p)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ne(n)).next(r=>{let s=To();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let a=To();return this.indexManager.getCollectionParents(e,i).next(c=>W.forEach(c,u=>{const d=function(y,g){return new uu(g,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)}(n,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(p=>{p.forEach((y,g)=>{a=a.insert(y,g)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(a=>{i.forEach((u,d)=>{const p=d.getKey();a.get(p)===null&&(a=a.insert(p,Tt.newInvalidDocument(p)))});let c=To();return a.forEach((u,d)=>{const p=i.get(u);p!==void 0&&Uo(p.mutation,d,Qt.empty(),Oe.now()),hu(n,d)&&(c=c.insert(u,d))}),c})}}/**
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
 */class oA{constructor(e){this.serializer=e,this.Nr=new Map,this.Br=new Map}getBundleMetadata(e,n){return W.resolve(this.Nr.get(n))}saveBundleMetadata(e,n){return this.Nr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Mn(s.createTime)}}(n)),W.resolve()}getNamedQuery(e,n){return W.resolve(this.Br.get(n))}saveNamedQuery(e,n){return this.Br.set(n.name,function(s){return{name:s.name,query:YC(s.bundledQuery),readTime:Mn(s.readTime)}}(n)),W.resolve()}}/**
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
 */class aA{constructor(){this.overlays=new He(ne.comparator),this.Lr=new Map}getOverlay(e,n){return W.resolve(this.overlays.get(n))}getOverlays(e,n){const r=gs();return W.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.bt(e,n,i)}),W.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.Lr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Lr.delete(r)),W.resolve()}getOverlaysForCollection(e,n,r){const s=gs(),i=n.length+1,a=new ne(n.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const u=c.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return W.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new He((d,p)=>d-p);const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let p=i.get(d.largestBatchId);p===null&&(p=gs(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const c=gs(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,p)=>c.set(d,p)),!(c.size()>=s)););return W.resolve(c)}bt(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const a=this.Lr.get(s.largestBatchId).delete(r.key);this.Lr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new bC(n,r));let i=this.Lr.get(n);i===void 0&&(i=we(),this.Lr.set(n,i)),this.Lr.set(n,i.add(r.key))}}/**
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
 */class lA{constructor(){this.sessionToken=vt.EMPTY_BYTE_STRING}getSessionToken(e){return W.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,W.resolve()}}/**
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
 */class pp{constructor(){this.kr=new ot(ct.Kr),this.qr=new ot(ct.Ur)}isEmpty(){return this.kr.isEmpty()}addReference(e,n){const r=new ct(e,n);this.kr=this.kr.add(r),this.qr=this.qr.add(r)}$r(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Wr(new ct(e,n))}Qr(e,n){e.forEach(r=>this.removeReference(r,n))}Gr(e){const n=new ne(new Be([])),r=new ct(n,e),s=new ct(n,e+1),i=[];return this.qr.forEachInRange([r,s],a=>{this.Wr(a),i.push(a.key)}),i}zr(){this.kr.forEach(e=>this.Wr(e))}Wr(e){this.kr=this.kr.delete(e),this.qr=this.qr.delete(e)}jr(e){const n=new ne(new Be([])),r=new ct(n,e),s=new ct(n,e+1);let i=we();return this.qr.forEachInRange([r,s],a=>{i=i.add(a.key)}),i}containsKey(e){const n=new ct(e,0),r=this.kr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class ct{constructor(e,n){this.key=e,this.Hr=n}static Kr(e,n){return ne.comparator(e.key,n.key)||_e(e.Hr,n.Hr)}static Ur(e,n){return _e(e.Hr,n.Hr)||ne.comparator(e.key,n.key)}}/**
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
 */class cA{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.Yn=1,this.Jr=new ot(ct.Kr)}checkEmpty(e){return W.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.Yn;this.Yn++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new TC(i,n,r,s);this.mutationQueue.push(a);for(const c of s)this.Jr=this.Jr.add(new ct(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return W.resolve(a)}lookupMutationBatch(e,n){return W.resolve(this.Zr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.Xr(r),i=s<0?0:s;return W.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return W.resolve(this.mutationQueue.length===0?rp:this.Yn-1)}getAllMutationBatches(e){return W.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new ct(n,0),s=new ct(n,Number.POSITIVE_INFINITY),i=[];return this.Jr.forEachInRange([r,s],a=>{const c=this.Zr(a.Hr);i.push(c)}),W.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new ot(_e);return n.forEach(s=>{const i=new ct(s,0),a=new ct(s,Number.POSITIVE_INFINITY);this.Jr.forEachInRange([i,a],c=>{r=r.add(c.Hr)})}),W.resolve(this.Yr(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ne.isDocumentKey(i)||(i=i.child(""));const a=new ct(new ne(i),0);let c=new ot(_e);return this.Jr.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(u.Hr)),!0)},a),W.resolve(this.Yr(c))}Yr(e){const n=[];return e.forEach(r=>{const s=this.Zr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){be(this.ei(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Jr;return W.forEach(n.mutations,s=>{const i=new ct(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Jr=r})}nr(e){}containsKey(e,n){const r=new ct(n,0),s=this.Jr.firstAfterOrEqual(r);return W.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,W.resolve()}ei(e,n){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){const n=this.Xr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class uA{constructor(e){this.ti=e,this.docs=function(){return new He(ne.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,a=this.ti(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return W.resolve(r?r.document.mutableCopy():Tt.newInvalidDocument(n))}getEntries(e,n){let r=rr();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():Tt.newInvalidDocument(s))}),W.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=rr();const a=n.path,c=new ne(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Vk(Dk(p),r)<=0||(s.has(p.key)||hu(n,p))&&(i=i.insert(p.key,p.mutableCopy()))}return W.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ie(9500)}ni(e,n){return W.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new dA(this)}getSize(e){return W.resolve(this.size)}}class dA extends rA{constructor(e){super(),this.Mr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Mr.addEntry(e,s)):this.Mr.removeEntry(r)}),W.waitFor(n)}getFromCache(e,n){return this.Mr.getEntry(e,n)}getAllFromCache(e,n){return this.Mr.getEntries(e,n)}}/**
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
 */class hA{constructor(e){this.persistence=e,this.ri=new Ds(n=>op(n),ap),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.ii=0,this.si=new pp,this.targetCount=0,this.oi=Pi._r()}forEachTarget(e,n){return this.ri.forEach((r,s)=>n(s)),W.resolve()}getLastRemoteSnapshotVersion(e){return W.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return W.resolve(this.ii)}allocateTargetId(e){return this.highestTargetId=this.oi.next(),W.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.ii&&(this.ii=n),W.resolve()}lr(e){this.ri.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.oi=new Pi(n),this.highestTargetId=n),e.sequenceNumber>this.ii&&(this.ii=e.sequenceNumber)}addTargetData(e,n){return this.lr(n),this.targetCount+=1,W.resolve()}updateTargetData(e,n){return this.lr(n),W.resolve()}removeTargetData(e,n){return this.ri.delete(n.target),this.si.Gr(n.targetId),this.targetCount-=1,W.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.ri.forEach((a,c)=>{c.sequenceNumber<=n&&r.get(c.targetId)===null&&(this.ri.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),W.waitFor(i).next(()=>s)}getTargetCount(e){return W.resolve(this.targetCount)}getTargetData(e,n){const r=this.ri.get(n)||null;return W.resolve(r)}addMatchingKeys(e,n,r){return this.si.$r(n,r),W.resolve()}removeMatchingKeys(e,n,r){this.si.Qr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),W.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this.si.Gr(n),W.resolve()}getMatchingKeysForTargetId(e,n){const r=this.si.jr(n);return W.resolve(r)}containsKey(e,n){return W.resolve(this.si.containsKey(n))}}/**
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
 */class E_{constructor(e,n){this._i={},this.overlays={},this.ai=new au(0),this.ui=!1,this.ui=!0,this.ci=new lA,this.referenceDelegate=e(this),this.li=new hA(this),this.indexManager=new QC,this.remoteDocumentCache=function(s){return new uA(s)}(r=>this.referenceDelegate.hi(r)),this.serializer=new KC(n),this.Pi=new oA(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ui=!1,Promise.resolve()}get started(){return this.ui}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new aA,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this._i[e.toKey()];return r||(r=new cA(n,this.referenceDelegate),this._i[e.toKey()]=r),r}getGlobalsCache(){return this.ci}getTargetCache(){return this.li}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Pi}runTransaction(e,n,r){Q("MemoryPersistence","Starting transaction:",e);const s=new fA(this.ai.next());return this.referenceDelegate.Ti(),r(s).next(i=>this.referenceDelegate.Ii(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ei(e,n){return W.or(Object.values(this._i).map(r=>()=>r.containsKey(e,n)))}}class fA extends Lk{constructor(e){super(),this.currentSequenceNumber=e}}class mp{constructor(e){this.persistence=e,this.Ri=new pp,this.Ai=null}static Vi(e){return new mp(e)}get di(){if(this.Ai)return this.Ai;throw ie(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.di.delete(r.toString()),W.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.di.add(r.toString()),W.resolve()}markPotentiallyOrphaned(e,n){return this.di.add(n.toString()),W.resolve()}removeTarget(e,n){this.Ri.Gr(n.targetId).forEach(s=>this.di.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.di.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ti(){this.Ai=new Set}Ii(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return W.forEach(this.di,r=>{const s=ne.fromPath(r);return this.mi(e,s).next(i=>{i||n.removeEntry(s,ue.min())})}).next(()=>(this.Ai=null,n.apply(e)))}updateLimboDocument(e,n){return this.mi(e,n).next(r=>{r?this.di.delete(n.toString()):this.di.add(n.toString())})}hi(e){return 0}mi(e,n){return W.or([()=>W.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ei(e,n)])}}class jc{constructor(e,n){this.persistence=e,this.fi=new Ds(r=>zk(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=nA(this,n)}static Vi(e,n){return new jc(e,n)}Ti(){}Ii(e){return W.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}dr(e){const n=this.pr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}pr(e){let n=0;return this.mr(e,r=>{n++}).next(()=>n)}mr(e,n){return W.forEach(this.fi,(r,s)=>this.wr(e,r,s).next(i=>i?W.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ni(e,a=>this.wr(e,a,n).next(c=>{c||(r++,i.removeEntry(a,ue.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.fi.set(n,e.currentSequenceNumber),W.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.fi.set(r,e.currentSequenceNumber),W.resolve()}removeReference(e,n,r){return this.fi.set(r,e.currentSequenceNumber),W.resolve()}updateLimboDocument(e,n){return this.fi.set(n,e.currentSequenceNumber),W.resolve()}hi(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Fl(e.data.value)),n}wr(e,n,r){return W.or([()=>this.persistence.Ei(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.fi.get(n);return W.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class gp{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Ts=r,this.Is=s}static Es(e,n){let r=we(),s=we();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new gp(e,n.fromCache,r,s)}}/**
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
 */class pA{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class mA{constructor(){this.Rs=!1,this.As=!1,this.Vs=100,this.ds=function(){return FE()?8:Mk(It())>0?6:4}()}initialize(e,n){this.fs=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.gs(e,n).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.ps(e,n,s,r).next(a=>{i.result=a})}).next(()=>{if(i.result)return;const a=new pA;return this.ys(e,n,a).next(c=>{if(i.result=c,this.As)return this.ws(e,n,a,c.size)})}).next(()=>i.result)}ws(e,n,r,s){return r.documentReadCount<this.Vs?(Us()<=xe.DEBUG&&Q("QueryEngine","SDK will not create cache indexes for query:",Bs(n),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),W.resolve()):(Us()<=xe.DEBUG&&Q("QueryEngine","Query:",Bs(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.ds*s?(Us()<=xe.DEBUG&&Q("QueryEngine","The SDK decides to create cache indexes for query:",Bs(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ln(n))):W.resolve())}gs(e,n){if(Py(n))return W.resolve(null);let r=Ln(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Oh(n,null,"F"),r=Ln(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const a=we(...i);return this.fs.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.bs(n,c);return this.Ss(n,d,a,u.readTime)?this.gs(e,Oh(n,null,"F")):this.Ds(e,d,n,u)}))})))}ps(e,n,r,s){return Py(n)||s.isEqual(ue.min())?W.resolve(null):this.fs.getDocuments(e,r).next(i=>{const a=this.bs(n,i);return this.Ss(n,a,r,s)?W.resolve(null):(Us()<=xe.DEBUG&&Q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Bs(n)),this.Ds(e,a,n,Nk(s,pa)).next(c=>c))})}bs(e,n){let r=new ot(e_(e));return n.forEach((s,i)=>{hu(e,i)&&(r=r.add(i))}),r}Ss(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ys(e,n,r){return Us()<=xe.DEBUG&&Q("QueryEngine","Using full collection scan to execute query:",Bs(n)),this.fs.getDocumentsMatchingQuery(e,n,Hr.min(),r)}Ds(e,n,r,s){return this.fs.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(a=>{i=i.insert(a.key,a)}),i))}}/**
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
 */const yp="LocalStore",gA=3e8;class yA{constructor(e,n,r,s){this.persistence=e,this.Cs=n,this.serializer=s,this.vs=new He(_e),this.Fs=new Ds(i=>op(i),ap),this.Ms=new Map,this.xs=e.getRemoteDocumentCache(),this.li=e.getTargetCache(),this.Pi=e.getBundleCache(),this.Os(r)}Os(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new iA(this.xs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.xs.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.vs))}}function vA(t,e,n,r){return new yA(t,e,n,r)}async function T_(t,e){const n=de(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Os(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const a=[],c=[];let u=we();for(const d of s){a.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of i){c.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return n.localDocuments.getDocuments(r,u).next(d=>({Ns:d,removedBatchIds:a,addedBatchIds:c}))})})}function xA(t,e){const n=de(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.xs.newChangeBuffer({trackRemovals:!0});return function(c,u,d,p){const y=d.batch,g=y.keys();let T=W.resolve();return g.forEach(R=>{T=T.next(()=>p.getEntry(u,R)).next(C=>{const V=d.docVersions.get(R);be(V!==null,48541),C.version.compareTo(V)<0&&(y.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),p.addEntry(C)))})}),T.next(()=>c.mutationQueue.removeMutationBatch(u,y))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let u=we();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function b_(t){const e=de(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.li.getLastRemoteSnapshotVersion(n))}function _A(t,e){const n=de(t),r=e.snapshotVersion;let s=n.vs;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const a=n.xs.newChangeBuffer({trackRemovals:!0});s=n.vs;const c=[];e.targetChanges.forEach((p,y)=>{const g=s.get(y);if(!g)return;c.push(n.li.removeMatchingKeys(i,p.removedDocuments,y).next(()=>n.li.addMatchingKeys(i,p.addedDocuments,y)));let T=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(y)!==null?T=T.withResumeToken(vt.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):p.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(p.resumeToken,r)),s=s.insert(y,T),function(C,V,v){return C.resumeToken.approximateByteSize()===0||V.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=gA?!0:v.addedDocuments.size+v.modifiedDocuments.size+v.removedDocuments.size>0}(g,T,p)&&c.push(n.li.updateTargetData(i,T))});let u=rr(),d=we();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&c.push(n.persistence.referenceDelegate.updateLimboDocument(i,p))}),c.push(wA(i,a,e.documentUpdates).next(p=>{u=p.Bs,d=p.Ls})),!r.isEqual(ue.min())){const p=n.li.getLastRemoteSnapshotVersion(i).next(y=>n.li.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(p)}return W.waitFor(c).next(()=>a.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,u,d)).next(()=>u)}).then(i=>(n.vs=s,i))}function wA(t,e,n){let r=we(),s=we();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let a=rr();return n.forEach((c,u)=>{const d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(ue.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):Q(yp,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)}),{Bs:a,Ls:s}})}function SA(t,e){const n=de(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=rp),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function EA(t,e){const n=de(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.li.getTargetData(r,e).next(i=>i?(s=i,W.resolve(s)):n.li.allocateTargetId(r).next(a=>(s=new kr(e,a,"TargetPurposeListen",r.currentSequenceNumber),n.li.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.vs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.vs=n.vs.insert(r.targetId,r),n.Fs.set(e,r.targetId)),r})}async function Uh(t,e,n){const r=de(t),s=r.vs.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,a=>r.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!Ui(a))throw a;Q(yp,`Failed to update sequence numbers for target ${e}: ${a}`)}r.vs=r.vs.remove(e),r.Fs.delete(s.target)}function $y(t,e,n){const r=de(t);let s=ue.min(),i=we();return r.persistence.runTransaction("Execute query","readwrite",a=>function(u,d,p){const y=de(u),g=y.Fs.get(p);return g!==void 0?W.resolve(y.vs.get(g)):y.li.getTargetData(d,p)}(r,a,Ln(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.li.getMatchingKeysForTargetId(a,c.targetId).next(u=>{i=u})}).next(()=>r.Cs.getDocumentsMatchingQuery(a,e,n?s:ue.min(),n?i:we())).next(c=>(TA(r,lC(e),c),{documents:c,ks:i})))}function TA(t,e,n){let r=t.Ms.get(e)||ue.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Ms.set(e,r)}class Hy{constructor(){this.activeTargetIds=pC()}Qs(e){this.activeTargetIds=this.activeTargetIds.add(e)}Gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class bA{constructor(){this.vo=new Hy,this.Fo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.vo.Qs(e),this.Fo[e]||"not-current"}updateQueryState(e,n,r){this.Fo[e]=n}removeLocalQueryTarget(e){this.vo.Gs(e)}isLocalQueryTarget(e){return this.vo.activeTargetIds.has(e)}clearQueryState(e){delete this.Fo[e]}getAllActiveQueryTargets(){return this.vo.activeTargetIds}isActiveQueryTarget(e){return this.vo.activeTargetIds.has(e)}start(){return this.vo=new Hy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class IA{Mo(e){}shutdown(){}}/**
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
 */const qy="ConnectivityMonitor";class Gy{constructor(){this.xo=()=>this.Oo(),this.No=()=>this.Bo(),this.Lo=[],this.ko()}Mo(e){this.Lo.push(e)}shutdown(){window.removeEventListener("online",this.xo),window.removeEventListener("offline",this.No)}ko(){window.addEventListener("online",this.xo),window.addEventListener("offline",this.No)}Oo(){Q(qy,"Network connectivity changed: AVAILABLE");for(const e of this.Lo)e(0)}Bo(){Q(qy,"Network connectivity changed: UNAVAILABLE");for(const e of this.Lo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let wl=null;function Bh(){return wl===null?wl=function(){return 268435456+Math.round(2147483648*Math.random())}():wl++,"0x"+wl.toString(16)}/**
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
 */const xd="RestConnection",kA={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class CA{get Ko(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.qo=n+"://"+e.host,this.Uo=`projects/${r}/databases/${s}`,this.$o=this.databaseId.database===bc?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Wo(e,n,r,s,i){const a=Bh(),c=this.Qo(e,n.toUriEncodedString());Q(xd,`Sending RPC '${e}' ${a}:`,c,r);const u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.$o};this.Go(u,s,i);const{host:d}=new URL(c),p=Oi(d);return this.zo(e,c,u,r,p).then(y=>(Q(xd,`Received RPC '${e}' ${a}: `,y),y),y=>{throw Ii(xd,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",r),y})}jo(e,n,r,s,i,a){return this.Wo(e,n,r,s,i)}Go(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Fi}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}Qo(e,n){const r=kA[e];let s=`${this.qo}/v1/${n}:${r}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}}/**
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
 */class AA{constructor(e){this.Ho=e.Ho,this.Jo=e.Jo}Zo(e){this.Xo=e}Yo(e){this.e_=e}t_(e){this.n_=e}onMessage(e){this.r_=e}close(){this.Jo()}send(e){this.Ho(e)}i_(){this.Xo()}s_(){this.e_()}o_(e){this.n_(e)}__(e){this.r_(e)}}/**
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
 */const wt="WebChannelConnection",mo=(t,e,n)=>{t.listen(e,r=>{try{n(r)}catch(s){setTimeout(()=>{throw s},0)}})};class pi extends CA{constructor(e){super(e),this.a_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static u_(){if(!pi.c_){const e=jx();mo(e,Px.STAT_EVENT,n=>{n.stat===Rh.PROXY?Q(wt,"STAT_EVENT: detected buffering proxy"):n.stat===Rh.NOPROXY&&Q(wt,"STAT_EVENT: detected no buffering proxy")}),pi.c_=!0}}zo(e,n,r,s,i){const a=Bh();return new Promise((c,u)=>{const d=new Ax;d.setWithCredentials(!0),d.listenOnce(Rx.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Ml.NO_ERROR:const y=d.getResponseJson();Q(wt,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case Ml.TIMEOUT:Q(wt,`RPC '${e}' ${a} timed out`),u(new ee($.DEADLINE_EXCEEDED,"Request time out"));break;case Ml.HTTP_ERROR:const g=d.getStatus();if(Q(wt,`RPC '${e}' ${a} failed with status:`,g,"response text:",d.getResponseText()),g>0){let T=d.getResponseJson();Array.isArray(T)&&(T=T[0]);const R=T==null?void 0:T.error;if(R&&R.status&&R.message){const C=function(v){const w=v.toLowerCase().replace(/_/g,"-");return Object.values($).indexOf(w)>=0?w:$.UNKNOWN}(R.status);u(new ee(C,R.message))}else u(new ee($.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new ee($.UNAVAILABLE,"Connection failed."));break;default:ie(9055,{l_:e,streamId:a,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{Q(wt,`RPC '${e}' ${a} completed.`)}});const p=JSON.stringify(s);Q(wt,`RPC '${e}' ${a} sending request:`,s),d.send(n,"POST",p,r,15)})}T_(e,n,r){const s=Bh(),i=[this.qo,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=this.createWebChannelTransport(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(c.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(c.useFetchStreams=!0),this.Go(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const d=i.join("");Q(wt,`Creating RPC '${e}' stream ${s}: ${d}`,c);const p=a.createWebChannel(d,c);this.I_(p);let y=!1,g=!1;const T=new AA({Ho:R=>{g?Q(wt,`Not sending because RPC '${e}' stream ${s} is closed:`,R):(y||(Q(wt,`Opening RPC '${e}' stream ${s} transport.`),p.open(),y=!0),Q(wt,`RPC '${e}' stream ${s} sending:`,R),p.send(R))},Jo:()=>p.close()});return mo(p,Eo.EventType.OPEN,()=>{g||(Q(wt,`RPC '${e}' stream ${s} transport opened.`),T.i_())}),mo(p,Eo.EventType.CLOSE,()=>{g||(g=!0,Q(wt,`RPC '${e}' stream ${s} transport closed`),T.o_(),this.E_(p))}),mo(p,Eo.EventType.ERROR,R=>{g||(g=!0,Ii(wt,`RPC '${e}' stream ${s} transport errored. Name:`,R.name,"Message:",R.message),T.o_(new ee($.UNAVAILABLE,"The operation could not be completed")))}),mo(p,Eo.EventType.MESSAGE,R=>{var C;if(!g){const V=R.data[0];be(!!V,16349);const v=V,w=(v==null?void 0:v.error)||((C=v[0])==null?void 0:C.error);if(w){Q(wt,`RPC '${e}' stream ${s} received error:`,w);const E=w.status;let N=function(x){const m=Xe[x];if(m!==void 0)return d_(m)}(E),M=w.message;N===void 0&&(N=$.INTERNAL,M="Unknown error status: "+E+" with message "+w.message),g=!0,T.o_(new ee(N,M)),p.close()}else Q(wt,`RPC '${e}' stream ${s} received:`,V),T.__(V)}}),pi.u_(),setTimeout(()=>{T.s_()},0),T}terminate(){this.a_.forEach(e=>e.close()),this.a_=[]}I_(e){this.a_.push(e)}E_(e){this.a_=this.a_.filter(n=>n===e)}Go(e,n,r){super.Go(e,n,r),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return Nx()}}/**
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
 */function RA(t){return new pi(t)}function _d(){return typeof document<"u"?document:null}/**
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
 */function gu(t){return new DC(t,!0)}/**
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
 */pi.c_=!1;class I_{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Ci=e,this.timerId=n,this.R_=r,this.A_=s,this.V_=i,this.d_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.d_=0}g_(){this.d_=this.V_}p_(e){this.cancel();const n=Math.floor(this.d_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&Q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.d_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Ci.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.d_*=this.A_,this.d_<this.R_&&(this.d_=this.R_),this.d_>this.V_&&(this.d_=this.V_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.d_}}/**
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
 */const Ky="PersistentStream";class k_{constructor(e,n,r,s,i,a,c,u){this.Ci=e,this.b_=r,this.S_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new I_(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Ci.enqueueAfterDelay(this.b_,6e4,()=>this.k_()))}K_(e){this.q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===$.RESOURCE_EXHAUSTED?(nr(n.toString()),nr("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===$.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.W_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.t_(n)}W_(){}auth(){this.state=1;const e=this.Q_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new ee($.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.Q_(this.D_);this.stream=this.j_(e,n),this.stream.Zo(()=>{r(()=>this.listener.Zo())}),this.stream.Yo(()=>{r(()=>(this.state=2,this.v_=this.Ci.enqueueAfterDelay(this.S_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.Yo()))}),this.stream.t_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.H_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return Q(Ky,`close with error: ${e}`),this.stream=null,this.close(4,e)}Q_(e){return n=>{this.Ci.enqueueAndForget(()=>this.D_===e?n():(Q(Ky,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class PA extends k_{constructor(e,n,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,a),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}H_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=LC(this.serializer,e),r=function(i){if(!("targetChange"in i))return ue.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?ue.min():a.readTime?Mn(a.readTime):ue.min()}(e);return this.listener.J_(n,r)}Z_(e){const n={};n.database=zh(this.serializer),n.addTarget=function(i,a){let c;const u=a.target;if(c=Vh(u)?{documents:zC(i,u)}:{query:UC(i,u).ft},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=p_(i,a.resumeToken);const d=Lh(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(ue.min())>0){c.readTime=Pc(i,a.snapshotVersion.toTimestamp());const d=Lh(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=WC(this.serializer,e);r&&(n.labels=r),this.K_(n)}X_(e){const n={};n.database=zh(this.serializer),n.removeTarget=e,this.K_(n)}}class jA extends k_{constructor(e,n,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,a),this.serializer=i}get Y_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}W_(){this.Y_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}H_(e){return be(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,be(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){be(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=FC(e.writeResults,e.commitTime),r=Mn(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=zh(this.serializer),this.K_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>MC(this.serializer,r))};this.K_(n)}}/**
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
 */class NA{}class DA extends NA{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new ee($.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Wo(e,Mh(n,r),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new ee($.UNKNOWN,i.toString())})}jo(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.jo(e,Mh(n,r),s,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new ee($.UNKNOWN,a.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}function VA(t,e,n,r){return new DA(t,e,n,r)}class OA{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(nr(n),this.aa=!1):Q("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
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
 */const Ps="RemoteStore";class LA{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.Ra=[],this.Aa=i,this.Aa.Mo(a=>{r.enqueueAndForget(async()=>{Vs(this)&&(Q(Ps,"Restarting streams for network reachability change."),await async function(u){const d=de(u);d.Ea.add(4),await Va(d),d.Va.set("Unknown"),d.Ea.delete(4),await yu(d)}(this))})}),this.Va=new OA(r,s)}}async function yu(t){if(Vs(t))for(const e of t.Ra)await e(!0)}async function Va(t){for(const e of t.Ra)await e(!1)}function C_(t,e){const n=de(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),wp(n)?_p(n):Bi(n).O_()&&xp(n,e))}function vp(t,e){const n=de(t),r=Bi(n);n.Ia.delete(e),r.O_()&&A_(n,e),n.Ia.size===0&&(r.O_()?r.L_():Vs(n)&&n.Va.set("Unknown"))}function xp(t,e){if(t.da.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Bi(t).Z_(e)}function A_(t,e){t.da.$e(e),Bi(t).X_(e)}function _p(t){t.da=new RC({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Bi(t).start(),t.Va.ua()}function wp(t){return Vs(t)&&!Bi(t).x_()&&t.Ia.size>0}function Vs(t){return de(t).Ea.size===0}function R_(t){t.da=void 0}async function MA(t){t.Va.set("Online")}async function FA(t){t.Ia.forEach((e,n)=>{xp(t,e)})}async function zA(t,e){R_(t),wp(t)?(t.Va.ha(e),_p(t)):t.Va.set("Unknown")}async function UA(t,e,n){if(t.Va.set("Online"),e instanceof f_&&e.state===2&&e.cause)try{await async function(s,i){const a=i.cause;for(const c of i.targetIds)s.Ia.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.Ia.delete(c),s.da.removeTarget(c))}(t,e)}catch(r){Q(Ps,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Nc(t,r)}else if(e instanceof Bl?t.da.Xe(e):e instanceof h_?t.da.st(e):t.da.tt(e),!n.isEqual(ue.min()))try{const r=await b_(t.localStore);n.compareTo(r)>=0&&await function(i,a){const c=i.da.Tt(a);return c.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=i.Ia.get(d);p&&i.Ia.set(d,p.withResumeToken(u.resumeToken,a))}}),c.targetMismatches.forEach((u,d)=>{const p=i.Ia.get(u);if(!p)return;i.Ia.set(u,p.withResumeToken(vt.EMPTY_BYTE_STRING,p.snapshotVersion)),A_(i,u);const y=new kr(p.target,u,d,p.sequenceNumber);xp(i,y)}),i.remoteSyncer.applyRemoteEvent(c)}(t,n)}catch(r){Q(Ps,"Failed to raise snapshot:",r),await Nc(t,r)}}async function Nc(t,e,n){if(!Ui(e))throw e;t.Ea.add(1),await Va(t),t.Va.set("Offline"),n||(n=()=>b_(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{Q(Ps,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await yu(t)})}function P_(t,e){return e().catch(n=>Nc(t,n,e))}async function vu(t){const e=de(t),n=Yr(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:rp;for(;BA(e);)try{const s=await SA(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,WA(e,s)}catch(s){await Nc(e,s)}j_(e)&&N_(e)}function BA(t){return Vs(t)&&t.Ta.length<10}function WA(t,e){t.Ta.push(e);const n=Yr(t);n.O_()&&n.Y_&&n.ea(e.mutations)}function j_(t){return Vs(t)&&!Yr(t).x_()&&t.Ta.length>0}function N_(t){Yr(t).start()}async function $A(t){Yr(t).ra()}async function HA(t){const e=Yr(t);for(const n of t.Ta)e.ea(n.mutations)}async function qA(t,e,n){const r=t.Ta.shift(),s=dp.from(r,e,n);await P_(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await vu(t)}async function GA(t,e){e&&Yr(t).Y_&&await async function(r,s){if(function(a){return kC(a)&&a!==$.ABORTED}(s.code)){const i=r.Ta.shift();Yr(r).B_(),await P_(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await vu(r)}}(t,e),j_(t)&&N_(t)}async function Yy(t,e){const n=de(t);n.asyncQueue.verifyOperationInProgress(),Q(Ps,"RemoteStore received new credentials");const r=Vs(n);n.Ea.add(3),await Va(n),r&&n.Va.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await yu(n)}async function KA(t,e){const n=de(t);e?(n.Ea.delete(2),await yu(n)):e||(n.Ea.add(2),await Va(n),n.Va.set("Unknown"))}function Bi(t){return t.ma||(t.ma=function(n,r,s){const i=de(n);return i.sa(),new PA(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Zo:MA.bind(null,t),Yo:FA.bind(null,t),t_:zA.bind(null,t),J_:UA.bind(null,t)}),t.Ra.push(async e=>{e?(t.ma.B_(),wp(t)?_p(t):t.Va.set("Unknown")):(await t.ma.stop(),R_(t))})),t.ma}function Yr(t){return t.fa||(t.fa=function(n,r,s){const i=de(n);return i.sa(),new jA(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Zo:()=>Promise.resolve(),Yo:$A.bind(null,t),t_:GA.bind(null,t),ta:HA.bind(null,t),na:qA.bind(null,t)}),t.Ra.push(async e=>{e?(t.fa.B_(),await vu(t)):(await t.fa.stop(),t.Ta.length>0&&(Q(Ps,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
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
 */class Sp{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new zr,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const a=Date.now()+r,c=new Sp(e,n,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new ee($.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Ep(t,e){if(nr("AsyncQueue",`${e}: ${t}`),Ui(t))return new ee($.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class mi{static emptySet(e){return new mi(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ne.comparator(n.key,r.key):(n,r)=>ne.comparator(n.key,r.key),this.keyedMap=To(),this.sortedSet=new He(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof mi)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new mi;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class Qy{constructor(){this.ga=new He(ne.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ie(63341,{Vt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class ji{constructor(e,n,r,s,i,a,c,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const a=[];return n.forEach(c=>{a.push({type:0,doc:c})}),new ji(e,n,mi.emptySet(n),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&du(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class YA{constructor(){this.wa=void 0,this.ba=[]}Sa(){return this.ba.some(e=>e.Da())}}class QA{constructor(){this.queries=Xy(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=de(n),i=s.queries;s.queries=Xy(),i.forEach((a,c)=>{for(const u of c.ba)u.onError(r)})})(this,new ee($.ABORTED,"Firestore shutting down"))}}function Xy(){return new Ds(t=>Zx(t),du)}async function XA(t,e){const n=de(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.Sa()&&e.Da()&&(r=2):(i=new YA,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(a){const c=Ep(a,`Initialization of query '${Bs(e.query)}' failed`);return void e.onError(c)}n.queries.set(s,i),i.ba.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&Tp(n)}async function JA(t,e){const n=de(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const a=i.ba.indexOf(e);a>=0&&(i.ba.splice(a,1),i.ba.length===0?s=e.Da()?0:1:!i.Sa()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function ZA(t,e){const n=de(t);let r=!1;for(const s of e){const i=s.query,a=n.queries.get(i);if(a){for(const c of a.ba)c.Fa(s)&&(r=!0);a.wa=s}}r&&Tp(n)}function eR(t,e,n){const r=de(t),s=r.queries.get(e);if(s)for(const i of s.ba)i.onError(n);r.queries.delete(e)}function Tp(t){t.Ca.forEach(e=>{e.next()})}var Wh,Jy;(Jy=Wh||(Wh={})).Ma="default",Jy.Cache="cache";class tR{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ji(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.Ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=ji.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Wh.Cache}}/**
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
 */class D_{constructor(e){this.key=e}}class V_{constructor(e){this.key=e}}class nR{constructor(e,n){this.query=e,this.Za=n,this.Xa=null,this.hasCachedResults=!1,this.current=!1,this.Ya=we(),this.mutatedKeys=we(),this.eu=e_(e),this.tu=new mi(this.eu)}get nu(){return this.Za}ru(e,n){const r=n?n.iu:new Qy,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,a=s,c=!1;const u=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((p,y)=>{const g=s.get(p),T=hu(this.query,y)?y:null,R=!!g&&this.mutatedKeys.has(g.key),C=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let V=!1;g&&T?g.data.isEqual(T.data)?R!==C&&(r.track({type:3,doc:T}),V=!0):this.su(g,T)||(r.track({type:2,doc:T}),V=!0,(u&&this.eu(T,u)>0||d&&this.eu(T,d)<0)&&(c=!0)):!g&&T?(r.track({type:0,doc:T}),V=!0):g&&!T&&(r.track({type:1,doc:g}),V=!0,(u||d)&&(c=!0)),V&&(T?(a=a.add(T),i=C?i.add(p):i.delete(p)):(a=a.delete(p),i=i.delete(p)))}),this.query.limit!==null)for(;a.size>this.query.limit;){const p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),r.track({type:1,doc:p})}return{tu:a,iu:r,Ss:c,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const a=e.iu.ya();a.sort((p,y)=>function(T,R){const C=V=>{switch(V){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ie(20277,{Vt:V})}};return C(T)-C(R)}(p.type,y.type)||this.eu(p.doc,y.doc)),this.ou(r),s=s??!1;const c=n&&!s?this._u():[],u=this.Ya.size===0&&this.current&&!s?1:0,d=u!==this.Xa;return this.Xa=u,a.length!==0||d?{snapshot:new ji(this.query,e.tu,i,a,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:c}:{au:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Qy,mutatedKeys:this.mutatedKeys,Ss:!1},!1)):{au:[]}}uu(e){return!this.Za.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Za=this.Za.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Za=this.Za.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Ya;this.Ya=we(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Ya=this.Ya.add(r.key))});const n=[];return e.forEach(r=>{this.Ya.has(r)||n.push(new V_(r))}),this.Ya.forEach(r=>{e.has(r)||n.push(new D_(r))}),n}cu(e){this.Za=e.ks,this.Ya=we();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return ji.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Xa===0,this.hasCachedResults)}}const bp="SyncEngine";class rR{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class sR{constructor(e){this.key=e,this.hu=!1}}class iR{constructor(e,n,r,s,i,a){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Pu={},this.Tu=new Ds(c=>Zx(c),du),this.Iu=new Map,this.Eu=new Set,this.Ru=new He(ne.comparator),this.Au=new Map,this.Vu=new pp,this.du={},this.mu=new Map,this.fu=Pi.ar(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function oR(t,e,n=!0){const r=U_(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await O_(r,e,n,!0),s}async function aR(t,e){const n=U_(t);await O_(n,e,!0,!1)}async function O_(t,e,n,r){const s=await EA(t.localStore,Ln(e)),i=s.targetId,a=t.sharedClientState.addLocalQueryTarget(i,n);let c;return r&&(c=await lR(t,e,i,a==="current",s.resumeToken)),t.isPrimaryClient&&n&&C_(t.remoteStore,s),c}async function lR(t,e,n,r,s){t.pu=(y,g,T)=>async function(C,V,v,w){let E=V.view.ru(v);E.Ss&&(E=await $y(C.localStore,V.query,!1).then(({documents:x})=>V.view.ru(x,E)));const N=w&&w.targetChanges.get(V.targetId),M=w&&w.targetMismatches.get(V.targetId)!=null,j=V.view.applyChanges(E,C.isPrimaryClient,N,M);return e0(C,V.targetId,j.au),j.snapshot}(t,y,g,T);const i=await $y(t.localStore,e,!0),a=new nR(e,i.ks),c=a.ru(i.documents),u=Da.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=a.applyChanges(c,t.isPrimaryClient,u);e0(t,n,d.au);const p=new rR(e,n,a);return t.Tu.set(e,p),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function cR(t,e,n){const r=de(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(a=>!du(a,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Uh(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&vp(r.remoteStore,s.targetId),$h(r,s.targetId)}).catch(zi)):($h(r,s.targetId),await Uh(r.localStore,s.targetId,!0))}async function uR(t,e){const n=de(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),vp(n.remoteStore,r.targetId))}async function dR(t,e,n){const r=vR(t);try{const s=await function(a,c){const u=de(a),d=Oe.now(),p=c.reduce((T,R)=>T.add(R.key),we());let y,g;return u.persistence.runTransaction("Locally write mutations","readwrite",T=>{let R=rr(),C=we();return u.xs.getEntries(T,p).next(V=>{R=V,R.forEach((v,w)=>{w.isValidDocument()||(C=C.add(v))})}).next(()=>u.localDocuments.getOverlayedDocuments(T,R)).next(V=>{y=V;const v=[];for(const w of c){const E=SC(w,y.get(w.key).overlayedDocument);E!=null&&v.push(new ns(w.key,E,qx(E.value.mapValue),wn.exists(!0)))}return u.mutationQueue.addMutationBatch(T,d,v,c)}).next(V=>{g=V;const v=V.applyToLocalDocumentSet(y,C);return u.documentOverlayCache.saveOverlays(T,V.batchId,v)})}).then(()=>({batchId:g.batchId,changes:n_(y)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(a,c,u){let d=a.du[a.currentUser.toKey()];d||(d=new He(_e)),d=d.insert(c,u),a.du[a.currentUser.toKey()]=d}(r,s.batchId,n),await Oa(r,s.changes),await vu(r.remoteStore)}catch(s){const i=Ep(s,"Failed to persist write");n.reject(i)}}async function L_(t,e){const n=de(t);try{const r=await _A(n.localStore,e);e.targetChanges.forEach((s,i)=>{const a=n.Au.get(i);a&&(be(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.hu=!0:s.modifiedDocuments.size>0?be(a.hu,14607):s.removedDocuments.size>0&&(be(a.hu,42227),a.hu=!1))}),await Oa(n,r,e)}catch(r){await zi(r)}}function Zy(t,e,n){const r=de(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,a)=>{const c=a.view.va(e);c.snapshot&&s.push(c.snapshot)}),function(a,c){const u=de(a);u.onlineState=c;let d=!1;u.queries.forEach((p,y)=>{for(const g of y.ba)g.va(c)&&(d=!0)}),d&&Tp(u)}(r.eventManager,e),s.length&&r.Pu.J_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function hR(t,e,n){const r=de(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let a=new He(ne.comparator);a=a.insert(i,Tt.newNoDocument(i,ue.min()));const c=we().add(i),u=new mu(ue.min(),new Map,new He(_e),a,c);await L_(r,u),r.Ru=r.Ru.remove(i),r.Au.delete(e),Ip(r)}else await Uh(r.localStore,e,!1).then(()=>$h(r,e,n)).catch(zi)}async function fR(t,e){const n=de(t),r=e.batch.batchId;try{const s=await xA(n.localStore,e);F_(n,r,null),M_(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Oa(n,s)}catch(s){await zi(s)}}async function pR(t,e,n){const r=de(t);try{const s=await function(a,c){const u=de(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return u.mutationQueue.lookupMutationBatch(d,c).next(y=>(be(y!==null,37113),p=y.keys(),u.mutationQueue.removeMutationBatch(d,y))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,c)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>u.localDocuments.getDocuments(d,p))})}(r.localStore,e);F_(r,e,n),M_(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Oa(r,s)}catch(s){await zi(s)}}function M_(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function F_(t,e,n){const r=de(t);let s=r.du[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.du[r.currentUser.toKey()]=s}}function $h(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Vu.Gr(e).forEach(r=>{t.Vu.containsKey(r)||z_(t,r)})}function z_(t,e){t.Eu.delete(e.path.canonicalString());const n=t.Ru.get(e);n!==null&&(vp(t.remoteStore,n),t.Ru=t.Ru.remove(e),t.Au.delete(n),Ip(t))}function e0(t,e,n){for(const r of n)r instanceof D_?(t.Vu.addReference(r.key,e),mR(t,r)):r instanceof V_?(Q(bp,"Document no longer in limbo: "+r.key),t.Vu.removeReference(r.key,e),t.Vu.containsKey(r.key)||z_(t,r.key)):ie(19791,{wu:r})}function mR(t,e){const n=e.key,r=n.path.canonicalString();t.Ru.get(n)||t.Eu.has(r)||(Q(bp,"New document in limbo: "+n),t.Eu.add(r),Ip(t))}function Ip(t){for(;t.Eu.size>0&&t.Ru.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ne(Be.fromString(e)),r=t.fu.next();t.Au.set(r,new sR(n)),t.Ru=t.Ru.insert(n,r),C_(t.remoteStore,new kr(Ln(lp(n.path)),r,"TargetPurposeLimboResolution",au.ce))}}async function Oa(t,e,n){const r=de(t),s=[],i=[],a=[];r.Tu.isEmpty()||(r.Tu.forEach((c,u)=>{a.push(r.pu(u,e,n).then(d=>{var p;if((d||n)&&r.isPrimaryClient){const y=d?!d.fromCache:(p=n==null?void 0:n.targetChanges.get(u.targetId))==null?void 0:p.current;r.sharedClientState.updateQueryState(u.targetId,y?"current":"not-current")}if(d){s.push(d);const y=gp.Es(u.targetId,d);i.push(y)}}))}),await Promise.all(a),r.Pu.J_(s),await async function(u,d){const p=de(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",y=>W.forEach(d,g=>W.forEach(g.Ts,T=>p.persistence.referenceDelegate.addReference(y,g.targetId,T)).next(()=>W.forEach(g.Is,T=>p.persistence.referenceDelegate.removeReference(y,g.targetId,T)))))}catch(y){if(!Ui(y))throw y;Q(yp,"Failed to update sequence numbers: "+y)}for(const y of d){const g=y.targetId;if(!y.fromCache){const T=p.vs.get(g),R=T.snapshotVersion,C=T.withLastLimboFreeSnapshotVersion(R);p.vs=p.vs.insert(g,C)}}}(r.localStore,i))}async function gR(t,e){const n=de(t);if(!n.currentUser.isEqual(e)){Q(bp,"User change. New user:",e.toKey());const r=await T_(n.localStore,e);n.currentUser=e,function(i,a){i.mu.forEach(c=>{c.forEach(u=>{u.reject(new ee($.CANCELLED,a))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Oa(n,r.Ns)}}function yR(t,e){const n=de(t),r=n.Au.get(e);if(r&&r.hu)return we().add(r.key);{let s=we();const i=n.Iu.get(e);if(!i)return s;for(const a of i){const c=n.Tu.get(a);s=s.unionWith(c.view.nu)}return s}}function U_(t){const e=de(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=L_.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=yR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=hR.bind(null,e),e.Pu.J_=ZA.bind(null,e.eventManager),e.Pu.yu=eR.bind(null,e.eventManager),e}function vR(t){const e=de(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=fR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=pR.bind(null,e),e}class Dc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=gu(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return vA(this.persistence,new mA,e.initialUser,this.serializer)}Cu(e){return new E_(mp.Vi,this.serializer)}Du(e){return new bA}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Dc.provider={build:()=>new Dc};class xR extends Dc{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){be(this.persistence.referenceDelegate instanceof jc,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new eA(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Lt.withCacheSize(this.cacheSizeBytes):Lt.DEFAULT;return new E_(r=>jc.Vi(r,n),this.serializer)}}class Hh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Zy(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=gR.bind(null,this.syncEngine),await KA(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new QA}()}createDatastore(e){const n=gu(e.databaseInfo.databaseId),r=RA(e.databaseInfo);return VA(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,a,c){return new LA(r,s,i,a,c)}(this.localStore,this.datastore,e.asyncQueue,n=>Zy(this.syncEngine,n,0),function(){return Gy.v()?new Gy:new IA}())}createSyncEngine(e,n){return function(s,i,a,c,u,d,p){const y=new iR(s,i,a,c,u,d);return p&&(y.gu=!0),y}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=de(s);Q(Ps,"RemoteStore shutting down."),i.Ea.add(5),await Va(i),i.Aa.shutdown(),i.Va.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}Hh.provider={build:()=>new Hh};/**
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
 */class _R{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):nr("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */const Qr="FirestoreClient";class wR{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this._databaseInfo=s,this.user=St.UNAUTHENTICATED,this.clientId=tp.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async a=>{Q(Qr,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(Q(Qr,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new zr;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Ep(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function wd(t,e){t.asyncQueue.verifyOperationInProgress(),Q(Qr,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await T_(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function t0(t,e){t.asyncQueue.verifyOperationInProgress();const n=await SR(t);Q(Qr,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>Yy(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>Yy(e.remoteStore,s)),t._onlineComponents=e}async function SR(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){Q(Qr,"Using user provided OfflineComponentProvider");try{await wd(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===$.FAILED_PRECONDITION||s.code===$.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;Ii("Error using user provided cache. Falling back to memory cache: "+n),await wd(t,new Dc)}}else Q(Qr,"Using default OfflineComponentProvider"),await wd(t,new xR(void 0));return t._offlineComponents}async function B_(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(Q(Qr,"Using user provided OnlineComponentProvider"),await t0(t,t._uninitializedComponentsProvider._online)):(Q(Qr,"Using default OnlineComponentProvider"),await t0(t,new Hh))),t._onlineComponents}function ER(t){return B_(t).then(e=>e.syncEngine)}async function TR(t){const e=await B_(t),n=e.eventManager;return n.onListen=oR.bind(null,e.syncEngine),n.onUnlisten=cR.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=aR.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=uR.bind(null,e.syncEngine),n}function bR(t,e,n={}){const r=new zr;return t.asyncQueue.enqueueAndForget(async()=>function(i,a,c,u,d){const p=new _R({next:g=>{p.Nu(),a.enqueueAndForget(()=>JA(i,y));const T=g.docs.has(c);!T&&g.fromCache?d.reject(new ee($.UNAVAILABLE,"Failed to get document because the client is offline.")):T&&g.fromCache&&u&&u.source==="server"?d.reject(new ee($.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(g)},error:g=>d.reject(g)}),y=new tR(lp(c.path),p,{includeMetadataChanges:!0,Ka:!0});return XA(i,y)}(await TR(t),t.asyncQueue,e,n,r)),r.promise}function IR(t,e){const n=new zr;return t.asyncQueue.enqueueAndForget(async()=>dR(await ER(t),e,n)),n.promise}/**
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
 */function W_(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */const kR="ComponentProvider",n0=new Map;function CR(t,e,n,r,s){return new Wk(t,e,n,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,W_(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,r)}/**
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
 */const $_="firestore.googleapis.com",r0=!0;class s0{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new ee($.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=$_,this.ssl=r0}else this.host=e.host,this.ssl=e.ssl??r0;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=S_;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<JC)throw new ee($.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}jk("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=W_(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new ee($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new ee($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new ee($.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class kp{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new s0({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new ee($.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new ee($.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new s0(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new wk;switch(r.type){case"firstParty":return new bk(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new ee($.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=n0.get(n);r&&(Q(kR,"Removing Datastore"),n0.delete(n),r.terminate())}(this),Promise.resolve()}}function AR(t,e,n,r={}){var d;t=$r(t,kp);const s=Oi(e),i=t._getSettings(),a={...i,emulatorOptions:t._getEmulatorOptions()},c=`${e}:${n}`;s&&(M1(`https://${c}`),F1("Firestore",!0)),i.host!==$_&&i.host!==c&&Ii("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const u={...i,host:c,ssl:s,emulatorOptions:r};if(!Wr(u,a)&&(t._setSettings(u),r.mockUserToken)){let p,y;if(typeof r.mockUserToken=="string")p=r.mockUserToken,y=St.MOCK_USER;else{p=RE(r.mockUserToken,(d=t._app)==null?void 0:d.options.projectId);const g=r.mockUserToken.sub||r.mockUserToken.user_id;if(!g)throw new ee($.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");y=new St(g)}t._authCredentials=new Sk(new Vx(p,y))}}/**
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
 */class Cp{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Cp(this.firestore,e,this._query)}}class it{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new xa(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new it(this.firestore,e,this._key)}toJSON(){return{type:it._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(ja(n,it._jsonSchema))return new it(e,r||null,new ne(Be.fromString(n.referencePath)))}}it._jsonSchemaVersion="firestore/documentReference/1.0",it._jsonSchema={type:Ze("string",it._jsonSchemaVersion),referencePath:Ze("string")};class xa extends Cp{constructor(e,n,r){super(e,n,lp(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new it(this.firestore,null,new ne(e))}withConverter(e){return new xa(this.firestore,e,this._path)}}function $t(t,e,...n){if(t=Nt(t),arguments.length===1&&(e=tp.newId()),Pk("doc","path",e),t instanceof kp){const r=Be.fromString(e,...n);return vy(r),new it(t,null,new ne(r))}{if(!(t instanceof it||t instanceof xa))throw new ee($.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Be.fromString(e,...n));return vy(r),new it(t.firestore,t instanceof xa?t.converter:null,new ne(r))}}/**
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
 */const i0="AsyncQueue";class o0{constructor(e=Promise.resolve()){this.Yu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new I_(this,"async_queue_retry"),this._c=()=>{const r=_d();r&&Q(i0,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=_d();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=_d();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new zr;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Yu.push(e),this.lc()))}async lc(){if(this.Yu.length!==0){try{await this.Yu[0](),this.Yu.shift(),this.M_.reset()}catch(e){if(!Ui(e))throw e;Q(i0,"Operation failed with retryable error: "+e)}this.Yu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,nr("INTERNAL UNHANDLED ERROR: ",a0(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Sp.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ie(47125,{Pc:a0(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}Rc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function a0(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}class La extends kp{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new o0,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new o0(e),this._firestoreClient=void 0,await e}}}function RR(t,e){const n=typeof t=="object"?t:W1(),r=typeof t=="string"?t:bc,s=Hf(n,"firestore").getImmediate({identifier:r});if(!s._initialized){const i=CE("firestore");i&&AR(s,...i)}return s}function H_(t){if(t._terminated)throw new ee($.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||PR(t),t._firestoreClient}function PR(t){var r,s,i,a;const e=t._freezeSettings(),n=CR(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,(s=t._app)==null?void 0:s.options.apiKey,e);t._componentsProvider||(i=e.localCache)!=null&&i._offlineComponentProvider&&((a=e.localCache)!=null&&a._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new wR(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(u){const d=u==null?void 0:u._online.build();return{_offline:u==null?void 0:u._offline.build(d),_online:d}}(t._componentsProvider))}/**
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
 */class on{constructor(e){this._byteString=e}static fromBase64String(e){try{return new on(vt.fromBase64String(e))}catch(n){throw new ee($.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new on(vt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:on._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ja(e,on._jsonSchema))return on.fromBase64String(e.bytes)}}on._jsonSchemaVersion="firestore/bytes/1.0",on._jsonSchema={type:Ze("string",on._jsonSchemaVersion),bytes:Ze("string")};/**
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
 */class Ap{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new ee($.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new mt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class xu{constructor(e){this._methodName=e}}/**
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
 */class Fn{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new ee($.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new ee($.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return _e(this._lat,e._lat)||_e(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Fn._jsonSchemaVersion}}static fromJSON(e){if(ja(e,Fn._jsonSchema))return new Fn(e.latitude,e.longitude)}}Fn._jsonSchemaVersion="firestore/geoPoint/1.0",Fn._jsonSchema={type:Ze("string",Fn._jsonSchemaVersion),latitude:Ze("number"),longitude:Ze("number")};/**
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
 */class Sn{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Sn._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ja(e,Sn._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Sn(e.vectorValues);throw new ee($.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Sn._jsonSchemaVersion="firestore/vectorValue/1.0",Sn._jsonSchema={type:Ze("string",Sn._jsonSchemaVersion),vectorValues:Ze("object")};/**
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
 */const jR=/^__.*__$/;class NR{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new ns(e,this.data,this.fieldMask,n,this.fieldTransforms):new Na(e,this.data,n,this.fieldTransforms)}}class q_{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new ns(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function G_(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ie(40011,{dataSource:t})}}class _u{constructor(e,n,r,s,i,a){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new _u({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePathSegment(e),r}childContextForFieldPath(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.contextWith({path:n,arrayElement:!1});return r.validatePath(),r}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return Vc(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(G_(this.dataSource)&&jR.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class DR{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||gu(e)}createContext(e,n,r,s=!1){return new _u({dataSource:e,methodName:n,targetDoc:r,path:mt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function K_(t){const e=t._freezeSettings(),n=gu(t._databaseId);return new DR(t._databaseId,!!e.ignoreUndefinedProperties,n)}function VR(t,e,n,r,s,i={}){const a=t.createContext(i.merge||i.mergeFields?2:0,e,n,s);Pp("Data must be an object, but it was:",a,r);const c=Y_(r,a);let u,d;if(i.merge)u=new Qt(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const p=[];for(const y of i.mergeFields){const g=_a(e,y,n);if(!a.contains(g))throw new ee($.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);J_(p,g)||p.push(g)}u=new Qt(p),d=a.fieldTransforms.filter(y=>u.covers(y.field))}else u=null,d=a.fieldTransforms;return new NR(new Ft(c),u,d)}class wu extends xu{_toFieldTransform(e){if(e.dataSource!==2)throw e.dataSource===1?e.createError(`${this._methodName}() can only appear at the top level of your update data`):e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof wu}}function OR(t,e,n){return new _u({dataSource:3,targetDoc:e.settings.targetDoc,methodName:t._methodName,arrayElement:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class Rp extends xu{constructor(e,n){super(e),this.Ac=n}_toFieldTransform(e){const n=OR(this,e,!0),r=this.Ac.map(i=>Ma(i,n)),s=new Ri(r);return new vC(e.path,s)}isEqual(e){return e instanceof Rp&&Wr(this.Ac,e.Ac)}}function LR(t,e,n,r){const s=t.createContext(1,e,n);Pp("Data must be an object, but it was:",s,r);const i=[],a=Ft.empty();ts(r,(u,d)=>{const p=X_(e,u,n);d=Nt(d);const y=s.childContextForFieldPath(p);if(d instanceof wu)i.push(p);else{const g=Ma(d,y);g!=null&&(i.push(p),a.set(p,g))}});const c=new Qt(i);return new q_(a,c,s.fieldTransforms)}function MR(t,e,n,r,s,i){const a=t.createContext(1,e,n),c=[_a(e,r,n)],u=[s];if(i.length%2!=0)throw new ee($.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let g=0;g<i.length;g+=2)c.push(_a(e,i[g])),u.push(i[g+1]);const d=[],p=Ft.empty();for(let g=c.length-1;g>=0;--g)if(!J_(d,c[g])){const T=c[g];let R=u[g];R=Nt(R);const C=a.childContextForFieldPath(T);if(R instanceof wu)d.push(T);else{const V=Ma(R,C);V!=null&&(d.push(T),p.set(T,V))}}const y=new Qt(d);return new q_(p,y,a.fieldTransforms)}function Ma(t,e){if(Q_(t=Nt(t)))return Pp("Unsupported field value:",e,t),Y_(t,e);if(t instanceof xu)return function(r,s){if(!G_(s.dataSource))throw s.createError(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.createError(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return function(r,s){const i=[];let a=0;for(const c of r){let u=Ma(c,s.childContextForArray(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=Nt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return mC(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Oe.fromDate(r);return{timestampValue:Pc(s.serializer,i)}}if(r instanceof Oe){const i=new Oe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Pc(s.serializer,i)}}if(r instanceof Fn)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof on)return{bytesValue:p_(s.serializer,r._byteString)};if(r instanceof it){const i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.createError(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:fp(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Sn)return function(a,c){const u=a instanceof Sn?a.toArray():a;return{mapValue:{fields:{[$x]:{stringValue:Hx},[Ic]:{arrayValue:{values:u.map(p=>{if(typeof p!="number")throw c.createError("VectorValues must only contain numeric values.");return cp(c.serializer,p)})}}}}}}(r,s);if(w_(r))return r._toProto(s.serializer);throw s.createError(`Unsupported field value: ${np(r)}`)}(t,e)}function Y_(t,e){const n={};return Mx(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ts(t,(r,s)=>{const i=Ma(s,e.childContextForField(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function Q_(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Oe||t instanceof Fn||t instanceof on||t instanceof it||t instanceof xu||t instanceof Sn||w_(t))}function Pp(t,e,n){if(!Q_(n)||!Ox(n)){const r=np(n);throw r==="an object"?e.createError(t+" a custom object"):e.createError(t+" "+r)}}function _a(t,e,n){if((e=Nt(e))instanceof Ap)return e._internalPath;if(typeof e=="string")return X_(t,e);throw Vc("Field path arguments must be of type string or ",t,!1,void 0,n)}const FR=new RegExp("[~\\*/\\[\\]]");function X_(t,e,n){if(e.search(FR)>=0)throw Vc(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Ap(...e.split("."))._internalPath}catch{throw Vc(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Vc(t,e,n,r,s){const i=r&&!r.isEmpty(),a=s!==void 0;let c=`Function ${e}() called with invalid data`;n&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${r}`),a&&(u+=` in document ${s}`),u+=")"),new ee($.INVALID_ARGUMENT,c+t+u)}function J_(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class zR{convertValue(e,n="none"){switch(Kr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ke(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(Gr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ie(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return ts(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Ic].arrayValue)==null?void 0:s.values)==null?void 0:i.map(a=>Ke(a.doubleValue));return new Sn(n)}convertGeoPoint(e){return new Fn(Ke(e.latitude),Ke(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=cu(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(ma(e));default:return null}}convertTimestamp(e){const n=qr(e);return new Oe(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Be.fromString(e);be(__(r),9688,{name:e});const s=new ga(r.get(1),r.get(3)),i=new ne(r.popFirst(5));return s.isEqual(n)||nr(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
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
 */class UR extends zR{constructor(e){super(),this.firestore=e}convertBytes(e){return new on(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,n)}}function BR(...t){return new Rp("arrayUnion",t)}const l0="@firebase/firestore",c0="4.10.0";/**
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
 */class Z_{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new it(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new WR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){var e;return((e=this._document)==null?void 0:e.data.clone().value.mapValue.fields)??void 0}get(e){if(this._document){const n=this._document.data.field(_a("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class WR extends Z_{data(){return super.data()}}function $R(t,e,n){let r;return r=t?t.toFirestore(e):e,r}class Io{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class xs extends Z_{constructor(e,n,r,s,i,a){super(e,n,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Wl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(_a("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new ee($.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=xs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}xs._jsonSchemaVersion="firestore/documentSnapshot/1.0",xs._jsonSchema={type:Ze("string",xs._jsonSchemaVersion),bundleSource:Ze("string","DocumentSnapshot"),bundleName:Ze("string"),bundle:Ze("string")};class Wl extends xs{data(e={}){return super.data(e)}}class Bo{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new Io(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Wl(this._firestore,this._userDataWriter,r.key,r,new Io(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new ee($.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(c=>{const u=new Wl(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Io(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const u=new Wl(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Io(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,p=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:HR(c.type),doc:u,oldIndex:d,newIndex:p}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new ee($.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=Bo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=tp.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function HR(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ie(61501,{type:t})}}/**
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
 */Bo._jsonSchemaVersion="firestore/querySnapshot/1.0",Bo._jsonSchema={type:Ze("string",Bo._jsonSchemaVersion),bundleSource:Ze("string","QuerySnapshot"),bundleName:Ze("string"),bundle:Ze("string")};/**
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
 */function ew(t){t=$r(t,it);const e=$r(t.firestore,La),n=H_(e);return bR(n,t._key).then(r=>KR(e,t,r))}function qR(t,e,n){t=$r(t,it);const r=$r(t.firestore,La),s=$R(t.converter,e),i=K_(r);return jp(r,[VR(i,"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,wn.none())])}function bn(t,e,n,...r){t=$r(t,it);const s=$r(t.firestore,La),i=K_(s);let a;return a=typeof(e=Nt(e))=="string"||e instanceof Ap?MR(i,"updateDoc",t._key,e,n,r):LR(i,"updateDoc",t._key,e),jp(s,[a.toMutation(t._key,wn.exists(!0))])}function GR(t){return jp($r(t.firestore,La),[new up(t._key,wn.none())])}function jp(t,e){const n=H_(t);return IR(n,e)}function KR(t,e,n){const r=n.docs.get(e._key),s=new UR(t);return new xs(t,s,e._key,r,new Io(n.hasPendingWrites,n.fromCache),e.converter)}(function(e,n=!0){_k(Li),bi(new ks("firestore",(r,{instanceIdentifier:s,options:i})=>{const a=r.getProvider("app").getImmediate(),c=new La(new Ek(r.getProvider("auth-internal")),new Ik(a,r.getProvider("app-check-internal")),$k(a,s),a);return i={useFetchStreams:n,...i},c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Mr(l0,c0,e),Mr(l0,c0,"esm2020")})();const YR={apiKey:"AIzaSyD3TIdmK5rxbKDmeq297LbSEgKJGi4aRtM",authDomain:"myfeestracker.firebaseapp.com",projectId:"myfeestracker",storageBucket:"myfeestracker.appspot.com",messagingSenderId:"1071435770593",appId:"1:1071435770593:web:c91d305f2367af6b8765a0",measurementId:"G-GV2JJT80BW"},tw=B1(YR),Oc=vk(tw),Ht=RR(tw),QR=async(t,e,n,r)=>{try{const s=t.trim().toLowerCase().replace(/\s+/g,"-"),i=$t(Ht,"schools",s);if((await ew(i)).exists())return{success:!1,error:"A school with this name already exists."};const c={id:s,displayName:t.trim(),schoolType:r,emails:[e.trim().toLowerCase(),n.trim().toLowerCase()],admins:[{email:e.trim().toLowerCase(),createdAt:new Date().toISOString()},{email:n.trim().toLowerCase(),createdAt:new Date().toISOString()}],students:[],payments:[],settings:{name:t.trim(),schoolType:r,email:"",phone:"",currency:"UGX",address:"",district:"",country:""},createdAt:new Date().toISOString()};return await qR(i,c),{success:!0,schoolId:s,schoolData:c}}catch(s){return console.error("Error creating school:",s),{success:!1,error:s.message}}},Zt=async t=>{try{const e=$t(Ht,"schools",t),n=await ew(e);return n.exists()?{success:!0,data:n.data()}:{success:!1,error:"School not found."}}catch(e){return console.error("Error getting school:",e),{success:!1,error:e.message}}},nw=async t=>{try{const e=t.trim().toLowerCase().replace(/\s+/g,"-");return await Zt(e)}catch(e){return console.error("Error finding school:",e),{success:!1,error:e.message}}},XR=async(t,e)=>{try{const n=await Zt(t);if(!n.success)return n;const r=n.data,s=e.trim().toLowerCase();return r.emails.includes(s)?{success:!0,authorized:!0}:{success:!0,authorized:!1}}catch(n){return console.error("Error checking email:",n),{success:!1,error:n.message}}},JR=async(t,e)=>{try{const n=$t(Ht,"schools",t);return await bn(n,{settings:e}),{success:!0}}catch(n){return console.error("Error updating settings:",n),{success:!1,error:n.message}}},ZR=async t=>{try{const e=$t(Ht,"schools",t);return await GR(e),{success:!0}}catch(e){return console.error("Error deleting school:",e),{success:!1,error:e.message}}},eP=async(t,e)=>{try{const n=$t(Ht,"schools",t),r={...e,id:"s"+Date.now(),feesPaid:0,createdAt:new Date().toISOString()};return await bn(n,{students:BR(r)}),{success:!0,student:r}}catch(n){return console.error("Error adding student:",n),{success:!1,error:n.message}}},tP=async(t,e,n)=>{try{const r=await Zt(t);if(!r.success)return r;const i=r.data.students.map(c=>c.id===e?{...c,...n}:c),a=$t(Ht,"schools",t);return await bn(a,{students:i}),{success:!0}}catch(r){return console.error("Error updating student:",r),{success:!1,error:r.message}}},nP=async(t,e)=>{try{const n=await Zt(t);if(!n.success)return n;const s=n.data.students.filter(a=>a.id!==e),i=$t(Ht,"schools",t);return await bn(i,{students:s}),{success:!0}}catch(n){return console.error("Error deleting student:",n),{success:!1,error:n.message}}},rP=async(t,e,n,r)=>{try{const s=await Zt(t);if(!s.success)return s;const i=s.data,a={...e,id:"p"+Date.now(),createdAt:new Date().toISOString()},c=i.students.map(p=>p.id===n?{...p,feesPaid:r}:p),u=[...i.payments||[],a],d=$t(Ht,"schools",t);return await bn(d,{students:c,payments:u}),{success:!0,payment:a}}catch(s){return console.error("Error adding payment:",s),{success:!1,error:s.message}}},sP=async(t,e,n,r,s)=>{try{const i=await Zt(t);if(!i.success)return i;const c=i.data.students.map(d=>d.id===e?{...d,classId:n,academicYear:r,term:"Term 1",feesRequired:s,feesPaid:0,promotedAt:new Date().toISOString(),previousClass:d.classId,previousYear:d.academicYear}:d),u=$t(Ht,"schools",t);return await bn(u,{students:c}),{success:!0}}catch(i){return console.error("Error promoting student:",i),{success:!1,error:i.message}}},iP=async(t,e,n,r,s)=>{try{const i=await Zt(t);if(!i.success)return i;const a=i.data;let c=0;const u=a.students.map(p=>{if(e.includes(p.id)){const y=n[p.id],g=s[p.id]||p.feesRequired;if(y)return c++,{...p,classId:y,academicYear:r,term:"Term 1",feesRequired:g,feesPaid:0,promotedAt:new Date().toISOString(),previousClass:p.classId,previousYear:p.academicYear}}return p}),d=$t(Ht,"schools",t);return await bn(d,{students:u}),{success:!0,promotedCount:c}}catch(i){return console.error("Error promoting students:",i),{success:!1,error:i.message}}},oP=async(t,e)=>{try{const n=await Zt(t);if(!n.success)return n;const s=n.data.students.map(a=>a.id===e?{...a,status:"completed",completedAt:new Date().toISOString()}:a),i=$t(Ht,"schools",t);return await bn(i,{students:s}),{success:!0}}catch(n){return console.error("Error marking student as completed:",n),{success:!1,error:n.message}}},aP=async t=>{try{return await rI(Oc,t),{success:!0}}catch(e){return console.error("Error sending password reset email:",e),{success:!1,error:e.message}}},lP=async(t,e)=>{var n;try{const r=await Zt(t);if(!r.success)return r;const i=r.data.paymentCategories||[],a={id:"cat"+Date.now(),name:e.name.trim(),description:((n=e.description)==null?void 0:n.trim())||"",createdAt:new Date().toISOString()},c=$t(Ht,"schools",t);return await bn(c,{paymentCategories:[...i,a]}),{success:!0,category:a}}catch(r){return console.error("Error adding payment category:",r),{success:!1,error:r.message}}},cP=async(t,e)=>{try{const n=await Zt(t);if(!n.success)return n;const s=n.data.otherPayments||[],i={id:"op"+Date.now(),...e,createdAt:new Date().toISOString()},a=$t(Ht,"schools",t);return await bn(a,{otherPayments:[...s,i]}),{success:!0,payment:i}}catch(n){return console.error("Error adding other payment:",n),{success:!1,error:n.message}}},uP=async(t,e)=>{try{const n=await Zt(t);if(!n.success)return n;const s=(n.data.otherPayments||[]).filter(a=>a.id!==e),i=$t(Ht,"schools",t);return await bn(i,{otherPayments:s}),{success:!0}}catch(n){return console.error("Error deleting other payment:",n),{success:!1,error:n.message}}};function dP({school:t,schoolKey:e,refresh:n}){const[r,s]=U.useState(""),[i,a]=U.useState("All"),[c,u]=U.useState("All"),[d,p]=U.useState(null),[y,g]=U.useState(null),[T,R]=U.useState(null),[C,V]=U.useState(!1),[v,w]=U.useState({name:"",registrationNumber:"",classId:"",academicYear:new Date().getFullYear().toString(),term:"Term 1",feesRequired:""}),[E,N]=U.useState(""),[M,j]=U.useState(null),[x,m]=U.useState({newClass:"",newAcademicYear:(new Date().getFullYear()+1).toString(),newFeesRequired:""}),[S,I]=U.useState(!1),[k,A]=U.useState(""),[b,le]=U.useState((new Date().getFullYear()+1).toString()),[fe,Y]=U.useState(""),[oe,H]=U.useState([]),X=t.students||[],z=Bf(t.schoolType),Z=U.useMemo(()=>{let O=[...X].filter(B=>B.status!=="completed");if(r.trim()){const B=r.toLowerCase();O=O.filter(ae=>ae.name.toLowerCase().includes(B)||(ae.registrationNumber||"").toLowerCase().includes(B))}return i!=="All"&&(O=O.filter(B=>B.classId===i)),c==="Paid"&&(O=O.filter(B=>B.feesPaid>=B.feesRequired)),c==="Unpaid"&&(O=O.filter(B=>B.feesPaid<B.feesRequired)),O},[X,r,i,c]),ce=U.useMemo(()=>k?X.filter(O=>O.classId===k&&O.status!=="completed"):[],[X,k]),Fe=()=>{w({name:"",registrationNumber:"",classId:"",academicYear:new Date().getFullYear().toString(),term:"Term 1",feesRequired:""}),N(""),p({mode:"add"})},Te=O=>{w({name:O.name,registrationNumber:O.registrationNumber,classId:O.classId,academicYear:O.academicYear,term:O.term,feesRequired:O.feesRequired,_id:O.id}),N(""),p({mode:"edit"})},Ae=O=>{const B=_o(O.classId,t.schoolType);m({newClass:B||"",newAcademicYear:(parseInt(O.academicYear)+1).toString(),newFeesRequired:O.feesRequired.toString()}),N(""),j(O)},Pe=()=>{A(""),le((new Date().getFullYear()+1).toString()),Y(""),H([]),N(""),I(!0)},Ie=async()=>{if(!v.name.trim())return N("Full name is required.");if(!v.classId)return N("Please select a class.");if(!v.feesRequired||Number(v.feesRequired)<=0)return N("Fees required must be positive.");if(V(!0),N(""),d.mode==="add"){const O={name:v.name.trim(),registrationNumber:v.registrationNumber.trim(),classId:v.classId,academicYear:v.academicYear,term:v.term,feesRequired:Number(v.feesRequired),status:"active"},B=await eP(e,O);V(!1),B.success?(R({msg:"Student added.",type:"success"}),p(null),n()):N(B.error||"Failed to add student.")}else{const O=X.find(Ct=>Ct.id===v._id),B=O&&O.term!==v.term,ae={name:v.name.trim(),registrationNumber:v.registrationNumber.trim(),classId:v.classId,academicYear:v.academicYear,term:v.term,feesRequired:Number(v.feesRequired),...B&&{feesPaid:0}},ze=await tP(e,v._id,ae);V(!1),ze.success?(R({msg:B?"Student updated. Fees paid reset to 0 for new term.":"Student updated.",type:"success"}),p(null),n()):N(ze.error||"Failed to update student.")}},L=async()=>{if(!x.newClass)return N("Please select the new class.");if(!x.newAcademicYear)return N("Please enter the academic year.");if(!x.newFeesRequired||Number(x.newFeesRequired)<=0)return N("Fees required must be positive.");V(!0),N("");const O=await sP(e,M.id,x.newClass,x.newAcademicYear,Number(x.newFeesRequired));V(!1),O.success?(R({msg:`${M.name} promoted to ${x.newClass} for ${x.newAcademicYear}!`,type:"success"}),j(null),n()):N(O.error||"Failed to promote student.")},P=async O=>{V(!0);const B=await oP(e,O.id);V(!1),B.success?(R({msg:`${O.name} marked as completed/graduated!`,type:"success"}),j(null),n()):R({msg:B.error||"Failed to mark as completed.",type:"error"})},G=async()=>{if(!k)return N("Please select a class to promote.");if(oe.length===0)return N("Please select students to promote.");if(!b)return N("Please enter the academic year.");if(!fe||Number(fe)<=0)return N("Fees required must be positive.");const O=_o(k,t.schoolType);if(!O)return N("Students in this class cannot be promoted further.");V(!0),N("");const B={},ae={};oe.forEach(Ct=>{B[Ct]=O,ae[Ct]=Number(fe)});const ze=await iP(e,oe,B,b,ae);V(!1),ze.success?(R({msg:`${ze.promotedCount} student(s) promoted to ${O} for ${b}!`,type:"success"}),I(!1),n()):N(ze.error||"Failed to promote students.")},ve=O=>{H(B=>B.includes(O)?B.filter(ae=>ae!==O):[...B,O])},et=()=>{oe.length===ce.length?H([]):H(ce.map(O=>O.id))},Ot=async()=>{V(!0);const O=await nP(e,y);V(!1),O.success?(g(null),R({msg:"Student deleted.",type:"success"}),n()):R({msg:O.error||"Failed to delete student.",type:"error"})},kt=O=>je(O),qt={width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",transition:"all .2s"},ht=({children:O,right:B})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:B?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:O}),at=({children:O,style:B={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...B},children:O});return o.jsxs("div",{children:[o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:310},children:[o.jsx(la,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ge,{style:{paddingLeft:36},placeholder:"Search name or reg. number",value:r,onChange:O=>s(O.target.value)})]}),o.jsxs("select",{className:"inp",style:{...qt,width:145},value:i,onChange:O=>a(O.target.value),children:[o.jsx("option",{value:"All",children:"All Classes"}),z.map(O=>o.jsx("option",{value:O,children:O},O))]}),o.jsxs("select",{className:"inp",style:{...qt,width:135},value:c,onChange:O=>u(O.target.value),children:[o.jsx("option",{value:"All",children:"All Status"}),o.jsx("option",{value:"Paid",children:"Paid"}),o.jsx("option",{value:"Unpaid",children:"Unpaid"})]}),o.jsxs(re,{variant:"secondary",onClick:Pe,style:{gap:6},children:[o.jsx(zs,{size:15})," Promote Class"]}),o.jsxs(re,{variant:"primary",onClick:Fe,children:[o.jsx(nu,{size:15})," Add Student"]})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(ht,{children:"Student"}),o.jsx(ht,{children:"Class"}),o.jsx(ht,{children:"Term / Year"}),o.jsx(ht,{right:!0,children:"Required"}),o.jsx(ht,{right:!0,children:"Paid"}),o.jsx(ht,{right:!0,children:"Balance"}),o.jsx(ht,{children:"Status"}),o.jsx(ht,{})]})}),o.jsx("tbody",{children:Z.map(O=>{const B=(O.feesRequired||0)-(O.feesPaid||0),ae=B<=0;return ml(O.classId,t.schoolType),o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsxs(at,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13.5},children:O.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1,fontFamily:"var(--mono)"},children:O.registrationNumber})]}),o.jsx(at,{style:{fontWeight:500},children:O.classId}),o.jsxs(at,{children:[O.term," ",O.academicYear]}),o.jsx(at,{style:{textAlign:"right",fontWeight:700,color:"var(--s800)"},children:kt(O.feesRequired)}),o.jsx(at,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)"},children:kt(O.feesPaid)}),o.jsx(at,{style:{textAlign:"right",fontWeight:700,color:ae?"var(--g700)":"var(--r500)"},children:kt(B)}),o.jsx(at,{children:o.jsx(Ti,{type:ae?"green":"red",children:ae?"Fully Paid":"Unpaid"})}),o.jsx(at,{children:o.jsxs("div",{style:{display:"flex",gap:5},children:[o.jsx(re,{variant:"ghost",style:{padding:"6px 9px"},onClick:()=>Ae(O),title:"Promote Student",children:o.jsx(zs,{size:13,color:"var(--g600)"})}),o.jsx(re,{variant:"ghost",style:{padding:"6px 9px"},onClick:()=>Te(O),children:o.jsx(uE,{size:13})}),o.jsx(re,{variant:"danger",style:{padding:"6px 9px"},onClick:()=>g(O.id),children:o.jsx(ca,{size:13})})]})})]},O.id)})})]}),Z.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:X.length===0?"No students yet. Click Add Student to get started.":"No students match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:490,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:d.mode==="add"?"Add New Student":"Edit Student"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&p(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[E&&o.jsx(_n,{children:E}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Full Name *"}),o.jsx(ge,{value:v.name,onChange:O=>{w({...v,name:O.target.value}),N("")},disabled:C})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Registration Number (optional)"}),o.jsx(ge,{placeholder:"Leave blank if not used",value:v.registrationNumber,onChange:O=>{w({...v,registrationNumber:O.target.value}),N("")},disabled:C})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Class *"}),o.jsxs("select",{className:"inp",style:qt,value:v.classId,onChange:O=>{w({...v,classId:O.target.value}),N("")},disabled:C,children:[o.jsx("option",{value:"",children:"Select class"}),z.map(O=>o.jsx("option",{value:O,children:O},O))]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Academic Year"}),o.jsx(ge,{value:v.academicYear,onChange:O=>w({...v,academicYear:O.target.value}),disabled:C})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Term"}),o.jsx("select",{className:"inp",style:qt,value:v.term,onChange:O=>w({...v,term:O.target.value}),disabled:C,children:ui.map(O=>o.jsx("option",{value:O,children:O},O))}),(d==null?void 0:d.mode)==="edit"&&(()=>{const O=X.find(B=>B.id===v._id);return O&&O.term!==v.term?o.jsx("p",{style:{fontSize:11,color:"var(--a600)",marginTop:4,background:"var(--a50)",padding:"6px 10px",borderRadius:6,border:"1px solid var(--a200)"},children:"⚠️ Changing term will reset fees paid to 0"}):null})()]}),o.jsxs("div",{children:[o.jsx(te,{children:"Fees Required (UGX) *"}),o.jsx(ge,{type:"number",value:v.feesRequired,onChange:O=>{w({...v,feesRequired:O.target.value}),N("")},disabled:C})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:Ie,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Saving..."]}):d.mode==="add"?"Add Student":"Save Changes"})]})]})}),M&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&j(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:460,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(zs,{size:20,color:"var(--g600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Promote Student"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:M.name})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&j(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[E&&o.jsx(_n,{children:E}),o.jsxs("div",{style:{background:"var(--s50)",borderRadius:10,padding:14,marginBottom:18},children:[o.jsx("p",{style:{fontSize:11,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,marginBottom:8},children:"Current Status"}),o.jsxs("div",{style:{display:"flex",gap:16},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Class"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:M.classId})]}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Year"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:M.academicYear})]}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Fees"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s800)"},children:kt(M.feesRequired)})]})]})]}),ml(M.classId,t.schoolType)?o.jsxs("div",{children:[o.jsxs(gn,{icon:xh,children:["This student is in the final class (",M.classId,"). They can be marked as completed/graduated."]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",marginTop:16},onClick:()=>P(M),disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Processing..."]}):o.jsxs(o.Fragment,{children:[o.jsx(xh,{size:16})," Mark as Completed"]})})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:12,marginBottom:18},children:[o.jsx("div",{style:{padding:"8px 16px",background:"var(--s100)",borderRadius:8},children:o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s700)"},children:M.classId})}),o.jsx(ms,{size:20,color:"var(--g600)"}),o.jsx("div",{style:{padding:"8px 16px",background:"var(--g100)",borderRadius:8},children:o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--g700)"},children:_o(M.classId,t.schoolType)})})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"New Class *"}),o.jsxs("select",{className:"inp",style:qt,value:x.newClass,onChange:O=>m({...x,newClass:O.target.value}),disabled:C,children:[o.jsx("option",{value:"",children:"Select class"}),z.map(O=>o.jsx("option",{value:O,children:O},O))]})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Academic Year *"}),o.jsx(ge,{value:x.newAcademicYear,onChange:O=>m({...x,newAcademicYear:O.target.value}),disabled:C})]})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Fees Required (UGX) *"}),o.jsx(ge,{type:"number",value:x.newFeesRequired,onChange:O=>m({...x,newFeesRequired:O.target.value}),disabled:C}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:4},children:"Fees paid will be reset to 0 for the new year."})]})]})]}),!ml(M.classId,t.schoolType)&&o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>j(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:L,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Promoting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(zs,{size:15})," Promote Student"]})})]})]})}),S&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&I(!1),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:540,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(bs,{size:20,color:"var(--g600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Bulk Promote Class"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Promote multiple students at once"})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&I(!1),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[E&&o.jsx(_n,{children:E}),o.jsx(gn,{icon:zs,children:"Select a class to promote. All selected students will be moved to the next class with new fees for the new academic year."}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Select Class to Promote *"}),o.jsxs("select",{className:"inp",style:qt,value:k,onChange:O=>{A(O.target.value),H([]),N("")},disabled:C,children:[o.jsx("option",{value:"",children:"Select class"}),z.filter(O=>!ml(O,t.schoolType)).map(O=>{const B=X.filter(ae=>ae.classId===O&&ae.status!=="completed").length;return o.jsxs("option",{value:O,children:[O," (",B," student",B!==1?"s":"",")"]},O)})]})]}),k&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:14,padding:"10px 14px",background:"var(--g50)",borderRadius:8},children:[o.jsx("span",{style:{fontSize:13,color:"var(--s600)"},children:"Promoting to:"}),o.jsx(Ti,{type:"green",children:_o(k,t.schoolType)})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"New Academic Year *"}),o.jsx(ge,{value:b,onChange:O=>le(O.target.value),disabled:C})]}),o.jsxs("div",{children:[o.jsx(te,{children:"New Fees Required (UGX) *"}),o.jsx(ge,{type:"number",value:fe,onChange:O=>Y(O.target.value),placeholder:"Same for all students",disabled:C})]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[o.jsxs(te,{style:{marginBottom:0},children:["Select Students (",oe.length," selected)"]}),o.jsx("button",{onClick:et,style:{background:"none",border:"none",color:"var(--g600)",fontSize:12,fontWeight:600,cursor:"pointer"},disabled:C,children:oe.length===ce.length?"Deselect All":"Select All"})]}),o.jsx("div",{className:"student-select-list",style:{maxHeight:200,overflowY:"auto",border:"1px solid var(--s200)",borderRadius:10},children:ce.length===0?o.jsx("p",{style:{padding:20,textAlign:"center",color:"var(--s400)",fontSize:13},children:"No students in this class."}):ce.map(O=>o.jsxs("div",{onClick:()=>!C&&ve(O.id),style:{display:"flex",alignItems:"center",gap:12,padding:"10px 14px",borderBottom:"1px solid var(--s100)",cursor:C?"not-allowed":"pointer",background:oe.includes(O.id)?"var(--g50)":"transparent",transition:"background .15s"},children:[o.jsx("div",{style:{width:20,height:20,borderRadius:4,border:oe.includes(O.id)?"none":"2px solid var(--s300)",background:oe.includes(O.id)?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:oe.includes(O.id)&&o.jsx("svg",{width:"12",height:"12",viewBox:"0 0 12 12",fill:"none",children:o.jsx("path",{d:"M2 6L5 9L10 3",stroke:"white",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round"})})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)"},children:O.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s500)"},children:O.registrationNumber||"No reg. number"})]})]},O.id))})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>I(!1),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:G,disabled:C||!k||oe.length===0,children:C?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Promoting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(zs,{size:15})," Promote ",oe.length," Student",oe.length!==1?"s":""]})})]})]})}),y&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!C&&g(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:410,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:O=>O.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Delete Student"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!C&&g(null),disabled:C,children:o.jsx(Pt,{size:19})})]}),o.jsx("div",{style:{padding:"0 24px 22px"},children:o.jsx("p",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.6},children:"This student and all related records will be permanently deleted. This cannot be undone."})}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>g(null),disabled:C,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:Ot,disabled:C,children:C?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:14,className:"spin"})," Deleting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(ca,{size:14})," Delete"]})})]})]})}),T&&o.jsx(Is,{msg:T.msg,type:T.type,onClose:()=>R(null)})]})}function Lc({size:t=34,letter:e}){return o.jsx("div",{style:{width:t,height:t,background:"linear-gradient(135deg,var(--g200),var(--g300))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:t*.36,fontWeight:700,color:"var(--g800)",flexShrink:0},children:e})}function hP({school:t,schoolKey:e,refresh:n}){const[r,s]=U.useState(""),[i,a]=U.useState("All"),[c,u]=U.useState("All"),[d,p]=U.useState(null),[y,g]=U.useState(null),[T,R]=U.useState(null),[C,V]=U.useState([]),[v,w]=U.useState(!1),[E,N]=U.useState({amount:"",method:"Mobile Money",term:"Term 1",date:new Date().toISOString().split("T")[0]}),[M,j]=U.useState(""),x=t.students||[],m=t.payments||[],S=U.useMemo(()=>{if(!r.trim()||(d==null?void 0:d.mode)!=="payment")return[];const z=r.toLowerCase();return x.filter(Z=>Z.name.toLowerCase().includes(z)||(Z.registrationNumber||"").toLowerCase().includes(z))},[r,x,d]);U.useMemo(()=>{V(S)},[S]);const I=U.useMemo(()=>m.reduce((z,Z)=>z+(Z.amount||0),0),[m]),k=U.useMemo(()=>{let z=[...m].sort((Z,ce)=>new Date(ce.date)-new Date(Z.date));return i!=="All"&&(z=z.filter(Z=>Z.method===i)),c!=="All"&&(z=z.filter(Z=>Z.term===c)),z},[m,i,c]),A=()=>{s(""),R(null),V([]),N({amount:"",method:"Mobile Money",term:"Term 1",date:new Date().toISOString().split("T")[0]}),j(""),p({mode:"payment"})},b=z=>{R(z),s(z.name),V([])},le=async()=>{if(!T)return j("Please select a student.");if(!E.amount||Number(E.amount)<=0)return j("Amount must be greater than zero.");const z=(T.feesRequired||0)-(T.feesPaid||0),Z=Number(E.amount);if(Z>z)return j(`Amount exceeds balance. Maximum you can record: ${je(z)}`);w(!0),j("");const ce=vE(),Fe={receiptNumber:ce,studentId:T.id,studentName:T.name,amount:Z,method:E.method,term:E.term,date:E.date},Te=(T.feesPaid||0)+Z,Ae=await rP(e,Fe,T.id,Te);w(!1),Ae.success?(g({msg:`Payment recorded. Receipt: ${ce}`,type:"success"}),p(null),n()):j(Ae.error||"Failed to record payment.")},fe=z=>je(z),Y={width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",transition:"all .2s"},oe=({children:z,right:Z})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:Z?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:z}),H=({children:z,style:Z={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...Z},children:z}),X=z=>x.find(Z=>Z.id===z);return o.jsxs("div",{children:[o.jsx("div",{className:"ai",style:{background:"linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",borderRadius:"var(--rl)",padding:"24px",marginBottom:24,color:"#fff",boxShadow:"0 4px 20px rgba(22,163,74,.25)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,opacity:.9,marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Total Collected"}),o.jsxs("p",{style:{fontSize:32,fontWeight:700},children:[fe(I)," UGX"]}),o.jsxs("p",{style:{fontSize:11.5,opacity:.85,marginTop:6},children:["From ",m.length," payment",m.length!==1?"s":""]})]}),o.jsx(iE,{size:48,style:{opacity:.3}})]})}),o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:310},children:[o.jsx(la,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ge,{style:{paddingLeft:36},placeholder:"Search receipt or student",value:d?"":r,onChange:z=>!d&&s(z.target.value),disabled:d!==null})]}),o.jsxs("select",{className:"inp",style:{...Y,width:145},value:i,onChange:z=>a(z.target.value),disabled:d!==null,children:[o.jsx("option",{value:"All",children:"All Methods"}),ua.map(z=>o.jsx("option",{value:z,children:z},z))]}),o.jsxs("select",{className:"inp",style:{...Y,width:125},value:c,onChange:z=>u(z.target.value),disabled:d!==null,children:[o.jsx("option",{value:"All",children:"All Terms"}),ui.map(z=>o.jsx("option",{value:z,children:z},z))]}),o.jsxs(re,{variant:"primary",onClick:A,children:[o.jsx(nu,{size:15})," Record Payment"]})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(oe,{children:"Receipt"}),o.jsx(oe,{children:"Student"}),o.jsx(oe,{children:"Term"}),o.jsx(oe,{children:"Method"}),o.jsx(oe,{children:"Date"}),o.jsx(oe,{right:!0,children:"Amount"})]})}),o.jsx("tbody",{children:k.map(z=>{const Z=X(z.studentId);return o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsx(H,{children:o.jsx("span",{style:{fontFamily:"var(--mono)",fontWeight:600,color:"var(--s800)",fontSize:12},children:z.receiptNumber})}),o.jsxs(H,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:z.studentName}),o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:(Z==null?void 0:Z.classId)||"—"})]}),o.jsx(H,{children:z.term}),o.jsx(H,{children:o.jsx(Ti,{type:"gray",children:z.method})}),o.jsx(H,{children:z.date}),o.jsx(H,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)",fontSize:13.5},children:fe(z.amount)})]},z.id)})})]}),k.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:m.length===0?"No payments yet. Click Record Payment to get started.":"No payments match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!v&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:520,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:z=>z.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Record Payment"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!v&&p(null),disabled:v,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[M&&o.jsx(_n,{children:M}),o.jsxs("div",{style:{marginBottom:18},children:[o.jsx(te,{children:"Select Student *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsxs("div",{style:{position:"relative"},children:[o.jsx(la,{size:14,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ge,{style:{paddingLeft:36},placeholder:"Search by name or reg. number",value:r,onChange:z=>{s(z.target.value),R(null),j("")},autoComplete:"off",disabled:v})]}),C.length>0&&o.jsx("div",{className:"autocomplete-dropdown",style:{position:"absolute",top:"100%",left:0,right:0,background:"#fff",border:"1.5px solid var(--s200)",borderTop:"none",borderBottomLeftRadius:9,borderBottomRightRadius:9,maxHeight:240,overflowY:"auto",zIndex:10},children:C.map(z=>{const Z=(z.feesRequired||0)-(z.feesPaid||0);return o.jsxs("div",{onClick:()=>b(z),style:{padding:"11px 14px",borderBottom:"1px solid var(--s100)",cursor:"pointer",transition:"background .15s",background:(T==null?void 0:T.id)===z.id?"var(--s50)":"transparent"},onMouseEnter:ce=>ce.currentTarget.style.background="var(--s50)",onMouseLeave:ce=>ce.currentTarget.style.background=(T==null?void 0:T.id)===z.id?"var(--s50)":"transparent",children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:z.name}),o.jsxs("p",{style:{fontSize:11,color:"var(--s400)",marginTop:2,fontFamily:"var(--mono)"},children:["Reg: ",z.registrationNumber||"N/A"," • Class: ",z.classId," • Balance: ",fe(Z)]})]},z.id)})})]})]}),T&&o.jsxs("div",{style:{background:"var(--g50)",border:"1.5px solid var(--g200)",borderRadius:10,padding:14,marginBottom:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:12},children:[o.jsx(Lc,{letter:T.name.charAt(0),size:36}),o.jsxs("div",{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13.5},children:T.name}),o.jsx("p",{style:{fontSize:11,color:"var(--s500)",marginTop:2},children:T.classId})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10},children:[o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Required"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:fe(T.feesRequired||0)})]}),o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Paid"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--g700)"},children:fe(T.feesPaid||0)})]}),o.jsxs("div",{style:{background:"#fff",padding:10,borderRadius:7},children:[o.jsx("p",{style:{fontSize:10,color:"var(--s400)",textTransform:"uppercase",fontWeight:600,marginBottom:4,letterSpacing:.3},children:"Balance"}),o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--r500)"},children:fe((T.feesRequired||0)-(T.feesPaid||0))})]})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Amount (UGX) *"}),o.jsx(ge,{type:"number",placeholder:"0",value:E.amount,onChange:z=>{N({...E,amount:z.target.value}),j("")},disabled:v})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Payment Method *"}),o.jsx("select",{className:"inp",style:Y,value:E.method,onChange:z=>N({...E,method:z.target.value}),disabled:v,children:ua.map(z=>o.jsx("option",{value:z,children:z},z))})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Term *"}),o.jsx("select",{className:"inp",style:Y,value:E.term,onChange:z=>N({...E,term:z.target.value}),disabled:v,children:ui.map(z=>o.jsx("option",{value:z,children:z},z))})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Date *"}),o.jsx(ge,{type:"date",value:E.date,onChange:z=>N({...E,date:z.target.value}),disabled:v})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:v,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:le,disabled:v,children:v?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Recording..."]}):"Record Payment"})]})]})}),y&&o.jsx(Is,{msg:y.msg,type:y.type,onClose:()=>g(null)})]})}function fP({school:t}){var Ie,L;const[e,n]=U.useState("overview"),[r,s]=U.useState("All"),[i,a]=U.useState("All"),[c,u]=U.useState("All"),[d,p]=U.useState("All"),[y,g]=U.useState(""),[T,R]=U.useState(!1),C=t.students||[],V=t.payments||[],v=Bf(t.schoolType),w=((Ie=t.settings)==null?void 0:Ie.name)||t.displayName||"School",E=((L=t.settings)==null?void 0:L.currency)||"UGX",N=U.useMemo(()=>C.filter(P=>P.status!=="completed"),[C]),M=U.useMemo(()=>{if(!y.trim())return N;const P=y.toLowerCase();return N.filter(G=>G.name.toLowerCase().includes(P)||(G.registrationNumber||"").toLowerCase().includes(P)||G.classId.toLowerCase().includes(P))},[N,y]),j=U.useMemo(()=>d==="All"?null:C.find(P=>P.id===d),[C,d]),x=U.useMemo(()=>["All",...[...new Set(C.map(G=>G.academicYear||"2026"))].sort()],[C]),m=U.useMemo(()=>{let P=[...C].filter(G=>G.status!=="completed");return r!=="All"&&(P=P.filter(G=>G.academicYear===r)),i!=="All"&&(P=P.filter(G=>G.term===i)),c!=="All"&&(P=P.filter(G=>G.classId===c)),d!=="All"&&(P=P.filter(G=>G.id===d)),P},[C,r,i,c,d]),S=U.useMemo(()=>{const P=new Set(m.map(ve=>ve.id));let G=V.filter(ve=>P.has(ve.studentId));return i!=="All"&&(G=G.filter(ve=>ve.term===i)),G},[V,m,i]),I=m.reduce((P,G)=>P+(G.feesPaid||0),0),k=m.reduce((P,G)=>P+(G.feesRequired||0),0),A=k-I,b=k>0?(I/k*100).toFixed(1):0,le=m.filter(P=>(P.feesPaid||0)>=(P.feesRequired||0)).length,fe=m.length-le,Y=U.useMemo(()=>{const P={};return ui.forEach(G=>{P[G]=m.filter(ve=>ve.term===G).reduce((ve,et)=>ve+(et.feesPaid||0),0)}),Object.entries(P).filter(([,G])=>G>0).map(([G,ve])=>({term:G,total:ve}))},[m]),oe=Math.max(...Y.map(P=>P.total),1),H=[{id:"overview",label:"Overview",icon:Ei,desc:"General school fees overview"},{id:"student",label:"Student Report",icon:mE,desc:"Individual student fee history"},{id:"class",label:"Class Report",icon:T1,desc:"Fees by class"},{id:"term",label:"Term Report",icon:sE,desc:"Fees by term"},{id:"year",label:"Annual Report",icon:xh,desc:"Full year summary"}],X=()=>{switch(e){case"student":return j?`Student Report: ${j.name}`:"Student Report";case"class":return c!=="All"?`Class Report: ${c}`:"Class Report";case"term":return i!=="All"?`Term Report: ${i} ${r!=="All"?r:""}`:"Term Report";case"year":return r!=="All"?`Annual Report: ${r}`:"Annual Report";default:return"School Fees Overview"}},z=()=>{const P=[];return r!=="All"&&P.push(`Year: ${r}`),i!=="All"&&P.push(`Term: ${i}`),c!=="All"&&P.push(`Class: ${c}`),j&&P.push(`Student: ${j.name}`),P.length>0?P.join(" | "):"All Records"},Z=[{label:"Total Students",value:m.length,icon:bs,bg:"var(--b50)",clr:"var(--b500)"},{label:"Collected",value:wh(I),icon:Uf,bg:"var(--g50)",clr:"var(--g700)"},{label:"Outstanding",value:wh(A),icon:C1,bg:"var(--a50)",clr:"var(--a500)"},{label:"Collection Rate",value:b+"%",icon:Ei,bg:"var(--g50)",clr:"var(--g600)"}],ce=P=>{p(P),g(""),R(!1)},Fe=()=>{p("All"),g("")},Te=P=>{n(P),g(""),R(!1),P==="student"?(u("All"),a("All"),s("All")):P==="class"?(p("All"),a("All")):P==="term"?(p("All"),u("All")):P==="year"?(p("All"),a("All"),u("All")):p("All")},Ae=()=>{var Ct,Wi,Fa,lr,$i;const P=((Ct=t.settings)==null?void 0:Ct.email)||"",G=((Wi=t.settings)==null?void 0:Wi.phone)||"",ve=((Fa=t.settings)==null?void 0:Fa.address)||"",et=((lr=t.settings)==null?void 0:lr.district)||"",Ot=(($i=t.settings)==null?void 0:$i.country)||"",kt=t.schoolType||"School",qt=new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}),ht=new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}),at=X(),O=z(),B=j?V.filter(pe=>pe.studentId===j.id).sort((pe,Qe)=>new Date(Qe.createdAt||Qe.date)-new Date(pe.createdAt||pe.date)):[],ae=`
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${at} - ${w}</title>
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
          <div class="school-name">${w}</div>
          <div class="school-type">${kt}</div>
        </div>
        <div>
          <div class="report-title">📊 ${e==="overview"?"School Fees Report":e.charAt(0).toUpperCase()+e.slice(1)+" Report"}</div>
          <div class="report-subtitle">${at}</div>
          <div class="report-date">${qt}<br/>${ht}</div>
        </div>
      </div>
      <div class="school-details">
        ${P?`<span>✉️ ${P}</span>`:""}
        ${G?`<span>📞 ${G}</span>`:""}
        ${ve||et||Ot?`<span>📍 ${[ve,et,Ot].filter(Boolean).join(", ")}</span>`:""}
      </div>
    </div>

    <div class="filter-badge">
      <strong>Report Filters:</strong> ${O}
    </div>

    ${e==="student"&&j?`
    <div class="student-profile">
      <div class="student-name">👤 ${j.name}</div>
      <div style="color: #64748b; font-size: 13px;">
        ${j.registrationNumber?`Reg: ${j.registrationNumber} • `:""}
        ${j.classId} • ${j.term} ${j.academicYear}
      </div>
      <div class="student-details">
        <div class="student-detail">
          <div class="student-detail-value">${je(j.feesRequired)}</div>
          <div class="student-detail-label">Fees Required (${E})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: #059669;">${je(j.feesPaid)}</div>
          <div class="student-detail-label">Amount Paid (${E})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value" style="color: ${j.feesRequired-j.feesPaid<=0?"#059669":"#dc2626"};">
            ${je((j.feesRequired||0)-(j.feesPaid||0))}
          </div>
          <div class="student-detail-label">Balance (${E})</div>
        </div>
        <div class="student-detail">
          <div class="student-detail-value">${j.feesRequired>0?(j.feesPaid/j.feesRequired*100).toFixed(0):0}%</div>
          <div class="student-detail-label">Payment Progress</div>
        </div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">💳 Payment History</div>
      ${B.length>0?`
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Term</th>
            <th>Method</th>
            <th class="right">Amount (${E})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${B.map(pe=>`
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
            <td class="right amount-positive">${je(B.reduce((pe,Qe)=>pe+Qe.amount,0))}</td>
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
        <div class="stat-label">Collected (${E})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${je(A)}</div>
        <div class="stat-label">Outstanding (${E})</div>
      </div>
      <div class="stat-card">
        <div class="stat-value">${b}%</div>
        <div class="stat-label">Collection Rate</div>
      </div>
    </div>

    ${Y.length>0?`
    <div class="section">
      <div class="section-title">💰 Payments by Term</div>
      <div class="summary-box">
        ${Y.map(pe=>`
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
            <th class="right">Required (${E})</th>
            <th class="right">Paid (${E})</th>
            <th class="right">Balance (${E})</th>
            <th class="center">Status</th>
          </tr>
        </thead>
        <tbody>
          ${m.map(pe=>{const Qe=(pe.feesRequired||0)-(pe.feesPaid||0),rs=Qe<=0;return`
              <tr>
                <td><strong>${pe.name}</strong>${pe.registrationNumber?`<br/><small style="color:#94a3b8;">${pe.registrationNumber}</small>`:""}</td>
                <td>${pe.classId}</td>
                <td>${pe.term} ${pe.academicYear}</td>
                <td class="right">${je(pe.feesRequired)}</td>
                <td class="right amount-positive">${je(pe.feesPaid)}</td>
                <td class="right ${rs?"amount-positive":"amount-negative"}">${je(Qe)}</td>
                <td class="center"><span class="status-badge ${rs?"status-paid":"status-unpaid"}">${rs?"Paid":"Unpaid"}</span></td>
              </tr>
            `}).join("")}
        </tbody>
      </table>
      `:'<p style="text-align:center;color:#94a3b8;padding:20px;">No students found.</p>'}
    </div>

    <div class="section">
      <div class="section-title">📋 Recent Payment History</div>
      ${S.length>0?`
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Student</th>
            <th>Class</th>
            <th>Method</th>
            <th class="right">Amount (${E})</th>
            <th>Receipt #</th>
          </tr>
        </thead>
        <tbody>
          ${[...S].sort((pe,Qe)=>new Date(Qe.createdAt)-new Date(pe.createdAt)).slice(0,30).map(pe=>{const Qe=C.find(rs=>rs.id===pe.studentId);return`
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
      ${S.length>30?`<p style="text-align:center;color:#94a3b8;font-size:11px;margin-top:10px;">Showing 30 of ${S.length} payments</p>`:""}
      `:'<p style="text-align:center;color:#94a3b8;padding:20px;">No payment history found.</p>'}
    </div>
    `}

    <div class="footer">
      <p>Generated by <span class="footer-brand">myFeesTracker</span> • ${qt} at ${ht}</p>
      <p style="margin-top:4px;">© ${new Date().getFullYear()} Geowise Media. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
    `.trim(),ze=window.open("","_blank");ze&&(ze.document.write(ae),ze.document.close(),setTimeout(()=>ze.print(),500))},Pe={width:"100%",padding:"9px 12px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",cursor:"pointer",marginTop:6};return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[o.jsxs("div",{className:"ai ai-0",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Report Type"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(5, 1fr)",gap:12},children:H.map(P=>{const G=e===P.id;return o.jsxs("button",{onClick:()=>Te(P.id),style:{display:"flex",flexDirection:"column",alignItems:"center",gap:8,padding:"16px 12px",borderRadius:12,border:G?"2px solid var(--g500)":"1.5px solid var(--s200)",background:G?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx(P.icon,{size:22,color:G?"var(--g600)":"var(--s400)"}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:G?"var(--g700)":"var(--s600)"},children:P.label}),o.jsx("span",{style:{fontSize:10,color:"var(--s400)",textAlign:"center"},children:P.desc})]},P.id)})})]}),o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",overflow:"visible",position:"relative",zIndex:100},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Filters"}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14},children:[e==="student"&&o.jsxs("div",{style:{position:"relative",gridColumn:"span 2",zIndex:200},children:[o.jsx(te,{children:"Search Student *"}),j?o.jsxs("div",{style:{...Pe,display:"flex",alignItems:"center",justifyContent:"space-between",background:"var(--g50)",borderColor:"var(--g300)"},children:[o.jsxs("div",{children:[o.jsx("span",{style:{fontWeight:600,color:"var(--s800)"},children:j.name}),o.jsxs("span",{style:{marginLeft:8,fontSize:12,color:"var(--s500)"},children:["(",j.classId,")"]})]}),o.jsx("button",{onClick:Fe,style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2,display:"flex",alignItems:"center"},children:o.jsx(Pt,{size:16})})]}):o.jsxs("div",{style:{position:"relative"},children:[o.jsx(la,{size:16,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)",marginTop:3}}),o.jsx("input",{type:"text",placeholder:"Type to search students...",value:y,onChange:P=>{g(P.target.value),R(!0)},onFocus:()=>R(!0),style:{...Pe,paddingLeft:38}}),T&&o.jsx("div",{className:"autocomplete-dropdown",style:{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,background:"#fff",border:"1.5px solid var(--s200)",borderRadius:9,maxHeight:320,overflowY:"auto",zIndex:9999,boxShadow:"0 10px 40px rgba(0,0,0,0.2)"},children:M.length>0?M.map(P=>o.jsxs("div",{onClick:()=>ce(P.id),style:{padding:"12px 14px",cursor:"pointer",borderBottom:"1px solid var(--s100)",transition:"background .15s",display:"flex",alignItems:"center",justifyContent:"space-between"},onMouseEnter:G=>G.currentTarget.style.background="var(--g50)",onMouseLeave:G=>G.currentTarget.style.background="transparent",children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s800)",fontSize:13},children:P.name}),o.jsxs("p",{style:{fontSize:11,color:"var(--s500)",marginTop:2},children:[P.registrationNumber?`${P.registrationNumber} • `:"",P.classId," • ",P.term," ",P.academicYear]})]}),o.jsx("span",{style:{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:6,background:"var(--g100)",color:"var(--g700)"},children:P.classId})]},P.id)):o.jsx("div",{style:{padding:"20px 14px",textAlign:"center",color:"var(--s400)",fontSize:13},children:y?`No students found matching "${y}"`:"Type to search students"})})]}),T&&!j&&o.jsx("div",{style:{position:"fixed",inset:0,zIndex:9998,background:"transparent"},onClick:()=>R(!1)})]}),(e!=="student"||j)&&o.jsxs("div",{children:[o.jsxs(te,{children:["Year ",e==="year"?"*":""]}),o.jsx("select",{value:r,onChange:P=>s(P.target.value),style:Pe,children:e==="year"?x.filter(P=>P!=="All").map(P=>o.jsx("option",{value:P,children:P},P)):x.map(P=>o.jsx("option",{value:P,children:P},P))})]}),e!=="student"&&e!=="year"&&o.jsxs("div",{children:[o.jsxs(te,{children:["Term ",e==="term"?"*":""]}),o.jsx("select",{value:i,onChange:P=>a(P.target.value),style:Pe,children:e==="term"?ui.map(P=>o.jsx("option",{value:P,children:P},P)):o.jsxs(o.Fragment,{children:[o.jsx("option",{value:"All",children:"All"}),ui.map(P=>o.jsx("option",{value:P,children:P},P))]})})]}),e!=="student"&&o.jsxs("div",{children:[o.jsxs(te,{children:["Class ",e==="class"?"*":""]}),o.jsx("select",{value:c,onChange:P=>u(P.target.value),style:Pe,children:e==="class"?v.map(P=>o.jsx("option",{value:P,children:P},P)):o.jsxs(o.Fragment,{children:[o.jsx("option",{value:"All",children:"All"}),v.map(P=>o.jsx("option",{value:P,children:P},P))]})})]}),o.jsx("div",{style:{display:"flex",alignItems:"flex-end"},children:o.jsxs(re,{variant:"primary",onClick:Ae,style:{width:"100%",justifyContent:"center"},disabled:e==="student"&&!j,children:[o.jsx(I1,{size:15})," Export PDF"]})})]})]}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, 1fr)",gap:16},children:Z.map((P,G)=>o.jsxs("div",{className:"ai ai-2",style:{background:"#fff",padding:18,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",display:"flex",alignItems:"center",gap:14},children:[o.jsx("div",{style:{width:44,height:44,borderRadius:10,background:P.bg,display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(P.icon,{size:20,color:P.clr})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:11,color:"var(--s500)",fontWeight:500,marginBottom:2},children:P.label}),o.jsx("p",{style:{fontSize:18,fontWeight:700,color:"var(--s900)"},children:P.value})]})]},G))}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20},children:[o.jsxs("div",{className:"ai ai-3",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:18,color:"var(--s800)"},children:"Payments by Term"}),Y.length>0?o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Y.map(P=>o.jsxs("div",{children:[o.jsxs("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:6},children:[o.jsx("span",{style:{fontSize:12,fontWeight:500,color:"var(--s600)"},children:P.term}),o.jsx("span",{style:{fontSize:12,fontWeight:600,color:"var(--s800)"},children:je(P.total)})]}),o.jsx("div",{style:{height:8,background:"var(--s100)",borderRadius:4,overflow:"hidden"},children:o.jsx("div",{style:{height:"100%",background:"var(--g600)",width:`${P.total/oe*100}%`,transition:"width 0.3s"}})})]},P.term))}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"20px 0"},children:"No data available"})]}),o.jsxs("div",{className:"ai ai-4",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:18,color:"var(--s800)"},children:"Payment Status"}),m.length>0?o.jsxs("div",{style:{display:"flex",gap:24},children:[o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"},children:[o.jsxs("svg",{width:"140",height:"140",viewBox:"0 0 140 140",style:{marginBottom:16},children:[o.jsx("circle",{cx:"70",cy:"70",r:"60",fill:"none",stroke:"var(--s100)",strokeWidth:"20"}),o.jsx("circle",{cx:"70",cy:"70",r:"60",fill:"none",stroke:"var(--g600)",strokeWidth:"20",strokeDasharray:`${le/m.length*376.99} 376.99`,strokeLinecap:"round"}),o.jsx("text",{x:"70",y:"75",textAnchor:"middle",fontSize:"24",fontWeight:"700",fill:"var(--s800)",children:le})]}),o.jsx("p",{style:{fontSize:12,color:"var(--s600)",textAlign:"center"},children:"Fully Paid"})]}),o.jsxs("div",{style:{flex:1},children:[o.jsxs("div",{style:{marginBottom:14},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[o.jsx("div",{style:{width:12,height:12,background:"var(--g600)",borderRadius:2}}),o.jsx("span",{style:{fontSize:12,color:"var(--s600)"},children:"Paid"})]}),o.jsxs("p",{style:{fontSize:14,fontWeight:600,color:"var(--s800)"},children:[le," (",(le/m.length*100).toFixed(0),"%)"]})]}),o.jsxs("div",{children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:6},children:[o.jsx("div",{style:{width:12,height:12,background:"var(--r500)",borderRadius:2}}),o.jsx("span",{style:{fontSize:12,color:"var(--s600)"},children:"Outstanding"})]}),o.jsxs("p",{style:{fontSize:14,fontWeight:600,color:"var(--s800)"},children:[fe," (",(fe/m.length*100).toFixed(0),"%)"]})]})]})]}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"40px 0"},children:"No data available"})]})]}),o.jsxs("div",{className:"ai ai-5",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Student Fee Summary"}),m.length>0?o.jsx("div",{style:{overflowX:"auto"},children:o.jsxs("table",{style:{width:"100%",fontSize:13,borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{style:{borderBottom:"1.5px solid var(--s100)"},children:[o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Name"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Class"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Term"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Required"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Paid"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Balance"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"center",fontWeight:600,color:"var(--s600)"},children:"Status"})]})}),o.jsx("tbody",{children:m.map(P=>{const G=(P.feesRequired||0)-(P.feesPaid||0),ve=G<=0;return o.jsxs("tr",{style:{borderBottom:"1px solid var(--s50)"},children:[o.jsx("td",{style:{padding:"10px 12px",color:"var(--s800)"},children:P.name}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:P.classId}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:P.term}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--s800)",fontWeight:500},children:je(P.feesRequired)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--g700)",fontWeight:500},children:je(P.feesPaid)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:ve?"var(--g600)":"var(--r500)",fontWeight:500},children:je(G)}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"center"},children:o.jsx(Ti,{type:ve?"green":"red",children:ve?"Paid":"Outstanding"})})]},P.id)})})]})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:e==="student"&&!j?"Please search and select a student to view their report.":"No students match the selected filters."})]}),o.jsxs("div",{className:"ai ai-6",style:{background:"#fff",padding:20,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,marginBottom:16,color:"var(--s800)"},children:"Payment History"}),S.length>0?o.jsx("div",{style:{overflowX:"auto"},children:o.jsxs("table",{style:{width:"100%",fontSize:13,borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{style:{borderBottom:"1.5px solid var(--s100)"},children:[o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Date"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Student"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Term"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Method"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"right",fontWeight:600,color:"var(--s600)"},children:"Amount"}),o.jsx("th",{style:{padding:"10px 12px",textAlign:"left",fontWeight:600,color:"var(--s600)"},children:"Receipt"})]})}),o.jsx("tbody",{children:[...S].sort((P,G)=>new Date(G.createdAt)-new Date(P.createdAt)).map(P=>{const G=C.find(ve=>ve.id===P.studentId);return o.jsxs("tr",{style:{borderBottom:"1px solid var(--s50)"},children:[o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:new Date(P.createdAt||P.date).toLocaleDateString()}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s800)"},children:(G==null?void 0:G.name)||P.studentName||"Unknown"}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:P.term}),o.jsx("td",{style:{padding:"10px 12px",color:"var(--s600)"},children:P.method}),o.jsx("td",{style:{padding:"10px 12px",textAlign:"right",color:"var(--g700)",fontWeight:500},children:je(P.amount)}),o.jsx("td",{style:{padding:"10px 12px",fontSize:12,color:"var(--s500)",fontFamily:"var(--mono)"},children:P.receiptNumber})]},P.id)})})]})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:"No payment history available."})]})]})}const pP=["UGX","KES","TZS","GHS","NGN","ZMW","USD","EUR"];function mP({school:t,schoolKey:e,refresh:n,onDeleteSchool:r}){var m,S,I,k,A,b,le,fe;const[s,i]=U.useState("school"),[a,c]=U.useState(null),[u,d]=U.useState(!1),[p,y]=U.useState(""),[g,T]=U.useState(!1),[R,C]=U.useState(!1),[V,v]=U.useState({name:((m=t.settings)==null?void 0:m.name)||t.displayName||"",schoolType:t.schoolType||((S=t.settings)==null?void 0:S.schoolType)||"Primary School, Secondary School",email:((I=t.settings)==null?void 0:I.email)||"",phone:((k=t.settings)==null?void 0:k.phone)||"",currency:((A=t.settings)==null?void 0:A.currency)||"UGX",address:((b=t.settings)==null?void 0:b.address)||"",district:((le=t.settings)==null?void 0:le.district)||"",country:((fe=t.settings)==null?void 0:fe.country)||""}),[w,E]=U.useState(""),N=(Y,oe)=>{v(H=>({...H,[Y]:oe})),E("")},M=async()=>{if(!V.name.trim())return E("School name is required.");if(!V.email.trim())return E("Email is required.");if(!V.phone.trim())return E("Phone is required.");T(!0),E("");const Y={name:V.name.trim(),schoolType:V.schoolType,email:V.email.trim(),phone:V.phone.trim(),currency:V.currency,address:V.address.trim(),district:V.district.trim(),country:V.country.trim()},oe=await JR(e,Y);T(!1),oe.success?(c({msg:"Settings saved successfully.",type:"success"}),n()):E(oe.error||"Failed to save settings.")},j=async()=>{if(p.trim().toLowerCase()!==t.displayName.trim().toLowerCase()){E("School name does not match. Please try again.");return}C(!0),await r(e),C(!1)},x=t.admins||[];return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:24},children:[o.jsx("div",{className:"ai ai-0",style:{display:"flex",gap:8,background:"#fff",padding:"12px 16px",borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)",borderBottom:"1px solid var(--s100)"},children:[{id:"school",label:"School",icon:pc},{id:"admins",label:"Admins",icon:bs},{id:"danger",label:"Danger Zone",icon:mh}].map(Y=>{const oe=Y.icon,H=s===Y.id;return o.jsxs("button",{onClick:()=>i(Y.id),style:{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",borderRadius:9,fontSize:13,fontWeight:600,border:"none",background:H?"var(--s100)":"transparent",color:H?"var(--s800)":"var(--s600)",cursor:"pointer",transition:"all var(--tr)"},children:[o.jsx(oe,{size:16}),Y.label]},Y.id)})}),s==="school"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--s800)"},children:"School Information"}),w&&o.jsx(_n,{children:w}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:18,marginBottom:20},children:[o.jsxs("div",{children:[o.jsx(te,{children:"School Name"}),o.jsx(ge,{value:V.name,onChange:Y=>N("name",Y.target.value),placeholder:"Enter school name",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"School Type"}),o.jsx(ge,{value:V.schoolType,style:{marginTop:6,background:"var(--s50)",color:"var(--s500)"},disabled:!0,readOnly:!0}),o.jsx("p",{style:{fontSize:10,color:"var(--s400)",marginTop:4},children:"School type cannot be changed after creation."})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Email"}),o.jsx(ge,{type:"email",value:V.email,onChange:Y=>N("email",Y.target.value),placeholder:"Enter email",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Phone"}),o.jsx(ge,{type:"tel",value:V.phone,onChange:Y=>N("phone",Y.target.value),placeholder:"Enter phone number",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Currency"}),o.jsx("select",{value:V.currency,onChange:Y=>N("currency",Y.target.value),disabled:g,style:{marginTop:6,width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",cursor:"pointer",transition:"all .2s"},children:pP.map(Y=>o.jsx("option",{value:Y,children:Y},Y))})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Address"}),o.jsx(ge,{value:V.address,onChange:Y=>N("address",Y.target.value),placeholder:"Enter address",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{children:[o.jsx(te,{children:"District"}),o.jsx(ge,{value:V.district,onChange:Y=>N("district",Y.target.value),placeholder:"Enter district",style:{marginTop:6},disabled:g})]}),o.jsxs("div",{style:{gridColumn:"1 / -1"},children:[o.jsx(te,{children:"Country"}),o.jsx(ge,{value:V.country,onChange:Y=>N("country",Y.target.value),placeholder:"Enter country",style:{marginTop:6},disabled:g})]})]}),o.jsx(re,{variant:"primary",onClick:M,style:{gap:8},disabled:g,children:g?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:16,className:"spin"})," Saving..."]}):o.jsxs(o.Fragment,{children:[o.jsx(dE,{size:16})," Save Settings"]})})]}),s==="admins"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--s800)"},children:"Admin Accounts"}),o.jsx(gn,{icon:k1,children:"Email addresses associated with this school cannot be changed. Each admin account is tied to a unique email for security purposes."}),x.length>0?o.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:x.map((Y,oe)=>{var H;return o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:"var(--s50)",borderRadius:12,border:"1px solid var(--s100)"},children:[o.jsx(Lc,{size:40,letter:((H=Y.email)==null?void 0:H.charAt(0).toUpperCase())||"A"}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)"},children:Y.email}),o.jsxs("p",{style:{fontSize:12,color:"var(--s500)",marginTop:2},children:["Added ",new Date(Y.createdAt||Date.now()).toLocaleDateString()]})]}),o.jsx(Ti,{type:"green",children:"Active"})]},oe)})}):o.jsx("p",{style:{fontSize:13,color:"var(--s500)",textAlign:"center",padding:"30px"},children:"No admin accounts registered yet."})]}),s==="danger"&&o.jsxs("div",{className:"ai ai-1",style:{background:"#fff",padding:22,borderRadius:"var(--rl)",boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,marginBottom:20,color:"var(--r500)"},children:"Danger Zone"}),o.jsx(_n,{children:"Deleting your school will permanently remove all students, payments, and data. This action cannot be undone."}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16,padding:16,background:"var(--r50)",border:"1.5px solid var(--r100)",borderRadius:12,marginTop:16},children:[o.jsx("div",{style:{width:48,height:48,background:"var(--r100)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(ca,{size:22,color:"var(--r500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--s800)",marginBottom:4},children:"Delete School"}),o.jsxs("p",{style:{fontSize:12,color:"var(--s600)"},children:["Remove ",t.displayName," and all associated data permanently."]})]}),o.jsx(re,{variant:"red",onClick:()=>d(!0),children:"Delete"})]})]}),u&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3},onClick:()=>!R&&d(!1),children:o.jsxs("div",{className:"ai",onClick:Y=>Y.stopPropagation(),style:{background:"#fff",borderRadius:"var(--rxl)",padding:28,maxWidth:420,boxShadow:"var(--sh-xl)",display:"flex",flexDirection:"column",gap:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsx("h3",{style:{fontSize:15,fontWeight:700,color:"var(--s800)"},children:"Confirm Deletion"}),o.jsx("button",{onClick:()=>!R&&d(!1),disabled:R,style:{background:"var(--s100)",border:"none",borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all .2s"},children:o.jsx(Pt,{size:18,color:"var(--s600)"})})]}),o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,padding:12,background:"var(--r50)",border:"1px solid var(--r100)",borderRadius:9},children:[o.jsx(mh,{size:18,color:"var(--r500)",style:{flexShrink:0}}),o.jsxs("span",{style:{fontSize:12,color:"var(--r500)",lineHeight:1.4},children:["This will permanently delete ",o.jsx("strong",{children:t.displayName})," and all data. Type the school name to confirm."]})]}),w&&o.jsx(_n,{children:w}),o.jsxs("div",{children:[o.jsx(te,{children:"School Name"}),o.jsx(ge,{placeholder:"Type school name to confirm",value:p,onChange:Y=>{y(Y.target.value),E("")},style:{marginTop:6},disabled:R})]}),o.jsxs("div",{style:{display:"flex",gap:10},children:[o.jsx(re,{variant:"secondary",onClick:()=>d(!1),style:{flex:1,justifyContent:"center"},disabled:R,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:j,style:{flex:1,justifyContent:"center"},disabled:p.trim().toLowerCase()!==t.displayName.trim().toLowerCase()||R,children:R?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:14,className:"spin"})," Deleting..."]}):"Delete School"})]})]})}),a&&o.jsx(Is,{msg:a.msg,type:a.type,onClose:()=>c(null)})]})}const gP=[{id:"default-1",name:"Construction Fees",description:"Building and infrastructure development"},{id:"default-2",name:"School Trip",description:"Educational trips and excursions"},{id:"default-3",name:"Uniform Fees",description:"School uniforms and attire"},{id:"default-4",name:"Exam Fees",description:"Examination and assessment fees"},{id:"default-5",name:"Sports Fees",description:"Sports activities and equipment"},{id:"default-6",name:"Library Fees",description:"Library membership and resources"},{id:"default-7",name:"Computer Lab Fees",description:"Computer lab usage and maintenance"},{id:"default-8",name:"Development Fund",description:"General school development contributions"},{id:"default-9",name:"Graduation Fees",description:"Graduation ceremony expenses"},{id:"default-10",name:"Other",description:"Miscellaneous payments"}];function yP({school:t,schoolKey:e,refresh:n}){var Ie;const[r,s]=U.useState(""),[i,a]=U.useState("All"),[c,u]=U.useState("All"),[d,p]=U.useState(null),[y,g]=U.useState(!1),[T,R]=U.useState(null),[C,V]=U.useState(null),[v,w]=U.useState(null),[E,N]=U.useState(!1),[M,j]=U.useState(""),[x,m]=U.useState({payerName:"",payerContact:"",categoryId:"",description:"",amount:"",method:"Cash",date:new Date().toISOString().split("T")[0],reference:""}),[S,I]=U.useState({name:"",description:""}),k=t.paymentCategories||[],A=[...gP,...k],b=t.otherPayments||[],le=U.useMemo(()=>b.reduce((L,P)=>L+(P.amount||0),0),[b]),fe=U.useMemo(()=>{let L=[...b].sort((P,G)=>new Date(G.createdAt)-new Date(P.createdAt));if(r.trim()){const P=r.toLowerCase();L=L.filter(G=>{var ve,et,Ot,kt;return((ve=G.payerName)==null?void 0:ve.toLowerCase().includes(P))||((et=G.description)==null?void 0:et.toLowerCase().includes(P))||((Ot=G.receiptNumber)==null?void 0:Ot.toLowerCase().includes(P))||((kt=G.reference)==null?void 0:kt.toLowerCase().includes(P))})}return i!=="All"&&(L=L.filter(P=>P.categoryId===i)),c!=="All"&&(L=L.filter(P=>P.method===c)),L},[b,r,i,c]),Y=U.useMemo(()=>{const L={};return b.forEach(P=>{const G=A.find(et=>et.id===P.categoryId),ve=(G==null?void 0:G.name)||"Unknown";L[ve]=(L[ve]||0)+(P.amount||0)}),Object.entries(L).map(([P,G])=>({name:P,total:G})).sort((P,G)=>G.total-P.total)},[b,A]),oe=()=>{const L="OP",P=Date.now().toString().slice(-8),G=Math.random().toString(36).substring(2,5).toUpperCase();return`${L}-${P}-${G}`},H=()=>{var L;m({payerName:"",payerContact:"",categoryId:((L=A[0])==null?void 0:L.id)||"",description:"",amount:"",method:"Cash",date:new Date().toISOString().split("T")[0],reference:""}),j(""),p({mode:"add"})},X=()=>{I({name:"",description:""}),j(""),g(!0)},z=async()=>{if(!x.payerName.trim())return j("Payer name is required.");if(!x.categoryId)return j("Please select a category.");if(!x.amount||Number(x.amount)<=0)return j("Amount must be greater than zero.");if(!x.date)return j("Please select a date.");N(!0),j("");const L=A.find(et=>et.id===x.categoryId),P=oe(),G={receiptNumber:P,payerName:x.payerName.trim(),payerContact:x.payerContact.trim(),categoryId:x.categoryId,categoryName:(L==null?void 0:L.name)||"Unknown",description:x.description.trim(),amount:Number(x.amount),method:x.method,date:x.date,reference:x.reference.trim()},ve=await cP(e,G);N(!1),ve.success?(w({msg:`Payment recorded. Receipt: ${P}`,type:"success"}),p(null),n()):j(ve.error||"Failed to record payment.")},Z=async()=>{if(!S.name.trim())return j("Category name is required.");if(A.some(G=>G.name.toLowerCase()===S.name.trim().toLowerCase()))return j("A category with this name already exists.");N(!0),j("");const P=await lP(e,S);N(!1),P.success?(w({msg:`Category "${S.name}" added.`,type:"success"}),g(!1),n()):j(P.error||"Failed to add category.")},ce=async()=>{N(!0);const L=await uP(e,T.id);N(!1),L.success?(w({msg:"Payment deleted.",type:"success"}),R(null),n()):w({msg:L.error||"Failed to delete payment.",type:"error"})},Fe={width:"100%",padding:"10px 14px",border:"1.5px solid var(--s200)",borderRadius:9,fontSize:13.5,color:"var(--s800)",background:"#fff",outline:"none",fontFamily:"var(--font)",transition:"all .2s"},Te=({children:L,right:P})=>o.jsx("th",{style:{padding:"11px 16px",textAlign:P?"right":"left",fontSize:10.5,fontWeight:600,color:"var(--s400)",textTransform:"uppercase",letterSpacing:.5,background:"var(--s50)",borderBottom:"1px solid var(--s200)",whiteSpace:"nowrap"},children:L}),Ae=({children:L,style:P={}})=>o.jsx("td",{style:{padding:"12px 16px",borderBottom:"1px solid var(--s100)",color:"var(--s600)",fontSize:13,...P},children:L}),Pe=L=>({"Construction Fees":{bg:"var(--a50)",color:"var(--a600)"},"School Trip":{bg:"var(--b50)",color:"var(--b600)"},"Uniform Fees":{bg:"var(--g50)",color:"var(--g600)"},"Exam Fees":{bg:"#fef3c7",color:"#d97706"},"Sports Fees":{bg:"#fce7f3",color:"#db2777"},"Library Fees":{bg:"#e0e7ff",color:"#4f46e5"},"Computer Lab Fees":{bg:"#ccfbf1",color:"#0d9488"},"Development Fund":{bg:"#f3e8ff",color:"#9333ea"},"Graduation Fees":{bg:"#fef9c3",color:"#ca8a04"},Other:{bg:"var(--s100)",color:"var(--s600)"}})[L]||{bg:"var(--s100)",color:"var(--s600)"};return o.jsxs("div",{children:[o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:16,marginBottom:24},children:[o.jsx("div",{className:"ai",style:{background:"linear-gradient(135deg, var(--g600) 0%, var(--g700) 100%)",borderRadius:"var(--rl)",padding:"24px",color:"#fff",boxShadow:"0 4px 20px rgba(22,163,74,.35)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:13,fontWeight:700,marginBottom:8,textTransform:"uppercase",letterSpacing:1,textShadow:"0 1px 2px rgba(0,0,0,0.2)"},children:"Total Other Payments"}),o.jsxs("p",{style:{fontSize:32,fontWeight:800,textShadow:"0 2px 4px rgba(0,0,0,0.15)"},children:[je(le)," ",o.jsx("span",{style:{fontSize:18,fontWeight:600},children:"UGX"})]}),o.jsxs("p",{style:{fontSize:12,fontWeight:600,marginTop:8,opacity:.95},children:["From ",b.length," transaction",b.length!==1?"s":""]})]}),o.jsx(Uf,{size:48,style:{opacity:.4}})]})}),o.jsx("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:"24px",boxShadow:"var(--sh-sm)",border:"1px solid var(--s100)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,color:"var(--s500)",marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Payment Categories"}),o.jsx("p",{style:{fontSize:28,fontWeight:700,color:"var(--s900)"},children:A.length}),o.jsxs("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:6},children:[k.length," custom categories"]})]}),o.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"var(--b50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(pE,{size:22,color:"var(--b500)"})})]})}),o.jsx("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:"24px",boxShadow:"var(--sh-sm)",border:"1px solid var(--s100)"},children:o.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:12.5,color:"var(--s500)",marginBottom:6,textTransform:"uppercase",letterSpacing:.5},children:"Top Category"}),o.jsx("p",{style:{fontSize:18,fontWeight:700,color:"var(--s900)"},children:((Ie=Y[0])==null?void 0:Ie.name)||"N/A"}),o.jsx("p",{style:{fontSize:13,color:"var(--g600)",fontWeight:600,marginTop:4},children:Y[0]?je(Y[0].total)+" UGX":"-"})]}),o.jsx("div",{style:{width:44,height:44,borderRadius:12,background:"var(--g50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(_h,{size:22,color:"var(--g600)"})})]})})]}),o.jsxs("div",{className:"ai",style:{display:"flex",gap:10,marginBottom:20,flexWrap:"wrap",alignItems:"center"},children:[o.jsxs("div",{style:{position:"relative",flex:"1 1 200px",maxWidth:280},children:[o.jsx(la,{size:15,style:{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",color:"var(--s400)"}}),o.jsx(ge,{style:{paddingLeft:36},placeholder:"Search payments...",value:r,onChange:L=>s(L.target.value)})]}),o.jsxs("select",{className:"inp",style:{...Fe,width:160},value:i,onChange:L=>a(L.target.value),children:[o.jsx("option",{value:"All",children:"All Categories"}),A.map(L=>o.jsx("option",{value:L.id,children:L.name},L.id))]}),o.jsxs("select",{className:"inp",style:{...Fe,width:140},value:c,onChange:L=>u(L.target.value),children:[o.jsx("option",{value:"All",children:"All Methods"}),ua.map(L=>o.jsx("option",{value:L,children:L},L))]}),o.jsxs(re,{variant:"secondary",onClick:X,style:{gap:6},children:[o.jsx(Dg,{size:15})," Add Category"]}),o.jsxs(re,{variant:"primary",onClick:H,children:[o.jsx(nu,{size:15})," Record Payment"]})]}),Y.length>0&&o.jsxs("div",{className:"ai",style:{background:"#fff",borderRadius:"var(--rl)",padding:20,marginBottom:20,boxShadow:"var(--sh-sm)"},children:[o.jsx("h3",{style:{fontSize:14,fontWeight:600,color:"var(--s800)",marginBottom:16},children:"Payments by Category"}),o.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:10},children:Y.map(L=>{const P=Pe(L.name);return o.jsxs("div",{style:{background:P.bg,padding:"10px 16px",borderRadius:10,display:"flex",alignItems:"center",gap:10},children:[o.jsx("span",{style:{fontSize:12,fontWeight:600,color:P.color},children:L.name}),o.jsx("span",{style:{fontSize:13,fontWeight:700,color:P.color},children:je(L.total)})]},L.name)})})]}),o.jsxs("div",{className:"ai ai-1",style:{borderRadius:"var(--rl)",border:"1px solid var(--s200)",overflow:"hidden"},children:[o.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[o.jsx("thead",{children:o.jsxs("tr",{children:[o.jsx(Te,{children:"Receipt"}),o.jsx(Te,{children:"Payer"}),o.jsx(Te,{children:"Category"}),o.jsx(Te,{children:"Description"}),o.jsx(Te,{children:"Method"}),o.jsx(Te,{children:"Date"}),o.jsx(Te,{right:!0,children:"Amount"}),o.jsx(Te,{})]})}),o.jsx("tbody",{children:fe.map(L=>{const P=Pe(L.categoryName);return o.jsxs("tr",{className:"trow",style:{transition:"background .15s"},children:[o.jsx(Ae,{children:o.jsx("span",{style:{fontFamily:"var(--mono)",fontWeight:600,color:"var(--s800)",fontSize:11},children:L.receiptNumber})}),o.jsxs(Ae,{children:[o.jsx("p",{style:{fontWeight:600,color:"var(--s900)",fontSize:13},children:L.payerName}),L.payerContact&&o.jsx("p",{style:{fontSize:11,color:"var(--s400)",marginTop:1},children:L.payerContact})]}),o.jsx(Ae,{children:o.jsx("span",{style:{background:P.bg,color:P.color,padding:"4px 10px",borderRadius:6,fontSize:11,fontWeight:600},children:L.categoryName})}),o.jsx(Ae,{children:o.jsx("p",{style:{fontSize:12,color:"var(--s600)",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:L.description||"-"})}),o.jsx(Ae,{children:o.jsx(Ti,{type:"gray",children:L.method})}),o.jsx(Ae,{style:{fontSize:12},children:L.date}),o.jsx(Ae,{style:{textAlign:"right",fontWeight:700,color:"var(--g700)",fontSize:13.5},children:je(L.amount)}),o.jsx(Ae,{children:o.jsx(re,{variant:"danger",style:{padding:"6px 9px"},onClick:()=>R(L),children:o.jsx(ca,{size:13})})})]},L.id)})})]}),fe.length===0&&o.jsx("div",{style:{textAlign:"center",padding:44,color:"var(--s400)",fontSize:13},children:b.length===0?"No payments yet. Click Record Payment to get started.":"No payments match your filters."})]}),d&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!E&&p(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:520,maxHeight:"90vh",overflowY:"auto",boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:L=>L.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--a50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(_h,{size:20,color:"var(--a600)"})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Record Other Payment"}),o.jsx("p",{style:{fontSize:12,color:"var(--s500)"},children:"Non-fees payment entry"})]})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!E&&p(null),disabled:E,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[M&&o.jsx(_n,{children:M}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Payer Name *"}),o.jsx(ge,{placeholder:"e.g. John Doe or Parent Name",value:x.payerName,onChange:L=>{m({...x,payerName:L.target.value}),j("")},disabled:E})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Contact (Optional)"}),o.jsx(ge,{placeholder:"Phone or email",value:x.payerContact,onChange:L=>m({...x,payerContact:L.target.value}),disabled:E})]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Payment Category *"}),o.jsxs("select",{className:"inp",style:Fe,value:x.categoryId,onChange:L=>{m({...x,categoryId:L.target.value}),j("")},disabled:E,children:[o.jsx("option",{value:"",children:"Select category"}),A.map(L=>o.jsx("option",{value:L.id,children:L.name},L.id))]})]}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Description (Optional)"}),o.jsx(ge,{placeholder:"Additional details about this payment",value:x.description,onChange:L=>m({...x,description:L.target.value}),disabled:E})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Amount (UGX) *"}),o.jsx(ge,{type:"number",placeholder:"0",value:x.amount,onChange:L=>{m({...x,amount:L.target.value}),j("")},disabled:E})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Payment Method *"}),o.jsx("select",{className:"inp",style:Fe,value:x.method,onChange:L=>m({...x,method:L.target.value}),disabled:E,children:ua.map(L=>o.jsx("option",{value:L,children:L},L))})]})]}),o.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[o.jsxs("div",{children:[o.jsx(te,{children:"Date *"}),o.jsx(ge,{type:"date",value:x.date,onChange:L=>m({...x,date:L.target.value}),disabled:E})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Reference (Optional)"}),o.jsx(ge,{placeholder:"Transaction ID, etc.",value:x.reference,onChange:L=>m({...x,reference:L.target.value}),disabled:E})]})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>p(null),disabled:E,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:z,disabled:E,children:E?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Recording..."]}):"Record Payment"})]})]})}),y&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!E&&g(!1),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:420,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:L=>L.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:10,background:"var(--b50)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Dg,{size:20,color:"var(--b600)"})}),o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Add Payment Category"})]}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!E&&g(!1),disabled:E,children:o.jsx(Pt,{size:19})})]}),o.jsxs("div",{style:{padding:"0 24px 22px"},children:[M&&o.jsx(_n,{children:M}),o.jsxs("div",{style:{marginBottom:14},children:[o.jsx(te,{children:"Category Name *"}),o.jsx(ge,{placeholder:"e.g. PTA Contributions",value:S.name,onChange:L=>{I({...S,name:L.target.value}),j("")},disabled:E})]}),o.jsxs("div",{children:[o.jsx(te,{children:"Description (Optional)"}),o.jsx(ge,{placeholder:"Brief description of this category",value:S.description,onChange:L=>I({...S,description:L.target.value}),disabled:E})]})]}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>g(!1),disabled:E,children:"Cancel"}),o.jsx(re,{variant:"primary",onClick:Z,disabled:E,children:E?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:15,className:"spin"})," Adding..."]}):"Add Category"})]})]})}),T&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(15,23,42,.42)",backdropFilter:"blur(6px)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:20},onClick:()=>!E&&R(null),children:o.jsxs("div",{className:"modal-a",style:{background:"#fff",borderRadius:"var(--rxl)",width:"100%",maxWidth:410,boxShadow:"0 24px 60px rgba(0,0,0,.2)"},onClick:L=>L.stopPropagation(),children:[o.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",padding:"22px 24px 14px"},children:[o.jsx("p",{style:{fontSize:17,fontWeight:700,color:"var(--s900)"},children:"Delete Payment"}),o.jsx("button",{style:{background:"none",border:"none",cursor:"pointer",color:"var(--s400)",padding:2},onClick:()=>!E&&R(null),disabled:E,children:o.jsx(Pt,{size:19})})]}),o.jsx("div",{style:{padding:"0 24px 22px"},children:o.jsxs("p",{style:{fontSize:13.5,color:"var(--s600)",lineHeight:1.6},children:["Are you sure you want to delete the payment of ",o.jsxs("strong",{children:[je(T.amount)," UGX"]})," from ",o.jsx("strong",{children:T.payerName}),"? This cannot be undone."]})}),o.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:9,padding:"16px 24px 22px",borderTop:"1px solid var(--s100)"},children:[o.jsx(re,{variant:"secondary",onClick:()=>R(null),disabled:E,children:"Cancel"}),o.jsx(re,{variant:"red",onClick:ce,disabled:E,children:E?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:14,className:"spin"})," Deleting..."]}):o.jsxs(o.Fragment,{children:[o.jsx(ca,{size:14})," Delete"]})})]})]})}),v&&o.jsx(Is,{msg:v.msg,type:v.type,onClose:()=>w(null)})]})}function Mc({children:t,headerRight:e}){return o.jsxs("div",{className:"auth-shell",style:{width:"100%",minHeight:"100vh",background:"var(--s50)",display:"flex",flexDirection:"column",fontFamily:"var(--font)"},children:[o.jsx("style",{children:A1}),o.jsxs("div",{style:{padding:"0 24px",height:56,display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--s100)",background:"#fff",flexShrink:0},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10},children:[o.jsx("div",{style:{width:32,height:32,borderRadius:9,overflow:"hidden",boxShadow:"0 2px 8px rgba(22,163,74,.15)"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsx("span",{style:{fontSize:16,fontWeight:800,color:"var(--s900)",letterSpacing:"-.2px"},children:"myFeesTracker"})]}),e&&o.jsx("div",{children:e})]}),o.jsx("div",{style:{flex:"1 1 auto",display:"flex",alignItems:"center",justifyContent:"center",width:"100%",padding:"40px 16px"},children:t}),o.jsx("div",{style:{padding:"20px 24px",textAlign:"center",flexShrink:0,borderTop:"1px solid var(--s100)"},children:o.jsx("p",{style:{color:"var(--s400)",fontSize:12.5,fontWeight:500,margin:0},children:"© 2026 myFeesTracker by Geowise Media. All rights reserved."})})]})}const vP={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},xP={width:52,height:52,borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",overflow:"hidden"};function _P({onCreateSchool:t,onSignIn:e}){return o.jsx(Mc,{children:o.jsxs("div",{className:"ai",style:vP,children:[o.jsxs("div",{style:{textAlign:"center",marginBottom:22},children:[o.jsx("div",{style:xP,children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:23,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"myFeesTracker"}),o.jsx("p",{style:{fontSize:13,color:"var(--s400)",marginTop:4},children:"What would you like to do?"})]}),o.jsxs(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"13px 0",fontSize:14.5,marginBottom:10},onClick:t,children:[o.jsx(nu,{size:17})," Create a New School"]}),o.jsxs(re,{variant:"secondary",style:{width:"100%",justifyContent:"center",padding:"13px 0",fontSize:14.5},onClick:e,children:[o.jsx(jn,{size:17})," Sign In to Existing School"]})]})})}const Fc=async t=>{if(!t)return!1;try{return await J1(t),t.emailVerified}catch(e){return console.error("Error checking email verification:",e),!1}},Wo=async t=>{if(!t)return{success:!1,error:"No user provided"};try{return await iI(t),{success:!0}}catch(e){return console.error("Error sending verification email:",e),e.code==="auth/too-many-requests"?{success:!1,error:"Too many requests. Please wait a moment before trying again."}:{success:!1,error:e.message}}},u0=t=>{const e=[];return t.length<8&&e.push("At least 8 characters"),/[A-Z]/.test(t)||e.push("At least one uppercase letter"),/[a-z]/.test(t)||e.push("At least one lowercase letter"),/[0-9]/.test(t)||e.push("At least one number"),/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(t)||e.push("At least one symbol (!@#$%^&*...)"),{isValid:e.length===0,errors:e,strength:wP(t)}},wP=t=>{let e=0;return t.length>=8&&e++,t.length>=12&&e++,/[A-Z]/.test(t)&&e++,/[a-z]/.test(t)&&e++,/[0-9]/.test(t)&&e++,/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(t)&&e++,e<=2?{level:"weak",color:"var(--r500)",percent:25}:e<=4?{level:"fair",color:"var(--a500)",percent:50}:e<=5?{level:"good",color:"var(--b500)",percent:75}:{level:"strong",color:"var(--g500)",percent:100}},d0={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},SP={width:52,height:52,background:"linear-gradient(135deg,var(--g600),var(--g700))",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",boxShadow:"0 4px 14px rgba(22,163,74,.3)"};function EP({onDone:t,onBack:e}){const[n,r]=U.useState("type"),[s,i]=U.useState(""),[a,c]=U.useState(""),[u,d]=U.useState(""),[p,y]=U.useState(""),[g,T]=U.useState(""),[R,C]=U.useState(""),[V,v]=U.useState(!1),[w,E]=U.useState(!1),[N,M]=U.useState(""),[j,x]=U.useState(null),[m,S]=U.useState(!1),[I,k]=U.useState(!1),[A,b]=U.useState(!1),[le,fe]=U.useState(!1),[Y,oe]=U.useState(!1),[H,X]=U.useState(null),[z,Z]=U.useState(null),[ce,Fe]=U.useState(0),Te={type:"School Type",name:"School Name",email1:"Admin Email 1","verify-email1":"Verify Email 1",email2:"Admin Email 2","verify-email2":"Verify Email 2"},Ae=["type","name","email1","verify-email1","email2","verify-email2"],Pe=Ae.indexOf(n)/Ae.length*100,Ie=B=>{r(B),Fe(ae=>ae+1)},L=u0(g),P=u0(R),G=()=>{if(!s)return M("Please select a school type.");M(""),Ie("name")},ve=async()=>{if(!a.trim())return M("Please enter your school name.");if(a.trim().length<3)return M("School name must be at least 3 characters.");S(!0),M("");const B=await nw(a);if(S(!1),B.success)return M("This school name is already taken.");Ie("email1")},et=async()=>{if(!u.trim())return M("Please enter an email address.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u.trim()))return M("Please enter a valid email.");if(!L.isValid)return M("Password must contain: "+L.errors.join(", "));M(""),S(!0);try{const B=await iy(Oc,u.trim(),g);X(B.user);const ae=await Wo(B.user);S(!1),ae.success&&(fe(!0),x({msg:"Verification email sent to "+u.trim(),type:"info"})),Ie("verify-email1")}catch(B){S(!1),B.code==="auth/email-already-in-use"?M("This email is already registered. Please use a different email or sign in."):M(B.message||"Failed to create account.")}},Ot=async()=>{if(!p.trim())return M("Please enter the second email.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return M("Please enter a valid email.");if(p.trim().toLowerCase()===u.trim().toLowerCase())return M("Emails must be different.");if(!P.isValid)return M("Password must contain: "+P.errors.join(", "));M(""),S(!0);try{const B=await iy(Oc,p.trim(),R);Z(B.user);const ae=await Wo(B.user);S(!1),ae.success&&(oe(!0),x({msg:"Verification email sent to "+p.trim(),type:"info"})),Ie("verify-email2")}catch(B){S(!1),B.code==="auth/email-already-in-use"?M("This email is already registered. Please use a different email."):M(B.message||"Failed to create account.")}},kt=async(B,ae,ze)=>{b(!0);const Ct=await Wo(B);b(!1),Ct.success?(ze(!0),x({msg:"Verification email sent to "+ae,type:"info"})):M(Ct.error||"Failed to send verification email.")},qt=async()=>{S(!0),M("");const B=await QR(a,u,p,s);if(!B.success){S(!1),M(B.error||"Failed to create school.");return}S(!1),r("done"),setTimeout(()=>t(B.schoolId,u.trim().toLowerCase()),1800)},ht=()=>{M(""),n==="verify-email2"?(Z(null),oe(!1),Ie("email2")):n==="verify-email1"?(X(null),fe(!1),Ie("email1")):n==="email2"?Ie("verify-email1"):n==="email1"?Ie("name"):n==="name"?Ie("type"):e()},at=({validation:B})=>o.jsxs("div",{style:{marginTop:8},children:[o.jsx("div",{style:{display:"flex",gap:4,marginBottom:4},children:[1,2,3,4].map(ae=>o.jsx("div",{style:{flex:1,height:4,borderRadius:2,background:ae<=B.strength.percent/25?B.strength.color:"var(--s200)"}},ae))}),o.jsxs("p",{style:{fontSize:11,color:B.strength.color,fontWeight:500},children:["Password strength: ",B.strength.level]})]}),O=({password:B})=>{const ae=[{label:"8+ characters",met:B.length>=8},{label:"Uppercase letter",met:/[A-Z]/.test(B)},{label:"Lowercase letter",met:/[a-z]/.test(B)},{label:"Number",met:/[0-9]/.test(B)},{label:"Symbol (!@#$...)",met:/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(B)}];return o.jsxs("div",{style:{marginTop:8,padding:10,background:"var(--s50)",borderRadius:8},children:[o.jsx("p",{style:{fontSize:11,fontWeight:600,color:"var(--s600)",marginBottom:6},children:"Password requirements:"}),o.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4},children:ae.map((ze,Ct)=>o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:4},children:[o.jsx("div",{style:{width:14,height:14,borderRadius:"50%",background:ze.met?"var(--g500)":"var(--s200)",display:"flex",alignItems:"center",justifyContent:"center"},children:ze.met&&o.jsx(mn,{size:10,color:"#fff"})}),o.jsx("span",{style:{fontSize:10,color:ze.met?"var(--g700)":"var(--s500)"},children:ze.label})]},Ct))})]})};return n==="done"?o.jsxs(Mc,{children:[o.jsx("div",{className:"ai",style:d0,children:o.jsxs("div",{style:{textAlign:"center",padding:"44px 0 24px"},children:[o.jsx("div",{className:"pulse",style:{width:78,height:78,background:"linear-gradient(135deg,var(--g100),var(--g200))",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 20px",boxShadow:"0 6px 24px rgba(22,163,74,.25)"},children:o.jsx(mn,{size:38,color:"var(--g700)"})}),o.jsx("p",{style:{fontSize:22,fontWeight:800,color:"var(--s900)"},children:"School Created!"}),o.jsxs("p",{style:{fontSize:13.5,color:"var(--s500)",marginTop:8,lineHeight:1.6},children:['"',a.trim(),'" has been set up as a ',s,".",o.jsx("br",{}),"Logging you in…"]}),o.jsx("div",{style:{marginTop:28,display:"flex",justifyContent:"center"},children:o.jsx(ke,{size:30,color:"var(--g600)",className:"spin"})})]})}),j&&o.jsx(Is,{msg:j.msg,type:j.type,onClose:()=>x(null)})]}):o.jsxs(Mc,{headerRight:o.jsxs("button",{onClick:e,style:{background:"none",border:"none",color:"var(--s500)",fontSize:13,cursor:"pointer",fontFamily:"var(--font)"},children:["Already have an account? ",o.jsx("span",{style:{color:"var(--g600)",fontWeight:600,textDecoration:"underline"},children:"Sign In"})]}),children:[j&&o.jsx(Is,{msg:j.msg,type:j.type,onClose:()=>x(null)}),o.jsxs("div",{style:d0,children:[o.jsxs(re,{variant:"ghost",style:{padding:"4px 0",marginBottom:14,fontSize:12.5},onClick:ht,children:[o.jsx(gh,{size:14})," Back"]}),o.jsx("div",{style:{background:"var(--s100)",borderRadius:8,height:5,marginBottom:24,overflow:"hidden"},children:o.jsx("div",{className:"pf",style:{width:`${Pe}%`,height:"100%",borderRadius:8,transition:"width .5s cubic-bezier(.4,0,.2,1)"}})}),o.jsxs("div",{style:{textAlign:"center",marginBottom:20},children:[o.jsx("div",{style:{...SP,overflow:"hidden",padding:0},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:21,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"Create Your School"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)",marginTop:4},children:Te[n]})]}),N&&o.jsx(_n,{children:N}),o.jsxs("div",{className:"ai",children:[n==="type"&&o.jsxs("div",{children:[o.jsx(gn,{icon:pc,children:"Select the type of school you are registering."}),o.jsx(te,{children:"School Type *"}),o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12,marginTop:10},children:[o.jsxs("div",{onClick:()=>{i("Primary School"),M("")},style:{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:12,border:s==="Primary School"?"2px solid var(--g500)":"1.5px solid var(--s200)",background:s==="Primary School"?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx("div",{style:{width:48,height:48,borderRadius:12,background:s==="Primary School"?"var(--g100)":"var(--s100)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(hE,{size:24,color:s==="Primary School"?"var(--g600)":"var(--s500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:"Primary School"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s500)",marginTop:2},children:"Baby Class, Middle, Top, P1 - P7"})]}),o.jsx("div",{style:{width:22,height:22,borderRadius:"50%",border:s==="Primary School"?"none":"2px solid var(--s300)",background:s==="Primary School"?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:s==="Primary School"&&o.jsx(mn,{size:14,color:"#fff"})})]}),o.jsxs("div",{onClick:()=>{i("Secondary School"),M("")},style:{display:"flex",alignItems:"center",gap:14,padding:"16px 18px",borderRadius:12,border:s==="Secondary School"?"2px solid var(--g500)":"1.5px solid var(--s200)",background:s==="Secondary School"?"var(--g50)":"#fff",cursor:"pointer",transition:"all .2s"},children:[o.jsx("div",{style:{width:48,height:48,borderRadius:12,background:s==="Secondary School"?"var(--g100)":"var(--s100)",display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(T1,{size:24,color:s==="Secondary School"?"var(--g600)":"var(--s500)"})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14,fontWeight:700,color:"var(--s900)"},children:"Secondary School"}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s500)",marginTop:2},children:"S1 - S6"})]}),o.jsx("div",{style:{width:22,height:22,borderRadius:"50%",border:s==="Secondary School"?"none":"2px solid var(--s300)",background:s==="Secondary School"?"var(--g500)":"transparent",display:"flex",alignItems:"center",justifyContent:"center"},children:s==="Secondary School"&&o.jsx(mn,{size:14,color:"#fff"})})]})]}),o.jsxs(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:G,children:["Continue ",o.jsx(ms,{size:16})]})]}),n==="name"&&o.jsxs("div",{children:[o.jsxs(gn,{icon:pc,children:["Enter a unique name for your ",s.toLowerCase(),"."]}),o.jsx(te,{children:"School Name *"}),o.jsx(ge,{placeholder:"e.g. Kampala Academy",value:a,onChange:B=>{c(B.target.value),M("")},onKeyDown:B=>B.key==="Enter"&&ve()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:ve,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(ms,{size:16})]})})]}),n==="email1"&&o.jsxs("div",{children:[o.jsx(gn,{icon:jn,children:"Register the first administrator email and create a strong password."}),o.jsx(te,{children:"Administrator Email 1 *"}),o.jsx(ge,{type:"email",placeholder:"admin1@yourschool.com",value:u,onChange:B=>{d(B.target.value),M("")}}),o.jsx(te,{style:{marginTop:12},children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ge,{type:V?"text":"password",placeholder:"Create a strong password",value:g,onChange:B=>{T(B.target.value),M("")},onKeyDown:B=>B.key==="Enter"&&et(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>v(!V),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:V?o.jsx(yh,{size:18}):o.jsx(vh,{size:18})})]}),g&&o.jsxs(o.Fragment,{children:[o.jsx(at,{validation:L}),o.jsx(O,{password:g})]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:et,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Creating…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(ms,{size:16})]})})]}),n==="email2"&&o.jsxs("div",{children:[o.jsx(gn,{icon:jn,children:"Register the second administrator email. Only these 2 emails can access this school."}),o.jsx(te,{children:"Administrator Email 2 *"}),o.jsx(ge,{type:"email",placeholder:"admin2@yourschool.com",value:p,onChange:B=>{y(B.target.value),M("")}}),o.jsx(te,{style:{marginTop:12},children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ge,{type:w?"text":"password",placeholder:"Create a strong password",value:R,onChange:B=>{C(B.target.value),M("")},onKeyDown:B=>B.key==="Enter"&&Ot(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>E(!w),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:w?o.jsx(yh,{size:18}):o.jsx(vh,{size:18})})]}),R&&o.jsxs(o.Fragment,{children:[o.jsx(at,{validation:P}),o.jsx(O,{password:R})]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:Ot,disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Creating…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(ms,{size:16})]})})]}),n==="verify-email1"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(aa,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Verify your first email"}),o.jsx("div",{style:{marginTop:6},children:le?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:u.trim()}),". Click the link in your email to verify this address."]}):o.jsxs(o.Fragment,{children:["Click the button below to send a verification email to ",o.jsx("strong",{children:u.trim()}),"."]})})]})]}),le&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(ke,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:le?"ghost":"secondary",style:{fontSize:12.5,padding:le?"8px 0":"10px 16px",color:le?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:()=>kt(H,u.trim(),fe),disabled:A,children:[A?o.jsx(ke,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{k(!0);const B=await Fc(H);k(!1),B?Ie("email2"):M("Email not verified yet. Please check your inbox and click the verification link.")},disabled:I,children:I?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["I've Verified My Email ",o.jsx(mn,{size:16})]})})]}),n==="verify-email2"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(aa,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Verify your second email"}),o.jsx("div",{style:{marginTop:6},children:Y?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:p.trim()}),". Click the link in your email to verify this address."]}):o.jsxs(o.Fragment,{children:["Click the button below to send a verification email to ",o.jsx("strong",{children:p.trim()}),"."]})})]})]}),Y&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(ke,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:Y?"ghost":"secondary",style:{fontSize:12.5,padding:Y?"8px 0":"10px 16px",color:Y?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:()=>kt(z,p.trim(),oe),disabled:A,children:[A?o.jsx(ke,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{k(!0);const B=await Fc(z);k(!1),B?qt():M("Email not verified yet. Please check your inbox and click the verification link.")},disabled:I||m,children:I||m?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," ",m?"Creating School…":"Checking…"]}):o.jsxs(o.Fragment,{children:["Create School ",o.jsx(mn,{size:16})]})})]})]},ce)]})]})}const TP={background:"#fff",borderRadius:"var(--rxl)",padding:"38px 34px 32px",width:"100%",maxWidth:430,boxShadow:"var(--sh-xl)",position:"relative",zIndex:1,border:"1px solid rgba(22,163,74,.08)"},bP={width:52,height:52,background:"linear-gradient(135deg,var(--g600),var(--g700))",borderRadius:15,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 12px",boxShadow:"0 4px 14px rgba(22,163,74,.3)"};function IP({onDone:t,onBack:e}){const[n,r]=U.useState("school"),[s,i]=U.useState(""),[a,c]=U.useState(""),[u,d]=U.useState(null),[p,y]=U.useState(""),[g,T]=U.useState(""),[R,C]=U.useState(null),[V,v]=U.useState(!1),[w,E]=U.useState(""),[N,M]=U.useState(!1),[j,x]=U.useState(null),[m,S]=U.useState(!1),[I,k]=U.useState(!1),[A,b]=U.useState(!1),[le,fe]=U.useState(!1),[Y,oe]=U.useState(!1),[H,X]=U.useState(0),z=L=>{r(L),X(P=>P+1)},Z=async()=>{if(!s.trim())return T("Please enter your school name.");v(!0),T("");const L=await nw(s);if(v(!1),!L.success)return T("No school found with that name.");const P=s.trim().toLowerCase().replace(/\s+/g,"-");c(P),d(L.data),z("email")},ce=async()=>{if(!p.trim())return T("Please enter your email.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return T("Please enter a valid email.");v(!0),T("");const L=await XR(a,p);if(v(!1),!L.success)return T("Error checking email. Please try again.");if(!L.authorized)return T("This email is not registered for this school.");z("password")},Fe=async()=>{if(!w.trim()||w.length<6)return T("Password must be at least 6 characters.");T(""),v(!0);try{const L=await sI(Oc,p.trim(),w);x(L.user),v(!1),await Fc(L.user)?t(a,p.trim().toLowerCase()):((await Wo(L.user)).success&&(b(!0),C({msg:"Verification email sent. Please verify to continue.",type:"info"})),z("email-verify"))}catch(L){v(!1),L.code==="auth/wrong-password"||L.code==="auth/invalid-credential"?T("Incorrect password. Please try again."):L.code==="auth/user-not-found"?T("No account found with this email."):L.code==="auth/too-many-requests"?T("Too many failed attempts. Please try again later."):T(L.message||"Failed to sign in.")}},Te=async()=>{if(!p.trim())return T("Please enter your email address first.");if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.trim()))return T("Please enter a valid email.");v(!0),T("");const L=await aP(p.trim());v(!1),L.success?(oe(!0),C({msg:"Password reset email sent! Check your inbox.",type:"success"})):L.error.includes("user-not-found")?T("No account found with this email."):T(L.error||"Failed to send reset email.")},Ae=async()=>{k(!0);const L=await Wo(j);k(!1),L.success?(b(!0),C({msg:"Verification email sent to "+p.trim(),type:"info"})):T(L.error||"Failed to send verification email.")},Pe=()=>{T(""),fe(!1),oe(!1),n==="email-verify"?(x(null),b(!1),z("password")):n==="password"?z("email"):n==="email"?z("school"):e()},Ie=n==="school"?"Enter your school name":n==="email"?"Enter your registered email":n==="password"?le?"Reset your password":"Enter your password":"Verify your email address";return o.jsxs(Mc,{headerRight:o.jsxs("button",{onClick:e,style:{background:"none",border:"none",color:"var(--s500)",fontSize:13,cursor:"pointer",fontFamily:"var(--font)"},children:["Don't have an account? ",o.jsx("span",{style:{color:"var(--g600)",fontWeight:600,textDecoration:"underline"},children:"Create one"})]}),children:[R&&o.jsx(Is,{msg:R.msg,type:R.type,onClose:()=>C(null)}),o.jsxs("div",{style:TP,children:[o.jsxs(re,{variant:"ghost",style:{padding:"4px 0",marginBottom:14,fontSize:12.5},onClick:Pe,children:[o.jsx(gh,{size:14})," Back"]}),o.jsxs("div",{style:{textAlign:"center",marginBottom:20},children:[o.jsx("div",{style:{...bP,overflow:"hidden",padding:0},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:15}})}),o.jsx("p",{style:{fontSize:21,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:"Sign In"}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)",marginTop:4},children:Ie})]}),g&&o.jsx(_n,{children:g}),o.jsxs("div",{className:"ai",children:[n==="school"&&o.jsxs("div",{children:[o.jsx(gn,{icon:pc,children:"Enter the name of the school you registered."}),o.jsx(te,{children:"School Name *"}),o.jsx(ge,{placeholder:"e.g. XXX Academy",value:s,onChange:L=>{i(L.target.value),T("")},onKeyDown:L=>L.key==="Enter"&&Z()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:Z,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(ms,{size:16})]})})]}),n==="email"&&o.jsxs("div",{children:[o.jsxs(gn,{icon:jn,children:["Enter one of the two registered admin emails for ",o.jsx("strong",{children:u==null?void 0:u.displayName}),"."]}),o.jsx(te,{children:"Email Address *"}),o.jsx(ge,{type:"email",placeholder:"admin@yourschool.com",value:p,onChange:L=>{y(L.target.value),T("")},onKeyDown:L=>L.key==="Enter"&&ce()}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:ce,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["Continue ",o.jsx(ms,{size:16})]})})]}),n==="password"&&!le&&o.jsxs("div",{children:[o.jsxs(gn,{icon:oE,children:["Enter your password for ",o.jsx("strong",{children:p.trim()}),"."]}),o.jsx(te,{children:"Password *"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx(ge,{type:N?"text":"password",placeholder:"Enter your password",value:w,onChange:L=>{E(L.target.value),T("")},onKeyDown:L=>L.key==="Enter"&&Fe(),style:{paddingRight:40}}),o.jsx("button",{type:"button",onClick:()=>M(!N),style:{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",cursor:"pointer",color:"var(--s400)"},children:N?o.jsx(yh,{size:18}):o.jsx(vh,{size:18})})]}),o.jsx("button",{type:"button",onClick:()=>fe(!0),style:{background:"none",border:"none",color:"var(--g600)",fontSize:12.5,fontWeight:500,cursor:"pointer",marginTop:10,textDecoration:"underline"},children:"Forgot your password?"}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:16},onClick:Fe,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Signing in…"]}):o.jsxs(o.Fragment,{children:["Sign In ",o.jsx(mn,{size:16})]})})]}),n==="password"&&le&&o.jsxs("div",{children:[o.jsxs(gn,{icon:lE,children:["We'll send a password reset link to ",o.jsx("strong",{children:p.trim()}),"."]}),Y?o.jsxs("div",{style:{textAlign:"center",padding:"20px 0"},children:[o.jsx("div",{style:{width:64,height:64,background:"var(--g50)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"},children:o.jsx(mn,{size:32,color:"var(--g600)"})}),o.jsx("p",{style:{fontSize:15,fontWeight:600,color:"var(--s800)",marginBottom:8},children:"Reset Email Sent!"}),o.jsxs("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.6},children:["Check your inbox at ",o.jsx("strong",{children:p.trim()})," and click the reset link to create a new password."]}),o.jsxs(re,{variant:"secondary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5,marginTop:20},onClick:()=>{fe(!1),oe(!1)},children:[o.jsx(gh,{size:16})," Back to Sign In"]})]}):o.jsxs(o.Fragment,{children:[o.jsx("div",{style:{background:"var(--b50)",border:"1px solid var(--b200)",borderRadius:10,padding:14,marginBottom:16},children:o.jsxs("p",{style:{fontSize:13,color:"var(--b700)",lineHeight:1.5},children:[o.jsx("strong",{children:"Email:"})," ",p.trim()]})}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:Te,disabled:V,children:V?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Sending…"]}):o.jsxs(o.Fragment,{children:[o.jsx(jn,{size:16})," Send Reset Link"]})}),o.jsx(re,{variant:"ghost",style:{width:"100%",justifyContent:"center",padding:"10px 0",fontSize:13,marginTop:10,color:"var(--s500)"},onClick:()=>fe(!1),children:"Cancel"})]})]}),n==="email-verify"&&o.jsxs("div",{children:[o.jsxs("div",{style:{background:"#fff3cd",border:"1px solid #ffeaa7",borderRadius:12,padding:12,marginBottom:20,display:"flex",gap:10,alignItems:"flex-start"},children:[o.jsx(aa,{size:20,style:{color:"#f59e0b",flexShrink:0,marginTop:2}}),o.jsxs("div",{style:{fontSize:13.5,color:"#92400e",lineHeight:1.5},children:[o.jsx("strong",{children:"Email Verification Required"}),o.jsx("div",{style:{marginTop:6},children:A?o.jsxs(o.Fragment,{children:["We sent a verification link to ",o.jsx("strong",{children:p.trim()}),". Click the link in your email to verify your account."]}):o.jsx(o.Fragment,{children:"For security, please verify your email address. Click the button below to receive a verification email."})})]})]}),A&&o.jsxs(o.Fragment,{children:[o.jsx(te,{children:"Waiting for verification..."}),o.jsxs("div",{style:{marginBottom:20,padding:16,background:"var(--s50)",borderRadius:12,textAlign:"center"},children:[o.jsx(ke,{size:28,className:"spin",style:{color:"var(--g600)",margin:"0 auto 8px"}}),o.jsx("p",{style:{fontSize:13,color:"var(--s600)",marginBottom:4},children:"Checking for verification..."}),o.jsx("p",{style:{fontSize:12,color:"var(--s400)"},children:"This page will update once you verify your email."})]})]}),o.jsxs(re,{variant:A?"ghost":"secondary",style:{fontSize:12.5,padding:A?"8px 0":"10px 16px",color:A?"var(--a500)":"var(--s700)",width:"100%",marginBottom:12,justifyContent:"center"},onClick:Ae,disabled:I,children:[I?o.jsx(ke,{size:14,className:"spin",style:{marginRight:6}}):o.jsx(jn,{size:14,style:{marginRight:6}}),"Send Verification Email"]}),o.jsx(re,{variant:"primary",style:{width:"100%",justifyContent:"center",padding:"12px 0",fontSize:14.5},onClick:async()=>{S(!0);const L=await Fc(j);S(!1),L?t(a,p.trim().toLowerCase()):T("Email not verified yet. Please check your inbox and click the verification link.")},disabled:m,children:m?o.jsxs(o.Fragment,{children:[o.jsx(ke,{size:17,className:"spin"})," Checking…"]}):o.jsxs(o.Fragment,{children:["I've Verified My Email ",o.jsx(mn,{size:16})]})})]})]},H)]})]})}function kP(){var M,j,x,m;const[t,e]=U.useState("welcome"),[n,r]=U.useState(null),[s,i]=U.useState(null),[a,c]=U.useState(null),[u,d]=U.useState("dashboard"),[p,y]=U.useState(!1),[g,T]=U.useState(!1),[R,C]=U.useState(!1),[,V]=U.useState(0),v=U.useCallback(async()=>{if(n){const S=await Zt(n);S.success&&i(S.data)}V(S=>S+1)},[n]);U.useEffect(()=>{n&&t==="app"&&(y(!0),Zt(n).then(S=>{y(!1),S.success?i(S.data):e("welcome")}))},[n,t]);const w=[{id:"dashboard",label:"Dashboard",icon:aE},{id:"students",label:"Students",icon:bs},{id:"payments",label:"Payments",icon:b1},{id:"reports",label:"Reports",icon:Ei},{id:"settings",label:"Settings",icon:fE},{id:"other-payments",label:"Other Payments",icon:_h}],E={dashboard:{title:"Dashboard",sub:"Overview of your school's fees"},students:{title:"Students",sub:"Manage student records"},payments:{title:"School Fees",sub:"Record and track fee payments"},"other-payments":{title:"Other Payments",sub:"Construction, trips, uniforms & more"},reports:{title:"Reports",sub:"View financial reports"},settings:{title:"Settings",sub:"School and account settings"}};if(t==="welcome")return o.jsx(gE,{onGetStarted:()=>e("choice")});if(t==="choice")return o.jsx(_P,{onCreateSchool:()=>e("create"),onSignIn:()=>e("signin")});if(t==="create")return o.jsx(EP,{onDone:(S,I)=>{r(S),c(I),e("app"),d("dashboard")},onBack:()=>e("choice")});if(t==="signin")return o.jsx(IP,{onDone:(S,I)=>{r(S),c(I),e("app"),d("dashboard")},onBack:()=>e("choice")});if(p||!s)return o.jsxs("div",{style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--g50)",fontFamily:"var(--font)",flexDirection:"column",gap:16},children:[o.jsx(ke,{size:40,className:"spin",style:{color:"var(--g600)"}}),o.jsx("p",{style:{color:"var(--s500)",fontSize:14},children:"Loading..."})]});const N=()=>{switch(u){case"dashboard":return o.jsx(xE,{school:s});case"students":return o.jsx(dP,{school:s,schoolKey:n,refresh:v});case"payments":return o.jsx(hP,{school:s,schoolKey:n,refresh:v});case"other-payments":return o.jsx(yP,{school:s,schoolKey:n,refresh:v});case"reports":return o.jsx(fP,{school:s});case"settings":return o.jsx(mP,{school:s,schoolKey:n,refresh:v,onDeleteSchool:async S=>{await ZR(S),i(null),r(null),c(null),d("dashboard"),e("welcome")}});default:return null}};return o.jsxs("div",{style:{fontFamily:"var(--font)",background:"var(--s50)",minHeight:"100vh",display:"flex",fontSize:14,color:"var(--s800)",overflow:"hidden",height:"100vh",position:"relative"},children:[R&&o.jsx("div",{onClick:()=>C(!1),style:{position:"fixed",inset:0,background:"rgba(0,0,0,0.5)",zIndex:998,display:window.innerWidth<=768?"block":"none"}}),o.jsxs("div",{style:{width:234,background:"#fff",borderRight:"1px solid var(--s200)",display:"flex",flexDirection:"column",flexShrink:0,height:"100vh",overflowX:"hidden",overflowY:"auto",position:window.innerWidth<=768?"fixed":"relative",left:window.innerWidth<=768?R?0:-234:0,top:0,zIndex:999,transition:"left 0.3s ease"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:11,padding:"22px 18px 18px",borderBottom:"1px solid var(--s100)"},children:[o.jsx("div",{style:{width:40,height:40,borderRadius:11,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 3px 10px rgba(22,163,74,.25)",overflow:"hidden"},children:o.jsx("img",{src:"/logo.png",alt:"Logo",style:{width:"100%",height:"100%",objectFit:"cover"}})}),o.jsxs("div",{style:{flex:1},children:[o.jsx("p",{style:{fontSize:14.5,fontWeight:700,color:"var(--s900)",lineHeight:1.2,letterSpacing:"-.2px"},children:"myFeesTracker"}),o.jsx("p",{style:{fontSize:10.5,color:"var(--s400)",marginTop:1},children:s.displayName})]}),window.innerWidth<=768&&o.jsx("button",{onClick:()=>C(!1),style:{background:"transparent",border:"none",color:"var(--s500)",cursor:"pointer",padding:4,display:"flex",alignItems:"center",justifyContent:"center"},children:o.jsx(Pt,{size:20})})]}),o.jsx("nav",{style:{flex:1,padding:"12px 10px",overflowY:"auto"},children:w.map(S=>{const I=u===S.id;return o.jsxs("button",{className:"nb",onClick:()=>{d(S.id),window.innerWidth<=768&&C(!1)},style:{display:"flex",alignItems:"center",gap:11,padding:"10px 14px",borderRadius:9,background:I?"var(--g50)":"transparent",color:I?"var(--g700)":"var(--s600)",fontWeight:I?600:500,cursor:"pointer",border:"none",width:"100%",textAlign:"left",position:"relative",transition:"all .2s cubic-bezier(.4,0,.2,1)",marginBottom:2},children:[I&&o.jsx("div",{style:{position:"absolute",left:0,top:7,bottom:7,width:3,background:"var(--g600)",borderRadius:"0 3px 3px 0"}}),o.jsx(S.icon,{size:17,style:{flexShrink:0}}),S.label]},S.id)})}),o.jsxs("div",{style:{padding:"14px 10px 10px",borderTop:"1px solid var(--s100)"},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:9,background:"var(--s50)",border:"1px solid var(--s100)"},children:[o.jsx(Lc,{size:32,letter:((M=a==null?void 0:a[0])==null?void 0:M.toUpperCase())||"U"}),o.jsxs("div",{style:{flex:1,minWidth:0},children:[o.jsx("p",{style:{fontSize:11.5,fontWeight:600,color:"var(--s900)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:a}),o.jsx("p",{style:{fontSize:10,color:"var(--s400)",marginTop:1},children:s.displayName})]})]}),o.jsxs("button",{className:"bg",onClick:()=>T(!0),style:{display:"flex",alignItems:"center",gap:8,width:"100%",justifyContent:"flex-start",marginTop:8,color:"var(--s500)",padding:"8px 12px",borderRadius:9,background:"transparent",border:"none",cursor:"pointer",fontSize:13,fontWeight:500,transition:"all .2s",fontFamily:"var(--font)"},children:[o.jsx(Vg,{size:15})," Sign Out"]}),o.jsx("div",{className:"site-footer",style:{marginTop:10,borderRadius:8},children:o.jsx("p",{children:"All rights reserved © Geowise Media 2026"})})]})]}),o.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column",overflow:"hidden",minWidth:0},children:[o.jsxs("div",{style:{height:60,background:"#fff",borderBottom:"1px solid var(--s200)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 26px",flexShrink:0},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:16},children:[o.jsx("button",{onClick:()=>C(!0),style:{display:window.innerWidth<=768?"flex":"none",background:"transparent",border:"none",color:"var(--s700)",cursor:"pointer",padding:8,borderRadius:8,alignItems:"center",justifyContent:"center"},children:o.jsx(cE,{size:24})}),o.jsxs("div",{children:[o.jsx("p",{style:{fontSize:window.innerWidth<=480?16:19,fontWeight:800,color:"var(--s900)",letterSpacing:"-.3px"},children:(j=E[u])==null?void 0:j.title}),o.jsx("p",{style:{fontSize:11.5,color:"var(--s400)",marginTop:2,display:window.innerWidth<=480?"none":"block"},children:(x=E[u])==null?void 0:x.sub})]})]}),o.jsx(Lc,{size:36,letter:((m=a==null?void 0:a[0])==null?void 0:m.toUpperCase())||"U"})]}),o.jsx("div",{style:{flex:1,padding:window.innerWidth<=480?"16px 16px":"24px 28px",overflowY:"auto"},children:N()})]}),g&&o.jsx("div",{style:{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1e3,padding:"20px"},onClick:()=>T(!1),children:o.jsxs("div",{className:"ai",onClick:S=>S.stopPropagation(),style:{background:"#fff",borderRadius:"var(--rxl)",padding:window.innerWidth<=480?20:28,maxWidth:380,width:"100%",boxShadow:"var(--sh-xl)",display:"flex",flexDirection:"column",gap:18},children:[o.jsxs("div",{style:{display:"flex",alignItems:"center",gap:14},children:[o.jsx("div",{style:{width:48,height:48,background:"var(--a50)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:o.jsx(Vg,{size:22,color:"var(--a500)"})}),o.jsxs("div",{children:[o.jsx("h3",{style:{fontSize:16,fontWeight:700,color:"var(--s900)",marginBottom:4},children:"Sign Out?"}),o.jsx("p",{style:{fontSize:13,color:"var(--s500)",lineHeight:1.4},children:"Are you sure you want to sign out of your account?"})]})]}),o.jsxs("div",{style:{display:"flex",gap:10,flexDirection:window.innerWidth<=480?"column":"row"},children:[o.jsx("button",{onClick:()=>T(!1),style:{flex:1,padding:"12px 20px",borderRadius:10,border:"1.5px solid var(--s200)",background:"#fff",color:"var(--s700)",fontSize:14,fontWeight:600,cursor:"pointer",transition:"all .2s",fontFamily:"var(--font)"},children:"Cancel"}),o.jsx("button",{onClick:()=>{T(!1),i(null),r(null),c(null),d("dashboard"),e("welcome")},style:{flex:1,padding:"12px 20px",borderRadius:10,border:"none",background:"linear-gradient(135deg, var(--a500), var(--gold-dark))",color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",transition:"all .2s",fontFamily:"var(--font)",boxShadow:"0 4px 14px rgba(245, 158, 11, 0.3)"},children:"Yes, Sign Out"})]})]})})]})}Sd.createRoot(document.getElementById("root")).render(o.jsx(Bw.StrictMode,{children:o.jsx(kP,{})}));
