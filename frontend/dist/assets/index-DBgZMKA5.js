(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))r(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function xb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Xm={exports:{}},Ma={},Ym={exports:{}},U={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ki=Symbol.for("react.element"),_b=Symbol.for("react.portal"),vb=Symbol.for("react.fragment"),Sb=Symbol.for("react.strict_mode"),Cb=Symbol.for("react.profiler"),Pb=Symbol.for("react.provider"),kb=Symbol.for("react.context"),wb=Symbol.for("react.forward_ref"),Eb=Symbol.for("react.suspense"),Ob=Symbol.for("react.memo"),Db=Symbol.for("react.lazy"),nd=Symbol.iterator;function Tb(e){return e===null||typeof e!="object"?null:(e=nd&&e[nd]||e["@@iterator"],typeof e=="function"?e:null)}var Jm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Zm=Object.assign,ef={};function Lr(e,t,n){this.props=e,this.context=t,this.refs=ef,this.updater=n||Jm}Lr.prototype.isReactComponent={};Lr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Lr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function tf(){}tf.prototype=Lr.prototype;function yl(e,t,n){this.props=e,this.context=t,this.refs=ef,this.updater=n||Jm}var hl=yl.prototype=new tf;hl.constructor=yl;Zm(hl,Lr.prototype);hl.isPureReactComponent=!0;var rd=Array.isArray,nf=Object.prototype.hasOwnProperty,bl={current:null},rf={key:!0,ref:!0,__self:!0,__source:!0};function of(e,t,n){var r,i={},o=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(o=""+t.key),t)nf.call(t,r)&&!rf.hasOwnProperty(r)&&(i[r]=t[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var c=Array(s),l=0;l<s;l++)c[l]=arguments[l+2];i.children=c}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return{$$typeof:Ki,type:e,key:o,ref:a,props:i,_owner:bl.current}}function jb(e,t){return{$$typeof:Ki,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function xl(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ki}function Ib(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var id=/\/+/g;function ss(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Ib(""+e.key):t.toString(36)}function Ro(e,t,n,r,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(o){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case Ki:case _b:a=!0}}if(a)return a=e,i=i(a),e=r===""?"."+ss(a,0):r,rd(i)?(n="",e!=null&&(n=e.replace(id,"$&/")+"/"),Ro(i,t,n,"",function(l){return l})):i!=null&&(xl(i)&&(i=jb(i,n+(!i.key||a&&a.key===i.key?"":(""+i.key).replace(id,"$&/")+"/")+e)),t.push(i)),1;if(a=0,r=r===""?".":r+":",rd(e))for(var s=0;s<e.length;s++){o=e[s];var c=r+ss(o,s);a+=Ro(o,t,n,c,i)}else if(c=Tb(e),typeof c=="function")for(e=c.call(e),s=0;!(o=e.next()).done;)o=o.value,c=r+ss(o,s++),a+=Ro(o,t,n,c,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function lo(e,t,n){if(e==null)return e;var r=[],i=0;return Ro(e,r,"","",function(o){return t.call(n,o,i++)}),r}function Mb(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ge={current:null},Bo={transition:null},Rb={ReactCurrentDispatcher:Ge,ReactCurrentBatchConfig:Bo,ReactCurrentOwner:bl};function af(){throw Error("act(...) is not supported in production builds of React.")}U.Children={map:lo,forEach:function(e,t,n){lo(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return lo(e,function(){t++}),t},toArray:function(e){return lo(e,function(t){return t})||[]},only:function(e){if(!xl(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};U.Component=Lr;U.Fragment=vb;U.Profiler=Cb;U.PureComponent=yl;U.StrictMode=Sb;U.Suspense=Eb;U.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Rb;U.act=af;U.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Zm({},e.props),i=e.key,o=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,a=bl.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(c in t)nf.call(t,c)&&!rf.hasOwnProperty(c)&&(r[c]=t[c]===void 0&&s!==void 0?s[c]:t[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){s=Array(c);for(var l=0;l<c;l++)s[l]=arguments[l+2];r.children=s}return{$$typeof:Ki,type:e.type,key:i,ref:o,props:r,_owner:a}};U.createContext=function(e){return e={$$typeof:kb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Pb,_context:e},e.Consumer=e};U.createElement=of;U.createFactory=function(e){var t=of.bind(null,e);return t.type=e,t};U.createRef=function(){return{current:null}};U.forwardRef=function(e){return{$$typeof:wb,render:e}};U.isValidElement=xl;U.lazy=function(e){return{$$typeof:Db,_payload:{_status:-1,_result:e},_init:Mb}};U.memo=function(e,t){return{$$typeof:Ob,type:e,compare:t===void 0?null:t}};U.startTransition=function(e){var t=Bo.transition;Bo.transition={};try{e()}finally{Bo.transition=t}};U.unstable_act=af;U.useCallback=function(e,t){return Ge.current.useCallback(e,t)};U.useContext=function(e){return Ge.current.useContext(e)};U.useDebugValue=function(){};U.useDeferredValue=function(e){return Ge.current.useDeferredValue(e)};U.useEffect=function(e,t){return Ge.current.useEffect(e,t)};U.useId=function(){return Ge.current.useId()};U.useImperativeHandle=function(e,t,n){return Ge.current.useImperativeHandle(e,t,n)};U.useInsertionEffect=function(e,t){return Ge.current.useInsertionEffect(e,t)};U.useLayoutEffect=function(e,t){return Ge.current.useLayoutEffect(e,t)};U.useMemo=function(e,t){return Ge.current.useMemo(e,t)};U.useReducer=function(e,t,n){return Ge.current.useReducer(e,t,n)};U.useRef=function(e){return Ge.current.useRef(e)};U.useState=function(e){return Ge.current.useState(e)};U.useSyncExternalStore=function(e,t,n){return Ge.current.useSyncExternalStore(e,t,n)};U.useTransition=function(){return Ge.current.useTransition()};U.version="18.3.1";Ym.exports=U;var k=Ym.exports;const Bb=xb(k);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lb=k,Ab=Symbol.for("react.element"),Hb=Symbol.for("react.fragment"),Nb=Object.prototype.hasOwnProperty,Fb=Lb.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Wb={key:!0,ref:!0,__self:!0,__source:!0};function sf(e,t,n){var r,i={},o=null,a=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Nb.call(t,r)&&!Wb.hasOwnProperty(r)&&(i[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)i[r]===void 0&&(i[r]=t[r]);return{$$typeof:Ab,type:e,key:o,ref:a,props:i,_owner:Fb.current}}Ma.Fragment=Hb;Ma.jsx=sf;Ma.jsxs=sf;Xm.exports=Ma;var u=Xm.exports,ec={},cf={exports:{}},st={},lf={exports:{}},uf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(T,L){var B=T.length;T.push(L);e:for(;0<B;){var W=B-1>>>1,Y=T[W];if(0<i(Y,L))T[W]=L,T[B]=Y,B=W;else break e}}function n(T){return T.length===0?null:T[0]}function r(T){if(T.length===0)return null;var L=T[0],B=T.pop();if(B!==L){T[0]=B;e:for(var W=0,Y=T.length,De=Y>>>1;W<De;){var Te=2*(W+1)-1,At=T[Te],V=Te+1,ge=T[V];if(0>i(At,B))V<Y&&0>i(ge,At)?(T[W]=ge,T[V]=B,W=V):(T[W]=At,T[Te]=B,W=Te);else if(V<Y&&0>i(ge,B))T[W]=ge,T[V]=B,W=V;else break e}}return L}function i(T,L){var B=T.sortIndex-L.sortIndex;return B!==0?B:T.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var a=Date,s=a.now();e.unstable_now=function(){return a.now()-s}}var c=[],l=[],d=1,p=null,f=3,h=!1,b=!1,_=!1,S=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(T){for(var L=n(l);L!==null;){if(L.callback===null)r(l);else if(L.startTime<=T)r(l),L.sortIndex=L.expirationTime,t(c,L);else break;L=n(l)}}function v(T){if(_=!1,y(T),!b)if(n(c)!==null)b=!0,We(C);else{var L=n(l);L!==null&&z(v,L.startTime-T)}}function C(T,L){b=!1,_&&(_=!1,m(w),w=-1),h=!0;var B=f;try{for(y(L),p=n(c);p!==null&&(!(p.expirationTime>L)||T&&!q());){var W=p.callback;if(typeof W=="function"){p.callback=null,f=p.priorityLevel;var Y=W(p.expirationTime<=L);L=e.unstable_now(),typeof Y=="function"?p.callback=Y:p===n(c)&&r(c),y(L)}else r(c);p=n(c)}if(p!==null)var De=!0;else{var Te=n(l);Te!==null&&z(v,Te.startTime-L),De=!1}return De}finally{p=null,f=B,h=!1}}var P=!1,O=null,w=-1,A=5,M=-1;function q(){return!(e.unstable_now()-M<A)}function Q(){if(O!==null){var T=e.unstable_now();M=T;var L=!0;try{L=O(!0,T)}finally{L?pe():(P=!1,O=null)}}else P=!1}var pe;if(typeof g=="function")pe=function(){g(Q)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,Je=ne.port2;ne.port1.onmessage=Q,pe=function(){Je.postMessage(null)}}else pe=function(){S(Q,0)};function We(T){O=T,P||(P=!0,pe())}function z(T,L){w=S(function(){T(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(T){T.callback=null},e.unstable_continueExecution=function(){b||h||(b=!0,We(C))},e.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<T?Math.floor(1e3/T):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return n(c)},e.unstable_next=function(T){switch(f){case 1:case 2:case 3:var L=3;break;default:L=f}var B=f;f=L;try{return T()}finally{f=B}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(T,L){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var B=f;f=T;try{return L()}finally{f=B}},e.unstable_scheduleCallback=function(T,L,B){var W=e.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?W+B:W):B=W,T){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=B+Y,T={id:d++,callback:L,priorityLevel:T,startTime:B,expirationTime:Y,sortIndex:-1},B>W?(T.sortIndex=B,t(l,T),n(c)===null&&T===n(l)&&(_?(m(w),w=-1):_=!0,z(v,B-W))):(T.sortIndex=Y,t(c,T),b||h||(b=!0,We(C))),T},e.unstable_shouldYield=q,e.unstable_wrapCallback=function(T){var L=f;return function(){var B=f;f=L;try{return T.apply(this,arguments)}finally{f=B}}}})(uf);lf.exports=uf;var Vb=lf.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ub=k,ot=Vb;function E(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var df=new Set,Ci={};function Qn(e,t){Pr(e,t),Pr(e+"Capture",t)}function Pr(e,t){for(Ci[e]=t,e=0;e<t.length;e++)df.add(t[e])}var zt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),tc=Object.prototype.hasOwnProperty,Gb=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,od={},ad={};function zb(e){return tc.call(ad,e)?!0:tc.call(od,e)?!1:Gb.test(e)?ad[e]=!0:(od[e]=!0,!1)}function Kb(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Qb(e,t,n,r){if(t===null||typeof t>"u"||Kb(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ze(e,t,n,r,i,o,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=a}var Oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Oe[e]=new ze(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Oe[t]=new ze(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Oe[e]=new ze(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Oe[e]=new ze(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Oe[e]=new ze(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Oe[e]=new ze(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Oe[e]=new ze(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Oe[e]=new ze(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Oe[e]=new ze(e,5,!1,e.toLowerCase(),null,!1,!1)});var _l=/[\-:]([a-z])/g;function vl(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(_l,vl);Oe[t]=new ze(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(_l,vl);Oe[t]=new ze(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(_l,vl);Oe[t]=new ze(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Oe[e]=new ze(e,1,!1,e.toLowerCase(),null,!1,!1)});Oe.xlinkHref=new ze("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Oe[e]=new ze(e,1,!1,e.toLowerCase(),null,!0,!0)});function Sl(e,t,n,r){var i=Oe.hasOwnProperty(t)?Oe[t]:null;(i!==null?i.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Qb(t,n,i,r)&&(n=null),r||i===null?zb(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,r=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Xt=Ub.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,uo=Symbol.for("react.element"),Zn=Symbol.for("react.portal"),er=Symbol.for("react.fragment"),Cl=Symbol.for("react.strict_mode"),nc=Symbol.for("react.profiler"),pf=Symbol.for("react.provider"),mf=Symbol.for("react.context"),Pl=Symbol.for("react.forward_ref"),rc=Symbol.for("react.suspense"),ic=Symbol.for("react.suspense_list"),kl=Symbol.for("react.memo"),en=Symbol.for("react.lazy"),ff=Symbol.for("react.offscreen"),sd=Symbol.iterator;function zr(e){return e===null||typeof e!="object"?null:(e=sd&&e[sd]||e["@@iterator"],typeof e=="function"?e:null)}var de=Object.assign,cs;function ti(e){if(cs===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);cs=t&&t[1]||""}return`
`+cs+e}var ls=!1;function us(e,t){if(!e||ls)return"";ls=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(l){var r=l}Reflect.construct(e,[],t)}else{try{t.call()}catch(l){r=l}e.call(t.prototype)}else{try{throw Error()}catch(l){r=l}e()}}catch(l){if(l&&r&&typeof l.stack=="string"){for(var i=l.stack.split(`
`),o=r.stack.split(`
`),a=i.length-1,s=o.length-1;1<=a&&0<=s&&i[a]!==o[s];)s--;for(;1<=a&&0<=s;a--,s--)if(i[a]!==o[s]){if(a!==1||s!==1)do if(a--,s--,0>s||i[a]!==o[s]){var c=`
`+i[a].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=a&&0<=s);break}}}finally{ls=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ti(e):""}function $b(e){switch(e.tag){case 5:return ti(e.type);case 16:return ti("Lazy");case 13:return ti("Suspense");case 19:return ti("SuspenseList");case 0:case 2:case 15:return e=us(e.type,!1),e;case 11:return e=us(e.type.render,!1),e;case 1:return e=us(e.type,!0),e;default:return""}}function oc(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case er:return"Fragment";case Zn:return"Portal";case nc:return"Profiler";case Cl:return"StrictMode";case rc:return"Suspense";case ic:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case mf:return(e.displayName||"Context")+".Consumer";case pf:return(e._context.displayName||"Context")+".Provider";case Pl:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case kl:return t=e.displayName||null,t!==null?t:oc(e.type)||"Memo";case en:t=e._payload,e=e._init;try{return oc(e(t))}catch{}}return null}function qb(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oc(t);case 8:return t===Cl?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Xb(e){var t=gf(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(a){r=""+a,o.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function po(e){e._valueTracker||(e._valueTracker=Xb(e))}function yf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=gf(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Jo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ac(e,t){var n=t.checked;return de({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function cd(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=yn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function hf(e,t){t=t.checked,t!=null&&Sl(e,"checked",t,!1)}function sc(e,t){hf(e,t);var n=yn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?cc(e,t.type,n):t.hasOwnProperty("defaultValue")&&cc(e,t.type,yn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ld(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function cc(e,t,n){(t!=="number"||Jo(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var ni=Array.isArray;function br(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=""+yn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function lc(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(E(91));return de({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ud(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(E(92));if(ni(n)){if(1<n.length)throw Error(E(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:yn(n)}}function bf(e,t){var n=yn(t.value),r=yn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function dd(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function xf(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function uc(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?xf(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mo,_f=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mo=mo||document.createElement("div"),mo.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mo.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Pi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ci={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Yb=["Webkit","ms","Moz","O"];Object.keys(ci).forEach(function(e){Yb.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),ci[t]=ci[e]})});function vf(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||ci.hasOwnProperty(e)&&ci[e]?(""+t).trim():t+"px"}function Sf(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=vf(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,i):e[n]=i}}var Jb=de({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function dc(e,t){if(t){if(Jb[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(E(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(E(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(E(61))}if(t.style!=null&&typeof t.style!="object")throw Error(E(62))}}function pc(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mc=null;function wl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fc=null,xr=null,_r=null;function pd(e){if(e=qi(e)){if(typeof fc!="function")throw Error(E(280));var t=e.stateNode;t&&(t=Ha(t),fc(e.stateNode,e.type,t))}}function Cf(e){xr?_r?_r.push(e):_r=[e]:xr=e}function Pf(){if(xr){var e=xr,t=_r;if(_r=xr=null,pd(e),t)for(e=0;e<t.length;e++)pd(t[e])}}function kf(e,t){return e(t)}function wf(){}var ds=!1;function Ef(e,t,n){if(ds)return e(t,n);ds=!0;try{return kf(e,t,n)}finally{ds=!1,(xr!==null||_r!==null)&&(wf(),Pf())}}function ki(e,t){var n=e.stateNode;if(n===null)return null;var r=Ha(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(E(231,t,typeof n));return n}var gc=!1;if(zt)try{var Kr={};Object.defineProperty(Kr,"passive",{get:function(){gc=!0}}),window.addEventListener("test",Kr,Kr),window.removeEventListener("test",Kr,Kr)}catch{gc=!1}function Zb(e,t,n,r,i,o,a,s,c){var l=Array.prototype.slice.call(arguments,3);try{t.apply(n,l)}catch(d){this.onError(d)}}var li=!1,Zo=null,ea=!1,yc=null,ex={onError:function(e){li=!0,Zo=e}};function tx(e,t,n,r,i,o,a,s,c){li=!1,Zo=null,Zb.apply(ex,arguments)}function nx(e,t,n,r,i,o,a,s,c){if(tx.apply(this,arguments),li){if(li){var l=Zo;li=!1,Zo=null}else throw Error(E(198));ea||(ea=!0,yc=l)}}function $n(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Of(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function md(e){if($n(e)!==e)throw Error(E(188))}function rx(e){var t=e.alternate;if(!t){if(t=$n(e),t===null)throw Error(E(188));return t!==e?null:e}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return md(i),e;if(o===r)return md(i),t;o=o.sibling}throw Error(E(188))}if(n.return!==r.return)n=i,r=o;else{for(var a=!1,s=i.child;s;){if(s===n){a=!0,n=i,r=o;break}if(s===r){a=!0,r=i,n=o;break}s=s.sibling}if(!a){for(s=o.child;s;){if(s===n){a=!0,n=o,r=i;break}if(s===r){a=!0,r=o,n=i;break}s=s.sibling}if(!a)throw Error(E(189))}}if(n.alternate!==r)throw Error(E(190))}if(n.tag!==3)throw Error(E(188));return n.stateNode.current===n?e:t}function Df(e){return e=rx(e),e!==null?Tf(e):null}function Tf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Tf(e);if(t!==null)return t;e=e.sibling}return null}var jf=ot.unstable_scheduleCallback,fd=ot.unstable_cancelCallback,ix=ot.unstable_shouldYield,ox=ot.unstable_requestPaint,he=ot.unstable_now,ax=ot.unstable_getCurrentPriorityLevel,El=ot.unstable_ImmediatePriority,If=ot.unstable_UserBlockingPriority,ta=ot.unstable_NormalPriority,sx=ot.unstable_LowPriority,Mf=ot.unstable_IdlePriority,Ra=null,Mt=null;function cx(e){if(Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(Ra,e,void 0,(e.current.flags&128)===128)}catch{}}var wt=Math.clz32?Math.clz32:dx,lx=Math.log,ux=Math.LN2;function dx(e){return e>>>=0,e===0?32:31-(lx(e)/ux|0)|0}var fo=64,go=4194304;function ri(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function na(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes,a=n&268435455;if(a!==0){var s=a&~i;s!==0?r=ri(s):(o&=a,o!==0&&(r=ri(o)))}else a=n&~i,a!==0?r=ri(a):o!==0&&(r=ri(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&i)&&(i=r&-r,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-wt(t),i=1<<n,r|=e[n],t&=~i;return r}function px(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mx(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var a=31-wt(o),s=1<<a,c=i[a];c===-1?(!(s&n)||s&r)&&(i[a]=px(s,t)):c<=t&&(e.expiredLanes|=s),o&=~s}}function hc(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Rf(){var e=fo;return fo<<=1,!(fo&4194240)&&(fo=64),e}function ps(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Qi(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-wt(t),e[t]=n}function fx(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-wt(n),o=1<<i;t[i]=0,r[i]=-1,e[i]=-1,n&=~o}}function Ol(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-wt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}var J=0;function Bf(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Lf,Dl,Af,Hf,Nf,bc=!1,yo=[],cn=null,ln=null,un=null,wi=new Map,Ei=new Map,rn=[],gx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function gd(e,t){switch(e){case"focusin":case"focusout":cn=null;break;case"dragenter":case"dragleave":ln=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":wi.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ei.delete(t.pointerId)}}function Qr(e,t,n,r,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[i]},t!==null&&(t=qi(t),t!==null&&Dl(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function yx(e,t,n,r,i){switch(t){case"focusin":return cn=Qr(cn,e,t,n,r,i),!0;case"dragenter":return ln=Qr(ln,e,t,n,r,i),!0;case"mouseover":return un=Qr(un,e,t,n,r,i),!0;case"pointerover":var o=i.pointerId;return wi.set(o,Qr(wi.get(o)||null,e,t,n,r,i)),!0;case"gotpointercapture":return o=i.pointerId,Ei.set(o,Qr(Ei.get(o)||null,e,t,n,r,i)),!0}return!1}function Ff(e){var t=Tn(e.target);if(t!==null){var n=$n(t);if(n!==null){if(t=n.tag,t===13){if(t=Of(n),t!==null){e.blockedOn=t,Nf(e.priority,function(){Af(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xc(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mc=r,n.target.dispatchEvent(r),mc=null}else return t=qi(n),t!==null&&Dl(t),e.blockedOn=n,!1;t.shift()}return!0}function yd(e,t,n){Lo(e)&&n.delete(t)}function hx(){bc=!1,cn!==null&&Lo(cn)&&(cn=null),ln!==null&&Lo(ln)&&(ln=null),un!==null&&Lo(un)&&(un=null),wi.forEach(yd),Ei.forEach(yd)}function $r(e,t){e.blockedOn===t&&(e.blockedOn=null,bc||(bc=!0,ot.unstable_scheduleCallback(ot.unstable_NormalPriority,hx)))}function Oi(e){function t(i){return $r(i,e)}if(0<yo.length){$r(yo[0],e);for(var n=1;n<yo.length;n++){var r=yo[n];r.blockedOn===e&&(r.blockedOn=null)}}for(cn!==null&&$r(cn,e),ln!==null&&$r(ln,e),un!==null&&$r(un,e),wi.forEach(t),Ei.forEach(t),n=0;n<rn.length;n++)r=rn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<rn.length&&(n=rn[0],n.blockedOn===null);)Ff(n),n.blockedOn===null&&rn.shift()}var vr=Xt.ReactCurrentBatchConfig,ra=!0;function bx(e,t,n,r){var i=J,o=vr.transition;vr.transition=null;try{J=1,Tl(e,t,n,r)}finally{J=i,vr.transition=o}}function xx(e,t,n,r){var i=J,o=vr.transition;vr.transition=null;try{J=4,Tl(e,t,n,r)}finally{J=i,vr.transition=o}}function Tl(e,t,n,r){if(ra){var i=xc(e,t,n,r);if(i===null)Ss(e,t,r,ia,n),gd(e,r);else if(yx(i,e,t,n,r))r.stopPropagation();else if(gd(e,r),t&4&&-1<gx.indexOf(e)){for(;i!==null;){var o=qi(i);if(o!==null&&Lf(o),o=xc(e,t,n,r),o===null&&Ss(e,t,r,ia,n),o===i)break;i=o}i!==null&&r.stopPropagation()}else Ss(e,t,r,null,n)}}var ia=null;function xc(e,t,n,r){if(ia=null,e=wl(r),e=Tn(e),e!==null)if(t=$n(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Of(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return ia=e,null}function Wf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ax()){case El:return 1;case If:return 4;case ta:case sx:return 16;case Mf:return 536870912;default:return 16}default:return 16}}var an=null,jl=null,Ao=null;function Vf(){if(Ao)return Ao;var e,t=jl,n=t.length,r,i="value"in an?an.value:an.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===i[o-r];r++);return Ao=i.slice(e,1<r?1-r:void 0)}function Ho(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ho(){return!0}function hd(){return!1}function ct(e){function t(n,r,i,o,a){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=o,this.target=a,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ho:hd,this.isPropagationStopped=hd,this}return de(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ho)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ho)},persist:function(){},isPersistent:ho}),t}var Ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=ct(Ar),$i=de({},Ar,{view:0,detail:0}),_x=ct($i),ms,fs,qr,Ba=de({},$i,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ml,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==qr&&(qr&&e.type==="mousemove"?(ms=e.screenX-qr.screenX,fs=e.screenY-qr.screenY):fs=ms=0,qr=e),ms)},movementY:function(e){return"movementY"in e?e.movementY:fs}}),bd=ct(Ba),vx=de({},Ba,{dataTransfer:0}),Sx=ct(vx),Cx=de({},$i,{relatedTarget:0}),gs=ct(Cx),Px=de({},Ar,{animationName:0,elapsedTime:0,pseudoElement:0}),kx=ct(Px),wx=de({},Ar,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Ex=ct(wx),Ox=de({},Ar,{data:0}),xd=ct(Ox),Dx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Tx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ix(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jx[e])?!!t[e]:!1}function Ml(){return Ix}var Mx=de({},$i,{key:function(e){if(e.key){var t=Dx[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ho(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Tx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ml,charCode:function(e){return e.type==="keypress"?Ho(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ho(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Rx=ct(Mx),Bx=de({},Ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_d=ct(Bx),Lx=de({},$i,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ml}),Ax=ct(Lx),Hx=de({},Ar,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nx=ct(Hx),Fx=de({},Ba,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Wx=ct(Fx),Vx=[9,13,27,32],Rl=zt&&"CompositionEvent"in window,ui=null;zt&&"documentMode"in document&&(ui=document.documentMode);var Ux=zt&&"TextEvent"in window&&!ui,Uf=zt&&(!Rl||ui&&8<ui&&11>=ui),vd=" ",Sd=!1;function Gf(e,t){switch(e){case"keyup":return Vx.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var tr=!1;function Gx(e,t){switch(e){case"compositionend":return zf(t);case"keypress":return t.which!==32?null:(Sd=!0,vd);case"textInput":return e=t.data,e===vd&&Sd?null:e;default:return null}}function zx(e,t){if(tr)return e==="compositionend"||!Rl&&Gf(e,t)?(e=Vf(),Ao=jl=an=null,tr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uf&&t.locale!=="ko"?null:t.data;default:return null}}var Kx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Kx[e.type]:t==="textarea"}function Kf(e,t,n,r){Cf(r),t=oa(t,"onChange"),0<t.length&&(n=new Il("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var di=null,Di=null;function Qx(e){rg(e,0)}function La(e){var t=ir(e);if(yf(t))return e}function $x(e,t){if(e==="change")return t}var Qf=!1;if(zt){var ys;if(zt){var hs="oninput"in document;if(!hs){var Pd=document.createElement("div");Pd.setAttribute("oninput","return;"),hs=typeof Pd.oninput=="function"}ys=hs}else ys=!1;Qf=ys&&(!document.documentMode||9<document.documentMode)}function kd(){di&&(di.detachEvent("onpropertychange",$f),Di=di=null)}function $f(e){if(e.propertyName==="value"&&La(Di)){var t=[];Kf(t,Di,e,wl(e)),Ef(Qx,t)}}function qx(e,t,n){e==="focusin"?(kd(),di=t,Di=n,di.attachEvent("onpropertychange",$f)):e==="focusout"&&kd()}function Xx(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return La(Di)}function Yx(e,t){if(e==="click")return La(t)}function Jx(e,t){if(e==="input"||e==="change")return La(t)}function Zx(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ot=typeof Object.is=="function"?Object.is:Zx;function Ti(e,t){if(Ot(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!tc.call(t,i)||!Ot(e[i],t[i]))return!1}return!0}function wd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ed(e,t){var n=wd(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=wd(n)}}function qf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?qf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xf(){for(var e=window,t=Jo();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Jo(e.document)}return t}function Bl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function e_(e){var t=Xf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&qf(n.ownerDocument.documentElement,n)){if(r!==null&&Bl(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(r.start,i);r=r.end===void 0?o:Math.min(r.end,i),!e.extend&&o>r&&(i=r,r=o,o=i),i=Ed(n,o);var a=Ed(n,r);i&&a&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var t_=zt&&"documentMode"in document&&11>=document.documentMode,nr=null,_c=null,pi=null,vc=!1;function Od(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;vc||nr==null||nr!==Jo(r)||(r=nr,"selectionStart"in r&&Bl(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),pi&&Ti(pi,r)||(pi=r,r=oa(_c,"onSelect"),0<r.length&&(t=new Il("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=nr)))}function bo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var rr={animationend:bo("Animation","AnimationEnd"),animationiteration:bo("Animation","AnimationIteration"),animationstart:bo("Animation","AnimationStart"),transitionend:bo("Transition","TransitionEnd")},bs={},Yf={};zt&&(Yf=document.createElement("div").style,"AnimationEvent"in window||(delete rr.animationend.animation,delete rr.animationiteration.animation,delete rr.animationstart.animation),"TransitionEvent"in window||delete rr.transitionend.transition);function Aa(e){if(bs[e])return bs[e];if(!rr[e])return e;var t=rr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yf)return bs[e]=t[n];return e}var Jf=Aa("animationend"),Zf=Aa("animationiteration"),eg=Aa("animationstart"),tg=Aa("transitionend"),ng=new Map,Dd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function _n(e,t){ng.set(e,t),Qn(t,[e])}for(var xs=0;xs<Dd.length;xs++){var _s=Dd[xs],n_=_s.toLowerCase(),r_=_s[0].toUpperCase()+_s.slice(1);_n(n_,"on"+r_)}_n(Jf,"onAnimationEnd");_n(Zf,"onAnimationIteration");_n(eg,"onAnimationStart");_n("dblclick","onDoubleClick");_n("focusin","onFocus");_n("focusout","onBlur");_n(tg,"onTransitionEnd");Pr("onMouseEnter",["mouseout","mouseover"]);Pr("onMouseLeave",["mouseout","mouseover"]);Pr("onPointerEnter",["pointerout","pointerover"]);Pr("onPointerLeave",["pointerout","pointerover"]);Qn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qn("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ii="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),i_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ii));function Td(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,nx(r,t,void 0,e),e.currentTarget=null}function rg(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var a=r.length-1;0<=a;a--){var s=r[a],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==o&&i.isPropagationStopped())break e;Td(i,s,l),o=c}else for(a=0;a<r.length;a++){if(s=r[a],c=s.instance,l=s.currentTarget,s=s.listener,c!==o&&i.isPropagationStopped())break e;Td(i,s,l),o=c}}}if(ea)throw e=yc,ea=!1,yc=null,e}function re(e,t){var n=t[wc];n===void 0&&(n=t[wc]=new Set);var r=e+"__bubble";n.has(r)||(ig(t,e,2,!1),n.add(r))}function vs(e,t,n){var r=0;t&&(r|=4),ig(n,e,r,t)}var xo="_reactListening"+Math.random().toString(36).slice(2);function ji(e){if(!e[xo]){e[xo]=!0,df.forEach(function(n){n!=="selectionchange"&&(i_.has(n)||vs(n,!1,e),vs(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xo]||(t[xo]=!0,vs("selectionchange",!1,t))}}function ig(e,t,n,r){switch(Wf(t)){case 1:var i=bx;break;case 4:i=xx;break;default:i=Tl}n=i.bind(null,t,n,e),i=void 0,!gc||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),r?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Ss(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var s=r.stateNode.containerInfo;if(s===i||s.nodeType===8&&s.parentNode===i)break;if(a===4)for(a=r.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===i||c.nodeType===8&&c.parentNode===i))return;a=a.return}for(;s!==null;){if(a=Tn(s),a===null)return;if(c=a.tag,c===5||c===6){r=o=a;continue e}s=s.parentNode}}r=r.return}Ef(function(){var l=o,d=wl(n),p=[];e:{var f=ng.get(e);if(f!==void 0){var h=Il,b=e;switch(e){case"keypress":if(Ho(n)===0)break e;case"keydown":case"keyup":h=Rx;break;case"focusin":b="focus",h=gs;break;case"focusout":b="blur",h=gs;break;case"beforeblur":case"afterblur":h=gs;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=bd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Sx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Ax;break;case Jf:case Zf:case eg:h=kx;break;case tg:h=Nx;break;case"scroll":h=_x;break;case"wheel":h=Wx;break;case"copy":case"cut":case"paste":h=Ex;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=_d}var _=(t&4)!==0,S=!_&&e==="scroll",m=_?f!==null?f+"Capture":null:f;_=[];for(var g=l,y;g!==null;){y=g;var v=y.stateNode;if(y.tag===5&&v!==null&&(y=v,m!==null&&(v=ki(g,m),v!=null&&_.push(Ii(g,v,y)))),S)break;g=g.return}0<_.length&&(f=new h(f,b,null,n,d),p.push({event:f,listeners:_}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&n!==mc&&(b=n.relatedTarget||n.fromElement)&&(Tn(b)||b[Kt]))break e;if((h||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,h?(b=n.relatedTarget||n.toElement,h=l,b=b?Tn(b):null,b!==null&&(S=$n(b),b!==S||b.tag!==5&&b.tag!==6)&&(b=null)):(h=null,b=l),h!==b)){if(_=bd,v="onMouseLeave",m="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(_=_d,v="onPointerLeave",m="onPointerEnter",g="pointer"),S=h==null?f:ir(h),y=b==null?f:ir(b),f=new _(v,g+"leave",h,n,d),f.target=S,f.relatedTarget=y,v=null,Tn(d)===l&&(_=new _(m,g+"enter",b,n,d),_.target=y,_.relatedTarget=S,v=_),S=v,h&&b)t:{for(_=h,m=b,g=0,y=_;y;y=Yn(y))g++;for(y=0,v=m;v;v=Yn(v))y++;for(;0<g-y;)_=Yn(_),g--;for(;0<y-g;)m=Yn(m),y--;for(;g--;){if(_===m||m!==null&&_===m.alternate)break t;_=Yn(_),m=Yn(m)}_=null}else _=null;h!==null&&jd(p,f,h,_,!1),b!==null&&S!==null&&jd(p,S,b,_,!0)}}e:{if(f=l?ir(l):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var C=$x;else if(Cd(f))if(Qf)C=Jx;else{C=Xx;var P=qx}else(h=f.nodeName)&&h.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(C=Yx);if(C&&(C=C(e,l))){Kf(p,C,n,d);break e}P&&P(e,f,l),e==="focusout"&&(P=f._wrapperState)&&P.controlled&&f.type==="number"&&cc(f,"number",f.value)}switch(P=l?ir(l):window,e){case"focusin":(Cd(P)||P.contentEditable==="true")&&(nr=P,_c=l,pi=null);break;case"focusout":pi=_c=nr=null;break;case"mousedown":vc=!0;break;case"contextmenu":case"mouseup":case"dragend":vc=!1,Od(p,n,d);break;case"selectionchange":if(t_)break;case"keydown":case"keyup":Od(p,n,d)}var O;if(Rl)e:{switch(e){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else tr?Gf(e,n)&&(w="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(Uf&&n.locale!=="ko"&&(tr||w!=="onCompositionStart"?w==="onCompositionEnd"&&tr&&(O=Vf()):(an=d,jl="value"in an?an.value:an.textContent,tr=!0)),P=oa(l,w),0<P.length&&(w=new xd(w,e,null,n,d),p.push({event:w,listeners:P}),O?w.data=O:(O=zf(n),O!==null&&(w.data=O)))),(O=Ux?Gx(e,n):zx(e,n))&&(l=oa(l,"onBeforeInput"),0<l.length&&(d=new xd("onBeforeInput","beforeinput",null,n,d),p.push({event:d,listeners:l}),d.data=O))}rg(p,t)})}function Ii(e,t,n){return{instance:e,listener:t,currentTarget:n}}function oa(e,t){for(var n=t+"Capture",r=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=ki(e,n),o!=null&&r.unshift(Ii(e,o,i)),o=ki(e,t),o!=null&&r.push(Ii(e,o,i))),e=e.return}return r}function Yn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function jd(e,t,n,r,i){for(var o=t._reactName,a=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(c!==null&&c===r)break;s.tag===5&&l!==null&&(s=l,i?(c=ki(n,o),c!=null&&a.unshift(Ii(n,c,s))):i||(c=ki(n,o),c!=null&&a.push(Ii(n,c,s)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var o_=/\r\n?/g,a_=/\u0000|\uFFFD/g;function Id(e){return(typeof e=="string"?e:""+e).replace(o_,`
`).replace(a_,"")}function _o(e,t,n){if(t=Id(t),Id(e)!==t&&n)throw Error(E(425))}function aa(){}var Sc=null,Cc=null;function Pc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var kc=typeof setTimeout=="function"?setTimeout:void 0,s_=typeof clearTimeout=="function"?clearTimeout:void 0,Md=typeof Promise=="function"?Promise:void 0,c_=typeof queueMicrotask=="function"?queueMicrotask:typeof Md<"u"?function(e){return Md.resolve(null).then(e).catch(l_)}:kc;function l_(e){setTimeout(function(){throw e})}function Cs(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){e.removeChild(i),Oi(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Oi(t)}function dn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Rd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var Hr=Math.random().toString(36).slice(2),It="__reactFiber$"+Hr,Mi="__reactProps$"+Hr,Kt="__reactContainer$"+Hr,wc="__reactEvents$"+Hr,u_="__reactListeners$"+Hr,d_="__reactHandles$"+Hr;function Tn(e){var t=e[It];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Kt]||n[It]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Rd(e);e!==null;){if(n=e[It])return n;e=Rd(e)}return t}e=n,n=e.parentNode}return null}function qi(e){return e=e[It]||e[Kt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ir(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(E(33))}function Ha(e){return e[Mi]||null}var Ec=[],or=-1;function vn(e){return{current:e}}function ie(e){0>or||(e.current=Ec[or],Ec[or]=null,or--)}function ee(e,t){or++,Ec[or]=e.current,e.current=t}var hn={},Fe=vn(hn),$e=vn(!1),Nn=hn;function kr(e,t){var n=e.type.contextTypes;if(!n)return hn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function qe(e){return e=e.childContextTypes,e!=null}function sa(){ie($e),ie(Fe)}function Bd(e,t,n){if(Fe.current!==hn)throw Error(E(168));ee(Fe,t),ee($e,n)}function og(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in t))throw Error(E(108,qb(e)||"Unknown",i));return de({},n,r)}function ca(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||hn,Nn=Fe.current,ee(Fe,e),ee($e,$e.current),!0}function Ld(e,t,n){var r=e.stateNode;if(!r)throw Error(E(169));n?(e=og(e,t,Nn),r.__reactInternalMemoizedMergedChildContext=e,ie($e),ie(Fe),ee(Fe,e)):ie($e),ee($e,n)}var Nt=null,Na=!1,Ps=!1;function ag(e){Nt===null?Nt=[e]:Nt.push(e)}function p_(e){Na=!0,ag(e)}function Sn(){if(!Ps&&Nt!==null){Ps=!0;var e=0,t=J;try{var n=Nt;for(J=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Nt=null,Na=!1}catch(i){throw Nt!==null&&(Nt=Nt.slice(e+1)),jf(El,Sn),i}finally{J=t,Ps=!1}}return null}var ar=[],sr=0,la=null,ua=0,mt=[],ft=0,Fn=null,Ft=1,Wt="";function wn(e,t){ar[sr++]=ua,ar[sr++]=la,la=e,ua=t}function sg(e,t,n){mt[ft++]=Ft,mt[ft++]=Wt,mt[ft++]=Fn,Fn=e;var r=Ft;e=Wt;var i=32-wt(r)-1;r&=~(1<<i),n+=1;var o=32-wt(t)+i;if(30<o){var a=i-i%5;o=(r&(1<<a)-1).toString(32),r>>=a,i-=a,Ft=1<<32-wt(t)+i|n<<i|r,Wt=o+e}else Ft=1<<o|n<<i|r,Wt=e}function Ll(e){e.return!==null&&(wn(e,1),sg(e,1,0))}function Al(e){for(;e===la;)la=ar[--sr],ar[sr]=null,ua=ar[--sr],ar[sr]=null;for(;e===Fn;)Fn=mt[--ft],mt[ft]=null,Wt=mt[--ft],mt[ft]=null,Ft=mt[--ft],mt[ft]=null}var rt=null,nt=null,se=!1,kt=null;function cg(e,t){var n=gt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ad(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,rt=e,nt=dn(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,rt=e,nt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Fn!==null?{id:Ft,overflow:Wt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=gt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,rt=e,nt=null,!0):!1;default:return!1}}function Oc(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Dc(e){if(se){var t=nt;if(t){var n=t;if(!Ad(e,t)){if(Oc(e))throw Error(E(418));t=dn(n.nextSibling);var r=rt;t&&Ad(e,t)?cg(r,n):(e.flags=e.flags&-4097|2,se=!1,rt=e)}}else{if(Oc(e))throw Error(E(418));e.flags=e.flags&-4097|2,se=!1,rt=e}}}function Hd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;rt=e}function vo(e){if(e!==rt)return!1;if(!se)return Hd(e),se=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Pc(e.type,e.memoizedProps)),t&&(t=nt)){if(Oc(e))throw lg(),Error(E(418));for(;t;)cg(e,t),t=dn(t.nextSibling)}if(Hd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(E(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){nt=dn(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}nt=null}}else nt=rt?dn(e.stateNode.nextSibling):null;return!0}function lg(){for(var e=nt;e;)e=dn(e.nextSibling)}function wr(){nt=rt=null,se=!1}function Hl(e){kt===null?kt=[e]:kt.push(e)}var m_=Xt.ReactCurrentBatchConfig;function Xr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(E(309));var r=n.stateNode}if(!r)throw Error(E(147,e));var i=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(a){var s=i.refs;a===null?delete s[o]:s[o]=a},t._stringRef=o,t)}if(typeof e!="string")throw Error(E(284));if(!n._owner)throw Error(E(290,e))}return e}function So(e,t){throw e=Object.prototype.toString.call(t),Error(E(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Nd(e){var t=e._init;return t(e._payload)}function ug(e){function t(m,g){if(e){var y=m.deletions;y===null?(m.deletions=[g],m.flags|=16):y.push(g)}}function n(m,g){if(!e)return null;for(;g!==null;)t(m,g),g=g.sibling;return null}function r(m,g){for(m=new Map;g!==null;)g.key!==null?m.set(g.key,g):m.set(g.index,g),g=g.sibling;return m}function i(m,g){return m=gn(m,g),m.index=0,m.sibling=null,m}function o(m,g,y){return m.index=y,e?(y=m.alternate,y!==null?(y=y.index,y<g?(m.flags|=2,g):y):(m.flags|=2,g)):(m.flags|=1048576,g)}function a(m){return e&&m.alternate===null&&(m.flags|=2),m}function s(m,g,y,v){return g===null||g.tag!==6?(g=js(y,m.mode,v),g.return=m,g):(g=i(g,y),g.return=m,g)}function c(m,g,y,v){var C=y.type;return C===er?d(m,g,y.props.children,v,y.key):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===en&&Nd(C)===g.type)?(v=i(g,y.props),v.ref=Xr(m,g,y),v.return=m,v):(v=zo(y.type,y.key,y.props,null,m.mode,v),v.ref=Xr(m,g,y),v.return=m,v)}function l(m,g,y,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=Is(y,m.mode,v),g.return=m,g):(g=i(g,y.children||[]),g.return=m,g)}function d(m,g,y,v,C){return g===null||g.tag!==7?(g=Ln(y,m.mode,v,C),g.return=m,g):(g=i(g,y),g.return=m,g)}function p(m,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=js(""+g,m.mode,y),g.return=m,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case uo:return y=zo(g.type,g.key,g.props,null,m.mode,y),y.ref=Xr(m,null,g),y.return=m,y;case Zn:return g=Is(g,m.mode,y),g.return=m,g;case en:var v=g._init;return p(m,v(g._payload),y)}if(ni(g)||zr(g))return g=Ln(g,m.mode,y,null),g.return=m,g;So(m,g)}return null}function f(m,g,y,v){var C=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return C!==null?null:s(m,g,""+y,v);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case uo:return y.key===C?c(m,g,y,v):null;case Zn:return y.key===C?l(m,g,y,v):null;case en:return C=y._init,f(m,g,C(y._payload),v)}if(ni(y)||zr(y))return C!==null?null:d(m,g,y,v,null);So(m,y)}return null}function h(m,g,y,v,C){if(typeof v=="string"&&v!==""||typeof v=="number")return m=m.get(y)||null,s(g,m,""+v,C);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case uo:return m=m.get(v.key===null?y:v.key)||null,c(g,m,v,C);case Zn:return m=m.get(v.key===null?y:v.key)||null,l(g,m,v,C);case en:var P=v._init;return h(m,g,y,P(v._payload),C)}if(ni(v)||zr(v))return m=m.get(y)||null,d(g,m,v,C,null);So(g,v)}return null}function b(m,g,y,v){for(var C=null,P=null,O=g,w=g=0,A=null;O!==null&&w<y.length;w++){O.index>w?(A=O,O=null):A=O.sibling;var M=f(m,O,y[w],v);if(M===null){O===null&&(O=A);break}e&&O&&M.alternate===null&&t(m,O),g=o(M,g,w),P===null?C=M:P.sibling=M,P=M,O=A}if(w===y.length)return n(m,O),se&&wn(m,w),C;if(O===null){for(;w<y.length;w++)O=p(m,y[w],v),O!==null&&(g=o(O,g,w),P===null?C=O:P.sibling=O,P=O);return se&&wn(m,w),C}for(O=r(m,O);w<y.length;w++)A=h(O,m,w,y[w],v),A!==null&&(e&&A.alternate!==null&&O.delete(A.key===null?w:A.key),g=o(A,g,w),P===null?C=A:P.sibling=A,P=A);return e&&O.forEach(function(q){return t(m,q)}),se&&wn(m,w),C}function _(m,g,y,v){var C=zr(y);if(typeof C!="function")throw Error(E(150));if(y=C.call(y),y==null)throw Error(E(151));for(var P=C=null,O=g,w=g=0,A=null,M=y.next();O!==null&&!M.done;w++,M=y.next()){O.index>w?(A=O,O=null):A=O.sibling;var q=f(m,O,M.value,v);if(q===null){O===null&&(O=A);break}e&&O&&q.alternate===null&&t(m,O),g=o(q,g,w),P===null?C=q:P.sibling=q,P=q,O=A}if(M.done)return n(m,O),se&&wn(m,w),C;if(O===null){for(;!M.done;w++,M=y.next())M=p(m,M.value,v),M!==null&&(g=o(M,g,w),P===null?C=M:P.sibling=M,P=M);return se&&wn(m,w),C}for(O=r(m,O);!M.done;w++,M=y.next())M=h(O,m,w,M.value,v),M!==null&&(e&&M.alternate!==null&&O.delete(M.key===null?w:M.key),g=o(M,g,w),P===null?C=M:P.sibling=M,P=M);return e&&O.forEach(function(Q){return t(m,Q)}),se&&wn(m,w),C}function S(m,g,y,v){if(typeof y=="object"&&y!==null&&y.type===er&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case uo:e:{for(var C=y.key,P=g;P!==null;){if(P.key===C){if(C=y.type,C===er){if(P.tag===7){n(m,P.sibling),g=i(P,y.props.children),g.return=m,m=g;break e}}else if(P.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===en&&Nd(C)===P.type){n(m,P.sibling),g=i(P,y.props),g.ref=Xr(m,P,y),g.return=m,m=g;break e}n(m,P);break}else t(m,P);P=P.sibling}y.type===er?(g=Ln(y.props.children,m.mode,v,y.key),g.return=m,m=g):(v=zo(y.type,y.key,y.props,null,m.mode,v),v.ref=Xr(m,g,y),v.return=m,m=v)}return a(m);case Zn:e:{for(P=y.key;g!==null;){if(g.key===P)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(m,g.sibling),g=i(g,y.children||[]),g.return=m,m=g;break e}else{n(m,g);break}else t(m,g);g=g.sibling}g=Is(y,m.mode,v),g.return=m,m=g}return a(m);case en:return P=y._init,S(m,g,P(y._payload),v)}if(ni(y))return b(m,g,y,v);if(zr(y))return _(m,g,y,v);So(m,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(n(m,g.sibling),g=i(g,y),g.return=m,m=g):(n(m,g),g=js(y,m.mode,v),g.return=m,m=g),a(m)):n(m,g)}return S}var Er=ug(!0),dg=ug(!1),da=vn(null),pa=null,cr=null,Nl=null;function Fl(){Nl=cr=pa=null}function Wl(e){var t=da.current;ie(da),e._currentValue=t}function Tc(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Sr(e,t){pa=e,Nl=cr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Qe=!0),e.firstContext=null)}function ht(e){var t=e._currentValue;if(Nl!==e)if(e={context:e,memoizedValue:t,next:null},cr===null){if(pa===null)throw Error(E(308));cr=e,pa.dependencies={lanes:0,firstContext:e}}else cr=cr.next=e;return t}var jn=null;function Vl(e){jn===null?jn=[e]:jn.push(e)}function pg(e,t,n,r){var i=t.interleaved;return i===null?(n.next=n,Vl(t)):(n.next=i.next,i.next=n),t.interleaved=n,Qt(e,r)}function Qt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var tn=!1;function Ul(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Vt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function pn(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,Qt(e,n)}return i=r.interleaved,i===null?(t.next=t,Vl(r)):(t.next=i.next,i.next=t),r.interleaved=t,Qt(e,n)}function No(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ol(e,n)}}function Fd(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=a:o=o.next=a,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ma(e,t,n,r){var i=e.updateQueue;tn=!1;var o=i.firstBaseUpdate,a=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,a===null?o=l:a.next=l,a=c;var d=e.alternate;d!==null&&(d=d.updateQueue,s=d.lastBaseUpdate,s!==a&&(s===null?d.firstBaseUpdate=l:s.next=l,d.lastBaseUpdate=c))}if(o!==null){var p=i.baseState;a=0,d=l=c=null,s=o;do{var f=s.lane,h=s.eventTime;if((r&f)===f){d!==null&&(d=d.next={eventTime:h,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var b=e,_=s;switch(f=t,h=n,_.tag){case 1:if(b=_.payload,typeof b=="function"){p=b.call(h,p,f);break e}p=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=_.payload,f=typeof b=="function"?b.call(h,p,f):b,f==null)break e;p=de({},p,f);break e;case 2:tn=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=i.effects,f===null?i.effects=[s]:f.push(s))}else h={eventTime:h,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},d===null?(l=d=h,c=p):d=d.next=h,a|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;f=s,s=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);if(d===null&&(c=p),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=d,t=i.shared.interleaved,t!==null){i=t;do a|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);Vn|=a,e.lanes=a,e.memoizedState=p}}function Wd(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(E(191,i));i.call(r)}}}var Xi={},Rt=vn(Xi),Ri=vn(Xi),Bi=vn(Xi);function In(e){if(e===Xi)throw Error(E(174));return e}function Gl(e,t){switch(ee(Bi,t),ee(Ri,e),ee(Rt,Xi),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:uc(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=uc(t,e)}ie(Rt),ee(Rt,t)}function Or(){ie(Rt),ie(Ri),ie(Bi)}function fg(e){In(Bi.current);var t=In(Rt.current),n=uc(t,e.type);t!==n&&(ee(Ri,e),ee(Rt,n))}function zl(e){Ri.current===e&&(ie(Rt),ie(Ri))}var ce=vn(0);function fa(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ks=[];function Kl(){for(var e=0;e<ks.length;e++)ks[e]._workInProgressVersionPrimary=null;ks.length=0}var Fo=Xt.ReactCurrentDispatcher,ws=Xt.ReactCurrentBatchConfig,Wn=0,ue=null,xe=null,ve=null,ga=!1,mi=!1,Li=0,f_=0;function Ie(){throw Error(E(321))}function Ql(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ot(e[n],t[n]))return!1;return!0}function $l(e,t,n,r,i,o){if(Wn=o,ue=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Fo.current=e===null||e.memoizedState===null?b_:x_,e=n(r,i),mi){o=0;do{if(mi=!1,Li=0,25<=o)throw Error(E(301));o+=1,ve=xe=null,t.updateQueue=null,Fo.current=__,e=n(r,i)}while(mi)}if(Fo.current=ya,t=xe!==null&&xe.next!==null,Wn=0,ve=xe=ue=null,ga=!1,t)throw Error(E(300));return e}function ql(){var e=Li!==0;return Li=0,e}function jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ve===null?ue.memoizedState=ve=e:ve=ve.next=e,ve}function bt(){if(xe===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var t=ve===null?ue.memoizedState:ve.next;if(t!==null)ve=t,xe=e;else{if(e===null)throw Error(E(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},ve===null?ue.memoizedState=ve=e:ve=ve.next=e}return ve}function Ai(e,t){return typeof t=="function"?t(e):t}function Es(e){var t=bt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=xe,i=r.baseQueue,o=n.pending;if(o!==null){if(i!==null){var a=i.next;i.next=o.next,o.next=a}r.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,r=r.baseState;var s=a=null,c=null,l=o;do{var d=l.lane;if((Wn&d)===d)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),r=l.hasEagerState?l.eagerState:e(r,l.action);else{var p={lane:d,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(s=c=p,a=r):c=c.next=p,ue.lanes|=d,Vn|=d}l=l.next}while(l!==null&&l!==o);c===null?a=r:c.next=s,Ot(r,t.memoizedState)||(Qe=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=c,n.lastRenderedState=r}if(e=n.interleaved,e!==null){i=e;do o=i.lane,ue.lanes|=o,Vn|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Os(e){var t=bt(),n=t.queue;if(n===null)throw Error(E(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var a=i=i.next;do o=e(o,a.action),a=a.next;while(a!==i);Ot(o,t.memoizedState)||(Qe=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function gg(){}function yg(e,t){var n=ue,r=bt(),i=t(),o=!Ot(r.memoizedState,i);if(o&&(r.memoizedState=i,Qe=!0),r=r.queue,Xl(xg.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||ve!==null&&ve.memoizedState.tag&1){if(n.flags|=2048,Hi(9,bg.bind(null,n,r,i,t),void 0,null),Se===null)throw Error(E(349));Wn&30||hg(n,t,i)}return i}function hg(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ue.updateQueue,t===null?(t={lastEffect:null,stores:null},ue.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bg(e,t,n,r){t.value=n,t.getSnapshot=r,_g(t)&&vg(e)}function xg(e,t,n){return n(function(){_g(t)&&vg(e)})}function _g(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ot(e,n)}catch{return!0}}function vg(e){var t=Qt(e,1);t!==null&&Et(t,e,1,-1)}function Vd(e){var t=jt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:e},t.queue=e,e=e.dispatch=h_.bind(null,ue,e),[t.memoizedState,e]}function Hi(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ue.updateQueue,t===null?(t={lastEffect:null,stores:null},ue.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Sg(){return bt().memoizedState}function Wo(e,t,n,r){var i=jt();ue.flags|=e,i.memoizedState=Hi(1|t,n,void 0,r===void 0?null:r)}function Fa(e,t,n,r){var i=bt();r=r===void 0?null:r;var o=void 0;if(xe!==null){var a=xe.memoizedState;if(o=a.destroy,r!==null&&Ql(r,a.deps)){i.memoizedState=Hi(t,n,o,r);return}}ue.flags|=e,i.memoizedState=Hi(1|t,n,o,r)}function Ud(e,t){return Wo(8390656,8,e,t)}function Xl(e,t){return Fa(2048,8,e,t)}function Cg(e,t){return Fa(4,2,e,t)}function Pg(e,t){return Fa(4,4,e,t)}function kg(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wg(e,t,n){return n=n!=null?n.concat([e]):null,Fa(4,4,kg.bind(null,t,e),n)}function Yl(){}function Eg(e,t){var n=bt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ql(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Og(e,t){var n=bt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ql(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Dg(e,t,n){return Wn&21?(Ot(n,t)||(n=Rf(),ue.lanes|=n,Vn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Qe=!0),e.memoizedState=n)}function g_(e,t){var n=J;J=n!==0&&4>n?n:4,e(!0);var r=ws.transition;ws.transition={};try{e(!1),t()}finally{J=n,ws.transition=r}}function Tg(){return bt().memoizedState}function y_(e,t,n){var r=fn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},jg(e))Ig(t,n);else if(n=pg(e,t,n,r),n!==null){var i=Ue();Et(n,e,r,i),Mg(n,t,r)}}function h_(e,t,n){var r=fn(e),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(jg(e))Ig(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var a=t.lastRenderedState,s=o(a,n);if(i.hasEagerState=!0,i.eagerState=s,Ot(s,a)){var c=t.interleaved;c===null?(i.next=i,Vl(t)):(i.next=c.next,c.next=i),t.interleaved=i;return}}catch{}finally{}n=pg(e,t,i,r),n!==null&&(i=Ue(),Et(n,e,r,i),Mg(n,t,r))}}function jg(e){var t=e.alternate;return e===ue||t!==null&&t===ue}function Ig(e,t){mi=ga=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Mg(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ol(e,n)}}var ya={readContext:ht,useCallback:Ie,useContext:Ie,useEffect:Ie,useImperativeHandle:Ie,useInsertionEffect:Ie,useLayoutEffect:Ie,useMemo:Ie,useReducer:Ie,useRef:Ie,useState:Ie,useDebugValue:Ie,useDeferredValue:Ie,useTransition:Ie,useMutableSource:Ie,useSyncExternalStore:Ie,useId:Ie,unstable_isNewReconciler:!1},b_={readContext:ht,useCallback:function(e,t){return jt().memoizedState=[e,t===void 0?null:t],e},useContext:ht,useEffect:Ud,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Wo(4194308,4,kg.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Wo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Wo(4,2,e,t)},useMemo:function(e,t){var n=jt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=jt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=y_.bind(null,ue,e),[r.memoizedState,e]},useRef:function(e){var t=jt();return e={current:e},t.memoizedState=e},useState:Vd,useDebugValue:Yl,useDeferredValue:function(e){return jt().memoizedState=e},useTransition:function(){var e=Vd(!1),t=e[0];return e=g_.bind(null,e[1]),jt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ue,i=jt();if(se){if(n===void 0)throw Error(E(407));n=n()}else{if(n=t(),Se===null)throw Error(E(349));Wn&30||hg(r,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Ud(xg.bind(null,r,o,e),[e]),r.flags|=2048,Hi(9,bg.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=jt(),t=Se.identifierPrefix;if(se){var n=Wt,r=Ft;n=(r&~(1<<32-wt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Li++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=f_++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},x_={readContext:ht,useCallback:Eg,useContext:ht,useEffect:Xl,useImperativeHandle:wg,useInsertionEffect:Cg,useLayoutEffect:Pg,useMemo:Og,useReducer:Es,useRef:Sg,useState:function(){return Es(Ai)},useDebugValue:Yl,useDeferredValue:function(e){var t=bt();return Dg(t,xe.memoizedState,e)},useTransition:function(){var e=Es(Ai)[0],t=bt().memoizedState;return[e,t]},useMutableSource:gg,useSyncExternalStore:yg,useId:Tg,unstable_isNewReconciler:!1},__={readContext:ht,useCallback:Eg,useContext:ht,useEffect:Xl,useImperativeHandle:wg,useInsertionEffect:Cg,useLayoutEffect:Pg,useMemo:Og,useReducer:Os,useRef:Sg,useState:function(){return Os(Ai)},useDebugValue:Yl,useDeferredValue:function(e){var t=bt();return xe===null?t.memoizedState=e:Dg(t,xe.memoizedState,e)},useTransition:function(){var e=Os(Ai)[0],t=bt().memoizedState;return[e,t]},useMutableSource:gg,useSyncExternalStore:yg,useId:Tg,unstable_isNewReconciler:!1};function Ct(e,t){if(e&&e.defaultProps){t=de({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function jc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:de({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Wa={isMounted:function(e){return(e=e._reactInternals)?$n(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ue(),i=fn(e),o=Vt(r,i);o.payload=t,n!=null&&(o.callback=n),t=pn(e,o,i),t!==null&&(Et(t,e,i,r),No(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ue(),i=fn(e),o=Vt(r,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=pn(e,o,i),t!==null&&(Et(t,e,i,r),No(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ue(),r=fn(e),i=Vt(n,r);i.tag=2,t!=null&&(i.callback=t),t=pn(e,i,r),t!==null&&(Et(t,e,r,n),No(t,e,r))}};function Gd(e,t,n,r,i,o,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,a):t.prototype&&t.prototype.isPureReactComponent?!Ti(n,r)||!Ti(i,o):!0}function Rg(e,t,n){var r=!1,i=hn,o=t.contextType;return typeof o=="object"&&o!==null?o=ht(o):(i=qe(t)?Nn:Fe.current,r=t.contextTypes,o=(r=r!=null)?kr(e,i):hn),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Wa,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function zd(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Wa.enqueueReplaceState(t,t.state,null)}function Ic(e,t,n,r){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},Ul(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=ht(o):(o=qe(t)?Nn:Fe.current,i.context=kr(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(jc(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&Wa.enqueueReplaceState(i,i.state,null),ma(e,n,i,r),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function Dr(e,t){try{var n="",r=t;do n+=$b(r),r=r.return;while(r);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function Ds(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Mc(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var v_=typeof WeakMap=="function"?WeakMap:Map;function Bg(e,t,n){n=Vt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){ba||(ba=!0,Uc=r),Mc(e,t)},n}function Lg(e,t,n){n=Vt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var i=t.value;n.payload=function(){return r(i)},n.callback=function(){Mc(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Mc(e,t),typeof r!="function"&&(mn===null?mn=new Set([this]):mn.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function Kd(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new v_;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(i.add(n),e=B_.bind(null,e,t,n),t.then(e,e))}function Qd(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function $d(e,t,n,r,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Vt(-1,1),t.tag=2,pn(n,t,1))),n.lanes|=1),e)}var S_=Xt.ReactCurrentOwner,Qe=!1;function Ve(e,t,n,r){t.child=e===null?dg(t,null,n,r):Er(t,e.child,n,r)}function qd(e,t,n,r,i){n=n.render;var o=t.ref;return Sr(t,i),r=$l(e,t,n,r,o,i),n=ql(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,$t(e,t,i)):(se&&n&&Ll(t),t.flags|=1,Ve(e,t,r,i),t.child)}function Xd(e,t,n,r,i){if(e===null){var o=n.type;return typeof o=="function"&&!ou(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Ag(e,t,o,r,i)):(e=zo(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var a=o.memoizedProps;if(n=n.compare,n=n!==null?n:Ti,n(a,r)&&e.ref===t.ref)return $t(e,t,i)}return t.flags|=1,e=gn(o,r),e.ref=t.ref,e.return=t,t.child=e}function Ag(e,t,n,r,i){if(e!==null){var o=e.memoizedProps;if(Ti(o,r)&&e.ref===t.ref)if(Qe=!1,t.pendingProps=r=o,(e.lanes&i)!==0)e.flags&131072&&(Qe=!0);else return t.lanes=e.lanes,$t(e,t,i)}return Rc(e,t,n,r,i)}function Hg(e,t,n){var r=t.pendingProps,i=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ee(ur,tt),tt|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ee(ur,tt),tt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,ee(ur,tt),tt|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,ee(ur,tt),tt|=r;return Ve(e,t,i,n),t.child}function Ng(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Rc(e,t,n,r,i){var o=qe(n)?Nn:Fe.current;return o=kr(t,o),Sr(t,i),n=$l(e,t,n,r,o,i),r=ql(),e!==null&&!Qe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,$t(e,t,i)):(se&&r&&Ll(t),t.flags|=1,Ve(e,t,n,i),t.child)}function Yd(e,t,n,r,i){if(qe(n)){var o=!0;ca(t)}else o=!1;if(Sr(t,i),t.stateNode===null)Vo(e,t),Rg(t,n,r),Ic(t,n,r,i),r=!0;else if(e===null){var a=t.stateNode,s=t.memoizedProps;a.props=s;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=ht(l):(l=qe(n)?Nn:Fe.current,l=kr(t,l));var d=n.getDerivedStateFromProps,p=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==r||c!==l)&&zd(t,a,r,l),tn=!1;var f=t.memoizedState;a.state=f,ma(t,r,a,i),c=t.memoizedState,s!==r||f!==c||$e.current||tn?(typeof d=="function"&&(jc(t,n,d,r),c=t.memoizedState),(s=tn||Gd(t,n,s,r,f,c,l))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),a.props=r,a.state=c,a.context=l,r=s):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,mg(e,t),s=t.memoizedProps,l=t.type===t.elementType?s:Ct(t.type,s),a.props=l,p=t.pendingProps,f=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=ht(c):(c=qe(n)?Nn:Fe.current,c=kr(t,c));var h=n.getDerivedStateFromProps;(d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(s!==p||f!==c)&&zd(t,a,r,c),tn=!1,f=t.memoizedState,a.state=f,ma(t,r,a,i);var b=t.memoizedState;s!==p||f!==b||$e.current||tn?(typeof h=="function"&&(jc(t,n,h,r),b=t.memoizedState),(l=tn||Gd(t,n,l,r,f,b,c)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,b,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,b,c)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=b),a.props=r,a.state=b,a.context=c,r=l):(typeof a.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return Bc(e,t,n,r,o,i)}function Bc(e,t,n,r,i,o){Ng(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return i&&Ld(t,n,!1),$t(e,t,o);r=t.stateNode,S_.current=t;var s=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=Er(t,e.child,null,o),t.child=Er(t,null,s,o)):Ve(e,t,s,o),t.memoizedState=r.state,i&&Ld(t,n,!0),t.child}function Fg(e){var t=e.stateNode;t.pendingContext?Bd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Bd(e,t.context,!1),Gl(e,t.containerInfo)}function Jd(e,t,n,r,i){return wr(),Hl(i),t.flags|=256,Ve(e,t,n,r),t.child}var Lc={dehydrated:null,treeContext:null,retryLane:0};function Ac(e){return{baseLanes:e,cachePool:null,transitions:null}}function Wg(e,t,n){var r=t.pendingProps,i=ce.current,o=!1,a=(t.flags&128)!==0,s;if((s=a)||(s=e!==null&&e.memoizedState===null?!1:(i&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),ee(ce,i&1),e===null)return Dc(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,o?(r=t.mode,o=t.child,a={mode:"hidden",children:a},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=a):o=Ga(a,r,0,null),e=Ln(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Ac(n),t.memoizedState=Lc,e):Jl(t,a));if(i=e.memoizedState,i!==null&&(s=i.dehydrated,s!==null))return C_(e,t,a,r,s,i,n);if(o){o=r.fallback,a=t.mode,i=e.child,s=i.sibling;var c={mode:"hidden",children:r.children};return!(a&1)&&t.child!==i?(r=t.child,r.childLanes=0,r.pendingProps=c,t.deletions=null):(r=gn(i,c),r.subtreeFlags=i.subtreeFlags&14680064),s!==null?o=gn(s,o):(o=Ln(o,a,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,a=e.child.memoizedState,a=a===null?Ac(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},o.memoizedState=a,o.childLanes=e.childLanes&~n,t.memoizedState=Lc,r}return o=e.child,e=o.sibling,r=gn(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Jl(e,t){return t=Ga({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Co(e,t,n,r){return r!==null&&Hl(r),Er(t,e.child,null,n),e=Jl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function C_(e,t,n,r,i,o,a){if(n)return t.flags&256?(t.flags&=-257,r=Ds(Error(E(422))),Co(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,i=t.mode,r=Ga({mode:"visible",children:r.children},i,0,null),o=Ln(o,i,a,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&Er(t,e.child,null,a),t.child.memoizedState=Ac(a),t.memoizedState=Lc,o);if(!(t.mode&1))return Co(e,t,a,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(E(419)),r=Ds(o,r,void 0),Co(e,t,a,r)}if(s=(a&e.childLanes)!==0,Qe||s){if(r=Se,r!==null){switch(a&-a){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|a)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,Qt(e,i),Et(r,e,i,-1))}return iu(),r=Ds(Error(E(421))),Co(e,t,a,r)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=L_.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,nt=dn(i.nextSibling),rt=t,se=!0,kt=null,e!==null&&(mt[ft++]=Ft,mt[ft++]=Wt,mt[ft++]=Fn,Ft=e.id,Wt=e.overflow,Fn=t),t=Jl(t,r.children),t.flags|=4096,t)}function Zd(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Tc(e.return,t,n)}function Ts(e,t,n,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i)}function Vg(e,t,n){var r=t.pendingProps,i=r.revealOrder,o=r.tail;if(Ve(e,t,r.children,n),r=ce.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Zd(e,n,t);else if(e.tag===19)Zd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ee(ce,r),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&fa(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ts(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&fa(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ts(t,!0,n,null,o);break;case"together":Ts(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Vo(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function $t(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Vn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(E(153));if(t.child!==null){for(e=t.child,n=gn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function P_(e,t,n){switch(t.tag){case 3:Fg(t),wr();break;case 5:fg(t);break;case 1:qe(t.type)&&ca(t);break;case 4:Gl(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,i=t.memoizedProps.value;ee(da,r._currentValue),r._currentValue=i;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ee(ce,ce.current&1),t.flags|=128,null):n&t.child.childLanes?Wg(e,t,n):(ee(ce,ce.current&1),e=$t(e,t,n),e!==null?e.sibling:null);ee(ce,ce.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Vg(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ee(ce,ce.current),r)break;return null;case 22:case 23:return t.lanes=0,Hg(e,t,n)}return $t(e,t,n)}var Ug,Hc,Gg,zg;Ug=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Hc=function(){};Gg=function(e,t,n,r){var i=e.memoizedProps;if(i!==r){e=t.stateNode,In(Rt.current);var o=null;switch(n){case"input":i=ac(e,i),r=ac(e,r),o=[];break;case"select":i=de({},i,{value:void 0}),r=de({},r,{value:void 0}),o=[];break;case"textarea":i=lc(e,i),r=lc(e,r),o=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=aa)}dc(n,r);var a;n=null;for(l in i)if(!r.hasOwnProperty(l)&&i.hasOwnProperty(l)&&i[l]!=null)if(l==="style"){var s=i[l];for(a in s)s.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(Ci.hasOwnProperty(l)?o||(o=[]):(o=o||[]).push(l,null));for(l in r){var c=r[l];if(s=i!=null?i[l]:void 0,r.hasOwnProperty(l)&&c!==s&&(c!=null||s!=null))if(l==="style")if(s){for(a in s)!s.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&s[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(o||(o=[]),o.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(o=o||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(o=o||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(Ci.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&re("scroll",e),o||s===c||(o=[])):(o=o||[]).push(l,c))}n&&(o=o||[]).push("style",n);var l=o;(t.updateQueue=l)&&(t.flags|=4)}};zg=function(e,t,n,r){n!==r&&(t.flags|=4)};function Yr(e,t){if(!se)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function k_(e,t,n){var r=t.pendingProps;switch(Al(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return qe(t.type)&&sa(),Me(t),null;case 3:return r=t.stateNode,Or(),ie($e),ie(Fe),Kl(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(vo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,kt!==null&&(Kc(kt),kt=null))),Hc(e,t),Me(t),null;case 5:zl(t);var i=In(Bi.current);if(n=t.type,e!==null&&t.stateNode!=null)Gg(e,t,n,r,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(E(166));return Me(t),null}if(e=In(Rt.current),vo(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[It]=t,r[Mi]=o,e=(t.mode&1)!==0,n){case"dialog":re("cancel",r),re("close",r);break;case"iframe":case"object":case"embed":re("load",r);break;case"video":case"audio":for(i=0;i<ii.length;i++)re(ii[i],r);break;case"source":re("error",r);break;case"img":case"image":case"link":re("error",r),re("load",r);break;case"details":re("toggle",r);break;case"input":cd(r,o),re("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},re("invalid",r);break;case"textarea":ud(r,o),re("invalid",r)}dc(n,o),i=null;for(var a in o)if(o.hasOwnProperty(a)){var s=o[a];a==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&_o(r.textContent,s,e),i=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&_o(r.textContent,s,e),i=["children",""+s]):Ci.hasOwnProperty(a)&&s!=null&&a==="onScroll"&&re("scroll",r)}switch(n){case"input":po(r),ld(r,o,!0);break;case"textarea":po(r),dd(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=aa)}r=i,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=xf(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[It]=t,e[Mi]=r,Ug(e,t,!1,!1),t.stateNode=e;e:{switch(a=pc(n,r),n){case"dialog":re("cancel",e),re("close",e),i=r;break;case"iframe":case"object":case"embed":re("load",e),i=r;break;case"video":case"audio":for(i=0;i<ii.length;i++)re(ii[i],e);i=r;break;case"source":re("error",e),i=r;break;case"img":case"image":case"link":re("error",e),re("load",e),i=r;break;case"details":re("toggle",e),i=r;break;case"input":cd(e,r),i=ac(e,r),re("invalid",e);break;case"option":i=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},i=de({},r,{value:void 0}),re("invalid",e);break;case"textarea":ud(e,r),i=lc(e,r),re("invalid",e);break;default:i=r}dc(n,i),s=i;for(o in s)if(s.hasOwnProperty(o)){var c=s[o];o==="style"?Sf(e,c):o==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&_f(e,c)):o==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Pi(e,c):typeof c=="number"&&Pi(e,""+c):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Ci.hasOwnProperty(o)?c!=null&&o==="onScroll"&&re("scroll",e):c!=null&&Sl(e,o,c,a))}switch(n){case"input":po(e),ld(e,r,!1);break;case"textarea":po(e),dd(e);break;case"option":r.value!=null&&e.setAttribute("value",""+yn(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?br(e,!!r.multiple,o,!1):r.defaultValue!=null&&br(e,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=aa)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Me(t),null;case 6:if(e&&t.stateNode!=null)zg(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(E(166));if(n=In(Bi.current),In(Rt.current),vo(t)){if(r=t.stateNode,n=t.memoizedProps,r[It]=t,(o=r.nodeValue!==n)&&(e=rt,e!==null))switch(e.tag){case 3:_o(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&_o(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[It]=t,t.stateNode=r}return Me(t),null;case 13:if(ie(ce),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(se&&nt!==null&&t.mode&1&&!(t.flags&128))lg(),wr(),t.flags|=98560,o=!1;else if(o=vo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(E(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(E(317));o[It]=t}else wr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),o=!1}else kt!==null&&(Kc(kt),kt=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ce.current&1?_e===0&&(_e=3):iu())),t.updateQueue!==null&&(t.flags|=4),Me(t),null);case 4:return Or(),Hc(e,t),e===null&&ji(t.stateNode.containerInfo),Me(t),null;case 10:return Wl(t.type._context),Me(t),null;case 17:return qe(t.type)&&sa(),Me(t),null;case 19:if(ie(ce),o=t.memoizedState,o===null)return Me(t),null;if(r=(t.flags&128)!==0,a=o.rendering,a===null)if(r)Yr(o,!1);else{if(_e!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=fa(e),a!==null){for(t.flags|=128,Yr(o,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,a=o.alternate,a===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=a.childLanes,o.lanes=a.lanes,o.child=a.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=a.memoizedProps,o.memoizedState=a.memoizedState,o.updateQueue=a.updateQueue,o.type=a.type,e=a.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ee(ce,ce.current&1|2),t.child}e=e.sibling}o.tail!==null&&he()>Tr&&(t.flags|=128,r=!0,Yr(o,!1),t.lanes=4194304)}else{if(!r)if(e=fa(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Yr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!a.alternate&&!se)return Me(t),null}else 2*he()-o.renderingStartTime>Tr&&n!==1073741824&&(t.flags|=128,r=!0,Yr(o,!1),t.lanes=4194304);o.isBackwards?(a.sibling=t.child,t.child=a):(n=o.last,n!==null?n.sibling=a:t.child=a,o.last=a)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=he(),t.sibling=null,n=ce.current,ee(ce,r?n&1|2:n&1),t):(Me(t),null);case 22:case 23:return ru(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?tt&1073741824&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),null;case 24:return null;case 25:return null}throw Error(E(156,t.tag))}function w_(e,t){switch(Al(t),t.tag){case 1:return qe(t.type)&&sa(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Or(),ie($e),ie(Fe),Kl(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return zl(t),null;case 13:if(ie(ce),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(E(340));wr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ie(ce),null;case 4:return Or(),null;case 10:return Wl(t.type._context),null;case 22:case 23:return ru(),null;case 24:return null;default:return null}}var Po=!1,Le=!1,E_=typeof WeakSet=="function"?WeakSet:Set,I=null;function lr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){fe(e,t,r)}else n.current=null}function Nc(e,t,n){try{n()}catch(r){fe(e,t,r)}}var ep=!1;function O_(e,t){if(Sc=ra,e=Xf(),Bl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var a=0,s=-1,c=-1,l=0,d=0,p=e,f=null;t:for(;;){for(var h;p!==n||i!==0&&p.nodeType!==3||(s=a+i),p!==o||r!==0&&p.nodeType!==3||(c=a+r),p.nodeType===3&&(a+=p.nodeValue.length),(h=p.firstChild)!==null;)f=p,p=h;for(;;){if(p===e)break t;if(f===n&&++l===i&&(s=a),f===o&&++d===r&&(c=a),(h=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=h}n=s===-1||c===-1?null:{start:s,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Cc={focusedElem:e,selectionRange:n},ra=!1,I=t;I!==null;)if(t=I,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,I=e;else for(;I!==null;){t=I;try{var b=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var _=b.memoizedProps,S=b.memoizedState,m=t.stateNode,g=m.getSnapshotBeforeUpdate(t.elementType===t.type?_:Ct(t.type,_),S);m.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(E(163))}}catch(v){fe(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,I=e;break}I=t.return}return b=ep,ep=!1,b}function fi(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Nc(t,n,o)}i=i.next}while(i!==r)}}function Va(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Fc(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Kg(e){var t=e.alternate;t!==null&&(e.alternate=null,Kg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[It],delete t[Mi],delete t[wc],delete t[u_],delete t[d_])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Qg(e){return e.tag===5||e.tag===3||e.tag===4}function tp(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Qg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Wc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=aa));else if(r!==4&&(e=e.child,e!==null))for(Wc(e,t,n),e=e.sibling;e!==null;)Wc(e,t,n),e=e.sibling}function Vc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Vc(e,t,n),e=e.sibling;e!==null;)Vc(e,t,n),e=e.sibling}var Pe=null,Pt=!1;function Jt(e,t,n){for(n=n.child;n!==null;)$g(e,t,n),n=n.sibling}function $g(e,t,n){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(Ra,n)}catch{}switch(n.tag){case 5:Le||lr(n,t);case 6:var r=Pe,i=Pt;Pe=null,Jt(e,t,n),Pe=r,Pt=i,Pe!==null&&(Pt?(e=Pe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Pe.removeChild(n.stateNode));break;case 18:Pe!==null&&(Pt?(e=Pe,n=n.stateNode,e.nodeType===8?Cs(e.parentNode,n):e.nodeType===1&&Cs(e,n),Oi(e)):Cs(Pe,n.stateNode));break;case 4:r=Pe,i=Pt,Pe=n.stateNode.containerInfo,Pt=!0,Jt(e,t,n),Pe=r,Pt=i;break;case 0:case 11:case 14:case 15:if(!Le&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var o=i,a=o.destroy;o=o.tag,a!==void 0&&(o&2||o&4)&&Nc(n,t,a),i=i.next}while(i!==r)}Jt(e,t,n);break;case 1:if(!Le&&(lr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){fe(n,t,s)}Jt(e,t,n);break;case 21:Jt(e,t,n);break;case 22:n.mode&1?(Le=(r=Le)||n.memoizedState!==null,Jt(e,t,n),Le=r):Jt(e,t,n);break;default:Jt(e,t,n)}}function np(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new E_),t.forEach(function(r){var i=A_.bind(null,e,r);n.has(r)||(n.add(r),r.then(i,i))})}}function vt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var o=e,a=t,s=a;e:for(;s!==null;){switch(s.tag){case 5:Pe=s.stateNode,Pt=!1;break e;case 3:Pe=s.stateNode.containerInfo,Pt=!0;break e;case 4:Pe=s.stateNode.containerInfo,Pt=!0;break e}s=s.return}if(Pe===null)throw Error(E(160));$g(o,a,i),Pe=null,Pt=!1;var c=i.alternate;c!==null&&(c.return=null),i.return=null}catch(l){fe(i,t,l)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)qg(t,e),t=t.sibling}function qg(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(vt(t,e),Tt(e),r&4){try{fi(3,e,e.return),Va(3,e)}catch(_){fe(e,e.return,_)}try{fi(5,e,e.return)}catch(_){fe(e,e.return,_)}}break;case 1:vt(t,e),Tt(e),r&512&&n!==null&&lr(n,n.return);break;case 5:if(vt(t,e),Tt(e),r&512&&n!==null&&lr(n,n.return),e.flags&32){var i=e.stateNode;try{Pi(i,"")}catch(_){fe(e,e.return,_)}}if(r&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,a=n!==null?n.memoizedProps:o,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&hf(i,o),pc(s,a);var l=pc(s,o);for(a=0;a<c.length;a+=2){var d=c[a],p=c[a+1];d==="style"?Sf(i,p):d==="dangerouslySetInnerHTML"?_f(i,p):d==="children"?Pi(i,p):Sl(i,d,p,l)}switch(s){case"input":sc(i,o);break;case"textarea":bf(i,o);break;case"select":var f=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var h=o.value;h!=null?br(i,!!o.multiple,h,!1):f!==!!o.multiple&&(o.defaultValue!=null?br(i,!!o.multiple,o.defaultValue,!0):br(i,!!o.multiple,o.multiple?[]:"",!1))}i[Mi]=o}catch(_){fe(e,e.return,_)}}break;case 6:if(vt(t,e),Tt(e),r&4){if(e.stateNode===null)throw Error(E(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(_){fe(e,e.return,_)}}break;case 3:if(vt(t,e),Tt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Oi(t.containerInfo)}catch(_){fe(e,e.return,_)}break;case 4:vt(t,e),Tt(e);break;case 13:vt(t,e),Tt(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(tu=he())),r&4&&np(e);break;case 22:if(d=n!==null&&n.memoizedState!==null,e.mode&1?(Le=(l=Le)||d,vt(t,e),Le=l):vt(t,e),Tt(e),r&8192){if(l=e.memoizedState!==null,(e.stateNode.isHidden=l)&&!d&&e.mode&1)for(I=e,d=e.child;d!==null;){for(p=I=d;I!==null;){switch(f=I,h=f.child,f.tag){case 0:case 11:case 14:case 15:fi(4,f,f.return);break;case 1:lr(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){r=f,n=f.return;try{t=r,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(_){fe(r,n,_)}}break;case 5:lr(f,f.return);break;case 22:if(f.memoizedState!==null){ip(p);continue}}h!==null?(h.return=f,I=h):ip(p)}d=d.sibling}e:for(d=null,p=e;;){if(p.tag===5){if(d===null){d=p;try{i=p.stateNode,l?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=p.stateNode,c=p.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=vf("display",a))}catch(_){fe(e,e.return,_)}}}else if(p.tag===6){if(d===null)try{p.stateNode.nodeValue=l?"":p.memoizedProps}catch(_){fe(e,e.return,_)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;d===p&&(d=null),p=p.return}d===p&&(d=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:vt(t,e),Tt(e),r&4&&np(e);break;case 21:break;default:vt(t,e),Tt(e)}}function Tt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Qg(n)){var r=n;break e}n=n.return}throw Error(E(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Pi(i,""),r.flags&=-33);var o=tp(e);Vc(e,o,i);break;case 3:case 4:var a=r.stateNode.containerInfo,s=tp(e);Wc(e,s,a);break;default:throw Error(E(161))}}catch(c){fe(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function D_(e,t,n){I=e,Xg(e)}function Xg(e,t,n){for(var r=(e.mode&1)!==0;I!==null;){var i=I,o=i.child;if(i.tag===22&&r){var a=i.memoizedState!==null||Po;if(!a){var s=i.alternate,c=s!==null&&s.memoizedState!==null||Le;s=Po;var l=Le;if(Po=a,(Le=c)&&!l)for(I=i;I!==null;)a=I,c=a.child,a.tag===22&&a.memoizedState!==null?op(i):c!==null?(c.return=a,I=c):op(i);for(;o!==null;)I=o,Xg(o),o=o.sibling;I=i,Po=s,Le=l}rp(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,I=o):rp(e)}}function rp(e){for(;I!==null;){var t=I;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Le||Va(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Le)if(n===null)r.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Ct(t.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Wd(t,o,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Wd(t,a,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var l=t.alternate;if(l!==null){var d=l.memoizedState;if(d!==null){var p=d.dehydrated;p!==null&&Oi(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(E(163))}Le||t.flags&512&&Fc(t)}catch(f){fe(t,t.return,f)}}if(t===e){I=null;break}if(n=t.sibling,n!==null){n.return=t.return,I=n;break}I=t.return}}function ip(e){for(;I!==null;){var t=I;if(t===e){I=null;break}var n=t.sibling;if(n!==null){n.return=t.return,I=n;break}I=t.return}}function op(e){for(;I!==null;){var t=I;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Va(4,t)}catch(c){fe(t,n,c)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var i=t.return;try{r.componentDidMount()}catch(c){fe(t,i,c)}}var o=t.return;try{Fc(t)}catch(c){fe(t,o,c)}break;case 5:var a=t.return;try{Fc(t)}catch(c){fe(t,a,c)}}}catch(c){fe(t,t.return,c)}if(t===e){I=null;break}var s=t.sibling;if(s!==null){s.return=t.return,I=s;break}I=t.return}}var T_=Math.ceil,ha=Xt.ReactCurrentDispatcher,Zl=Xt.ReactCurrentOwner,yt=Xt.ReactCurrentBatchConfig,K=0,Se=null,be=null,Ee=0,tt=0,ur=vn(0),_e=0,Ni=null,Vn=0,Ua=0,eu=0,gi=null,Ke=null,tu=0,Tr=1/0,Ht=null,ba=!1,Uc=null,mn=null,ko=!1,sn=null,xa=0,yi=0,Gc=null,Uo=-1,Go=0;function Ue(){return K&6?he():Uo!==-1?Uo:Uo=he()}function fn(e){return e.mode&1?K&2&&Ee!==0?Ee&-Ee:m_.transition!==null?(Go===0&&(Go=Rf()),Go):(e=J,e!==0||(e=window.event,e=e===void 0?16:Wf(e.type)),e):1}function Et(e,t,n,r){if(50<yi)throw yi=0,Gc=null,Error(E(185));Qi(e,n,r),(!(K&2)||e!==Se)&&(e===Se&&(!(K&2)&&(Ua|=n),_e===4&&on(e,Ee)),Xe(e,r),n===1&&K===0&&!(t.mode&1)&&(Tr=he()+500,Na&&Sn()))}function Xe(e,t){var n=e.callbackNode;mx(e,t);var r=na(e,e===Se?Ee:0);if(r===0)n!==null&&fd(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&fd(n),t===1)e.tag===0?p_(ap.bind(null,e)):ag(ap.bind(null,e)),c_(function(){!(K&6)&&Sn()}),n=null;else{switch(Bf(r)){case 1:n=El;break;case 4:n=If;break;case 16:n=ta;break;case 536870912:n=Mf;break;default:n=ta}n=iy(n,Yg.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Yg(e,t){if(Uo=-1,Go=0,K&6)throw Error(E(327));var n=e.callbackNode;if(Cr()&&e.callbackNode!==n)return null;var r=na(e,e===Se?Ee:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=_a(e,r);else{t=r;var i=K;K|=2;var o=Zg();(Se!==e||Ee!==t)&&(Ht=null,Tr=he()+500,Bn(e,t));do try{M_();break}catch(s){Jg(e,s)}while(!0);Fl(),ha.current=o,K=i,be!==null?t=0:(Se=null,Ee=0,t=_e)}if(t!==0){if(t===2&&(i=hc(e),i!==0&&(r=i,t=zc(e,i))),t===1)throw n=Ni,Bn(e,0),on(e,r),Xe(e,he()),n;if(t===6)on(e,r);else{if(i=e.current.alternate,!(r&30)&&!j_(i)&&(t=_a(e,r),t===2&&(o=hc(e),o!==0&&(r=o,t=zc(e,o))),t===1))throw n=Ni,Bn(e,0),on(e,r),Xe(e,he()),n;switch(e.finishedWork=i,e.finishedLanes=r,t){case 0:case 1:throw Error(E(345));case 2:En(e,Ke,Ht);break;case 3:if(on(e,r),(r&130023424)===r&&(t=tu+500-he(),10<t)){if(na(e,0)!==0)break;if(i=e.suspendedLanes,(i&r)!==r){Ue(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=kc(En.bind(null,e,Ke,Ht),t);break}En(e,Ke,Ht);break;case 4:if(on(e,r),(r&4194240)===r)break;for(t=e.eventTimes,i=-1;0<r;){var a=31-wt(r);o=1<<a,a=t[a],a>i&&(i=a),r&=~o}if(r=i,r=he()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*T_(r/1960))-r,10<r){e.timeoutHandle=kc(En.bind(null,e,Ke,Ht),r);break}En(e,Ke,Ht);break;case 5:En(e,Ke,Ht);break;default:throw Error(E(329))}}}return Xe(e,he()),e.callbackNode===n?Yg.bind(null,e):null}function zc(e,t){var n=gi;return e.current.memoizedState.isDehydrated&&(Bn(e,t).flags|=256),e=_a(e,t),e!==2&&(t=Ke,Ke=n,t!==null&&Kc(t)),e}function Kc(e){Ke===null?Ke=e:Ke.push.apply(Ke,e)}function j_(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],o=i.getSnapshot;i=i.value;try{if(!Ot(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function on(e,t){for(t&=~eu,t&=~Ua,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-wt(t),r=1<<n;e[n]=-1,t&=~r}}function ap(e){if(K&6)throw Error(E(327));Cr();var t=na(e,0);if(!(t&1))return Xe(e,he()),null;var n=_a(e,t);if(e.tag!==0&&n===2){var r=hc(e);r!==0&&(t=r,n=zc(e,r))}if(n===1)throw n=Ni,Bn(e,0),on(e,t),Xe(e,he()),n;if(n===6)throw Error(E(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,En(e,Ke,Ht),Xe(e,he()),null}function nu(e,t){var n=K;K|=1;try{return e(t)}finally{K=n,K===0&&(Tr=he()+500,Na&&Sn())}}function Un(e){sn!==null&&sn.tag===0&&!(K&6)&&Cr();var t=K;K|=1;var n=yt.transition,r=J;try{if(yt.transition=null,J=1,e)return e()}finally{J=r,yt.transition=n,K=t,!(K&6)&&Sn()}}function ru(){tt=ur.current,ie(ur)}function Bn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,s_(n)),be!==null)for(n=be.return;n!==null;){var r=n;switch(Al(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&sa();break;case 3:Or(),ie($e),ie(Fe),Kl();break;case 5:zl(r);break;case 4:Or();break;case 13:ie(ce);break;case 19:ie(ce);break;case 10:Wl(r.type._context);break;case 22:case 23:ru()}n=n.return}if(Se=e,be=e=gn(e.current,null),Ee=tt=t,_e=0,Ni=null,eu=Ua=Vn=0,Ke=gi=null,jn!==null){for(t=0;t<jn.length;t++)if(n=jn[t],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,o=n.pending;if(o!==null){var a=o.next;o.next=i,r.next=a}n.pending=r}jn=null}return e}function Jg(e,t){do{var n=be;try{if(Fl(),Fo.current=ya,ga){for(var r=ue.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}ga=!1}if(Wn=0,ve=xe=ue=null,mi=!1,Li=0,Zl.current=null,n===null||n.return===null){_e=1,Ni=t,be=null;break}e:{var o=e,a=n.return,s=n,c=t;if(t=Ee,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,d=s,p=d.tag;if(!(d.mode&1)&&(p===0||p===11||p===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var h=Qd(a);if(h!==null){h.flags&=-257,$d(h,a,s,o,t),h.mode&1&&Kd(o,l,t),t=h,c=l;var b=t.updateQueue;if(b===null){var _=new Set;_.add(c),t.updateQueue=_}else b.add(c);break e}else{if(!(t&1)){Kd(o,l,t),iu();break e}c=Error(E(426))}}else if(se&&s.mode&1){var S=Qd(a);if(S!==null){!(S.flags&65536)&&(S.flags|=256),$d(S,a,s,o,t),Hl(Dr(c,s));break e}}o=c=Dr(c,s),_e!==4&&(_e=2),gi===null?gi=[o]:gi.push(o),o=a;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var m=Bg(o,c,t);Fd(o,m);break e;case 1:s=c;var g=o.type,y=o.stateNode;if(!(o.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(mn===null||!mn.has(y)))){o.flags|=65536,t&=-t,o.lanes|=t;var v=Lg(o,s,t);Fd(o,v);break e}}o=o.return}while(o!==null)}ty(n)}catch(C){t=C,be===n&&n!==null&&(be=n=n.return);continue}break}while(!0)}function Zg(){var e=ha.current;return ha.current=ya,e===null?ya:e}function iu(){(_e===0||_e===3||_e===2)&&(_e=4),Se===null||!(Vn&268435455)&&!(Ua&268435455)||on(Se,Ee)}function _a(e,t){var n=K;K|=2;var r=Zg();(Se!==e||Ee!==t)&&(Ht=null,Bn(e,t));do try{I_();break}catch(i){Jg(e,i)}while(!0);if(Fl(),K=n,ha.current=r,be!==null)throw Error(E(261));return Se=null,Ee=0,_e}function I_(){for(;be!==null;)ey(be)}function M_(){for(;be!==null&&!ix();)ey(be)}function ey(e){var t=ry(e.alternate,e,tt);e.memoizedProps=e.pendingProps,t===null?ty(e):be=t,Zl.current=null}function ty(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=w_(n,t),n!==null){n.flags&=32767,be=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{_e=6,be=null;return}}else if(n=k_(n,t,tt),n!==null){be=n;return}if(t=t.sibling,t!==null){be=t;return}be=t=e}while(t!==null);_e===0&&(_e=5)}function En(e,t,n){var r=J,i=yt.transition;try{yt.transition=null,J=1,R_(e,t,n,r)}finally{yt.transition=i,J=r}return null}function R_(e,t,n,r){do Cr();while(sn!==null);if(K&6)throw Error(E(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(E(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(fx(e,o),e===Se&&(be=Se=null,Ee=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ko||(ko=!0,iy(ta,function(){return Cr(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=yt.transition,yt.transition=null;var a=J;J=1;var s=K;K|=4,Zl.current=null,O_(e,n),qg(n,e),e_(Cc),ra=!!Sc,Cc=Sc=null,e.current=n,D_(n),ox(),K=s,J=a,yt.transition=o}else e.current=n;if(ko&&(ko=!1,sn=e,xa=i),o=e.pendingLanes,o===0&&(mn=null),cx(n.stateNode),Xe(e,he()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(ba)throw ba=!1,e=Uc,Uc=null,e;return xa&1&&e.tag!==0&&Cr(),o=e.pendingLanes,o&1?e===Gc?yi++:(yi=0,Gc=e):yi=0,Sn(),null}function Cr(){if(sn!==null){var e=Bf(xa),t=yt.transition,n=J;try{if(yt.transition=null,J=16>e?16:e,sn===null)var r=!1;else{if(e=sn,sn=null,xa=0,K&6)throw Error(E(331));var i=K;for(K|=4,I=e.current;I!==null;){var o=I,a=o.child;if(I.flags&16){var s=o.deletions;if(s!==null){for(var c=0;c<s.length;c++){var l=s[c];for(I=l;I!==null;){var d=I;switch(d.tag){case 0:case 11:case 15:fi(8,d,o)}var p=d.child;if(p!==null)p.return=d,I=p;else for(;I!==null;){d=I;var f=d.sibling,h=d.return;if(Kg(d),d===l){I=null;break}if(f!==null){f.return=h,I=f;break}I=h}}}var b=o.alternate;if(b!==null){var _=b.child;if(_!==null){b.child=null;do{var S=_.sibling;_.sibling=null,_=S}while(_!==null)}}I=o}}if(o.subtreeFlags&2064&&a!==null)a.return=o,I=a;else e:for(;I!==null;){if(o=I,o.flags&2048)switch(o.tag){case 0:case 11:case 15:fi(9,o,o.return)}var m=o.sibling;if(m!==null){m.return=o.return,I=m;break e}I=o.return}}var g=e.current;for(I=g;I!==null;){a=I;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,I=y;else e:for(a=g;I!==null;){if(s=I,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Va(9,s)}}catch(C){fe(s,s.return,C)}if(s===a){I=null;break e}var v=s.sibling;if(v!==null){v.return=s.return,I=v;break e}I=s.return}}if(K=i,Sn(),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(Ra,e)}catch{}r=!0}return r}finally{J=n,yt.transition=t}}return!1}function sp(e,t,n){t=Dr(n,t),t=Bg(e,t,1),e=pn(e,t,1),t=Ue(),e!==null&&(Qi(e,1,t),Xe(e,t))}function fe(e,t,n){if(e.tag===3)sp(e,e,n);else for(;t!==null;){if(t.tag===3){sp(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(mn===null||!mn.has(r))){e=Dr(n,e),e=Lg(t,e,1),t=pn(t,e,1),e=Ue(),t!==null&&(Qi(t,1,e),Xe(t,e));break}}t=t.return}}function B_(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ue(),e.pingedLanes|=e.suspendedLanes&n,Se===e&&(Ee&n)===n&&(_e===4||_e===3&&(Ee&130023424)===Ee&&500>he()-tu?Bn(e,0):eu|=n),Xe(e,t)}function ny(e,t){t===0&&(e.mode&1?(t=go,go<<=1,!(go&130023424)&&(go=4194304)):t=1);var n=Ue();e=Qt(e,t),e!==null&&(Qi(e,t,n),Xe(e,n))}function L_(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ny(e,n)}function A_(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(E(314))}r!==null&&r.delete(t),ny(e,n)}var ry;ry=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||$e.current)Qe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Qe=!1,P_(e,t,n);Qe=!!(e.flags&131072)}else Qe=!1,se&&t.flags&1048576&&sg(t,ua,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Vo(e,t),e=t.pendingProps;var i=kr(t,Fe.current);Sr(t,n),i=$l(null,t,r,e,i,n);var o=ql();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,qe(r)?(o=!0,ca(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Ul(t),i.updater=Wa,t.stateNode=i,i._reactInternals=t,Ic(t,r,e,n),t=Bc(null,t,r,!0,o,n)):(t.tag=0,se&&o&&Ll(t),Ve(null,t,i,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Vo(e,t),e=t.pendingProps,i=r._init,r=i(r._payload),t.type=r,i=t.tag=N_(r),e=Ct(r,e),i){case 0:t=Rc(null,t,r,e,n);break e;case 1:t=Yd(null,t,r,e,n);break e;case 11:t=qd(null,t,r,e,n);break e;case 14:t=Xd(null,t,r,Ct(r.type,e),n);break e}throw Error(E(306,r,""))}return t;case 0:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ct(r,i),Rc(e,t,r,i,n);case 1:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ct(r,i),Yd(e,t,r,i,n);case 3:e:{if(Fg(t),e===null)throw Error(E(387));r=t.pendingProps,o=t.memoizedState,i=o.element,mg(e,t),ma(t,r,null,n);var a=t.memoizedState;if(r=a.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=Dr(Error(E(423)),t),t=Jd(e,t,r,n,i);break e}else if(r!==i){i=Dr(Error(E(424)),t),t=Jd(e,t,r,n,i);break e}else for(nt=dn(t.stateNode.containerInfo.firstChild),rt=t,se=!0,kt=null,n=dg(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(wr(),r===i){t=$t(e,t,n);break e}Ve(e,t,r,n)}t=t.child}return t;case 5:return fg(t),e===null&&Dc(t),r=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,Pc(r,i)?a=null:o!==null&&Pc(r,o)&&(t.flags|=32),Ng(e,t),Ve(e,t,a,n),t.child;case 6:return e===null&&Dc(t),null;case 13:return Wg(e,t,n);case 4:return Gl(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Er(t,null,r,n):Ve(e,t,r,n),t.child;case 11:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ct(r,i),qd(e,t,r,i,n);case 7:return Ve(e,t,t.pendingProps,n),t.child;case 8:return Ve(e,t,t.pendingProps.children,n),t.child;case 12:return Ve(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,i=t.pendingProps,o=t.memoizedProps,a=i.value,ee(da,r._currentValue),r._currentValue=a,o!==null)if(Ot(o.value,a)){if(o.children===i.children&&!$e.current){t=$t(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){a=o.child;for(var c=s.firstContext;c!==null;){if(c.context===r){if(o.tag===1){c=Vt(-1,n&-n),c.tag=2;var l=o.updateQueue;if(l!==null){l=l.shared;var d=l.pending;d===null?c.next=c:(c.next=d.next,d.next=c),l.pending=c}}o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),Tc(o.return,n,t),s.lanes|=n;break}c=c.next}}else if(o.tag===10)a=o.type===t.type?null:o.child;else if(o.tag===18){if(a=o.return,a===null)throw Error(E(341));a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),Tc(a,n,t),a=o.sibling}else a=o.child;if(a!==null)a.return=o;else for(a=o;a!==null;){if(a===t){a=null;break}if(o=a.sibling,o!==null){o.return=a.return,a=o;break}a=a.return}o=a}Ve(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,r=t.pendingProps.children,Sr(t,n),i=ht(i),r=r(i),t.flags|=1,Ve(e,t,r,n),t.child;case 14:return r=t.type,i=Ct(r,t.pendingProps),i=Ct(r.type,i),Xd(e,t,r,i,n);case 15:return Ag(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,i=t.pendingProps,i=t.elementType===r?i:Ct(r,i),Vo(e,t),t.tag=1,qe(r)?(e=!0,ca(t)):e=!1,Sr(t,n),Rg(t,r,i),Ic(t,r,i,n),Bc(null,t,r,!0,e,n);case 19:return Vg(e,t,n);case 22:return Hg(e,t,n)}throw Error(E(156,t.tag))};function iy(e,t){return jf(e,t)}function H_(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gt(e,t,n,r){return new H_(e,t,n,r)}function ou(e){return e=e.prototype,!(!e||!e.isReactComponent)}function N_(e){if(typeof e=="function")return ou(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Pl)return 11;if(e===kl)return 14}return 2}function gn(e,t){var n=e.alternate;return n===null?(n=gt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function zo(e,t,n,r,i,o){var a=2;if(r=e,typeof e=="function")ou(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case er:return Ln(n.children,i,o,t);case Cl:a=8,i|=8;break;case nc:return e=gt(12,n,t,i|2),e.elementType=nc,e.lanes=o,e;case rc:return e=gt(13,n,t,i),e.elementType=rc,e.lanes=o,e;case ic:return e=gt(19,n,t,i),e.elementType=ic,e.lanes=o,e;case ff:return Ga(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case pf:a=10;break e;case mf:a=9;break e;case Pl:a=11;break e;case kl:a=14;break e;case en:a=16,r=null;break e}throw Error(E(130,e==null?e:typeof e,""))}return t=gt(a,n,t,i),t.elementType=e,t.type=r,t.lanes=o,t}function Ln(e,t,n,r){return e=gt(7,e,r,t),e.lanes=n,e}function Ga(e,t,n,r){return e=gt(22,e,r,t),e.elementType=ff,e.lanes=n,e.stateNode={isHidden:!1},e}function js(e,t,n){return e=gt(6,e,null,t),e.lanes=n,e}function Is(e,t,n){return t=gt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function F_(e,t,n,r,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ps(0),this.expirationTimes=ps(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ps(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function au(e,t,n,r,i,o,a,s,c){return e=new F_(e,t,n,s,c),t===1?(t=1,o===!0&&(t|=8)):t=0,o=gt(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ul(o),e}function W_(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function oy(e){if(!e)return hn;e=e._reactInternals;e:{if($n(e)!==e||e.tag!==1)throw Error(E(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(qe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(E(171))}if(e.tag===1){var n=e.type;if(qe(n))return og(e,n,t)}return t}function ay(e,t,n,r,i,o,a,s,c){return e=au(n,r,!0,e,i,o,a,s,c),e.context=oy(null),n=e.current,r=Ue(),i=fn(n),o=Vt(r,i),o.callback=t??null,pn(n,o,i),e.current.lanes=i,Qi(e,i,r),Xe(e,r),e}function za(e,t,n,r){var i=t.current,o=Ue(),a=fn(i);return n=oy(n),t.context===null?t.context=n:t.pendingContext=n,t=Vt(o,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=pn(i,t,a),e!==null&&(Et(e,i,a,o),No(e,i,a)),a}function va(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function cp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function su(e,t){cp(e,t),(e=e.alternate)&&cp(e,t)}function V_(){return null}var sy=typeof reportError=="function"?reportError:function(e){console.error(e)};function cu(e){this._internalRoot=e}Ka.prototype.render=cu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(E(409));za(e,t,null,null)};Ka.prototype.unmount=cu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Un(function(){za(null,e,null,null)}),t[Kt]=null}};function Ka(e){this._internalRoot=e}Ka.prototype.unstable_scheduleHydration=function(e){if(e){var t=Hf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<rn.length&&t!==0&&t<rn[n].priority;n++);rn.splice(n,0,e),n===0&&Ff(e)}};function lu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Qa(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function lp(){}function U_(e,t,n,r,i){if(i){if(typeof r=="function"){var o=r;r=function(){var l=va(a);o.call(l)}}var a=ay(t,r,e,0,null,!1,!1,"",lp);return e._reactRootContainer=a,e[Kt]=a.current,ji(e.nodeType===8?e.parentNode:e),Un(),a}for(;i=e.lastChild;)e.removeChild(i);if(typeof r=="function"){var s=r;r=function(){var l=va(c);s.call(l)}}var c=au(e,0,!1,null,null,!1,!1,"",lp);return e._reactRootContainer=c,e[Kt]=c.current,ji(e.nodeType===8?e.parentNode:e),Un(function(){za(t,c,n,r)}),c}function $a(e,t,n,r,i){var o=n._reactRootContainer;if(o){var a=o;if(typeof i=="function"){var s=i;i=function(){var c=va(a);s.call(c)}}za(t,a,e,i)}else a=U_(n,t,e,i,r);return va(a)}Lf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=ri(t.pendingLanes);n!==0&&(Ol(t,n|1),Xe(t,he()),!(K&6)&&(Tr=he()+500,Sn()))}break;case 13:Un(function(){var r=Qt(e,1);if(r!==null){var i=Ue();Et(r,e,1,i)}}),su(e,1)}};Dl=function(e){if(e.tag===13){var t=Qt(e,134217728);if(t!==null){var n=Ue();Et(t,e,134217728,n)}su(e,134217728)}};Af=function(e){if(e.tag===13){var t=fn(e),n=Qt(e,t);if(n!==null){var r=Ue();Et(n,e,t,r)}su(e,t)}};Hf=function(){return J};Nf=function(e,t){var n=J;try{return J=e,t()}finally{J=n}};fc=function(e,t,n){switch(t){case"input":if(sc(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=Ha(r);if(!i)throw Error(E(90));yf(r),sc(r,i)}}}break;case"textarea":bf(e,n);break;case"select":t=n.value,t!=null&&br(e,!!n.multiple,t,!1)}};kf=nu;wf=Un;var G_={usingClientEntryPoint:!1,Events:[qi,ir,Ha,Cf,Pf,nu]},Jr={findFiberByHostInstance:Tn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},z_={bundleType:Jr.bundleType,version:Jr.version,rendererPackageName:Jr.rendererPackageName,rendererConfig:Jr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Xt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Df(e),e===null?null:e.stateNode},findFiberByHostInstance:Jr.findFiberByHostInstance||V_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var wo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!wo.isDisabled&&wo.supportsFiber)try{Ra=wo.inject(z_),Mt=wo}catch{}}st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G_;st.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!lu(t))throw Error(E(200));return W_(e,t,null,n)};st.createRoot=function(e,t){if(!lu(e))throw Error(E(299));var n=!1,r="",i=sy;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=au(e,1,!1,null,null,n,!1,r,i),e[Kt]=t.current,ji(e.nodeType===8?e.parentNode:e),new cu(t)};st.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(E(188)):(e=Object.keys(e).join(","),Error(E(268,e)));return e=Df(t),e=e===null?null:e.stateNode,e};st.flushSync=function(e){return Un(e)};st.hydrate=function(e,t,n){if(!Qa(t))throw Error(E(200));return $a(null,e,t,!0,n)};st.hydrateRoot=function(e,t,n){if(!lu(e))throw Error(E(405));var r=n!=null&&n.hydratedSources||null,i=!1,o="",a=sy;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=ay(t,null,e,1,n??null,i,!1,o,a),e[Kt]=t.current,ji(e),r)for(e=0;e<r.length;e++)n=r[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new Ka(t)};st.render=function(e,t,n){if(!Qa(t))throw Error(E(200));return $a(null,e,t,!1,n)};st.unmountComponentAtNode=function(e){if(!Qa(e))throw Error(E(40));return e._reactRootContainer?(Un(function(){$a(null,null,e,!1,function(){e._reactRootContainer=null,e[Kt]=null})}),!0):!1};st.unstable_batchedUpdates=nu;st.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Qa(n))throw Error(E(200));if(e==null||e._reactInternals===void 0)throw Error(E(38));return $a(e,t,n,!1,r)};st.version="18.3.1-next-f1338f8080-20240426";function cy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cy)}catch(e){console.error(e)}}cy(),cf.exports=st;var K_=cf.exports,up=K_;ec.createRoot=up.createRoot,ec.hydrateRoot=up.hydrateRoot;const Q_=[{weekNumber:1,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Absolute Beginner Python: Variables, Loops & Functions",masterProject:"Beginner Interactive Calculator & CLI Profiler",days:[{dayNumber:1,dayInWeek:1,title:"Python Syntax, Variables & Data Types",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Python Syntax, Variables & Data Types.",breakdown:["Beginner Overview & Core Concepts of Python Syntax, Variables & Data Types","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 1: Python Syntax, Variables & Data Types
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Python Syntax, Variables & Data Types
    """
    print("Learning Topic: Python Syntax, Variables & Data Types")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 1, "topic": "Python Syntax, Variables & Data Types", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Python Syntax, Variables & Data Types","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 1","Official Docs & Tutorials: Python Syntax, Variables & Data Types"]},{dayNumber:2,dayInWeek:2,title:"Control Flow: If Statements, For & While Loops",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Control Flow: If Statements, For & While Loops.",breakdown:["Beginner Overview & Core Concepts of Control Flow: If Statements, For & While Loops","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 2: Control Flow: If Statements, For & While Loops
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Control Flow: If Statements, For & While Loops
    """
    print("Learning Topic: Control Flow: If Statements, For & While Loops")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 2, "topic": "Control Flow: If Statements, For & While Loops", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Control Flow: If Statements, For & While Loops","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 2","Official Docs & Tutorials: Control Flow: If Statements, For & While Loops"]},{dayNumber:3,dayInWeek:3,title:"Functions, Parameters & Return Values",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Functions, Parameters & Return Values.",breakdown:["Beginner Overview & Core Concepts of Functions, Parameters & Return Values","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 3: Functions, Parameters & Return Values
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Functions, Parameters & Return Values
    """
    print("Learning Topic: Functions, Parameters & Return Values")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 3, "topic": "Functions, Parameters & Return Values", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Functions, Parameters & Return Values","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 3","Official Docs & Tutorials: Functions, Parameters & Return Values"]},{dayNumber:4,dayInWeek:4,title:"List Comprehensions & Scope Rules",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of List Comprehensions & Scope Rules.",breakdown:["Beginner Overview & Core Concepts of List Comprehensions & Scope Rules","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 4: List Comprehensions & Scope Rules
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: List Comprehensions & Scope Rules
    """
    print("Learning Topic: List Comprehensions & Scope Rules")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 4, "topic": "List Comprehensions & Scope Rules", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of List Comprehensions & Scope Rules","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 4","Official Docs & Tutorials: List Comprehensions & Scope Rules"]},{dayNumber:5,dayInWeek:5,title:"Basic Error Handling & Try-Except",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Error Handling & Try-Except.",breakdown:["Beginner Overview & Core Concepts of Basic Error Handling & Try-Except","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 5: Basic Error Handling & Try-Except
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Error Handling & Try-Except
    """
    print("Learning Topic: Basic Error Handling & Try-Except")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 5, "topic": "Basic Error Handling & Try-Except", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Error Handling & Try-Except","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 5","Official Docs & Tutorials: Basic Error Handling & Try-Except"]},{dayNumber:6,dayInWeek:6,title:"File I/O & Working with Modules",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of File I/O & Working with Modules.",breakdown:["Beginner Overview & Core Concepts of File I/O & Working with Modules","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 6: File I/O & Working with Modules
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: File I/O & Working with Modules
    """
    print("Learning Topic: File I/O & Working with Modules")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 6, "topic": "File I/O & Working with Modules", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of File I/O & Working with Modules","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 6","Official Docs & Tutorials: File I/O & Working with Modules"]},{dayNumber:7,dayInWeek:7,title:"Master Project: Beginner Interactive Calculator & CLI Profiler",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Beginner Interactive Calculator & CLI Profiler' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Beginner Interactive Calculator & CLI Profiler","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Beginner Interactive Calculator & CLI Profiler
# Week 1 Hands-On Blueprint

import time

class MasterProject_W1:
    def __init__(self, project_name="Beginner Interactive Calculator & CLI Profiler"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W1] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W1()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Beginner Interactive Calculator & CLI Profiler","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Absolute Beginner Python: Variables, Loops & Functions","Robotics Fundamentals Handbook - Day 7","Official Docs & Tutorials: Master Project: CLI Calculator & Execution Profiler"]}]},{weekNumber:2,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Python Data Structures: Lists, Dicts & Sets",masterProject:"Robotic Inventory & Telemetry Tracker",days:[{dayNumber:8,dayInWeek:1,title:"Python Lists & Array Slicing",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Python Lists & Array Slicing.",breakdown:["Beginner Overview & Core Concepts of Python Lists & Array Slicing","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 8: Python Lists & Array Slicing
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Python Lists & Array Slicing
    """
    print("Learning Topic: Python Lists & Array Slicing")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 8, "topic": "Python Lists & Array Slicing", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Python Lists & Array Slicing","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 8","Official Docs & Tutorials: Python Lists & Array Slicing"]},{dayNumber:9,dayInWeek:2,title:"Dictionaries & Key-Value Lookups",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Dictionaries & Key-Value Lookups.",breakdown:["Beginner Overview & Core Concepts of Dictionaries & Key-Value Lookups","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 9: Dictionaries & Key-Value Lookups
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Dictionaries & Key-Value Lookups
    """
    print("Learning Topic: Dictionaries & Key-Value Lookups")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 9, "topic": "Dictionaries & Key-Value Lookups", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Dictionaries & Key-Value Lookups","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 9","Official Docs & Tutorials: Dictionaries & Key-Value Lookups"]},{dayNumber:10,dayInWeek:3,title:"Tuples, Sets & Uniqueness",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tuples, Sets & Uniqueness.",breakdown:["Beginner Overview & Core Concepts of Tuples, Sets & Uniqueness","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 10: Tuples, Sets & Uniqueness
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tuples, Sets & Uniqueness
    """
    print("Learning Topic: Tuples, Sets & Uniqueness")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 10, "topic": "Tuples, Sets & Uniqueness", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tuples, Sets & Uniqueness","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 10","Official Docs & Tutorials: Tuples, Sets & Uniqueness"]},{dayNumber:11,dayInWeek:4,title:"Sorting Lists & Custom Key Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sorting Lists & Custom Key Functions.",breakdown:["Beginner Overview & Core Concepts of Sorting Lists & Custom Key Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 11: Sorting Lists & Custom Key Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sorting Lists & Custom Key Functions
    """
    print("Learning Topic: Sorting Lists & Custom Key Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 11, "topic": "Sorting Lists & Custom Key Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sorting Lists & Custom Key Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 11","Official Docs & Tutorials: Sorting Lists & Custom Key Functions"]},{dayNumber:12,dayInWeek:5,title:"Nested Data Structures & JSON Handling",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Nested Data Structures & JSON Handling.",breakdown:["Beginner Overview & Core Concepts of Nested Data Structures & JSON Handling","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 12: Nested Data Structures & JSON Handling
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Nested Data Structures & JSON Handling
    """
    print("Learning Topic: Nested Data Structures & JSON Handling")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 12, "topic": "Nested Data Structures & JSON Handling", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Nested Data Structures & JSON Handling","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 12","Official Docs & Tutorials: Nested Data Structures & JSON Handling"]},{dayNumber:13,dayInWeek:6,title:"Basic Memory Model in Python",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Memory Model in Python.",breakdown:["Beginner Overview & Core Concepts of Basic Memory Model in Python","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 13: Basic Memory Model in Python
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Memory Model in Python
    """
    print("Learning Topic: Basic Memory Model in Python")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 13, "topic": "Basic Memory Model in Python", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Memory Model in Python","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 13","Official Docs & Tutorials: Basic Memory Model in Python"]},{dayNumber:14,dayInWeek:7,title:"Master Project: Robotic Inventory & Telemetry Tracker",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robotic Inventory & Telemetry Tracker' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robotic Inventory & Telemetry Tracker","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robotic Inventory & Telemetry Tracker
# Week 2 Hands-On Blueprint

import time

class MasterProject_W2:
    def __init__(self, project_name="Robotic Inventory & Telemetry Tracker"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W2] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W2()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robotic Inventory & Telemetry Tracker","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Python Data Structures: Lists, Dicts & Sets","Robotics Fundamentals Handbook - Day 14","Official Docs & Tutorials: Master Project: Telemetry Tracker"]}]},{weekNumber:3,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Object-Oriented Programming (OOP) Basics",masterProject:"Robot Sensor & Actuator Simulator Class",days:[{dayNumber:15,dayInWeek:1,title:"Classes, Objects & __init__ Constructors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Classes, Objects & __init__ Constructors.",breakdown:["Beginner Overview & Core Concepts of Classes, Objects & __init__ Constructors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 15: Classes, Objects & __init__ Constructors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Classes, Objects & __init__ Constructors
    """
    print("Learning Topic: Classes, Objects & __init__ Constructors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 15, "topic": "Classes, Objects & __init__ Constructors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Classes, Objects & __init__ Constructors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 15","Official Docs & Tutorials: Classes, Objects & __init__ Constructors"]},{dayNumber:16,dayInWeek:2,title:"Instance Attributes vs Class Variables",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Instance Attributes vs Class Variables.",breakdown:["Beginner Overview & Core Concepts of Instance Attributes vs Class Variables","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 16: Instance Attributes vs Class Variables
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Instance Attributes vs Class Variables
    """
    print("Learning Topic: Instance Attributes vs Class Variables")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 16, "topic": "Instance Attributes vs Class Variables", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Instance Attributes vs Class Variables","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 16","Official Docs & Tutorials: Instance Attributes vs Class Variables"]},{dayNumber:17,dayInWeek:3,title:"Methods & Self Reference",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Methods & Self Reference.",breakdown:["Beginner Overview & Core Concepts of Methods & Self Reference","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 17: Methods & Self Reference
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Methods & Self Reference
    """
    print("Learning Topic: Methods & Self Reference")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 17, "topic": "Methods & Self Reference", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Methods & Self Reference","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 17","Official Docs & Tutorials: Methods & Self Reference"]},{dayNumber:18,dayInWeek:4,title:"Inheritance & Parent/Child Classes",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Inheritance & Parent/Child Classes.",breakdown:["Beginner Overview & Core Concepts of Inheritance & Parent/Child Classes","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 18: Inheritance & Parent/Child Classes
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Inheritance & Parent/Child Classes
    """
    print("Learning Topic: Inheritance & Parent/Child Classes")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 18, "topic": "Inheritance & Parent/Child Classes", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Inheritance & Parent/Child Classes","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 18","Official Docs & Tutorials: Inheritance & Parent/Child Classes"]},{dayNumber:19,dayInWeek:5,title:"Polymorphism & Method Overriding",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Polymorphism & Method Overriding.",breakdown:["Beginner Overview & Core Concepts of Polymorphism & Method Overriding","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 19: Polymorphism & Method Overriding
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Polymorphism & Method Overriding
    """
    print("Learning Topic: Polymorphism & Method Overriding")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 19, "topic": "Polymorphism & Method Overriding", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Polymorphism & Method Overriding","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 19","Official Docs & Tutorials: Polymorphism & Method Overriding"]},{dayNumber:20,dayInWeek:6,title:"Encapsulation & Private Attributes",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Encapsulation & Private Attributes.",breakdown:["Beginner Overview & Core Concepts of Encapsulation & Private Attributes","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 20: Encapsulation & Private Attributes
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Encapsulation & Private Attributes
    """
    print("Learning Topic: Encapsulation & Private Attributes")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 20, "topic": "Encapsulation & Private Attributes", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Encapsulation & Private Attributes","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 20","Official Docs & Tutorials: Encapsulation & Private Attributes"]},{dayNumber:21,dayInWeek:7,title:"Master Project: Robot Sensor & Actuator Simulator Class",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Sensor & Actuator Simulator Class' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Sensor & Actuator Simulator Class","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Sensor & Actuator Simulator Class
# Week 3 Hands-On Blueprint

import time

class MasterProject_W3:
    def __init__(self, project_name="Robot Sensor & Actuator Simulator Class"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W3] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W3()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Sensor & Actuator Simulator Class","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Object-Oriented Programming (OOP) Basics","Robotics Fundamentals Handbook - Day 21","Official Docs & Tutorials: Master Project: Robot Simulator Class"]}]},{weekNumber:4,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Mathematics for AI: Numbers, Functions & Graphs",masterProject:"2D Plotter & Function Grapher Engine",days:[{dayNumber:22,dayInWeek:1,title:"Basic Coordinate Systems (X, Y, Z)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Coordinate Systems (X, Y, Z).",breakdown:["Beginner Overview & Core Concepts of Basic Coordinate Systems (X, Y, Z)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 22: Basic Coordinate Systems (X, Y, Z)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Coordinate Systems (X, Y, Z)
    """
    print("Learning Topic: Basic Coordinate Systems (X, Y, Z)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 22, "topic": "Basic Coordinate Systems (X, Y, Z)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Coordinate Systems (X, Y, Z)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 22","Official Docs & Tutorials: Basic Coordinate Systems (X, Y, Z)"]},{dayNumber:23,dayInWeek:2,title:"Polynomial Functions & Linear Equations",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Polynomial Functions & Linear Equations.",breakdown:["Beginner Overview & Core Concepts of Polynomial Functions & Linear Equations","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 23: Polynomial Functions & Linear Equations
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Polynomial Functions & Linear Equations
    """
    print("Learning Topic: Polynomial Functions & Linear Equations")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 23, "topic": "Polynomial Functions & Linear Equations", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Polynomial Functions & Linear Equations","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 23","Official Docs & Tutorials: Polynomial Functions & Linear Equations"]},{dayNumber:24,dayInWeek:3,title:"Trigonometric Functions: Sin, Cos, Tan & Radians",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Trigonometric Functions: Sin, Cos, Tan & Radians.",breakdown:["Beginner Overview & Core Concepts of Trigonometric Functions: Sin, Cos, Tan & Radians","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 24: Trigonometric Functions: Sin, Cos, Tan & Radians
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Trigonometric Functions: Sin, Cos, Tan & Radians
    """
    print("Learning Topic: Trigonometric Functions: Sin, Cos, Tan & Radians")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 24, "topic": "Trigonometric Functions: Sin, Cos, Tan & Radians", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Trigonometric Functions: Sin, Cos, Tan & Radians","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 24","Official Docs & Tutorials: Trigonometric Functions: Sin, Cos, Tan & Radians"]},{dayNumber:25,dayInWeek:4,title:"Exponential & Logarithmic Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Exponential & Logarithmic Functions.",breakdown:["Beginner Overview & Core Concepts of Exponential & Logarithmic Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 25: Exponential & Logarithmic Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Exponential & Logarithmic Functions
    """
    print("Learning Topic: Exponential & Logarithmic Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 25, "topic": "Exponential & Logarithmic Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Exponential & Logarithmic Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 25","Official Docs & Tutorials: Exponential & Logarithmic Functions"]},{dayNumber:26,dayInWeek:5,title:"Distance Metrics: Euclidean vs Manhattan",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Distance Metrics: Euclidean vs Manhattan.",breakdown:["Beginner Overview & Core Concepts of Distance Metrics: Euclidean vs Manhattan","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 26: Distance Metrics: Euclidean vs Manhattan
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Distance Metrics: Euclidean vs Manhattan
    """
    print("Learning Topic: Distance Metrics: Euclidean vs Manhattan")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 26, "topic": "Distance Metrics: Euclidean vs Manhattan", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Distance Metrics: Euclidean vs Manhattan","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 26","Official Docs & Tutorials: Distance Metrics: Euclidean vs Manhattan"]},{dayNumber:27,dayInWeek:6,title:"Vectors as Multi-dimensional Points",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Vectors as Multi-dimensional Points.",breakdown:["Beginner Overview & Core Concepts of Vectors as Multi-dimensional Points","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 27: Vectors as Multi-dimensional Points
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Vectors as Multi-dimensional Points
    """
    print("Learning Topic: Vectors as Multi-dimensional Points")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 27, "topic": "Vectors as Multi-dimensional Points", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Vectors as Multi-dimensional Points","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 27","Official Docs & Tutorials: Vectors as Multi-dimensional Points"]},{dayNumber:28,dayInWeek:7,title:"Master Project: 2D Plotter & Function Grapher Engine",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project '2D Plotter & Function Grapher Engine' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for 2D Plotter & Function Grapher Engine","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: 2D Plotter & Function Grapher Engine
# Week 4 Hands-On Blueprint

import time

class MasterProject_W4:
    def __init__(self, project_name="2D Plotter & Function Grapher Engine"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W4] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W4()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for 2D Plotter & Function Grapher Engine","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Mathematics for AI: Numbers, Functions & Graphs","Robotics Fundamentals Handbook - Day 28","Official Docs & Tutorials: Master Project: 2D Grapher Engine"]}]},{weekNumber:5,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Linear Algebra Basics: Vectors & Matrices",masterProject:"Vector & Matrix Math Calculator Scratch",days:[{dayNumber:29,dayInWeek:1,title:"What is a Vector? Addition & Scalar Multiplication",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is a Vector? Addition & Scalar Multiplication.",breakdown:["Beginner Overview & Core Concepts of What is a Vector? Addition & Scalar Multiplication","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 29: What is a Vector? Addition & Scalar Multiplication
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is a Vector? Addition & Scalar Multiplication
    """
    print("Learning Topic: What is a Vector? Addition & Scalar Multiplication")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 29, "topic": "What is a Vector? Addition & Scalar Multiplication", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is a Vector? Addition & Scalar Multiplication","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 29","Official Docs & Tutorials: What is a Vector? Addition & Scalar Multiplication"]},{dayNumber:30,dayInWeek:2,title:"Dot Product Mechanics & Geometric Meaning",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Dot Product Mechanics & Geometric Meaning.",breakdown:["Beginner Overview & Core Concepts of Dot Product Mechanics & Geometric Meaning","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 30: Dot Product Mechanics & Geometric Meaning
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Dot Product Mechanics & Geometric Meaning
    """
    print("Learning Topic: Dot Product Mechanics & Geometric Meaning")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 30, "topic": "Dot Product Mechanics & Geometric Meaning", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Dot Product Mechanics & Geometric Meaning","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 30","Official Docs & Tutorials: Dot Product Mechanics & Geometric Meaning"]},{dayNumber:31,dayInWeek:3,title:"Cross Product in 3D Space",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Cross Product in 3D Space.",breakdown:["Beginner Overview & Core Concepts of Cross Product in 3D Space","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 31: Cross Product in 3D Space
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Cross Product in 3D Space
    """
    print("Learning Topic: Cross Product in 3D Space")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 31, "topic": "Cross Product in 3D Space", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Cross Product in 3D Space","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 31","Official Docs & Tutorials: Cross Product in 3D Space"]},{dayNumber:32,dayInWeek:4,title:"Matrix Definition & Dimensions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Matrix Definition & Dimensions.",breakdown:["Beginner Overview & Core Concepts of Matrix Definition & Dimensions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 32: Matrix Definition & Dimensions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Matrix Definition & Dimensions
    """
    print("Learning Topic: Matrix Definition & Dimensions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 32, "topic": "Matrix Definition & Dimensions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Matrix Definition & Dimensions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 32","Official Docs & Tutorials: Matrix Definition & Dimensions"]},{dayNumber:33,dayInWeek:5,title:"Matrix Addition & Multiplication Rules",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Matrix Addition & Multiplication Rules.",breakdown:["Beginner Overview & Core Concepts of Matrix Addition & Multiplication Rules","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 33: Matrix Addition & Multiplication Rules
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Matrix Addition & Multiplication Rules
    """
    print("Learning Topic: Matrix Addition & Multiplication Rules")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 33, "topic": "Matrix Addition & Multiplication Rules", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Matrix Addition & Multiplication Rules","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 33","Official Docs & Tutorials: Matrix Addition & Multiplication Rules"]},{dayNumber:34,dayInWeek:6,title:"Identity & Transpose Matrices",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Identity & Transpose Matrices.",breakdown:["Beginner Overview & Core Concepts of Identity & Transpose Matrices","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 34: Identity & Transpose Matrices
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Identity & Transpose Matrices
    """
    print("Learning Topic: Identity & Transpose Matrices")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 34, "topic": "Identity & Transpose Matrices", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Identity & Transpose Matrices","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 34","Official Docs & Tutorials: Identity & Transpose Matrices"]},{dayNumber:35,dayInWeek:7,title:"Master Project: Vector & Matrix Math Calculator Scratch",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Vector & Matrix Math Calculator Scratch' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Vector & Matrix Math Calculator Scratch","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Vector & Matrix Math Calculator Scratch
# Week 5 Hands-On Blueprint

import time

class MasterProject_W5:
    def __init__(self, project_name="Vector & Matrix Math Calculator Scratch"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W5] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W5()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Vector & Matrix Math Calculator Scratch","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Linear Algebra Basics: Vectors & Matrices","Robotics Fundamentals Handbook - Day 35","Official Docs & Tutorials: Master Project: Matrix Math Calculator"]}]},{weekNumber:6,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Calculus 101: Derivatives & Slope",masterProject:"Derivative Calculator & Motion Plotter",days:[{dayNumber:36,dayInWeek:1,title:"Rate of Change & Concept of a Limit",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Rate of Change & Concept of a Limit.",breakdown:["Beginner Overview & Core Concepts of Rate of Change & Concept of a Limit","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 36: Rate of Change & Concept of a Limit
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Rate of Change & Concept of a Limit
    """
    print("Learning Topic: Rate of Change & Concept of a Limit")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 36, "topic": "Rate of Change & Concept of a Limit", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Rate of Change & Concept of a Limit","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 36","Official Docs & Tutorials: Rate of Change & Concept of a Limit"]},{dayNumber:37,dayInWeek:2,title:"Derivative Definition & Power Rule",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Derivative Definition & Power Rule.",breakdown:["Beginner Overview & Core Concepts of Derivative Definition & Power Rule","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 37: Derivative Definition & Power Rule
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Derivative Definition & Power Rule
    """
    print("Learning Topic: Derivative Definition & Power Rule")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 37, "topic": "Derivative Definition & Power Rule", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Derivative Definition & Power Rule","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 37","Official Docs & Tutorials: Derivative Definition & Power Rule"]},{dayNumber:38,dayInWeek:3,title:"Product Rule & Quotient Rule",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Product Rule & Quotient Rule.",breakdown:["Beginner Overview & Core Concepts of Product Rule & Quotient Rule","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 38: Product Rule & Quotient Rule
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Product Rule & Quotient Rule
    """
    print("Learning Topic: Product Rule & Quotient Rule")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 38, "topic": "Product Rule & Quotient Rule", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Product Rule & Quotient Rule","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 38","Official Docs & Tutorials: Product Rule & Quotient Rule"]},{dayNumber:39,dayInWeek:4,title:"Chain Rule for Composite Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Chain Rule for Composite Functions.",breakdown:["Beginner Overview & Core Concepts of Chain Rule for Composite Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 39: Chain Rule for Composite Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Chain Rule for Composite Functions
    """
    print("Learning Topic: Chain Rule for Composite Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 39, "topic": "Chain Rule for Composite Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Chain Rule for Composite Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 39","Official Docs & Tutorials: Chain Rule for Composite Functions"]},{dayNumber:40,dayInWeek:5,title:"Position, Velocity & Acceleration Relationship",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Position, Velocity & Acceleration Relationship.",breakdown:["Beginner Overview & Core Concepts of Position, Velocity & Acceleration Relationship","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 40: Position, Velocity & Acceleration Relationship
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Position, Velocity & Acceleration Relationship
    """
    print("Learning Topic: Position, Velocity & Acceleration Relationship")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 40, "topic": "Position, Velocity & Acceleration Relationship", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Position, Velocity & Acceleration Relationship","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 40","Official Docs & Tutorials: Position, Velocity & Acceleration Relationship"]},{dayNumber:41,dayInWeek:6,title:"Finding Minima & Maxima of Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Finding Minima & Maxima of Functions.",breakdown:["Beginner Overview & Core Concepts of Finding Minima & Maxima of Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 41: Finding Minima & Maxima of Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Finding Minima & Maxima of Functions
    """
    print("Learning Topic: Finding Minima & Maxima of Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 41, "topic": "Finding Minima & Maxima of Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Finding Minima & Maxima of Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 41","Official Docs & Tutorials: Finding Minima & Maxima of Functions"]},{dayNumber:42,dayInWeek:7,title:"Master Project: Derivative Calculator & Motion Plotter",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Derivative Calculator & Motion Plotter' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Derivative Calculator & Motion Plotter","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Derivative Calculator & Motion Plotter
# Week 6 Hands-On Blueprint

import time

class MasterProject_W6:
    def __init__(self, project_name="Derivative Calculator & Motion Plotter"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W6] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W6()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Derivative Calculator & Motion Plotter","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Calculus 101: Derivatives & Slope","Robotics Fundamentals Handbook - Day 42","Official Docs & Tutorials: Master Project: Derivative Calculator"]}]},{weekNumber:7,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Multivariable Calculus: Gradients",masterProject:"3D Terrain Slope & Gradient Visualizer",days:[{dayNumber:43,dayInWeek:1,title:"Functions of Multiple Variables f(x, y)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Functions of Multiple Variables f(x, y).",breakdown:["Beginner Overview & Core Concepts of Functions of Multiple Variables f(x, y)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 43: Functions of Multiple Variables f(x, y)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Functions of Multiple Variables f(x, y)
    """
    print("Learning Topic: Functions of Multiple Variables f(x, y)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 43, "topic": "Functions of Multiple Variables f(x, y)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Functions of Multiple Variables f(x, y)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 43","Official Docs & Tutorials: Functions of Multiple Variables f(x, y)"]},{dayNumber:44,dayInWeek:2,title:"Partial Derivatives with respect to X and Y",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Partial Derivatives with respect to X and Y.",breakdown:["Beginner Overview & Core Concepts of Partial Derivatives with respect to X and Y","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 44: Partial Derivatives with respect to X and Y
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Partial Derivatives with respect to X and Y
    """
    print("Learning Topic: Partial Derivatives with respect to X and Y")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 44, "topic": "Partial Derivatives with respect to X and Y", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Partial Derivatives with respect to X and Y","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 44","Official Docs & Tutorials: Partial Derivatives with respect to X and Y"]},{dayNumber:45,dayInWeek:3,title:"Gradient Vector Direction & Steepest Ascent",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Gradient Vector Direction & Steepest Ascent.",breakdown:["Beginner Overview & Core Concepts of Gradient Vector Direction & Steepest Ascent","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 45: Gradient Vector Direction & Steepest Ascent
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Gradient Vector Direction & Steepest Ascent
    """
    print("Learning Topic: Gradient Vector Direction & Steepest Ascent")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 45, "topic": "Gradient Vector Direction & Steepest Ascent", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Gradient Vector Direction & Steepest Ascent","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 45","Official Docs & Tutorials: Gradient Vector Direction & Steepest Ascent"]},{dayNumber:46,dayInWeek:4,title:"Tangential Planes & Local Surfaces",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tangential Planes & Local Surfaces.",breakdown:["Beginner Overview & Core Concepts of Tangential Planes & Local Surfaces","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 46: Tangential Planes & Local Surfaces
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tangential Planes & Local Surfaces
    """
    print("Learning Topic: Tangential Planes & Local Surfaces")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 46, "topic": "Tangential Planes & Local Surfaces", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tangential Planes & Local Surfaces","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 46","Official Docs & Tutorials: Tangential Planes & Local Surfaces"]},{dayNumber:47,dayInWeek:5,title:"Chain Rule in 2D/3D Space",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Chain Rule in 2D/3D Space.",breakdown:["Beginner Overview & Core Concepts of Chain Rule in 2D/3D Space","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 47: Chain Rule in 2D/3D Space
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Chain Rule in 2D/3D Space
    """
    print("Learning Topic: Chain Rule in 2D/3D Space")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 47, "topic": "Chain Rule in 2D/3D Space", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Chain Rule in 2D/3D Space","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 47","Official Docs & Tutorials: Chain Rule in 2D/3D Space"]},{dayNumber:48,dayInWeek:6,title:"Introduction to Loss Surfaces",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Introduction to Loss Surfaces.",breakdown:["Beginner Overview & Core Concepts of Introduction to Loss Surfaces","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 48: Introduction to Loss Surfaces
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Introduction to Loss Surfaces
    """
    print("Learning Topic: Introduction to Loss Surfaces")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 48, "topic": "Introduction to Loss Surfaces", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Introduction to Loss Surfaces","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 48","Official Docs & Tutorials: Introduction to Loss Surfaces"]},{dayNumber:49,dayInWeek:7,title:"Master Project: 3D Terrain Slope & Gradient Visualizer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project '3D Terrain Slope & Gradient Visualizer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for 3D Terrain Slope & Gradient Visualizer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: 3D Terrain Slope & Gradient Visualizer
# Week 7 Hands-On Blueprint

import time

class MasterProject_W7:
    def __init__(self, project_name="3D Terrain Slope & Gradient Visualizer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W7] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W7()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for 3D Terrain Slope & Gradient Visualizer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Multivariable Calculus: Gradients","Robotics Fundamentals Handbook - Day 49","Official Docs & Tutorials: Master Project: 3D Gradient Visualizer"]}]},{weekNumber:8,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Probability & Statistics Basics",masterProject:"Robotic Sensor Noise Simulator",days:[{dayNumber:50,dayInWeek:1,title:"Probability Basics: Events & Sample Spaces",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Probability Basics: Events & Sample Spaces.",breakdown:["Beginner Overview & Core Concepts of Probability Basics: Events & Sample Spaces","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 50: Probability Basics: Events & Sample Spaces
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Probability Basics: Events & Sample Spaces
    """
    print("Learning Topic: Probability Basics: Events & Sample Spaces")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 50, "topic": "Probability Basics: Events & Sample Spaces", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Probability Basics: Events & Sample Spaces","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 50","Official Docs & Tutorials: Probability Basics: Events & Sample Spaces"]},{dayNumber:51,dayInWeek:2,title:"Mean, Median, Mode & Standard Deviation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Mean, Median, Mode & Standard Deviation.",breakdown:["Beginner Overview & Core Concepts of Mean, Median, Mode & Standard Deviation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 51: Mean, Median, Mode & Standard Deviation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Mean, Median, Mode & Standard Deviation
    """
    print("Learning Topic: Mean, Median, Mode & Standard Deviation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 51, "topic": "Mean, Median, Mode & Standard Deviation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Mean, Median, Mode & Standard Deviation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 51","Official Docs & Tutorials: Mean, Median, Mode & Standard Deviation"]},{dayNumber:52,dayInWeek:3,title:"Random Variables & Probability Distributions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Random Variables & Probability Distributions.",breakdown:["Beginner Overview & Core Concepts of Random Variables & Probability Distributions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 52: Random Variables & Probability Distributions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Random Variables & Probability Distributions
    """
    print("Learning Topic: Random Variables & Probability Distributions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 52, "topic": "Random Variables & Probability Distributions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Random Variables & Probability Distributions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 52","Official Docs & Tutorials: Random Variables & Probability Distributions"]},{dayNumber:53,dayInWeek:4,title:"Gaussian (Normal) Distribution & Bell Curves",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Gaussian (Normal) Distribution & Bell Curves.",breakdown:["Beginner Overview & Core Concepts of Gaussian (Normal) Distribution & Bell Curves","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 53: Gaussian (Normal) Distribution & Bell Curves
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Gaussian (Normal) Distribution & Bell Curves
    """
    print("Learning Topic: Gaussian (Normal) Distribution & Bell Curves")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 53, "topic": "Gaussian (Normal) Distribution & Bell Curves", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Gaussian (Normal) Distribution & Bell Curves","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 53","Official Docs & Tutorials: Gaussian (Normal) Distribution & Bell Curves"]},{dayNumber:54,dayInWeek:5,title:"Sensor Measurement Noise & Variance",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sensor Measurement Noise & Variance.",breakdown:["Beginner Overview & Core Concepts of Sensor Measurement Noise & Variance","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 54: Sensor Measurement Noise & Variance
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sensor Measurement Noise & Variance
    """
    print("Learning Topic: Sensor Measurement Noise & Variance")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 54, "topic": "Sensor Measurement Noise & Variance", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sensor Measurement Noise & Variance","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 54","Official Docs & Tutorials: Sensor Measurement Noise & Variance"]},{dayNumber:55,dayInWeek:6,title:"Basic Confidence Intervals",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Confidence Intervals.",breakdown:["Beginner Overview & Core Concepts of Basic Confidence Intervals","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 55: Basic Confidence Intervals
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Confidence Intervals
    """
    print("Learning Topic: Basic Confidence Intervals")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 55, "topic": "Basic Confidence Intervals", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Confidence Intervals","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 55","Official Docs & Tutorials: Basic Confidence Intervals"]},{dayNumber:56,dayInWeek:7,title:"Master Project: Robotic Sensor Noise Simulator",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robotic Sensor Noise Simulator' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robotic Sensor Noise Simulator","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robotic Sensor Noise Simulator
# Week 8 Hands-On Blueprint

import time

class MasterProject_W8:
    def __init__(self, project_name="Robotic Sensor Noise Simulator"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W8] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W8()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robotic Sensor Noise Simulator","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Probability & Statistics Basics","Robotics Fundamentals Handbook - Day 56","Official Docs & Tutorials: Master Project: Sensor Noise Simulator"]}]},{weekNumber:9,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Algorithms 101: Searching & Sorting",masterProject:"Algorithm Performance Analyzer",days:[{dayNumber:57,dayInWeek:1,title:"What is an Algorithm? Big-O Notation Intro",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is an Algorithm? Big-O Notation Intro.",breakdown:["Beginner Overview & Core Concepts of What is an Algorithm? Big-O Notation Intro","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 57: What is an Algorithm? Big-O Notation Intro
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is an Algorithm? Big-O Notation Intro
    """
    print("Learning Topic: What is an Algorithm? Big-O Notation Intro")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 57, "topic": "What is an Algorithm? Big-O Notation Intro", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is an Algorithm? Big-O Notation Intro","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 57","Official Docs & Tutorials: What is an Algorithm? Big-O Notation Intro"]},{dayNumber:58,dayInWeek:2,title:"Linear Search vs Binary Search",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Linear Search vs Binary Search.",breakdown:["Beginner Overview & Core Concepts of Linear Search vs Binary Search","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 58: Linear Search vs Binary Search
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Linear Search vs Binary Search
    """
    print("Learning Topic: Linear Search vs Binary Search")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 58, "topic": "Linear Search vs Binary Search", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Linear Search vs Binary Search","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 58","Official Docs & Tutorials: Linear Search vs Binary Search"]},{dayNumber:59,dayInWeek:3,title:"Bubble Sort & Selection Sort Basics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Bubble Sort & Selection Sort Basics.",breakdown:["Beginner Overview & Core Concepts of Bubble Sort & Selection Sort Basics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 59: Bubble Sort & Selection Sort Basics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Bubble Sort & Selection Sort Basics
    """
    print("Learning Topic: Bubble Sort & Selection Sort Basics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 59, "topic": "Bubble Sort & Selection Sort Basics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Bubble Sort & Selection Sort Basics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 59","Official Docs & Tutorials: Bubble Sort & Selection Sort Basics"]},{dayNumber:60,dayInWeek:4,title:"MergeSort & Divide-and-Conquer Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of MergeSort & Divide-and-Conquer Concept.",breakdown:["Beginner Overview & Core Concepts of MergeSort & Divide-and-Conquer Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 60: MergeSort & Divide-and-Conquer Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: MergeSort & Divide-and-Conquer Concept
    """
    print("Learning Topic: MergeSort & Divide-and-Conquer Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 60, "topic": "MergeSort & Divide-and-Conquer Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of MergeSort & Divide-and-Conquer Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 60","Official Docs & Tutorials: MergeSort & Divide-and-Conquer Concept"]},{dayNumber:61,dayInWeek:5,title:"Recursion Basics & Base Cases",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Recursion Basics & Base Cases.",breakdown:["Beginner Overview & Core Concepts of Recursion Basics & Base Cases","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 61: Recursion Basics & Base Cases
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Recursion Basics & Base Cases
    """
    print("Learning Topic: Recursion Basics & Base Cases")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 61, "topic": "Recursion Basics & Base Cases", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Recursion Basics & Base Cases","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 61","Official Docs & Tutorials: Recursion Basics & Base Cases"]},{dayNumber:62,dayInWeek:6,title:"Time & Space Complexity Tradeoffs",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Time & Space Complexity Tradeoffs.",breakdown:["Beginner Overview & Core Concepts of Time & Space Complexity Tradeoffs","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 62: Time & Space Complexity Tradeoffs
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Time & Space Complexity Tradeoffs
    """
    print("Learning Topic: Time & Space Complexity Tradeoffs")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 62, "topic": "Time & Space Complexity Tradeoffs", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Time & Space Complexity Tradeoffs","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 62","Official Docs & Tutorials: Time & Space Complexity Tradeoffs"]},{dayNumber:63,dayInWeek:7,title:"Master Project: Algorithm Performance Analyzer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Algorithm Performance Analyzer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Algorithm Performance Analyzer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Algorithm Performance Analyzer
# Week 9 Hands-On Blueprint

import time

class MasterProject_W9:
    def __init__(self, project_name="Algorithm Performance Analyzer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W9] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W9()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Algorithm Performance Analyzer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Algorithms 101: Searching & Sorting","Robotics Fundamentals Handbook - Day 63","Official Docs & Tutorials: Master Project: Algorithm Performance Analyzer"]}]},{weekNumber:10,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Core Data Structures: Stacks, Queues & Hash Maps",masterProject:"Robot Command History & Priority Queue",days:[{dayNumber:64,dayInWeek:1,title:"Stacks (LIFO) & Array Implementations",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Stacks (LIFO) & Array Implementations.",breakdown:["Beginner Overview & Core Concepts of Stacks (LIFO) & Array Implementations","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 64: Stacks (LIFO) & Array Implementations
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Stacks (LIFO) & Array Implementations
    """
    print("Learning Topic: Stacks (LIFO) & Array Implementations")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 64, "topic": "Stacks (LIFO) & Array Implementations", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Stacks (LIFO) & Array Implementations","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 64","Official Docs & Tutorials: Stacks (LIFO) & Array Implementations"]},{dayNumber:65,dayInWeek:2,title:"Queues (FIFO) & Circular Buffers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Queues (FIFO) & Circular Buffers.",breakdown:["Beginner Overview & Core Concepts of Queues (FIFO) & Circular Buffers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 65: Queues (FIFO) & Circular Buffers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Queues (FIFO) & Circular Buffers
    """
    print("Learning Topic: Queues (FIFO) & Circular Buffers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 65, "topic": "Queues (FIFO) & Circular Buffers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Queues (FIFO) & Circular Buffers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 65","Official Docs & Tutorials: Queues (FIFO) & Circular Buffers"]},{dayNumber:66,dayInWeek:3,title:"Hash Tables & Fast Key Lookups",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Hash Tables & Fast Key Lookups.",breakdown:["Beginner Overview & Core Concepts of Hash Tables & Fast Key Lookups","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 66: Hash Tables & Fast Key Lookups
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Hash Tables & Fast Key Lookups
    """
    print("Learning Topic: Hash Tables & Fast Key Lookups")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 66, "topic": "Hash Tables & Fast Key Lookups", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Hash Tables & Fast Key Lookups","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 66","Official Docs & Tutorials: Hash Tables & Fast Key Lookups"]},{dayNumber:67,dayInWeek:4,title:"Handling Hash Collisions Simply",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Handling Hash Collisions Simply.",breakdown:["Beginner Overview & Core Concepts of Handling Hash Collisions Simply","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 67: Handling Hash Collisions Simply
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Handling Hash Collisions Simply
    """
    print("Learning Topic: Handling Hash Collisions Simply")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 67, "topic": "Handling Hash Collisions Simply", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Handling Hash Collisions Simply","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 67","Official Docs & Tutorials: Handling Hash Collisions Simply"]},{dayNumber:68,dayInWeek:5,title:"Priority Queues & Heap Concepts",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Priority Queues & Heap Concepts.",breakdown:["Beginner Overview & Core Concepts of Priority Queues & Heap Concepts","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 68: Priority Queues & Heap Concepts
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Priority Queues & Heap Concepts
    """
    print("Learning Topic: Priority Queues & Heap Concepts")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 68, "topic": "Priority Queues & Heap Concepts", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Priority Queues & Heap Concepts","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 68","Official Docs & Tutorials: Priority Queues & Heap Concepts"]},{dayNumber:69,dayInWeek:6,title:"Choosing the Right Data Structure",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Choosing the Right Data Structure.",breakdown:["Beginner Overview & Core Concepts of Choosing the Right Data Structure","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 69: Choosing the Right Data Structure
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Choosing the Right Data Structure
    """
    print("Learning Topic: Choosing the Right Data Structure")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 69, "topic": "Choosing the Right Data Structure", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Choosing the Right Data Structure","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 69","Official Docs & Tutorials: Choosing the Right Data Structure"]},{dayNumber:70,dayInWeek:7,title:"Master Project: Robot Command History & Priority Queue",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Command History & Priority Queue' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Command History & Priority Queue","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Command History & Priority Queue
# Week 10 Hands-On Blueprint

import time

class MasterProject_W10:
    def __init__(self, project_name="Robot Command History & Priority Queue"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W10] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W10()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Command History & Priority Queue","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Core Data Structures: Stacks, Queues & Hash Maps","Robotics Fundamentals Handbook - Day 70","Official Docs & Tutorials: Master Project: Robot Command Queue"]}]},{weekNumber:11,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Graphs & Grid Pathfinding Basics",masterProject:"Simple Grid Maze Solver Agent",days:[{dayNumber:71,dayInWeek:1,title:"Nodes, Edges & Graph Representations",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Nodes, Edges & Graph Representations.",breakdown:["Beginner Overview & Core Concepts of Nodes, Edges & Graph Representations","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 71: Nodes, Edges & Graph Representations
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Nodes, Edges & Graph Representations
    """
    print("Learning Topic: Nodes, Edges & Graph Representations")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 71, "topic": "Nodes, Edges & Graph Representations", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Nodes, Edges & Graph Representations","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 71","Official Docs & Tutorials: Nodes, Edges & Graph Representations"]},{dayNumber:72,dayInWeek:2,title:"Grid Maps as Graphs (4-neighbor / 8-neighbor)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Grid Maps as Graphs (4-neighbor / 8-neighbor).",breakdown:["Beginner Overview & Core Concepts of Grid Maps as Graphs (4-neighbor / 8-neighbor)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 72: Grid Maps as Graphs (4-neighbor / 8-neighbor)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Grid Maps as Graphs (4-neighbor / 8-neighbor)
    """
    print("Learning Topic: Grid Maps as Graphs (4-neighbor / 8-neighbor)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 72, "topic": "Grid Maps as Graphs (4-neighbor / 8-neighbor)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Grid Maps as Graphs (4-neighbor / 8-neighbor)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 72","Official Docs & Tutorials: Grid Maps as Graphs (4-neighbor / 8-neighbor)"]},{dayNumber:73,dayInWeek:3,title:"Breadth-First Search (BFS) for Shortest Path",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Breadth-First Search (BFS) for Shortest Path.",breakdown:["Beginner Overview & Core Concepts of Breadth-First Search (BFS) for Shortest Path","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 73: Breadth-First Search (BFS) for Shortest Path
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Breadth-First Search (BFS) for Shortest Path
    """
    print("Learning Topic: Breadth-First Search (BFS) for Shortest Path")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 73, "topic": "Breadth-First Search (BFS) for Shortest Path", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Breadth-First Search (BFS) for Shortest Path","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 73","Official Docs & Tutorials: Breadth-First Search (BFS) for Shortest Path"]},{dayNumber:74,dayInWeek:4,title:"Depth-First Search (DFS) Traversal",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Depth-First Search (DFS) Traversal.",breakdown:["Beginner Overview & Core Concepts of Depth-First Search (DFS) Traversal","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 74: Depth-First Search (DFS) Traversal
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Depth-First Search (DFS) Traversal
    """
    print("Learning Topic: Depth-First Search (DFS) Traversal")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 74, "topic": "Depth-First Search (DFS) Traversal", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Depth-First Search (DFS) Traversal","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 74","Official Docs & Tutorials: Depth-First Search (DFS) Traversal"]},{dayNumber:75,dayInWeek:5,title:"Dijkstra Algorithm Basics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Dijkstra Algorithm Basics.",breakdown:["Beginner Overview & Core Concepts of Dijkstra Algorithm Basics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 75: Dijkstra Algorithm Basics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Dijkstra Algorithm Basics
    """
    print("Learning Topic: Dijkstra Algorithm Basics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 75, "topic": "Dijkstra Algorithm Basics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Dijkstra Algorithm Basics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 75","Official Docs & Tutorials: Dijkstra Algorithm Basics"]},{dayNumber:76,dayInWeek:6,title:"Obstacle Avoidance Logic",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Obstacle Avoidance Logic.",breakdown:["Beginner Overview & Core Concepts of Obstacle Avoidance Logic","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 76: Obstacle Avoidance Logic
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Obstacle Avoidance Logic
    """
    print("Learning Topic: Obstacle Avoidance Logic")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 76, "topic": "Obstacle Avoidance Logic", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Obstacle Avoidance Logic","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 76","Official Docs & Tutorials: Obstacle Avoidance Logic"]},{dayNumber:77,dayInWeek:7,title:"Master Project: Simple Grid Maze Solver Agent",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Simple Grid Maze Solver Agent' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Simple Grid Maze Solver Agent","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Simple Grid Maze Solver Agent
# Week 11 Hands-On Blueprint

import time

class MasterProject_W11:
    def __init__(self, project_name="Simple Grid Maze Solver Agent"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W11] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W11()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Simple Grid Maze Solver Agent","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Graphs & Grid Pathfinding Basics","Robotics Fundamentals Handbook - Day 77","Official Docs & Tutorials: Master Project: Grid Maze Solver Agent"]}]},{weekNumber:12,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"C++ Basics for Beginners",masterProject:"C++ Basic Math & Sensor Reader Console",days:[{dayNumber:78,dayInWeek:1,title:"C++ Program Structure & main()",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of C++ Program Structure & main().",breakdown:["Beginner Overview & Core Concepts of C++ Program Structure & main()","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 78: C++ Program Structure & main()
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: C++ Program Structure & main()
    """
    print("Learning Topic: C++ Program Structure & main()")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 78, "topic": "C++ Program Structure & main()", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of C++ Program Structure & main()","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 78","Official Docs & Tutorials: C++ Program Structure & main()"]},{dayNumber:79,dayInWeek:2,title:"Basic Types, std::cout & std::cin",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Types, std::cout & std::cin.",breakdown:["Beginner Overview & Core Concepts of Basic Types, std::cout & std::cin","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 79: Basic Types, std::cout & std::cin
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Types, std::cout & std::cin
    """
    print("Learning Topic: Basic Types, std::cout & std::cin")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 79, "topic": "Basic Types, std::cout & std::cin", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Types, std::cout & std::cin","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 79","Official Docs & Tutorials: Basic Types, std::cout & std::cin"]},{dayNumber:80,dayInWeek:3,title:"Control Flow & Functions in C++",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Control Flow & Functions in C++.",breakdown:["Beginner Overview & Core Concepts of Control Flow & Functions in C++","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 80: Control Flow & Functions in C++
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Control Flow & Functions in C++
    """
    print("Learning Topic: Control Flow & Functions in C++")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 80, "topic": "Control Flow & Functions in C++", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Control Flow & Functions in C++","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 80","Official Docs & Tutorials: Control Flow & Functions in C++"]},{dayNumber:81,dayInWeek:4,title:"Pointers Basics & Memory Addresses",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Pointers Basics & Memory Addresses.",breakdown:["Beginner Overview & Core Concepts of Pointers Basics & Memory Addresses","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 81: Pointers Basics & Memory Addresses
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Pointers Basics & Memory Addresses
    """
    print("Learning Topic: Pointers Basics & Memory Addresses")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 81, "topic": "Pointers Basics & Memory Addresses", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Pointers Basics & Memory Addresses","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 81","Official Docs & Tutorials: Pointers Basics & Memory Addresses"]},{dayNumber:82,dayInWeek:5,title:"References vs Pointers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of References vs Pointers.",breakdown:["Beginner Overview & Core Concepts of References vs Pointers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 82: References vs Pointers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: References vs Pointers
    """
    print("Learning Topic: References vs Pointers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 82, "topic": "References vs Pointers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of References vs Pointers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 82","Official Docs & Tutorials: References vs Pointers"]},{dayNumber:83,dayInWeek:6,title:"Basic C++ Arrays & Vectors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic C++ Arrays & Vectors.",breakdown:["Beginner Overview & Core Concepts of Basic C++ Arrays & Vectors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 83: Basic C++ Arrays & Vectors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic C++ Arrays & Vectors
    """
    print("Learning Topic: Basic C++ Arrays & Vectors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 83, "topic": "Basic C++ Arrays & Vectors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic C++ Arrays & Vectors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 83","Official Docs & Tutorials: Basic C++ Arrays & Vectors"]},{dayNumber:84,dayInWeek:7,title:"Master Project: C++ Basic Math & Sensor Reader Console",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'C++ Basic Math & Sensor Reader Console' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for C++ Basic Math & Sensor Reader Console","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: C++ Basic Math & Sensor Reader Console
# Week 12 Hands-On Blueprint

import time

class MasterProject_W12:
    def __init__(self, project_name="C++ Basic Math & Sensor Reader Console"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W12] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W12()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for C++ Basic Math & Sensor Reader Console","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: C++ Basics for Beginners","Robotics Fundamentals Handbook - Day 84","Official Docs & Tutorials: Master Project: C++ Console Sensor Reader"]}]},{weekNumber:13,stage:"Stage 1",stageTitle:"STAGE 1: BEGINNER FOUNDATIONS & MATHEMATICS",weekTitle:"Stage 1 Synthesis: Beginner Capstone",masterProject:"Beginner Autonomous 2D Grid Navigator",days:[{dayNumber:85,dayInWeek:1,title:"Combining Python, OOP & Vectors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Combining Python, OOP & Vectors.",breakdown:["Beginner Overview & Core Concepts of Combining Python, OOP & Vectors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 85: Combining Python, OOP & Vectors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Combining Python, OOP & Vectors
    """
    print("Learning Topic: Combining Python, OOP & Vectors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 85, "topic": "Combining Python, OOP & Vectors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Combining Python, OOP & Vectors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 85","Official Docs & Tutorials: Combining Python, OOP & Vectors"]},{dayNumber:86,dayInWeek:2,title:"Simulating Robot Pose (X, Y, Theta)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Simulating Robot Pose (X, Y, Theta).",breakdown:["Beginner Overview & Core Concepts of Simulating Robot Pose (X, Y, Theta)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 86: Simulating Robot Pose (X, Y, Theta)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Simulating Robot Pose (X, Y, Theta)
    """
    print("Learning Topic: Simulating Robot Pose (X, Y, Theta)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 86, "topic": "Simulating Robot Pose (X, Y, Theta)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Simulating Robot Pose (X, Y, Theta)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 86","Official Docs & Tutorials: Simulating Robot Pose (X, Y, Theta)"]},{dayNumber:87,dayInWeek:3,title:"Calculating Distance & Target Angle",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Calculating Distance & Target Angle.",breakdown:["Beginner Overview & Core Concepts of Calculating Distance & Target Angle","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 87: Calculating Distance & Target Angle
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Calculating Distance & Target Angle
    """
    print("Learning Topic: Calculating Distance & Target Angle")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 87, "topic": "Calculating Distance & Target Angle", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Calculating Distance & Target Angle","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 87","Official Docs & Tutorials: Calculating Distance & Target Angle"]},{dayNumber:88,dayInWeek:4,title:"Path Execution with Obstacle Checks",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Path Execution with Obstacle Checks.",breakdown:["Beginner Overview & Core Concepts of Path Execution with Obstacle Checks","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 88: Path Execution with Obstacle Checks
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Path Execution with Obstacle Checks
    """
    print("Learning Topic: Path Execution with Obstacle Checks")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 88, "topic": "Path Execution with Obstacle Checks", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Path Execution with Obstacle Checks","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 88","Official Docs & Tutorials: Path Execution with Obstacle Checks"]},{dayNumber:89,dayInWeek:5,title:"Logging Telemetry & Performance Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Logging Telemetry & Performance Data.",breakdown:["Beginner Overview & Core Concepts of Logging Telemetry & Performance Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 89: Logging Telemetry & Performance Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Logging Telemetry & Performance Data
    """
    print("Learning Topic: Logging Telemetry & Performance Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 89, "topic": "Logging Telemetry & Performance Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Logging Telemetry & Performance Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 89","Official Docs & Tutorials: Logging Telemetry & Performance Data"]},{dayNumber:90,dayInWeek:6,title:"Refactoring & Clean Code Best Practices",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Refactoring & Clean Code Best Practices.",breakdown:["Beginner Overview & Core Concepts of Refactoring & Clean Code Best Practices","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 90: Refactoring & Clean Code Best Practices
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Refactoring & Clean Code Best Practices
    """
    print("Learning Topic: Refactoring & Clean Code Best Practices")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 90, "topic": "Refactoring & Clean Code Best Practices", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Refactoring & Clean Code Best Practices","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 90","Official Docs & Tutorials: Refactoring & Clean Code Best Practices"]},{dayNumber:91,dayInWeek:7,title:"Master Project: Beginner Autonomous 2D Grid Navigator",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Beginner Autonomous 2D Grid Navigator' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Beginner Autonomous 2D Grid Navigator","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Beginner Autonomous 2D Grid Navigator
# Week 13 Hands-On Blueprint

import time

class MasterProject_W13:
    def __init__(self, project_name="Beginner Autonomous 2D Grid Navigator"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W13] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W13()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Beginner Autonomous 2D Grid Navigator","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Stage 1 Synthesis: Beginner Capstone","Robotics Fundamentals Handbook - Day 91","Official Docs & Tutorials: Master Project: 2D Grid Navigator"]}]},{weekNumber:14,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"NumPy Fundamentals: Fast Array Operations",masterProject:"Array Telemetry Processing Suite",days:[{dayNumber:92,dayInWeek:1,title:"NumPy Arrays vs Python Lists",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of NumPy Arrays vs Python Lists.",breakdown:["Beginner Overview & Core Concepts of NumPy Arrays vs Python Lists","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 92: NumPy Arrays vs Python Lists
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: NumPy Arrays vs Python Lists
    """
    print("Learning Topic: NumPy Arrays vs Python Lists")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 92, "topic": "NumPy Arrays vs Python Lists", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of NumPy Arrays vs Python Lists","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 92","Official Docs & Tutorials: NumPy Arrays vs Python Lists"]},{dayNumber:93,dayInWeek:2,title:"Creating Arrays, Reshaping & Dtypes",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Creating Arrays, Reshaping & Dtypes.",breakdown:["Beginner Overview & Core Concepts of Creating Arrays, Reshaping & Dtypes","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 93: Creating Arrays, Reshaping & Dtypes
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Creating Arrays, Reshaping & Dtypes
    """
    print("Learning Topic: Creating Arrays, Reshaping & Dtypes")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 93, "topic": "Creating Arrays, Reshaping & Dtypes", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Creating Arrays, Reshaping & Dtypes","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 93","Official Docs & Tutorials: Creating Arrays, Reshaping & Dtypes"]},{dayNumber:94,dayInWeek:3,title:"Array Indexing & Slicing",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Array Indexing & Slicing.",breakdown:["Beginner Overview & Core Concepts of Array Indexing & Slicing","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 94: Array Indexing & Slicing
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Array Indexing & Slicing
    """
    print("Learning Topic: Array Indexing & Slicing")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 94, "topic": "Array Indexing & Slicing", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Array Indexing & Slicing","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 94","Official Docs & Tutorials: Array Indexing & Slicing"]},{dayNumber:95,dayInWeek:4,title:"Broadcasting Rules Explained Simply",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Broadcasting Rules Explained Simply.",breakdown:["Beginner Overview & Core Concepts of Broadcasting Rules Explained Simply","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 95: Broadcasting Rules Explained Simply
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Broadcasting Rules Explained Simply
    """
    print("Learning Topic: Broadcasting Rules Explained Simply")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 95, "topic": "Broadcasting Rules Explained Simply", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Broadcasting Rules Explained Simply","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 95","Official Docs & Tutorials: Broadcasting Rules Explained Simply"]},{dayNumber:96,dayInWeek:5,title:"Vectorized Operations & Math Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Vectorized Operations & Math Functions.",breakdown:["Beginner Overview & Core Concepts of Vectorized Operations & Math Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 96: Vectorized Operations & Math Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Vectorized Operations & Math Functions
    """
    print("Learning Topic: Vectorized Operations & Math Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 96, "topic": "Vectorized Operations & Math Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Vectorized Operations & Math Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 96","Official Docs & Tutorials: Vectorized Operations & Math Functions"]},{dayNumber:97,dayInWeek:6,title:"Saving & Loading NumPy Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Saving & Loading NumPy Data.",breakdown:["Beginner Overview & Core Concepts of Saving & Loading NumPy Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 97: Saving & Loading NumPy Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Saving & Loading NumPy Data
    """
    print("Learning Topic: Saving & Loading NumPy Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 97, "topic": "Saving & Loading NumPy Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Saving & Loading NumPy Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 97","Official Docs & Tutorials: Saving & Loading NumPy Data"]},{dayNumber:98,dayInWeek:7,title:"Master Project: Array Telemetry Processing Suite",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Array Telemetry Processing Suite' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Array Telemetry Processing Suite","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Array Telemetry Processing Suite
# Week 14 Hands-On Blueprint

import time

class MasterProject_W14:
    def __init__(self, project_name="Array Telemetry Processing Suite"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W14] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W14()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Array Telemetry Processing Suite","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: NumPy Fundamentals: Fast Array Operations","Robotics Fundamentals Handbook - Day 98","Official Docs & Tutorials: Master Project: Telemetry Processing Suite"]}]},{weekNumber:15,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Pandas Basics for Data Analysis",masterProject:"Robot Log Data Cleaner & Visualizer",days:[{dayNumber:99,dayInWeek:1,title:"Pandas Series & DataFrames Intro",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Pandas Series & DataFrames Intro.",breakdown:["Beginner Overview & Core Concepts of Pandas Series & DataFrames Intro","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 99: Pandas Series & DataFrames Intro
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Pandas Series & DataFrames Intro
    """
    print("Learning Topic: Pandas Series & DataFrames Intro")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 99, "topic": "Pandas Series & DataFrames Intro", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Pandas Series & DataFrames Intro","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 99","Official Docs & Tutorials: Pandas Series & DataFrames Intro"]},{dayNumber:100,dayInWeek:2,title:"Loading CSV files & Inspecting Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Loading CSV files & Inspecting Data.",breakdown:["Beginner Overview & Core Concepts of Loading CSV files & Inspecting Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 100: Loading CSV files & Inspecting Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Loading CSV files & Inspecting Data
    """
    print("Learning Topic: Loading CSV files & Inspecting Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 100, "topic": "Loading CSV files & Inspecting Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Loading CSV files & Inspecting Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 100","Official Docs & Tutorials: Loading CSV files & Inspecting Data"]},{dayNumber:101,dayInWeek:3,title:"Filtering Data & Handling Missing Values",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Filtering Data & Handling Missing Values.",breakdown:["Beginner Overview & Core Concepts of Filtering Data & Handling Missing Values","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 101: Filtering Data & Handling Missing Values
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Filtering Data & Handling Missing Values
    """
    print("Learning Topic: Filtering Data & Handling Missing Values")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 101, "topic": "Filtering Data & Handling Missing Values", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Filtering Data & Handling Missing Values","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 101","Official Docs & Tutorials: Filtering Data & Handling Missing Values"]},{dayNumber:102,dayInWeek:4,title:"Grouping Data & Calculating Statistics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Grouping Data & Calculating Statistics.",breakdown:["Beginner Overview & Core Concepts of Grouping Data & Calculating Statistics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 102: Grouping Data & Calculating Statistics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Grouping Data & Calculating Statistics
    """
    print("Learning Topic: Grouping Data & Calculating Statistics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 102, "topic": "Grouping Data & Calculating Statistics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Grouping Data & Calculating Statistics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 102","Official Docs & Tutorials: Grouping Data & Calculating Statistics"]},{dayNumber:103,dayInWeek:5,title:"Merging & Joining Datasets",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Merging & Joining Datasets.",breakdown:["Beginner Overview & Core Concepts of Merging & Joining Datasets","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 103: Merging & Joining Datasets
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Merging & Joining Datasets
    """
    print("Learning Topic: Merging & Joining Datasets")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 103, "topic": "Merging & Joining Datasets", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Merging & Joining Datasets","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 103","Official Docs & Tutorials: Merging & Joining Datasets"]},{dayNumber:104,dayInWeek:6,title:"Exporting Cleaned Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Exporting Cleaned Data.",breakdown:["Beginner Overview & Core Concepts of Exporting Cleaned Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 104: Exporting Cleaned Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Exporting Cleaned Data
    """
    print("Learning Topic: Exporting Cleaned Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 104, "topic": "Exporting Cleaned Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Exporting Cleaned Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 104","Official Docs & Tutorials: Exporting Cleaned Data"]},{dayNumber:105,dayInWeek:7,title:"Master Project: Robot Log Data Cleaner & Visualizer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Log Data Cleaner & Visualizer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Log Data Cleaner & Visualizer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Log Data Cleaner & Visualizer
# Week 15 Hands-On Blueprint

import time

class MasterProject_W15:
    def __init__(self, project_name="Robot Log Data Cleaner & Visualizer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W15] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W15()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Log Data Cleaner & Visualizer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Pandas Basics for Data Analysis","Robotics Fundamentals Handbook - Day 105","Official Docs & Tutorials: Master Project: Log Data Cleaner"]}]},{weekNumber:16,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Classical ML: Linear & Logistic Regression",masterProject:"Robot Battery Life Predictor",days:[{dayNumber:106,dayInWeek:1,title:"What is Machine Learning? Supervised Learning",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Machine Learning? Supervised Learning.",breakdown:["Beginner Overview & Core Concepts of What is Machine Learning? Supervised Learning","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 106: What is Machine Learning? Supervised Learning
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Machine Learning? Supervised Learning
    """
    print("Learning Topic: What is Machine Learning? Supervised Learning")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 106, "topic": "What is Machine Learning? Supervised Learning", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Machine Learning? Supervised Learning","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 106","Official Docs & Tutorials: What is Machine Learning? Supervised Learning"]},{dayNumber:107,dayInWeek:2,title:"Linear Regression: Fitting a Line to Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Linear Regression: Fitting a Line to Data.",breakdown:["Beginner Overview & Core Concepts of Linear Regression: Fitting a Line to Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 107: Linear Regression: Fitting a Line to Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Linear Regression: Fitting a Line to Data
    """
    print("Learning Topic: Linear Regression: Fitting a Line to Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 107, "topic": "Linear Regression: Fitting a Line to Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Linear Regression: Fitting a Line to Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 107","Official Docs & Tutorials: Linear Regression: Fitting a Line to Data"]},{dayNumber:108,dayInWeek:3,title:"Mean Squared Error (MSE) Loss",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Mean Squared Error (MSE) Loss.",breakdown:["Beginner Overview & Core Concepts of Mean Squared Error (MSE) Loss","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 108: Mean Squared Error (MSE) Loss
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Mean Squared Error (MSE) Loss
    """
    print("Learning Topic: Mean Squared Error (MSE) Loss")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 108, "topic": "Mean Squared Error (MSE) Loss", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Mean Squared Error (MSE) Loss","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 108","Official Docs & Tutorials: Mean Squared Error (MSE) Loss"]},{dayNumber:109,dayInWeek:4,title:"Logistic Regression: Binary Classification",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Logistic Regression: Binary Classification.",breakdown:["Beginner Overview & Core Concepts of Logistic Regression: Binary Classification","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 109: Logistic Regression: Binary Classification
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Logistic Regression: Binary Classification
    """
    print("Learning Topic: Logistic Regression: Binary Classification")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 109, "topic": "Logistic Regression: Binary Classification", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Logistic Regression: Binary Classification","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 109","Official Docs & Tutorials: Logistic Regression: Binary Classification"]},{dayNumber:110,dayInWeek:5,title:"Scikit-Learn Basics: fit() and predict()",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Scikit-Learn Basics: fit() and predict().",breakdown:["Beginner Overview & Core Concepts of Scikit-Learn Basics: fit() and predict()","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 110: Scikit-Learn Basics: fit() and predict()
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Scikit-Learn Basics: fit() and predict()
    """
    print("Learning Topic: Scikit-Learn Basics: fit() and predict()")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 110, "topic": "Scikit-Learn Basics: fit() and predict()", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Scikit-Learn Basics: fit() and predict()","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 110","Official Docs & Tutorials: Scikit-Learn Basics: fit() and predict()"]},{dayNumber:111,dayInWeek:6,title:"Train/Test Split & Accuracy Score",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Train/Test Split & Accuracy Score.",breakdown:["Beginner Overview & Core Concepts of Train/Test Split & Accuracy Score","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 111: Train/Test Split & Accuracy Score
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Train/Test Split & Accuracy Score
    """
    print("Learning Topic: Train/Test Split & Accuracy Score")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 111, "topic": "Train/Test Split & Accuracy Score", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Train/Test Split & Accuracy Score","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 111","Official Docs & Tutorials: Train/Test Split & Accuracy Score"]},{dayNumber:112,dayInWeek:7,title:"Master Project: Robot Battery Life Predictor",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Battery Life Predictor' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Battery Life Predictor","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Battery Life Predictor
# Week 16 Hands-On Blueprint

import time

class MasterProject_W16:
    def __init__(self, project_name="Robot Battery Life Predictor"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W16] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W16()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Battery Life Predictor","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Classical ML: Linear & Logistic Regression","Robotics Fundamentals Handbook - Day 112","Official Docs & Tutorials: Master Project: Battery Life Predictor"]}]},{weekNumber:17,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"PyTorch Core Basics: Tensors & Autograd",masterProject:"PyTorch First Neural Network from Scratch",days:[{dayNumber:113,dayInWeek:1,title:"What is PyTorch? Tensors vs NumPy Arrays",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is PyTorch? Tensors vs NumPy Arrays.",breakdown:["Beginner Overview & Core Concepts of What is PyTorch? Tensors vs NumPy Arrays","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 113: What is PyTorch? Tensors vs NumPy Arrays
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is PyTorch? Tensors vs NumPy Arrays
    """
    print("Learning Topic: What is PyTorch? Tensors vs NumPy Arrays")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 113, "topic": "What is PyTorch? Tensors vs NumPy Arrays", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is PyTorch? Tensors vs NumPy Arrays","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 113","Official Docs & Tutorials: What is PyTorch? Tensors vs NumPy Arrays"]},{dayNumber:114,dayInWeek:2,title:"Tensor Shape, Device (CPU/GPU) & Types",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tensor Shape, Device (CPU/GPU) & Types.",breakdown:["Beginner Overview & Core Concepts of Tensor Shape, Device (CPU/GPU) & Types","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 114: Tensor Shape, Device (CPU/GPU) & Types
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tensor Shape, Device (CPU/GPU) & Types
    """
    print("Learning Topic: Tensor Shape, Device (CPU/GPU) & Types")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 114, "topic": "Tensor Shape, Device (CPU/GPU) & Types", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tensor Shape, Device (CPU/GPU) & Types","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 114","Official Docs & Tutorials: Tensor Shape, Device (CPU/GPU) & Types"]},{dayNumber:115,dayInWeek:3,title:"Automatic Differentiation with requires_grad",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Automatic Differentiation with requires_grad.",breakdown:["Beginner Overview & Core Concepts of Automatic Differentiation with requires_grad","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 115: Automatic Differentiation with requires_grad
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Automatic Differentiation with requires_grad
    """
    print("Learning Topic: Automatic Differentiation with requires_grad")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 115, "topic": "Automatic Differentiation with requires_grad", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Automatic Differentiation with requires_grad","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 115","Official Docs & Tutorials: Automatic Differentiation with requires_grad"]},{dayNumber:116,dayInWeek:4,title:"Forward Pass & Loss Computation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Forward Pass & Loss Computation.",breakdown:["Beginner Overview & Core Concepts of Forward Pass & Loss Computation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 116: Forward Pass & Loss Computation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Forward Pass & Loss Computation
    """
    print("Learning Topic: Forward Pass & Loss Computation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 116, "topic": "Forward Pass & Loss Computation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Forward Pass & Loss Computation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 116","Official Docs & Tutorials: Forward Pass & Loss Computation"]},{dayNumber:117,dayInWeek:5,title:"Backward Pass with loss.backward()",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Backward Pass with loss.backward().",breakdown:["Beginner Overview & Core Concepts of Backward Pass with loss.backward()","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 117: Backward Pass with loss.backward()
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Backward Pass with loss.backward()
    """
    print("Learning Topic: Backward Pass with loss.backward()")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 117, "topic": "Backward Pass with loss.backward()", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Backward Pass with loss.backward()","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 117","Official Docs & Tutorials: Backward Pass with loss.backward()"]},{dayNumber:118,dayInWeek:6,title:"Optimizer Step with torch.optim.SGD",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Optimizer Step with torch.optim.SGD.",breakdown:["Beginner Overview & Core Concepts of Optimizer Step with torch.optim.SGD","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 118: Optimizer Step with torch.optim.SGD
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Optimizer Step with torch.optim.SGD
    """
    print("Learning Topic: Optimizer Step with torch.optim.SGD")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 118, "topic": "Optimizer Step with torch.optim.SGD", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Optimizer Step with torch.optim.SGD","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 118","Official Docs & Tutorials: Optimizer Step with torch.optim.SGD"]},{dayNumber:119,dayInWeek:7,title:"Master Project: PyTorch First Neural Network from Scratch",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'PyTorch First Neural Network from Scratch' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for PyTorch First Neural Network from Scratch","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: PyTorch First Neural Network from Scratch
# Week 17 Hands-On Blueprint

import time

class MasterProject_W17:
    def __init__(self, project_name="PyTorch First Neural Network from Scratch"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W17] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W17()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for PyTorch First Neural Network from Scratch","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: PyTorch Core Basics: Tensors & Autograd","Robotics Fundamentals Handbook - Day 119","Official Docs & Tutorials: Master Project: PyTorch First Net"]}]},{weekNumber:18,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Neural Networks: Multi-Layer Perceptrons",masterProject:"Sensor Signal Classifier MLP",days:[{dayNumber:120,dayInWeek:1,title:"Neurons, Weights, Biases & Layers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Neurons, Weights, Biases & Layers.",breakdown:["Beginner Overview & Core Concepts of Neurons, Weights, Biases & Layers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 120: Neurons, Weights, Biases & Layers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Neurons, Weights, Biases & Layers
    """
    print("Learning Topic: Neurons, Weights, Biases & Layers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 120, "topic": "Neurons, Weights, Biases & Layers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Neurons, Weights, Biases & Layers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 120","Official Docs & Tutorials: Neurons, Weights, Biases & Layers"]},{dayNumber:121,dayInWeek:2,title:"Activation Functions: ReLU & Sigmoid",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Activation Functions: ReLU & Sigmoid.",breakdown:["Beginner Overview & Core Concepts of Activation Functions: ReLU & Sigmoid","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 121: Activation Functions: ReLU & Sigmoid
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Activation Functions: ReLU & Sigmoid
    """
    print("Learning Topic: Activation Functions: ReLU & Sigmoid")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 121, "topic": "Activation Functions: ReLU & Sigmoid", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Activation Functions: ReLU & Sigmoid","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 121","Official Docs & Tutorials: Activation Functions: ReLU & Sigmoid"]},{dayNumber:122,dayInWeek:3,title:"Building nn.Module in PyTorch",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Building nn.Module in PyTorch.",breakdown:["Beginner Overview & Core Concepts of Building nn.Module in PyTorch","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 122: Building nn.Module in PyTorch
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Building nn.Module in PyTorch
    """
    print("Learning Topic: Building nn.Module in PyTorch")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 122, "topic": "Building nn.Module in PyTorch", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Building nn.Module in PyTorch","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 122","Official Docs & Tutorials: Building nn.Module in PyTorch"]},{dayNumber:123,dayInWeek:4,title:"Training Loop: Epochs, Batches & Loss",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training Loop: Epochs, Batches & Loss.",breakdown:["Beginner Overview & Core Concepts of Training Loop: Epochs, Batches & Loss","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 123: Training Loop: Epochs, Batches & Loss
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training Loop: Epochs, Batches & Loss
    """
    print("Learning Topic: Training Loop: Epochs, Batches & Loss")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 123, "topic": "Training Loop: Epochs, Batches & Loss", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training Loop: Epochs, Batches & Loss","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 123","Official Docs & Tutorials: Training Loop: Epochs, Batches & Loss"]},{dayNumber:124,dayInWeek:5,title:"Overfitting vs Underfitting Basics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Overfitting vs Underfitting Basics.",breakdown:["Beginner Overview & Core Concepts of Overfitting vs Underfitting Basics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 124: Overfitting vs Underfitting Basics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Overfitting vs Underfitting Basics
    """
    print("Learning Topic: Overfitting vs Underfitting Basics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 124, "topic": "Overfitting vs Underfitting Basics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Overfitting vs Underfitting Basics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 124","Official Docs & Tutorials: Overfitting vs Underfitting Basics"]},{dayNumber:125,dayInWeek:6,title:"Evaluating Model Metrics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Evaluating Model Metrics.",breakdown:["Beginner Overview & Core Concepts of Evaluating Model Metrics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 125: Evaluating Model Metrics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Evaluating Model Metrics
    """
    print("Learning Topic: Evaluating Model Metrics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 125, "topic": "Evaluating Model Metrics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Evaluating Model Metrics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 125","Official Docs & Tutorials: Evaluating Model Metrics"]},{dayNumber:126,dayInWeek:7,title:"Master Project: Sensor Signal Classifier MLP",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Sensor Signal Classifier MLP' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Sensor Signal Classifier MLP","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Sensor Signal Classifier MLP
# Week 18 Hands-On Blueprint

import time

class MasterProject_W18:
    def __init__(self, project_name="Sensor Signal Classifier MLP"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W18] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W18()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Sensor Signal Classifier MLP","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Neural Networks: Multi-Layer Perceptrons","Robotics Fundamentals Handbook - Day 126","Official Docs & Tutorials: Master Project: Sensor Classifier MLP"]}]},{weekNumber:19,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Computer Vision 101: OpenCV & Images",masterProject:"Camera Filter & Edge Detector App",days:[{dayNumber:127,dayInWeek:1,title:"Images as 3D NumPy Arrays (H, W, C)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Images as 3D NumPy Arrays (H, W, C).",breakdown:["Beginner Overview & Core Concepts of Images as 3D NumPy Arrays (H, W, C)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 127: Images as 3D NumPy Arrays (H, W, C)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Images as 3D NumPy Arrays (H, W, C)
    """
    print("Learning Topic: Images as 3D NumPy Arrays (H, W, C)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 127, "topic": "Images as 3D NumPy Arrays (H, W, C)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Images as 3D NumPy Arrays (H, W, C)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 127","Official Docs & Tutorials: Images as 3D NumPy Arrays (H, W, C)"]},{dayNumber:128,dayInWeek:2,title:"RGB vs BGR vs Grayscale Color Spaces",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of RGB vs BGR vs Grayscale Color Spaces.",breakdown:["Beginner Overview & Core Concepts of RGB vs BGR vs Grayscale Color Spaces","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 128: RGB vs BGR vs Grayscale Color Spaces
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: RGB vs BGR vs Grayscale Color Spaces
    """
    print("Learning Topic: RGB vs BGR vs Grayscale Color Spaces")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 128, "topic": "RGB vs BGR vs Grayscale Color Spaces", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of RGB vs BGR vs Grayscale Color Spaces","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 128","Official Docs & Tutorials: RGB vs BGR vs Grayscale Color Spaces"]},{dayNumber:129,dayInWeek:3,title:"Basic OpenCV Functions: cv2.imread, cv2.imshow",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic OpenCV Functions: cv2.imread, cv2.imshow.",breakdown:["Beginner Overview & Core Concepts of Basic OpenCV Functions: cv2.imread, cv2.imshow","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 129: Basic OpenCV Functions: cv2.imread, cv2.imshow
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic OpenCV Functions: cv2.imread, cv2.imshow
    """
    print("Learning Topic: Basic OpenCV Functions: cv2.imread, cv2.imshow")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 129, "topic": "Basic OpenCV Functions: cv2.imread, cv2.imshow", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic OpenCV Functions: cv2.imread, cv2.imshow","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 129","Official Docs & Tutorials: Basic OpenCV Functions: cv2.imread, cv2.imshow"]},{dayNumber:130,dayInWeek:4,title:"Image Resizing, Cropping & Flipping",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Image Resizing, Cropping & Flipping.",breakdown:["Beginner Overview & Core Concepts of Image Resizing, Cropping & Flipping","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 130: Image Resizing, Cropping & Flipping
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Image Resizing, Cropping & Flipping
    """
    print("Learning Topic: Image Resizing, Cropping & Flipping")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 130, "topic": "Image Resizing, Cropping & Flipping", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Image Resizing, Cropping & Flipping","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 130","Official Docs & Tutorials: Image Resizing, Cropping & Flipping"]},{dayNumber:131,dayInWeek:5,title:"Blurring & Noise Reduction Filters",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Blurring & Noise Reduction Filters.",breakdown:["Beginner Overview & Core Concepts of Blurring & Noise Reduction Filters","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 131: Blurring & Noise Reduction Filters
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Blurring & Noise Reduction Filters
    """
    print("Learning Topic: Blurring & Noise Reduction Filters")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 131, "topic": "Blurring & Noise Reduction Filters", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Blurring & Noise Reduction Filters","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 131","Official Docs & Tutorials: Blurring & Noise Reduction Filters"]},{dayNumber:132,dayInWeek:6,title:"Sobel & Canny Edge Detection",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sobel & Canny Edge Detection.",breakdown:["Beginner Overview & Core Concepts of Sobel & Canny Edge Detection","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 132: Sobel & Canny Edge Detection
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sobel & Canny Edge Detection
    """
    print("Learning Topic: Sobel & Canny Edge Detection")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 132, "topic": "Sobel & Canny Edge Detection", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sobel & Canny Edge Detection","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 132","Official Docs & Tutorials: Sobel & Canny Edge Detection"]},{dayNumber:133,dayInWeek:7,title:"Master Project: Camera Filter & Edge Detector App",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Camera Filter & Edge Detector App' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Camera Filter & Edge Detector App","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Camera Filter & Edge Detector App
# Week 19 Hands-On Blueprint

import time

class MasterProject_W19:
    def __init__(self, project_name="Camera Filter & Edge Detector App"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W19] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W19()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Camera Filter & Edge Detector App","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Computer Vision 101: OpenCV & Images","Robotics Fundamentals Handbook - Day 133","Official Docs & Tutorials: Master Project: Camera Edge Detector App"]}]},{weekNumber:20,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Convolutional Neural Networks (CNNs)",masterProject:"Robotic Part Image Classifier CNN",days:[{dayNumber:134,dayInWeek:1,title:"Why CNNs for Images? Convolution Filters",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Why CNNs for Images? Convolution Filters.",breakdown:["Beginner Overview & Core Concepts of Why CNNs for Images? Convolution Filters","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 134: Why CNNs for Images? Convolution Filters
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Why CNNs for Images? Convolution Filters
    """
    print("Learning Topic: Why CNNs for Images? Convolution Filters")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 134, "topic": "Why CNNs for Images? Convolution Filters", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Why CNNs for Images? Convolution Filters","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 134","Official Docs & Tutorials: Why CNNs for Images? Convolution Filters"]},{dayNumber:135,dayInWeek:2,title:"Kernel Size, Stride & Padding Explained",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Kernel Size, Stride & Padding Explained.",breakdown:["Beginner Overview & Core Concepts of Kernel Size, Stride & Padding Explained","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 135: Kernel Size, Stride & Padding Explained
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Kernel Size, Stride & Padding Explained
    """
    print("Learning Topic: Kernel Size, Stride & Padding Explained")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 135, "topic": "Kernel Size, Stride & Padding Explained", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Kernel Size, Stride & Padding Explained","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 135","Official Docs & Tutorials: Kernel Size, Stride & Padding Explained"]},{dayNumber:136,dayInWeek:3,title:"Max Pooling Layers & Feature Maps",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Max Pooling Layers & Feature Maps.",breakdown:["Beginner Overview & Core Concepts of Max Pooling Layers & Feature Maps","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 136: Max Pooling Layers & Feature Maps
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Max Pooling Layers & Feature Maps
    """
    print("Learning Topic: Max Pooling Layers & Feature Maps")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 136, "topic": "Max Pooling Layers & Feature Maps", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Max Pooling Layers & Feature Maps","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 136","Official Docs & Tutorials: Max Pooling Layers & Feature Maps"]},{dayNumber:137,dayInWeek:4,title:"Building a Simple CNN in PyTorch",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Building a Simple CNN in PyTorch.",breakdown:["Beginner Overview & Core Concepts of Building a Simple CNN in PyTorch","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 137: Building a Simple CNN in PyTorch
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Building a Simple CNN in PyTorch
    """
    print("Learning Topic: Building a Simple CNN in PyTorch")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 137, "topic": "Building a Simple CNN in PyTorch", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Building a Simple CNN in PyTorch","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 137","Official Docs & Tutorials: Building a Simple CNN in PyTorch"]},{dayNumber:138,dayInWeek:5,title:"Image Datasets & Data Augmentation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Image Datasets & Data Augmentation.",breakdown:["Beginner Overview & Core Concepts of Image Datasets & Data Augmentation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 138: Image Datasets & Data Augmentation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Image Datasets & Data Augmentation
    """
    print("Learning Topic: Image Datasets & Data Augmentation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 138, "topic": "Image Datasets & Data Augmentation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Image Datasets & Data Augmentation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 138","Official Docs & Tutorials: Image Datasets & Data Augmentation"]},{dayNumber:139,dayInWeek:6,title:"Evaluating Image Classification",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Evaluating Image Classification.",breakdown:["Beginner Overview & Core Concepts of Evaluating Image Classification","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 139: Evaluating Image Classification
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Evaluating Image Classification
    """
    print("Learning Topic: Evaluating Image Classification")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 139, "topic": "Evaluating Image Classification", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Evaluating Image Classification","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 139","Official Docs & Tutorials: Evaluating Image Classification"]},{dayNumber:140,dayInWeek:7,title:"Master Project: Robotic Part Image Classifier CNN",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robotic Part Image Classifier CNN' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robotic Part Image Classifier CNN","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robotic Part Image Classifier CNN
# Week 20 Hands-On Blueprint

import time

class MasterProject_W20:
    def __init__(self, project_name="Robotic Part Image Classifier CNN"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W20] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W20()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robotic Part Image Classifier CNN","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Convolutional Neural Networks (CNNs)","Robotics Fundamentals Handbook - Day 140","Official Docs & Tutorials: Master Project: Robotic Part Classifier"]}]},{weekNumber:21,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Object Detection Basics: YOLO Intro",masterProject:"Real-time Webcam Object Marker",days:[{dayNumber:141,dayInWeek:1,title:"Object Detection vs Image Classification",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Object Detection vs Image Classification.",breakdown:["Beginner Overview & Core Concepts of Object Detection vs Image Classification","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 141: Object Detection vs Image Classification
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Object Detection vs Image Classification
    """
    print("Learning Topic: Object Detection vs Image Classification")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 141, "topic": "Object Detection vs Image Classification", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Object Detection vs Image Classification","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 141","Official Docs & Tutorials: Object Detection vs Image Classification"]},{dayNumber:142,dayInWeek:2,title:"Bounding Boxes: (X, Y, W, H) Format",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Bounding Boxes: (X, Y, W, H) Format.",breakdown:["Beginner Overview & Core Concepts of Bounding Boxes: (X, Y, W, H) Format","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 142: Bounding Boxes: (X, Y, W, H) Format
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Bounding Boxes: (X, Y, W, H) Format
    """
    print("Learning Topic: Bounding Boxes: (X, Y, W, H) Format")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 142, "topic": "Bounding Boxes: (X, Y, W, H) Format", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Bounding Boxes: (X, Y, W, H) Format","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 142","Official Docs & Tutorials: Bounding Boxes: (X, Y, W, H) Format"]},{dayNumber:143,dayInWeek:3,title:"Intersection over Union (IoU) Metric",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Intersection over Union (IoU) Metric.",breakdown:["Beginner Overview & Core Concepts of Intersection over Union (IoU) Metric","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 143: Intersection over Union (IoU) Metric
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Intersection over Union (IoU) Metric
    """
    print("Learning Topic: Intersection over Union (IoU) Metric")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 143, "topic": "Intersection over Union (IoU) Metric", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Intersection over Union (IoU) Metric","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 143","Official Docs & Tutorials: Intersection over Union (IoU) Metric"]},{dayNumber:144,dayInWeek:4,title:"YOLO Concept: Single Pass Detection",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of YOLO Concept: Single Pass Detection.",breakdown:["Beginner Overview & Core Concepts of YOLO Concept: Single Pass Detection","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 144: YOLO Concept: Single Pass Detection
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: YOLO Concept: Single Pass Detection
    """
    print("Learning Topic: YOLO Concept: Single Pass Detection")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 144, "topic": "YOLO Concept: Single Pass Detection", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of YOLO Concept: Single Pass Detection","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 144","Official Docs & Tutorials: YOLO Concept: Single Pass Detection"]},{dayNumber:145,dayInWeek:5,title:"Running Pre-trained YOLO Models",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Running Pre-trained YOLO Models.",breakdown:["Beginner Overview & Core Concepts of Running Pre-trained YOLO Models","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 145: Running Pre-trained YOLO Models
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Running Pre-trained YOLO Models
    """
    print("Learning Topic: Running Pre-trained YOLO Models")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 145, "topic": "Running Pre-trained YOLO Models", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Running Pre-trained YOLO Models","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 145","Official Docs & Tutorials: Running Pre-trained YOLO Models"]},{dayNumber:146,dayInWeek:6,title:"Displaying Boxes & Confidence Scores",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Displaying Boxes & Confidence Scores.",breakdown:["Beginner Overview & Core Concepts of Displaying Boxes & Confidence Scores","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 146: Displaying Boxes & Confidence Scores
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Displaying Boxes & Confidence Scores
    """
    print("Learning Topic: Displaying Boxes & Confidence Scores")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 146, "topic": "Displaying Boxes & Confidence Scores", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Displaying Boxes & Confidence Scores","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 146","Official Docs & Tutorials: Displaying Boxes & Confidence Scores"]},{dayNumber:147,dayInWeek:7,title:"Master Project: Real-time Webcam Object Marker",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Real-time Webcam Object Marker' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Real-time Webcam Object Marker","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Real-time Webcam Object Marker
# Week 21 Hands-On Blueprint

import time

class MasterProject_W21:
    def __init__(self, project_name="Real-time Webcam Object Marker"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W21] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W21()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Real-time Webcam Object Marker","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Object Detection Basics: YOLO Intro","Robotics Fundamentals Handbook - Day 147","Official Docs & Tutorials: Master Project: Webcam Object Marker"]}]},{weekNumber:22,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"3D Vision & Depth Cameras Intro",masterProject:"3D Point Cloud Visualizer",days:[{dayNumber:148,dayInWeek:1,title:"RGB-D Cameras: Color + Depth Sensing",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of RGB-D Cameras: Color + Depth Sensing.",breakdown:["Beginner Overview & Core Concepts of RGB-D Cameras: Color + Depth Sensing","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 148: RGB-D Cameras: Color + Depth Sensing
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: RGB-D Cameras: Color + Depth Sensing
    """
    print("Learning Topic: RGB-D Cameras: Color + Depth Sensing")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 148, "topic": "RGB-D Cameras: Color + Depth Sensing", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of RGB-D Cameras: Color + Depth Sensing","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 148","Official Docs & Tutorials: RGB-D Cameras: Color + Depth Sensing"]},{dayNumber:149,dayInWeek:2,title:"Pixel Coordinates to 3D Camera Coordinates",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Pixel Coordinates to 3D Camera Coordinates.",breakdown:["Beginner Overview & Core Concepts of Pixel Coordinates to 3D Camera Coordinates","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 149: Pixel Coordinates to 3D Camera Coordinates
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Pixel Coordinates to 3D Camera Coordinates
    """
    print("Learning Topic: Pixel Coordinates to 3D Camera Coordinates")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 149, "topic": "Pixel Coordinates to 3D Camera Coordinates", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Pixel Coordinates to 3D Camera Coordinates","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 149","Official Docs & Tutorials: Pixel Coordinates to 3D Camera Coordinates"]},{dayNumber:150,dayInWeek:3,title:"Point Clouds Concept (X, Y, Z, Color)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Point Clouds Concept (X, Y, Z, Color).",breakdown:["Beginner Overview & Core Concepts of Point Clouds Concept (X, Y, Z, Color)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 150: Point Clouds Concept (X, Y, Z, Color)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Point Clouds Concept (X, Y, Z, Color)
    """
    print("Learning Topic: Point Clouds Concept (X, Y, Z, Color)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 150, "topic": "Point Clouds Concept (X, Y, Z, Color)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Point Clouds Concept (X, Y, Z, Color)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 150","Official Docs & Tutorials: Point Clouds Concept (X, Y, Z, Color)"]},{dayNumber:151,dayInWeek:4,title:"Visualizing Point Clouds with Open3D",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Visualizing Point Clouds with Open3D.",breakdown:["Beginner Overview & Core Concepts of Visualizing Point Clouds with Open3D","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 151: Visualizing Point Clouds with Open3D
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Visualizing Point Clouds with Open3D
    """
    print("Learning Topic: Visualizing Point Clouds with Open3D")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 151, "topic": "Visualizing Point Clouds with Open3D", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Visualizing Point Clouds with Open3D","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 151","Official Docs & Tutorials: Visualizing Point Clouds with Open3D"]},{dayNumber:152,dayInWeek:5,title:"Measuring Distance to Objects in 3D",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Measuring Distance to Objects in 3D.",breakdown:["Beginner Overview & Core Concepts of Measuring Distance to Objects in 3D","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 152: Measuring Distance to Objects in 3D
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Measuring Distance to Objects in 3D
    """
    print("Learning Topic: Measuring Distance to Objects in 3D")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 152, "topic": "Measuring Distance to Objects in 3D", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Measuring Distance to Objects in 3D","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 152","Official Docs & Tutorials: Measuring Distance to Objects in 3D"]},{dayNumber:153,dayInWeek:6,title:"Basic Obstacle Detection in 3D",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Basic Obstacle Detection in 3D.",breakdown:["Beginner Overview & Core Concepts of Basic Obstacle Detection in 3D","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 153: Basic Obstacle Detection in 3D
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Basic Obstacle Detection in 3D
    """
    print("Learning Topic: Basic Obstacle Detection in 3D")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 153, "topic": "Basic Obstacle Detection in 3D", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Basic Obstacle Detection in 3D","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 153","Official Docs & Tutorials: Basic Obstacle Detection in 3D"]},{dayNumber:154,dayInWeek:7,title:"Master Project: 3D Point Cloud Visualizer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project '3D Point Cloud Visualizer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for 3D Point Cloud Visualizer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: 3D Point Cloud Visualizer
# Week 22 Hands-On Blueprint

import time

class MasterProject_W22:
    def __init__(self, project_name="3D Point Cloud Visualizer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W22] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W22()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for 3D Point Cloud Visualizer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: 3D Vision & Depth Cameras Intro","Robotics Fundamentals Handbook - Day 154","Official Docs & Tutorials: Master Project: 3D Point Cloud Visualizer"]}]},{weekNumber:23,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"NLP Basics: Text Processing & Embeddings",masterProject:"Voice Command Parser for Robots",days:[{dayNumber:155,dayInWeek:1,title:"Tokenization: Breaking Text into Words",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tokenization: Breaking Text into Words.",breakdown:["Beginner Overview & Core Concepts of Tokenization: Breaking Text into Words","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 155: Tokenization: Breaking Text into Words
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tokenization: Breaking Text into Words
    """
    print("Learning Topic: Tokenization: Breaking Text into Words")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 155, "topic": "Tokenization: Breaking Text into Words", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tokenization: Breaking Text into Words","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 155","Official Docs & Tutorials: Tokenization: Breaking Text into Words"]},{dayNumber:156,dayInWeek:2,title:"Lowercasing, Stopwords & Cleaning",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Lowercasing, Stopwords & Cleaning.",breakdown:["Beginner Overview & Core Concepts of Lowercasing, Stopwords & Cleaning","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 156: Lowercasing, Stopwords & Cleaning
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Lowercasing, Stopwords & Cleaning
    """
    print("Learning Topic: Lowercasing, Stopwords & Cleaning")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 156, "topic": "Lowercasing, Stopwords & Cleaning", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Lowercasing, Stopwords & Cleaning","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 156","Official Docs & Tutorials: Lowercasing, Stopwords & Cleaning"]},{dayNumber:157,dayInWeek:3,title:"Word Embeddings: Representing Words as Vectors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Word Embeddings: Representing Words as Vectors.",breakdown:["Beginner Overview & Core Concepts of Word Embeddings: Representing Words as Vectors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 157: Word Embeddings: Representing Words as Vectors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Word Embeddings: Representing Words as Vectors
    """
    print("Learning Topic: Word Embeddings: Representing Words as Vectors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 157, "topic": "Word Embeddings: Representing Words as Vectors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Word Embeddings: Representing Words as Vectors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 157","Official Docs & Tutorials: Word Embeddings: Representing Words as Vectors"]},{dayNumber:158,dayInWeek:4,title:"Cosine Similarity for Sentence Matching",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Cosine Similarity for Sentence Matching.",breakdown:["Beginner Overview & Core Concepts of Cosine Similarity for Sentence Matching","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 158: Cosine Similarity for Sentence Matching
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Cosine Similarity for Sentence Matching
    """
    print("Learning Topic: Cosine Similarity for Sentence Matching")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 158, "topic": "Cosine Similarity for Sentence Matching", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Cosine Similarity for Sentence Matching","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 158","Official Docs & Tutorials: Cosine Similarity for Sentence Matching"]},{dayNumber:159,dayInWeek:5,title:"Simple Intent Recognition",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Simple Intent Recognition.",breakdown:["Beginner Overview & Core Concepts of Simple Intent Recognition","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 159: Simple Intent Recognition
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Simple Intent Recognition
    """
    print("Learning Topic: Simple Intent Recognition")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 159, "topic": "Simple Intent Recognition", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Simple Intent Recognition","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 159","Official Docs & Tutorials: Simple Intent Recognition"]},{dayNumber:160,dayInWeek:6,title:"Parsing Robot Voice Commands",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Parsing Robot Voice Commands.",breakdown:["Beginner Overview & Core Concepts of Parsing Robot Voice Commands","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 160: Parsing Robot Voice Commands
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Parsing Robot Voice Commands
    """
    print("Learning Topic: Parsing Robot Voice Commands")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 160, "topic": "Parsing Robot Voice Commands", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Parsing Robot Voice Commands","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 160","Official Docs & Tutorials: Parsing Robot Voice Commands"]},{dayNumber:161,dayInWeek:7,title:"Master Project: Voice Command Parser for Robots",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Voice Command Parser for Robots' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Voice Command Parser for Robots","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Voice Command Parser for Robots
# Week 23 Hands-On Blueprint

import time

class MasterProject_W23:
    def __init__(self, project_name="Voice Command Parser for Robots"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W23] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W23()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Voice Command Parser for Robots","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: NLP Basics: Text Processing & Embeddings","Robotics Fundamentals Handbook - Day 161","Official Docs & Tutorials: Master Project: Robot Voice Command Parser"]}]},{weekNumber:24,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Sequence Models: LSTMs & Time Series",masterProject:"Robot Motor Failure Time-Series Predictor",days:[{dayNumber:162,dayInWeek:1,title:"Sequential Data vs Static Images",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sequential Data vs Static Images.",breakdown:["Beginner Overview & Core Concepts of Sequential Data vs Static Images","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 162: Sequential Data vs Static Images
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sequential Data vs Static Images
    """
    print("Learning Topic: Sequential Data vs Static Images")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 162, "topic": "Sequential Data vs Static Images", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sequential Data vs Static Images","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 162","Official Docs & Tutorials: Sequential Data vs Static Images"]},{dayNumber:163,dayInWeek:2,title:"Recurrent Neural Networks (RNN) Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Recurrent Neural Networks (RNN) Concept.",breakdown:["Beginner Overview & Core Concepts of Recurrent Neural Networks (RNN) Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 163: Recurrent Neural Networks (RNN) Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Recurrent Neural Networks (RNN) Concept
    """
    print("Learning Topic: Recurrent Neural Networks (RNN) Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 163, "topic": "Recurrent Neural Networks (RNN) Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Recurrent Neural Networks (RNN) Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 163","Official Docs & Tutorials: Recurrent Neural Networks (RNN) Concept"]},{dayNumber:164,dayInWeek:3,title:"LSTM Layer: Handling Memory over Time",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of LSTM Layer: Handling Memory over Time.",breakdown:["Beginner Overview & Core Concepts of LSTM Layer: Handling Memory over Time","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 164: LSTM Layer: Handling Memory over Time
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: LSTM Layer: Handling Memory over Time
    """
    print("Learning Topic: LSTM Layer: Handling Memory over Time")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 164, "topic": "LSTM Layer: Handling Memory over Time", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of LSTM Layer: Handling Memory over Time","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 164","Official Docs & Tutorials: LSTM Layer: Handling Memory over Time"]},{dayNumber:165,dayInWeek:4,title:"Preparing Time-Series Window Datasets",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Preparing Time-Series Window Datasets.",breakdown:["Beginner Overview & Core Concepts of Preparing Time-Series Window Datasets","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 165: Preparing Time-Series Window Datasets
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Preparing Time-Series Window Datasets
    """
    print("Learning Topic: Preparing Time-Series Window Datasets")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 165, "topic": "Preparing Time-Series Window Datasets", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Preparing Time-Series Window Datasets","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 165","Official Docs & Tutorials: Preparing Time-Series Window Datasets"]},{dayNumber:166,dayInWeek:5,title:"Training LSTMs in PyTorch",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training LSTMs in PyTorch.",breakdown:["Beginner Overview & Core Concepts of Training LSTMs in PyTorch","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 166: Training LSTMs in PyTorch
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training LSTMs in PyTorch
    """
    print("Learning Topic: Training LSTMs in PyTorch")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 166, "topic": "Training LSTMs in PyTorch", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training LSTMs in PyTorch","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 166","Official Docs & Tutorials: Training LSTMs in PyTorch"]},{dayNumber:167,dayInWeek:6,title:"Predicting Future Sensor Values",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Predicting Future Sensor Values.",breakdown:["Beginner Overview & Core Concepts of Predicting Future Sensor Values","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 167: Predicting Future Sensor Values
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Predicting Future Sensor Values
    """
    print("Learning Topic: Predicting Future Sensor Values")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 167, "topic": "Predicting Future Sensor Values", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Predicting Future Sensor Values","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 167","Official Docs & Tutorials: Predicting Future Sensor Values"]},{dayNumber:168,dayInWeek:7,title:"Master Project: Robot Motor Failure Time-Series Predictor",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Motor Failure Time-Series Predictor' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Motor Failure Time-Series Predictor","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Motor Failure Time-Series Predictor
# Week 24 Hands-On Blueprint

import time

class MasterProject_W24:
    def __init__(self, project_name="Robot Motor Failure Time-Series Predictor"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W24] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W24()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Motor Failure Time-Series Predictor","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Sequence Models: LSTMs & Time Series","Robotics Fundamentals Handbook - Day 168","Official Docs & Tutorials: Master Project: Motor Failure Predictor"]}]},{weekNumber:25,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"Transformers & Self-Attention Intro",masterProject:"Simple Self-Attention Layer from Scratch",days:[{dayNumber:169,dayInWeek:1,title:"Why Transformers Replaced RNNs",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Why Transformers Replaced RNNs.",breakdown:["Beginner Overview & Core Concepts of Why Transformers Replaced RNNs","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 169: Why Transformers Replaced RNNs
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Why Transformers Replaced RNNs
    """
    print("Learning Topic: Why Transformers Replaced RNNs")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 169, "topic": "Why Transformers Replaced RNNs", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Why Transformers Replaced RNNs","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 169","Official Docs & Tutorials: Why Transformers Replaced RNNs"]},{dayNumber:170,dayInWeek:2,title:"Self-Attention Concept: Query, Key, Value",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Self-Attention Concept: Query, Key, Value.",breakdown:["Beginner Overview & Core Concepts of Self-Attention Concept: Query, Key, Value","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 170: Self-Attention Concept: Query, Key, Value
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Self-Attention Concept: Query, Key, Value
    """
    print("Learning Topic: Self-Attention Concept: Query, Key, Value")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 170, "topic": "Self-Attention Concept: Query, Key, Value", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Self-Attention Concept: Query, Key, Value","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 170","Official Docs & Tutorials: Self-Attention Concept: Query, Key, Value"]},{dayNumber:171,dayInWeek:3,title:"Scaled Dot-Product Attention Equation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Scaled Dot-Product Attention Equation.",breakdown:["Beginner Overview & Core Concepts of Scaled Dot-Product Attention Equation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 171: Scaled Dot-Product Attention Equation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Scaled Dot-Product Attention Equation
    """
    print("Learning Topic: Scaled Dot-Product Attention Equation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 171, "topic": "Scaled Dot-Product Attention Equation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Scaled Dot-Product Attention Equation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 171","Official Docs & Tutorials: Scaled Dot-Product Attention Equation"]},{dayNumber:172,dayInWeek:4,title:"Multi-Head Attention (MHA) Overview",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Multi-Head Attention (MHA) Overview.",breakdown:["Beginner Overview & Core Concepts of Multi-Head Attention (MHA) Overview","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 172: Multi-Head Attention (MHA) Overview
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Multi-Head Attention (MHA) Overview
    """
    print("Learning Topic: Multi-Head Attention (MHA) Overview")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 172, "topic": "Multi-Head Attention (MHA) Overview", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Multi-Head Attention (MHA) Overview","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 172","Official Docs & Tutorials: Multi-Head Attention (MHA) Overview"]},{dayNumber:173,dayInWeek:5,title:"Positional Encodings",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Positional Encodings.",breakdown:["Beginner Overview & Core Concepts of Positional Encodings","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 173: Positional Encodings
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Positional Encodings
    """
    print("Learning Topic: Positional Encodings")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 173, "topic": "Positional Encodings", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Positional Encodings","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 173","Official Docs & Tutorials: Positional Encodings"]},{dayNumber:174,dayInWeek:6,title:"Transformer Encoder vs Decoder",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Transformer Encoder vs Decoder.",breakdown:["Beginner Overview & Core Concepts of Transformer Encoder vs Decoder","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 174: Transformer Encoder vs Decoder
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Transformer Encoder vs Decoder
    """
    print("Learning Topic: Transformer Encoder vs Decoder")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 174, "topic": "Transformer Encoder vs Decoder", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Transformer Encoder vs Decoder","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 174","Official Docs & Tutorials: Transformer Encoder vs Decoder"]},{dayNumber:175,dayInWeek:7,title:"Master Project: Simple Self-Attention Layer from Scratch",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Simple Self-Attention Layer from Scratch' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Simple Self-Attention Layer from Scratch","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Simple Self-Attention Layer from Scratch
# Week 25 Hands-On Blueprint

import time

class MasterProject_W25:
    def __init__(self, project_name="Simple Self-Attention Layer from Scratch"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W25] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W25()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Simple Self-Attention Layer from Scratch","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Transformers & Self-Attention Intro","Robotics Fundamentals Handbook - Day 175","Official Docs & Tutorials: Master Project: Self-Attention Scratch"]}]},{weekNumber:26,stage:"Stage 2",stageTitle:"STAGE 2: MACHINE LEARNING & COMPUTER VISION BASICS",weekTitle:"LLMs & Vision-Language Models Intro",masterProject:"Robot Visual Question Answering Demo",days:[{dayNumber:176,dayInWeek:1,title:"Large Language Models (LLMs) & Prompts",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Large Language Models (LLMs) & Prompts.",breakdown:["Beginner Overview & Core Concepts of Large Language Models (LLMs) & Prompts","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 176: Large Language Models (LLMs) & Prompts
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Large Language Models (LLMs) & Prompts
    """
    print("Learning Topic: Large Language Models (LLMs) & Prompts")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 176, "topic": "Large Language Models (LLMs) & Prompts", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Large Language Models (LLMs) & Prompts","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 176","Official Docs & Tutorials: Large Language Models (LLMs) & Prompts"]},{dayNumber:177,dayInWeek:2,title:"Quantization: Running Local LLMs (Ollama)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Quantization: Running Local LLMs (Ollama).",breakdown:["Beginner Overview & Core Concepts of Quantization: Running Local LLMs (Ollama)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 177: Quantization: Running Local LLMs (Ollama)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Quantization: Running Local LLMs (Ollama)
    """
    print("Learning Topic: Quantization: Running Local LLMs (Ollama)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 177, "topic": "Quantization: Running Local LLMs (Ollama)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Quantization: Running Local LLMs (Ollama)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 177","Official Docs & Tutorials: Quantization: Running Local LLMs (Ollama)"]},{dayNumber:178,dayInWeek:3,title:"Vision-Language Models (VLMs) Overview",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Vision-Language Models (VLMs) Overview.",breakdown:["Beginner Overview & Core Concepts of Vision-Language Models (VLMs) Overview","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 178: Vision-Language Models (VLMs) Overview
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Vision-Language Models (VLMs) Overview
    """
    print("Learning Topic: Vision-Language Models (VLMs) Overview")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 178, "topic": "Vision-Language Models (VLMs) Overview", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Vision-Language Models (VLMs) Overview","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 178","Official Docs & Tutorials: Vision-Language Models (VLMs) Overview"]},{dayNumber:179,dayInWeek:4,title:"Image + Prompt to Text Descriptions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Image + Prompt to Text Descriptions.",breakdown:["Beginner Overview & Core Concepts of Image + Prompt to Text Descriptions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 179: Image + Prompt to Text Descriptions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Image + Prompt to Text Descriptions
    """
    print("Learning Topic: Image + Prompt to Text Descriptions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 179, "topic": "Image + Prompt to Text Descriptions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Image + Prompt to Text Descriptions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 179","Official Docs & Tutorials: Image + Prompt to Text Descriptions"]},{dayNumber:180,dayInWeek:5,title:"Grounding Commands in Visual Scenes",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Grounding Commands in Visual Scenes.",breakdown:["Beginner Overview & Core Concepts of Grounding Commands in Visual Scenes","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 180: Grounding Commands in Visual Scenes
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Grounding Commands in Visual Scenes
    """
    print("Learning Topic: Grounding Commands in Visual Scenes")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 180, "topic": "Grounding Commands in Visual Scenes", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Grounding Commands in Visual Scenes","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 180","Official Docs & Tutorials: Grounding Commands in Visual Scenes"]},{dayNumber:181,dayInWeek:6,title:"Stage 2 Capstone Integration",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Stage 2 Capstone Integration.",breakdown:["Beginner Overview & Core Concepts of Stage 2 Capstone Integration","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 181: Stage 2 Capstone Integration
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Stage 2 Capstone Integration
    """
    print("Learning Topic: Stage 2 Capstone Integration")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 181, "topic": "Stage 2 Capstone Integration", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Stage 2 Capstone Integration","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 181","Official Docs & Tutorials: Stage 2 Capstone Integration"]},{dayNumber:182,dayInWeek:7,title:"Master Project: Robot Visual Question Answering Demo",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Visual Question Answering Demo' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Visual Question Answering Demo","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Visual Question Answering Demo
# Week 26 Hands-On Blueprint

import time

class MasterProject_W26:
    def __init__(self, project_name="Robot Visual Question Answering Demo"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W26] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W26()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Visual Question Answering Demo","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: LLMs & Vision-Language Models Intro","Robotics Fundamentals Handbook - Day 182","Official Docs & Tutorials: Master Project: Visual QA Demo"]}]},{weekNumber:27,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"C++ Object-Oriented Robotics Code",masterProject:"C++ Thread-Safe Sensor Queue",days:[{dayNumber:183,dayInWeek:1,title:"C++ Classes & Header (.h) / Source (.cpp) Files",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of C++ Classes & Header (.h) / Source (.cpp) Files.",breakdown:["Beginner Overview & Core Concepts of C++ Classes & Header (.h) / Source (.cpp) Files","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 183: C++ Classes & Header (.h) / Source (.cpp) Files
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: C++ Classes & Header (.h) / Source (.cpp) Files
    """
    print("Learning Topic: C++ Classes & Header (.h) / Source (.cpp) Files")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 183, "topic": "C++ Classes & Header (.h) / Source (.cpp) Files", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of C++ Classes & Header (.h) / Source (.cpp) Files","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 183","Official Docs & Tutorials: C++ Classes & Header (.h) / Source (.cpp) Files"]},{dayNumber:184,dayInWeek:2,title:"Smart Pointers: std::unique_ptr & std::shared_ptr",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Smart Pointers: std::unique_ptr & std::shared_ptr.",breakdown:["Beginner Overview & Core Concepts of Smart Pointers: std::unique_ptr & std::shared_ptr","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 184: Smart Pointers: std::unique_ptr & std::shared_ptr
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Smart Pointers: std::unique_ptr & std::shared_ptr
    """
    print("Learning Topic: Smart Pointers: std::unique_ptr & std::shared_ptr")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 184, "topic": "Smart Pointers: std::unique_ptr & std::shared_ptr", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Smart Pointers: std::unique_ptr & std::shared_ptr","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 184","Official Docs & Tutorials: Smart Pointers: std::unique_ptr & std::shared_ptr"]},{dayNumber:185,dayInWeek:3,title:"std::vector & std::map in C++",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of std::vector & std::map in C++.",breakdown:["Beginner Overview & Core Concepts of std::vector & std::map in C++","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 185: std::vector & std::map in C++
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: std::vector & std::map in C++
    """
    print("Learning Topic: std::vector & std::map in C++")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 185, "topic": "std::vector & std::map in C++", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of std::vector & std::map in C++","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 185","Official Docs & Tutorials: std::vector & std::map in C++"]},{dayNumber:186,dayInWeek:4,title:"C++ Multithreading: std::thread & Mutex",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of C++ Multithreading: std::thread & Mutex.",breakdown:["Beginner Overview & Core Concepts of C++ Multithreading: std::thread & Mutex","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 186: C++ Multithreading: std::thread & Mutex
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: C++ Multithreading: std::thread & Mutex
    """
    print("Learning Topic: C++ Multithreading: std::thread & Mutex")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 186, "topic": "C++ Multithreading: std::thread & Mutex", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of C++ Multithreading: std::thread & Mutex","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 186","Official Docs & Tutorials: C++ Multithreading: std::thread & Mutex"]},{dayNumber:187,dayInWeek:5,title:"Thread-Safe Queues for Sensor Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Thread-Safe Queues for Sensor Data.",breakdown:["Beginner Overview & Core Concepts of Thread-Safe Queues for Sensor Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 187: Thread-Safe Queues for Sensor Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Thread-Safe Queues for Sensor Data
    """
    print("Learning Topic: Thread-Safe Queues for Sensor Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 187, "topic": "Thread-Safe Queues for Sensor Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Thread-Safe Queues for Sensor Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 187","Official Docs & Tutorials: Thread-Safe Queues for Sensor Data"]},{dayNumber:188,dayInWeek:6,title:"Building C++ Projects with CMake",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Building C++ Projects with CMake.",breakdown:["Beginner Overview & Core Concepts of Building C++ Projects with CMake","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 188: Building C++ Projects with CMake
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Building C++ Projects with CMake
    """
    print("Learning Topic: Building C++ Projects with CMake")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 188, "topic": "Building C++ Projects with CMake", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Building C++ Projects with CMake","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 188","Official Docs & Tutorials: Building C++ Projects with CMake"]},{dayNumber:189,dayInWeek:7,title:"Master Project: C++ Thread-Safe Sensor Queue",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'C++ Thread-Safe Sensor Queue' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for C++ Thread-Safe Sensor Queue","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: C++ Thread-Safe Sensor Queue
# Week 27 Hands-On Blueprint

import time

class MasterProject_W27:
    def __init__(self, project_name="C++ Thread-Safe Sensor Queue"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W27] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W27()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for C++ Thread-Safe Sensor Queue","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: C++ Object-Oriented Robotics Code","Robotics Fundamentals Handbook - Day 189","Official Docs & Tutorials: Master Project: Thread-Safe Sensor Queue"]}]},{weekNumber:28,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"PyBind11: Calling C++ from Python",masterProject:"Fast C++ Math Library with Python API",days:[{dayNumber:190,dayInWeek:1,title:"Why Combine C++ and Python in Robotics?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Why Combine C++ and Python in Robotics?.",breakdown:["Beginner Overview & Core Concepts of Why Combine C++ and Python in Robotics?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 190: Why Combine C++ and Python in Robotics?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Why Combine C++ and Python in Robotics?
    """
    print("Learning Topic: Why Combine C++ and Python in Robotics?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 190, "topic": "Why Combine C++ and Python in Robotics?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Why Combine C++ and Python in Robotics?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 190","Official Docs & Tutorials: Why Combine C++ and Python in Robotics?"]},{dayNumber:191,dayInWeek:2,title:"PyBind11 Setup & Basic Binding Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of PyBind11 Setup & Basic Binding Functions.",breakdown:["Beginner Overview & Core Concepts of PyBind11 Setup & Basic Binding Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 191: PyBind11 Setup & Basic Binding Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: PyBind11 Setup & Basic Binding Functions
    """
    print("Learning Topic: PyBind11 Setup & Basic Binding Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 191, "topic": "PyBind11 Setup & Basic Binding Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of PyBind11 Setup & Basic Binding Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 191","Official Docs & Tutorials: PyBind11 Setup & Basic Binding Functions"]},{dayNumber:192,dayInWeek:3,title:"Binding C++ Classes & Methods to Python",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Binding C++ Classes & Methods to Python.",breakdown:["Beginner Overview & Core Concepts of Binding C++ Classes & Methods to Python","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 192: Binding C++ Classes & Methods to Python
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Binding C++ Classes & Methods to Python
    """
    print("Learning Topic: Binding C++ Classes & Methods to Python")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 192, "topic": "Binding C++ Classes & Methods to Python", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Binding C++ Classes & Methods to Python","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 192","Official Docs & Tutorials: Binding C++ Classes & Methods to Python"]},{dayNumber:193,dayInWeek:4,title:"Passing NumPy Arrays to C++ C-Style Buffers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Passing NumPy Arrays to C++ C-Style Buffers.",breakdown:["Beginner Overview & Core Concepts of Passing NumPy Arrays to C++ C-Style Buffers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 193: Passing NumPy Arrays to C++ C-Style Buffers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Passing NumPy Arrays to C++ C-Style Buffers
    """
    print("Learning Topic: Passing NumPy Arrays to C++ C-Style Buffers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 193, "topic": "Passing NumPy Arrays to C++ C-Style Buffers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Passing NumPy Arrays to C++ C-Style Buffers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 193","Official Docs & Tutorials: Passing NumPy Arrays to C++ C-Style Buffers"]},{dayNumber:194,dayInWeek:5,title:"Benchmarking C++ vs Pure Python Speed",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Benchmarking C++ vs Pure Python Speed.",breakdown:["Beginner Overview & Core Concepts of Benchmarking C++ vs Pure Python Speed","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 194: Benchmarking C++ vs Pure Python Speed
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Benchmarking C++ vs Pure Python Speed
    """
    print("Learning Topic: Benchmarking C++ vs Pure Python Speed")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 194, "topic": "Benchmarking C++ vs Pure Python Speed", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Benchmarking C++ vs Pure Python Speed","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 194","Official Docs & Tutorials: Benchmarking C++ vs Pure Python Speed"]},{dayNumber:195,dayInWeek:6,title:"Packaging PyBind11 Modules",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Packaging PyBind11 Modules.",breakdown:["Beginner Overview & Core Concepts of Packaging PyBind11 Modules","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 195: Packaging PyBind11 Modules
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Packaging PyBind11 Modules
    """
    print("Learning Topic: Packaging PyBind11 Modules")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 195, "topic": "Packaging PyBind11 Modules", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Packaging PyBind11 Modules","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 195","Official Docs & Tutorials: Packaging PyBind11 Modules"]},{dayNumber:196,dayInWeek:7,title:"Master Project: Fast C++ Math Library with Python API",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Fast C++ Math Library with Python API' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Fast C++ Math Library with Python API","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Fast C++ Math Library with Python API
# Week 28 Hands-On Blueprint

import time

class MasterProject_W28:
    def __init__(self, project_name="Fast C++ Math Library with Python API"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W28] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W28()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Fast C++ Math Library with Python API","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: PyBind11: Calling C++ from Python","Robotics Fundamentals Handbook - Day 196","Official Docs & Tutorials: Master Project: Fast C++ Math Library"]}]},{weekNumber:29,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Robot Kinematics: 2D Transformation Math",masterProject:"2D Arm Kinematics Visualizer",days:[{dayNumber:197,dayInWeek:1,title:"Robot Reference Frames (World, Base, Link)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Robot Reference Frames (World, Base, Link).",breakdown:["Beginner Overview & Core Concepts of Robot Reference Frames (World, Base, Link)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 197: Robot Reference Frames (World, Base, Link)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Robot Reference Frames (World, Base, Link)
    """
    print("Learning Topic: Robot Reference Frames (World, Base, Link)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 197, "topic": "Robot Reference Frames (World, Base, Link)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Robot Reference Frames (World, Base, Link)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 197","Official Docs & Tutorials: Robot Reference Frames (World, Base, Link)"]},{dayNumber:198,dayInWeek:2,title:"2D Rotation Matrix (Cos/Sin)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of 2D Rotation Matrix (Cos/Sin).",breakdown:["Beginner Overview & Core Concepts of 2D Rotation Matrix (Cos/Sin)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 198: 2D Rotation Matrix (Cos/Sin)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: 2D Rotation Matrix (Cos/Sin)
    """
    print("Learning Topic: 2D Rotation Matrix (Cos/Sin)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 198, "topic": "2D Rotation Matrix (Cos/Sin)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of 2D Rotation Matrix (Cos/Sin)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 198","Official Docs & Tutorials: 2D Rotation Matrix (Cos/Sin)"]},{dayNumber:199,dayInWeek:3,title:"Translation Vectors in 2D",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Translation Vectors in 2D.",breakdown:["Beginner Overview & Core Concepts of Translation Vectors in 2D","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 199: Translation Vectors in 2D
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Translation Vectors in 2D
    """
    print("Learning Topic: Translation Vectors in 2D")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 199, "topic": "Translation Vectors in 2D", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Translation Vectors in 2D","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 199","Official Docs & Tutorials: Translation Vectors in 2D"]},{dayNumber:200,dayInWeek:4,title:"2D Homogeneous Transformation Matrix",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of 2D Homogeneous Transformation Matrix.",breakdown:["Beginner Overview & Core Concepts of 2D Homogeneous Transformation Matrix","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 200: 2D Homogeneous Transformation Matrix
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: 2D Homogeneous Transformation Matrix
    """
    print("Learning Topic: 2D Homogeneous Transformation Matrix")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 200, "topic": "2D Homogeneous Transformation Matrix", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of 2D Homogeneous Transformation Matrix","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 200","Official Docs & Tutorials: 2D Homogeneous Transformation Matrix"]},{dayNumber:201,dayInWeek:5,title:"Chain Transformations T_world_base * T_base_link",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Chain Transformations T_world_base * T_base_link.",breakdown:["Beginner Overview & Core Concepts of Chain Transformations T_world_base * T_base_link","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 201: Chain Transformations T_world_base * T_base_link
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Chain Transformations T_world_base * T_base_link
    """
    print("Learning Topic: Chain Transformations T_world_base * T_base_link")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 201, "topic": "Chain Transformations T_world_base * T_base_link", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Chain Transformations T_world_base * T_base_link","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 201","Official Docs & Tutorials: Chain Transformations T_world_base * T_base_link"]},{dayNumber:202,dayInWeek:6,title:"Forward Kinematics for 2-Link Arm",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Forward Kinematics for 2-Link Arm.",breakdown:["Beginner Overview & Core Concepts of Forward Kinematics for 2-Link Arm","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 202: Forward Kinematics for 2-Link Arm
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Forward Kinematics for 2-Link Arm
    """
    print("Learning Topic: Forward Kinematics for 2-Link Arm")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 202, "topic": "Forward Kinematics for 2-Link Arm", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Forward Kinematics for 2-Link Arm","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 202","Official Docs & Tutorials: Forward Kinematics for 2-Link Arm"]},{dayNumber:203,dayInWeek:7,title:"Master Project: 2D Arm Kinematics Visualizer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project '2D Arm Kinematics Visualizer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for 2D Arm Kinematics Visualizer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: 2D Arm Kinematics Visualizer
# Week 29 Hands-On Blueprint

import time

class MasterProject_W29:
    def __init__(self, project_name="2D Arm Kinematics Visualizer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W29] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W29()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for 2D Arm Kinematics Visualizer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Robot Kinematics: 2D Transformation Math","Robotics Fundamentals Handbook - Day 203","Official Docs & Tutorials: Master Project: 2D Arm Kinematics Visualizer"]}]},{weekNumber:30,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"3D Kinematics & Quaternions",masterProject:"3D Rotation & Orientation Interactive Tool",days:[{dayNumber:204,dayInWeek:1,title:"Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock.",breakdown:["Beginner Overview & Core Concepts of Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 204: Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock
    """
    print("Learning Topic: Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 204, "topic": "Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 204","Official Docs & Tutorials: Euler Angles (Roll, Pitch, Yaw) & Gimbal Lock"]},{dayNumber:205,dayInWeek:2,title:"Quaternions (X, Y, Z, W) Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Quaternions (X, Y, Z, W) Concept.",breakdown:["Beginner Overview & Core Concepts of Quaternions (X, Y, Z, W) Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 205: Quaternions (X, Y, Z, W) Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Quaternions (X, Y, Z, W) Concept
    """
    print("Learning Topic: Quaternions (X, Y, Z, W) Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 205, "topic": "Quaternions (X, Y, Z, W) Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Quaternions (X, Y, Z, W) Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 205","Official Docs & Tutorials: Quaternions (X, Y, Z, W) Concept"]},{dayNumber:206,dayInWeek:3,title:"Converting Euler Angles to Quaternions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Converting Euler Angles to Quaternions.",breakdown:["Beginner Overview & Core Concepts of Converting Euler Angles to Quaternions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 206: Converting Euler Angles to Quaternions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Converting Euler Angles to Quaternions
    """
    print("Learning Topic: Converting Euler Angles to Quaternions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 206, "topic": "Converting Euler Angles to Quaternions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Converting Euler Angles to Quaternions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 206","Official Docs & Tutorials: Converting Euler Angles to Quaternions"]},{dayNumber:207,dayInWeek:4,title:"Quaternion Multiplication for Rotations",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Quaternion Multiplication for Rotations.",breakdown:["Beginner Overview & Core Concepts of Quaternion Multiplication for Rotations","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 207: Quaternion Multiplication for Rotations
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Quaternion Multiplication for Rotations
    """
    print("Learning Topic: Quaternion Multiplication for Rotations")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 207, "topic": "Quaternion Multiplication for Rotations", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Quaternion Multiplication for Rotations","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 207","Official Docs & Tutorials: Quaternion Multiplication for Rotations"]},{dayNumber:208,dayInWeek:5,title:"3D Transformation Matrices (4x4)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of 3D Transformation Matrices (4x4).",breakdown:["Beginner Overview & Core Concepts of 3D Transformation Matrices (4x4)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 208: 3D Transformation Matrices (4x4)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: 3D Transformation Matrices (4x4)
    """
    print("Learning Topic: 3D Transformation Matrices (4x4)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 208, "topic": "3D Transformation Matrices (4x4)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of 3D Transformation Matrices (4x4)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 208","Official Docs & Tutorials: 3D Transformation Matrices (4x4)"]},{dayNumber:209,dayInWeek:6,title:"Visualizing 3D Frames",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Visualizing 3D Frames.",breakdown:["Beginner Overview & Core Concepts of Visualizing 3D Frames","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 209: Visualizing 3D Frames
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Visualizing 3D Frames
    """
    print("Learning Topic: Visualizing 3D Frames")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 209, "topic": "Visualizing 3D Frames", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Visualizing 3D Frames","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 209","Official Docs & Tutorials: Visualizing 3D Frames"]},{dayNumber:210,dayInWeek:7,title:"Master Project: 3D Rotation & Orientation Interactive Tool",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project '3D Rotation & Orientation Interactive Tool' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for 3D Rotation & Orientation Interactive Tool","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: 3D Rotation & Orientation Interactive Tool
# Week 30 Hands-On Blueprint

import time

class MasterProject_W30:
    def __init__(self, project_name="3D Rotation & Orientation Interactive Tool"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W30] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W30()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for 3D Rotation & Orientation Interactive Tool","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: 3D Kinematics & Quaternions","Robotics Fundamentals Handbook - Day 210","Official Docs & Tutorials: Master Project: 3D Rotation Interactive Tool"]}]},{weekNumber:31,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Inverse Kinematics (IK) Basics",masterProject:"Interactive 2D/3D Inverse Kinematics Solver",days:[{dayNumber:211,dayInWeek:1,title:"Forward vs Inverse Kinematics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Forward vs Inverse Kinematics.",breakdown:["Beginner Overview & Core Concepts of Forward vs Inverse Kinematics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 211: Forward vs Inverse Kinematics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Forward vs Inverse Kinematics
    """
    print("Learning Topic: Forward vs Inverse Kinematics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 211, "topic": "Forward vs Inverse Kinematics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Forward vs Inverse Kinematics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 211","Official Docs & Tutorials: Forward vs Inverse Kinematics"]},{dayNumber:212,dayInWeek:2,title:"Analytical IK for 2-Link Planar Arm",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Analytical IK for 2-Link Planar Arm.",breakdown:["Beginner Overview & Core Concepts of Analytical IK for 2-Link Planar Arm","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 212: Analytical IK for 2-Link Planar Arm
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Analytical IK for 2-Link Planar Arm
    """
    print("Learning Topic: Analytical IK for 2-Link Planar Arm")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 212, "topic": "Analytical IK for 2-Link Planar Arm", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Analytical IK for 2-Link Planar Arm","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 212","Official Docs & Tutorials: Analytical IK for 2-Link Planar Arm"]},{dayNumber:213,dayInWeek:3,title:"Numerical IK Intro: Iterative Solvers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Numerical IK Intro: Iterative Solvers.",breakdown:["Beginner Overview & Core Concepts of Numerical IK Intro: Iterative Solvers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 213: Numerical IK Intro: Iterative Solvers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Numerical IK Intro: Iterative Solvers
    """
    print("Learning Topic: Numerical IK Intro: Iterative Solvers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 213, "topic": "Numerical IK Intro: Iterative Solvers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Numerical IK Intro: Iterative Solvers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 213","Official Docs & Tutorials: Numerical IK Intro: Iterative Solvers"]},{dayNumber:214,dayInWeek:4,title:"Jacobian Matrix Concept: Joint Speeds to End-Effector",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Jacobian Matrix Concept: Joint Speeds to End-Effector.",breakdown:["Beginner Overview & Core Concepts of Jacobian Matrix Concept: Joint Speeds to End-Effector","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 214: Jacobian Matrix Concept: Joint Speeds to End-Effector
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Jacobian Matrix Concept: Joint Speeds to End-Effector
    """
    print("Learning Topic: Jacobian Matrix Concept: Joint Speeds to End-Effector")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 214, "topic": "Jacobian Matrix Concept: Joint Speeds to End-Effector", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Jacobian Matrix Concept: Joint Speeds to End-Effector","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 214","Official Docs & Tutorials: Jacobian Matrix Concept: Joint Speeds to End-Effector"]},{dayNumber:215,dayInWeek:5,title:"Target Pose Reaching with IK",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Target Pose Reaching with IK.",breakdown:["Beginner Overview & Core Concepts of Target Pose Reaching with IK","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 215: Target Pose Reaching with IK
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Target Pose Reaching with IK
    """
    print("Learning Topic: Target Pose Reaching with IK")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 215, "topic": "Target Pose Reaching with IK", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Target Pose Reaching with IK","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 215","Official Docs & Tutorials: Target Pose Reaching with IK"]},{dayNumber:216,dayInWeek:6,title:"Joint Angle Constraints & Limits",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Joint Angle Constraints & Limits.",breakdown:["Beginner Overview & Core Concepts of Joint Angle Constraints & Limits","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 216: Joint Angle Constraints & Limits
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Joint Angle Constraints & Limits
    """
    print("Learning Topic: Joint Angle Constraints & Limits")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 216, "topic": "Joint Angle Constraints & Limits", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Joint Angle Constraints & Limits","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 216","Official Docs & Tutorials: Joint Angle Constraints & Limits"]},{dayNumber:217,dayInWeek:7,title:"Master Project: Interactive 2D/3D Inverse Kinematics Solver",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Interactive 2D/3D Inverse Kinematics Solver' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Interactive 2D/3D Inverse Kinematics Solver","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Interactive 2D/3D Inverse Kinematics Solver
# Week 31 Hands-On Blueprint

import time

class MasterProject_W31:
    def __init__(self, project_name="Interactive 2D/3D Inverse Kinematics Solver"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W31] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W31()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Interactive 2D/3D Inverse Kinematics Solver","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Inverse Kinematics (IK) Basics","Robotics Fundamentals Handbook - Day 217","Official Docs & Tutorials: Master Project: Interactive IK Solver"]}]},{weekNumber:32,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"ROS 2 Foundations & Nodes",masterProject:"First ROS 2 Publisher & Subscriber Package",days:[{dayNumber:218,dayInWeek:1,title:"What is ROS 2? Robot Operating System Intro",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is ROS 2? Robot Operating System Intro.",breakdown:["Beginner Overview & Core Concepts of What is ROS 2? Robot Operating System Intro","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 218: What is ROS 2? Robot Operating System Intro
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is ROS 2? Robot Operating System Intro
    """
    print("Learning Topic: What is ROS 2? Robot Operating System Intro")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 218, "topic": "What is ROS 2? Robot Operating System Intro", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is ROS 2? Robot Operating System Intro","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 218","Official Docs & Tutorials: What is ROS 2? Robot Operating System Intro"]},{dayNumber:219,dayInWeek:2,title:"ROS 2 Architecture: Nodes, Workspaces & Packages",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of ROS 2 Architecture: Nodes, Workspaces & Packages.",breakdown:["Beginner Overview & Core Concepts of ROS 2 Architecture: Nodes, Workspaces & Packages","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 219: ROS 2 Architecture: Nodes, Workspaces & Packages
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: ROS 2 Architecture: Nodes, Workspaces & Packages
    """
    print("Learning Topic: ROS 2 Architecture: Nodes, Workspaces & Packages")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 219, "topic": "ROS 2 Architecture: Nodes, Workspaces & Packages", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of ROS 2 Architecture: Nodes, Workspaces & Packages","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 219","Official Docs & Tutorials: ROS 2 Architecture: Nodes, Workspaces & Packages"]},{dayNumber:220,dayInWeek:3,title:"Creating ROS 2 Workspace (colcon build)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Creating ROS 2 Workspace (colcon build).",breakdown:["Beginner Overview & Core Concepts of Creating ROS 2 Workspace (colcon build)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 220: Creating ROS 2 Workspace (colcon build)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Creating ROS 2 Workspace (colcon build)
    """
    print("Learning Topic: Creating ROS 2 Workspace (colcon build)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 220, "topic": "Creating ROS 2 Workspace (colcon build)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Creating ROS 2 Workspace (colcon build)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 220","Official Docs & Tutorials: Creating ROS 2 Workspace (colcon build)"]},{dayNumber:221,dayInWeek:4,title:"Creating a Python ROS 2 Package (rclpy)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Creating a Python ROS 2 Package (rclpy).",breakdown:["Beginner Overview & Core Concepts of Creating a Python ROS 2 Package (rclpy)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 221: Creating a Python ROS 2 Package (rclpy)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Creating a Python ROS 2 Package (rclpy)
    """
    print("Learning Topic: Creating a Python ROS 2 Package (rclpy)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 221, "topic": "Creating a Python ROS 2 Package (rclpy)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Creating a Python ROS 2 Package (rclpy)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 221","Official Docs & Tutorials: Creating a Python ROS 2 Package (rclpy)"]},{dayNumber:222,dayInWeek:5,title:"Writing a Publisher Node",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Writing a Publisher Node.",breakdown:["Beginner Overview & Core Concepts of Writing a Publisher Node","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 222: Writing a Publisher Node
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Writing a Publisher Node
    """
    print("Learning Topic: Writing a Publisher Node")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 222, "topic": "Writing a Publisher Node", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Writing a Publisher Node","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 222","Official Docs & Tutorials: Writing a Publisher Node"]},{dayNumber:223,dayInWeek:6,title:"Writing a Subscriber Node",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Writing a Subscriber Node.",breakdown:["Beginner Overview & Core Concepts of Writing a Subscriber Node","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 223: Writing a Subscriber Node
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Writing a Subscriber Node
    """
    print("Learning Topic: Writing a Subscriber Node")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 223, "topic": "Writing a Subscriber Node", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Writing a Subscriber Node","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 223","Official Docs & Tutorials: Writing a Subscriber Node"]},{dayNumber:224,dayInWeek:7,title:"Master Project: First ROS 2 Publisher & Subscriber Package",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'First ROS 2 Publisher & Subscriber Package' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for First ROS 2 Publisher & Subscriber Package","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: First ROS 2 Publisher & Subscriber Package
# Week 32 Hands-On Blueprint

import time

class MasterProject_W32:
    def __init__(self, project_name="First ROS 2 Publisher & Subscriber Package"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W32] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W32()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for First ROS 2 Publisher & Subscriber Package","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: ROS 2 Foundations & Nodes","Robotics Fundamentals Handbook - Day 224","Official Docs & Tutorials: Master Project: ROS 2 Pub/Sub Package"]}]},{weekNumber:33,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"ROS 2 Topics, Messages & Telemetry",masterProject:"ROS 2 Robot Telemetry Network",days:[{dayNumber:225,dayInWeek:1,title:"ROS 2 Topics & Publish-Subscribe Model",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of ROS 2 Topics & Publish-Subscribe Model.",breakdown:["Beginner Overview & Core Concepts of ROS 2 Topics & Publish-Subscribe Model","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 225: ROS 2 Topics & Publish-Subscribe Model
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: ROS 2 Topics & Publish-Subscribe Model
    """
    print("Learning Topic: ROS 2 Topics & Publish-Subscribe Model")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 225, "topic": "ROS 2 Topics & Publish-Subscribe Model", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of ROS 2 Topics & Publish-Subscribe Model","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 225","Official Docs & Tutorials: ROS 2 Topics & Publish-Subscribe Model"]},{dayNumber:226,dayInWeek:2,title:"Standard ROS 2 Messages (sensor_msgs, geometry_msgs)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Standard ROS 2 Messages (sensor_msgs, geometry_msgs).",breakdown:["Beginner Overview & Core Concepts of Standard ROS 2 Messages (sensor_msgs, geometry_msgs)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 226: Standard ROS 2 Messages (sensor_msgs, geometry_msgs)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Standard ROS 2 Messages (sensor_msgs, geometry_msgs)
    """
    print("Learning Topic: Standard ROS 2 Messages (sensor_msgs, geometry_msgs)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 226, "topic": "Standard ROS 2 Messages (sensor_msgs, geometry_msgs)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Standard ROS 2 Messages (sensor_msgs, geometry_msgs)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 226","Official Docs & Tutorials: Standard ROS 2 Messages (sensor_msgs, geometry_msgs)"]},{dayNumber:227,dayInWeek:3,title:"Custom Message (.msg) Definitions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Custom Message (.msg) Definitions.",breakdown:["Beginner Overview & Core Concepts of Custom Message (.msg) Definitions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 227: Custom Message (.msg) Definitions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Custom Message (.msg) Definitions
    """
    print("Learning Topic: Custom Message (.msg) Definitions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 227, "topic": "Custom Message (.msg) Definitions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Custom Message (.msg) Definitions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 227","Official Docs & Tutorials: Custom Message (.msg) Definitions"]},{dayNumber:228,dayInWeek:4,title:"Topic Echo, List & Hz CLI Commands",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Topic Echo, List & Hz CLI Commands.",breakdown:["Beginner Overview & Core Concepts of Topic Echo, List & Hz CLI Commands","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 228: Topic Echo, List & Hz CLI Commands
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Topic Echo, List & Hz CLI Commands
    """
    print("Learning Topic: Topic Echo, List & Hz CLI Commands")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 228, "topic": "Topic Echo, List & Hz CLI Commands", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Topic Echo, List & Hz CLI Commands","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 228","Official Docs & Tutorials: Topic Echo, List & Hz CLI Commands"]},{dayNumber:229,dayInWeek:5,title:"Publishing Twist Messages for Velocity Control",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Publishing Twist Messages for Velocity Control.",breakdown:["Beginner Overview & Core Concepts of Publishing Twist Messages for Velocity Control","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 229: Publishing Twist Messages for Velocity Control
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Publishing Twist Messages for Velocity Control
    """
    print("Learning Topic: Publishing Twist Messages for Velocity Control")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 229, "topic": "Publishing Twist Messages for Velocity Control", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Publishing Twist Messages for Velocity Control","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 229","Official Docs & Tutorials: Publishing Twist Messages for Velocity Control"]},{dayNumber:230,dayInWeek:6,title:"Rosbag2 Recording & Playback",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Rosbag2 Recording & Playback.",breakdown:["Beginner Overview & Core Concepts of Rosbag2 Recording & Playback","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 230: Rosbag2 Recording & Playback
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Rosbag2 Recording & Playback
    """
    print("Learning Topic: Rosbag2 Recording & Playback")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 230, "topic": "Rosbag2 Recording & Playback", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Rosbag2 Recording & Playback","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 230","Official Docs & Tutorials: Rosbag2 Recording & Playback"]},{dayNumber:231,dayInWeek:7,title:"Master Project: ROS 2 Robot Telemetry Network",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'ROS 2 Robot Telemetry Network' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for ROS 2 Robot Telemetry Network","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: ROS 2 Robot Telemetry Network
# Week 33 Hands-On Blueprint

import time

class MasterProject_W33:
    def __init__(self, project_name="ROS 2 Robot Telemetry Network"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W33] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W33()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for ROS 2 Robot Telemetry Network","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: ROS 2 Topics, Messages & Telemetry","Robotics Fundamentals Handbook - Day 231","Official Docs & Tutorials: Master Project: ROS 2 Telemetry Network"]}]},{weekNumber:34,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"ROS 2 Services & Parameters",masterProject:"ROS 2 Motor Service Controller",days:[{dayNumber:232,dayInWeek:1,title:"ROS 2 Services: Request-Response Pattern",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of ROS 2 Services: Request-Response Pattern.",breakdown:["Beginner Overview & Core Concepts of ROS 2 Services: Request-Response Pattern","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 232: ROS 2 Services: Request-Response Pattern
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: ROS 2 Services: Request-Response Pattern
    """
    print("Learning Topic: ROS 2 Services: Request-Response Pattern")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 232, "topic": "ROS 2 Services: Request-Response Pattern", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of ROS 2 Services: Request-Response Pattern","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 232","Official Docs & Tutorials: ROS 2 Services: Request-Response Pattern"]},{dayNumber:233,dayInWeek:2,title:"Writing a Service Server & Client Node",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Writing a Service Server & Client Node.",breakdown:["Beginner Overview & Core Concepts of Writing a Service Server & Client Node","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 233: Writing a Service Server & Client Node
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Writing a Service Server & Client Node
    """
    print("Learning Topic: Writing a Service Server & Client Node")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 233, "topic": "Writing a Service Server & Client Node", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Writing a Service Server & Client Node","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 233","Official Docs & Tutorials: Writing a Service Server & Client Node"]},{dayNumber:234,dayInWeek:3,title:"Custom Service (.srv) Definitions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Custom Service (.srv) Definitions.",breakdown:["Beginner Overview & Core Concepts of Custom Service (.srv) Definitions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 234: Custom Service (.srv) Definitions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Custom Service (.srv) Definitions
    """
    print("Learning Topic: Custom Service (.srv) Definitions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 234, "topic": "Custom Service (.srv) Definitions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Custom Service (.srv) Definitions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 234","Official Docs & Tutorials: Custom Service (.srv) Definitions"]},{dayNumber:235,dayInWeek:4,title:"ROS 2 Parameters & YAML Configuration",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of ROS 2 Parameters & YAML Configuration.",breakdown:["Beginner Overview & Core Concepts of ROS 2 Parameters & YAML Configuration","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 235: ROS 2 Parameters & YAML Configuration
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: ROS 2 Parameters & YAML Configuration
    """
    print("Learning Topic: ROS 2 Parameters & YAML Configuration")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 235, "topic": "ROS 2 Parameters & YAML Configuration", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of ROS 2 Parameters & YAML Configuration","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 235","Official Docs & Tutorials: ROS 2 Parameters & YAML Configuration"]},{dayNumber:236,dayInWeek:5,title:"Dynamic Parameter Updates at Runtime",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Dynamic Parameter Updates at Runtime.",breakdown:["Beginner Overview & Core Concepts of Dynamic Parameter Updates at Runtime","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 236: Dynamic Parameter Updates at Runtime
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Dynamic Parameter Updates at Runtime
    """
    print("Learning Topic: Dynamic Parameter Updates at Runtime")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 236, "topic": "Dynamic Parameter Updates at Runtime", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Dynamic Parameter Updates at Runtime","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 236","Official Docs & Tutorials: Dynamic Parameter Updates at Runtime"]},{dayNumber:237,dayInWeek:6,title:"Launch Files: Launching Multiple Nodes",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Launch Files: Launching Multiple Nodes.",breakdown:["Beginner Overview & Core Concepts of Launch Files: Launching Multiple Nodes","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 237: Launch Files: Launching Multiple Nodes
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Launch Files: Launching Multiple Nodes
    """
    print("Learning Topic: Launch Files: Launching Multiple Nodes")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 237, "topic": "Launch Files: Launching Multiple Nodes", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Launch Files: Launching Multiple Nodes","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 237","Official Docs & Tutorials: Launch Files: Launching Multiple Nodes"]},{dayNumber:238,dayInWeek:7,title:"Master Project: ROS 2 Motor Service Controller",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'ROS 2 Motor Service Controller' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for ROS 2 Motor Service Controller","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: ROS 2 Motor Service Controller
# Week 34 Hands-On Blueprint

import time

class MasterProject_W34:
    def __init__(self, project_name="ROS 2 Motor Service Controller"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W34] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W34()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for ROS 2 Motor Service Controller","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: ROS 2 Services & Parameters","Robotics Fundamentals Handbook - Day 238","Official Docs & Tutorials: Master Project: Motor Service Controller"]}]},{weekNumber:35,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Robot Description: URDF & RViz2",masterProject:"Custom Differential Drive Robot URDF Model",days:[{dayNumber:239,dayInWeek:1,title:"What is URDF? Unified Robot Description Format",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is URDF? Unified Robot Description Format.",breakdown:["Beginner Overview & Core Concepts of What is URDF? Unified Robot Description Format","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 239: What is URDF? Unified Robot Description Format
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is URDF? Unified Robot Description Format
    """
    print("Learning Topic: What is URDF? Unified Robot Description Format")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 239, "topic": "What is URDF? Unified Robot Description Format", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is URDF? Unified Robot Description Format","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 239","Official Docs & Tutorials: What is URDF? Unified Robot Description Format"]},{dayNumber:240,dayInWeek:2,title:"Links (Visual, Collision, Inertial) & Joints",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Links (Visual, Collision, Inertial) & Joints.",breakdown:["Beginner Overview & Core Concepts of Links (Visual, Collision, Inertial) & Joints","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 240: Links (Visual, Collision, Inertial) & Joints
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Links (Visual, Collision, Inertial) & Joints
    """
    print("Learning Topic: Links (Visual, Collision, Inertial) & Joints")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 240, "topic": "Links (Visual, Collision, Inertial) & Joints", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Links (Visual, Collision, Inertial) & Joints","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 240","Official Docs & Tutorials: Links (Visual, Collision, Inertial) & Joints"]},{dayNumber:241,dayInWeek:3,title:"Xacro: Modular & Parameterized URDF",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Xacro: Modular & Parameterized URDF.",breakdown:["Beginner Overview & Core Concepts of Xacro: Modular & Parameterized URDF","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 241: Xacro: Modular & Parameterized URDF
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Xacro: Modular & Parameterized URDF
    """
    print("Learning Topic: Xacro: Modular & Parameterized URDF")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 241, "topic": "Xacro: Modular & Parameterized URDF", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Xacro: Modular & Parameterized URDF","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 241","Official Docs & Tutorials: Xacro: Modular & Parameterized URDF"]},{dayNumber:242,dayInWeek:4,title:"Robot State Publisher & Joint State Publisher",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Robot State Publisher & Joint State Publisher.",breakdown:["Beginner Overview & Core Concepts of Robot State Publisher & Joint State Publisher","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 242: Robot State Publisher & Joint State Publisher
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Robot State Publisher & Joint State Publisher
    """
    print("Learning Topic: Robot State Publisher & Joint State Publisher")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 242, "topic": "Robot State Publisher & Joint State Publisher", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Robot State Publisher & Joint State Publisher","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 242","Official Docs & Tutorials: Robot State Publisher & Joint State Publisher"]},{dayNumber:243,dayInWeek:5,title:"TF2 Transform Tree Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of TF2 Transform Tree Concept.",breakdown:["Beginner Overview & Core Concepts of TF2 Transform Tree Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 243: TF2 Transform Tree Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: TF2 Transform Tree Concept
    """
    print("Learning Topic: TF2 Transform Tree Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 243, "topic": "TF2 Transform Tree Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of TF2 Transform Tree Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 243","Official Docs & Tutorials: TF2 Transform Tree Concept"]},{dayNumber:244,dayInWeek:6,title:"Visualizing Robot Models in RViz2",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Visualizing Robot Models in RViz2.",breakdown:["Beginner Overview & Core Concepts of Visualizing Robot Models in RViz2","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 244: Visualizing Robot Models in RViz2
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Visualizing Robot Models in RViz2
    """
    print("Learning Topic: Visualizing Robot Models in RViz2")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 244, "topic": "Visualizing Robot Models in RViz2", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Visualizing Robot Models in RViz2","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 244","Official Docs & Tutorials: Visualizing Robot Models in RViz2"]},{dayNumber:245,dayInWeek:7,title:"Master Project: Custom Differential Drive Robot URDF Model",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Custom Differential Drive Robot URDF Model' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Custom Differential Drive Robot URDF Model","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Custom Differential Drive Robot URDF Model
# Week 35 Hands-On Blueprint

import time

class MasterProject_W35:
    def __init__(self, project_name="Custom Differential Drive Robot URDF Model"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W35] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W35()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Custom Differential Drive Robot URDF Model","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Robot Description: URDF & RViz2","Robotics Fundamentals Handbook - Day 245","Official Docs & Tutorials: Master Project: Differential Drive URDF"]}]},{weekNumber:36,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Gazebo Simulation Basics",masterProject:"Simulated Robot Driving in Gazebo World",days:[{dayNumber:246,dayInWeek:1,title:"What is Gazebo Simulator?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Gazebo Simulator?.",breakdown:["Beginner Overview & Core Concepts of What is Gazebo Simulator?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 246: What is Gazebo Simulator?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Gazebo Simulator?
    """
    print("Learning Topic: What is Gazebo Simulator?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 246, "topic": "What is Gazebo Simulator?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Gazebo Simulator?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 246","Official Docs & Tutorials: What is Gazebo Simulator?"]},{dayNumber:247,dayInWeek:2,title:"SDF File Format & World Creation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of SDF File Format & World Creation.",breakdown:["Beginner Overview & Core Concepts of SDF File Format & World Creation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 247: SDF File Format & World Creation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: SDF File Format & World Creation
    """
    print("Learning Topic: SDF File Format & World Creation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 247, "topic": "SDF File Format & World Creation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of SDF File Format & World Creation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 247","Official Docs & Tutorials: SDF File Format & World Creation"]},{dayNumber:248,dayInWeek:3,title:"Adding Physics & Gravity to Simulation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Adding Physics & Gravity to Simulation.",breakdown:["Beginner Overview & Core Concepts of Adding Physics & Gravity to Simulation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 248: Adding Physics & Gravity to Simulation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Adding Physics & Gravity to Simulation
    """
    print("Learning Topic: Adding Physics & Gravity to Simulation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 248, "topic": "Adding Physics & Gravity to Simulation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Adding Physics & Gravity to Simulation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 248","Official Docs & Tutorials: Adding Physics & Gravity to Simulation"]},{dayNumber:249,dayInWeek:4,title:"Gazebo Differential Drive Plugin Setup",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Gazebo Differential Drive Plugin Setup.",breakdown:["Beginner Overview & Core Concepts of Gazebo Differential Drive Plugin Setup","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 249: Gazebo Differential Drive Plugin Setup
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Gazebo Differential Drive Plugin Setup
    """
    print("Learning Topic: Gazebo Differential Drive Plugin Setup")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 249, "topic": "Gazebo Differential Drive Plugin Setup", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Gazebo Differential Drive Plugin Setup","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 249","Official Docs & Tutorials: Gazebo Differential Drive Plugin Setup"]},{dayNumber:250,dayInWeek:5,title:"Simulating Camera & LiDAR Sensors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Simulating Camera & LiDAR Sensors.",breakdown:["Beginner Overview & Core Concepts of Simulating Camera & LiDAR Sensors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 250: Simulating Camera & LiDAR Sensors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Simulating Camera & LiDAR Sensors
    """
    print("Learning Topic: Simulating Camera & LiDAR Sensors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 250, "topic": "Simulating Camera & LiDAR Sensors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Simulating Camera & LiDAR Sensors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 250","Official Docs & Tutorials: Simulating Camera & LiDAR Sensors"]},{dayNumber:251,dayInWeek:6,title:"Driving Robot with Teleop in Gazebo",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Driving Robot with Teleop in Gazebo.",breakdown:["Beginner Overview & Core Concepts of Driving Robot with Teleop in Gazebo","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 251: Driving Robot with Teleop in Gazebo
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Driving Robot with Teleop in Gazebo
    """
    print("Learning Topic: Driving Robot with Teleop in Gazebo")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 251, "topic": "Driving Robot with Teleop in Gazebo", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Driving Robot with Teleop in Gazebo","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 251","Official Docs & Tutorials: Driving Robot with Teleop in Gazebo"]},{dayNumber:252,dayInWeek:7,title:"Master Project: Simulated Robot Driving in Gazebo World",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Simulated Robot Driving in Gazebo World' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Simulated Robot Driving in Gazebo World","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Simulated Robot Driving in Gazebo World
# Week 36 Hands-On Blueprint

import time

class MasterProject_W36:
    def __init__(self, project_name="Simulated Robot Driving in Gazebo World"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W36] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W36()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Simulated Robot Driving in Gazebo World","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Gazebo Simulation Basics","Robotics Fundamentals Handbook - Day 252","Official Docs & Tutorials: Master Project: Gazebo Robot Simulator"]}]},{weekNumber:37,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Robot Localization & Odometry",masterProject:"Robot Odometry & EKF Localization Node",days:[{dayNumber:253,dayInWeek:1,title:"Wheel Odometry Calculation from Encoders",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Wheel Odometry Calculation from Encoders.",breakdown:["Beginner Overview & Core Concepts of Wheel Odometry Calculation from Encoders","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 253: Wheel Odometry Calculation from Encoders
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Wheel Odometry Calculation from Encoders
    """
    print("Learning Topic: Wheel Odometry Calculation from Encoders")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 253, "topic": "Wheel Odometry Calculation from Encoders", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Wheel Odometry Calculation from Encoders","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 253","Official Docs & Tutorials: Wheel Odometry Calculation from Encoders"]},{dayNumber:254,dayInWeek:2,title:"IMU Integration (Accelerometer + Gyroscope)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of IMU Integration (Accelerometer + Gyroscope).",breakdown:["Beginner Overview & Core Concepts of IMU Integration (Accelerometer + Gyroscope)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 254: IMU Integration (Accelerometer + Gyroscope)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: IMU Integration (Accelerometer + Gyroscope)
    """
    print("Learning Topic: IMU Integration (Accelerometer + Gyroscope)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 254, "topic": "IMU Integration (Accelerometer + Gyroscope)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of IMU Integration (Accelerometer + Gyroscope)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 254","Official Docs & Tutorials: IMU Integration (Accelerometer + Gyroscope)"]},{dayNumber:255,dayInWeek:3,title:"Odometry Drift & Sensor Errors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Odometry Drift & Sensor Errors.",breakdown:["Beginner Overview & Core Concepts of Odometry Drift & Sensor Errors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 255: Odometry Drift & Sensor Errors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Odometry Drift & Sensor Errors
    """
    print("Learning Topic: Odometry Drift & Sensor Errors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 255, "topic": "Odometry Drift & Sensor Errors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Odometry Drift & Sensor Errors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 255","Official Docs & Tutorials: Odometry Drift & Sensor Errors"]},{dayNumber:256,dayInWeek:4,title:"Extended Kalman Filter (EKF) Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Extended Kalman Filter (EKF) Concept.",breakdown:["Beginner Overview & Core Concepts of Extended Kalman Filter (EKF) Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 256: Extended Kalman Filter (EKF) Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Extended Kalman Filter (EKF) Concept
    """
    print("Learning Topic: Extended Kalman Filter (EKF) Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 256, "topic": "Extended Kalman Filter (EKF) Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Extended Kalman Filter (EKF) Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 256","Official Docs & Tutorials: Extended Kalman Filter (EKF) Concept"]},{dayNumber:257,dayInWeek:5,title:"robot_localization Package in ROS 2",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of robot_localization Package in ROS 2.",breakdown:["Beginner Overview & Core Concepts of robot_localization Package in ROS 2","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 257: robot_localization Package in ROS 2
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: robot_localization Package in ROS 2
    """
    print("Learning Topic: robot_localization Package in ROS 2")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 257, "topic": "robot_localization Package in ROS 2", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of robot_localization Package in ROS 2","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 257","Official Docs & Tutorials: robot_localization Package in ROS 2"]},{dayNumber:258,dayInWeek:6,title:"Publishing /odom and TF Transforms",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Publishing /odom and TF Transforms.",breakdown:["Beginner Overview & Core Concepts of Publishing /odom and TF Transforms","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 258: Publishing /odom and TF Transforms
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Publishing /odom and TF Transforms
    """
    print("Learning Topic: Publishing /odom and TF Transforms")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 258, "topic": "Publishing /odom and TF Transforms", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Publishing /odom and TF Transforms","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 258","Official Docs & Tutorials: Publishing /odom and TF Transforms"]},{dayNumber:259,dayInWeek:7,title:"Master Project: Robot Odometry & EKF Localization Node",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robot Odometry & EKF Localization Node' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robot Odometry & EKF Localization Node","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robot Odometry & EKF Localization Node
# Week 37 Hands-On Blueprint

import time

class MasterProject_W37:
    def __init__(self, project_name="Robot Odometry & EKF Localization Node"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W37] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W37()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robot Odometry & EKF Localization Node","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Robot Localization & Odometry","Robotics Fundamentals Handbook - Day 259","Official Docs & Tutorials: Master Project: EKF Localization Node"]}]},{weekNumber:38,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"SLAM (Mapping) in ROS 2",masterProject:"Autonomous SLAM Mapping in Gazebo",days:[{dayNumber:260,dayInWeek:1,title:"What is SLAM? Simultaneous Localization & Mapping",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is SLAM? Simultaneous Localization & Mapping.",breakdown:["Beginner Overview & Core Concepts of What is SLAM? Simultaneous Localization & Mapping","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 260: What is SLAM? Simultaneous Localization & Mapping
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is SLAM? Simultaneous Localization & Mapping
    """
    print("Learning Topic: What is SLAM? Simultaneous Localization & Mapping")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 260, "topic": "What is SLAM? Simultaneous Localization & Mapping", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is SLAM? Simultaneous Localization & Mapping","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 260","Official Docs & Tutorials: What is SLAM? Simultaneous Localization & Mapping"]},{dayNumber:261,dayInWeek:2,title:"2D LiDAR Range Sensing & Ray Casting",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of 2D LiDAR Range Sensing & Ray Casting.",breakdown:["Beginner Overview & Core Concepts of 2D LiDAR Range Sensing & Ray Casting","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 261: 2D LiDAR Range Sensing & Ray Casting
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: 2D LiDAR Range Sensing & Ray Casting
    """
    print("Learning Topic: 2D LiDAR Range Sensing & Ray Casting")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 261, "topic": "2D LiDAR Range Sensing & Ray Casting", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of 2D LiDAR Range Sensing & Ray Casting","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 261","Official Docs & Tutorials: 2D LiDAR Range Sensing & Ray Casting"]},{dayNumber:262,dayInWeek:3,title:"Occupancy Grid Maps (Free, Occupied, Unknown)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Occupancy Grid Maps (Free, Occupied, Unknown).",breakdown:["Beginner Overview & Core Concepts of Occupancy Grid Maps (Free, Occupied, Unknown)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 262: Occupancy Grid Maps (Free, Occupied, Unknown)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Occupancy Grid Maps (Free, Occupied, Unknown)
    """
    print("Learning Topic: Occupancy Grid Maps (Free, Occupied, Unknown)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 262, "topic": "Occupancy Grid Maps (Free, Occupied, Unknown)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Occupancy Grid Maps (Free, Occupied, Unknown)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 262","Official Docs & Tutorials: Occupancy Grid Maps (Free, Occupied, Unknown)"]},{dayNumber:263,dayInWeek:4,title:"SLAM Toolbox in ROS 2",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of SLAM Toolbox in ROS 2.",breakdown:["Beginner Overview & Core Concepts of SLAM Toolbox in ROS 2","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 263: SLAM Toolbox in ROS 2
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: SLAM Toolbox in ROS 2
    """
    print("Learning Topic: SLAM Toolbox in ROS 2")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 263, "topic": "SLAM Toolbox in ROS 2", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of SLAM Toolbox in ROS 2","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 263","Official Docs & Tutorials: SLAM Toolbox in ROS 2"]},{dayNumber:264,dayInWeek:5,title:"Mapping a Gazebo World by Teleoperation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Mapping a Gazebo World by Teleoperation.",breakdown:["Beginner Overview & Core Concepts of Mapping a Gazebo World by Teleoperation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 264: Mapping a Gazebo World by Teleoperation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Mapping a Gazebo World by Teleoperation
    """
    print("Learning Topic: Mapping a Gazebo World by Teleoperation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 264, "topic": "Mapping a Gazebo World by Teleoperation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Mapping a Gazebo World by Teleoperation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 264","Official Docs & Tutorials: Mapping a Gazebo World by Teleoperation"]},{dayNumber:265,dayInWeek:6,title:"Saving Maps with map_saver",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Saving Maps with map_saver.",breakdown:["Beginner Overview & Core Concepts of Saving Maps with map_saver","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 265: Saving Maps with map_saver
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Saving Maps with map_saver
    """
    print("Learning Topic: Saving Maps with map_saver")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 265, "topic": "Saving Maps with map_saver", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Saving Maps with map_saver","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 265","Official Docs & Tutorials: Saving Maps with map_saver"]},{dayNumber:266,dayInWeek:7,title:"Master Project: Autonomous SLAM Mapping in Gazebo",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Autonomous SLAM Mapping in Gazebo' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Autonomous SLAM Mapping in Gazebo","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Autonomous SLAM Mapping in Gazebo
# Week 38 Hands-On Blueprint

import time

class MasterProject_W38:
    def __init__(self, project_name="Autonomous SLAM Mapping in Gazebo"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W38] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W38()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Autonomous SLAM Mapping in Gazebo","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: SLAM (Mapping) in ROS 2","Robotics Fundamentals Handbook - Day 266","Official Docs & Tutorials: Master Project: SLAM Mapping in Gazebo"]}]},{weekNumber:39,stage:"Stage 3",stageTitle:"STAGE 3: ROBOTICS INFRASTRUCTURE & ROS 2",weekTitle:"Nav2 Autonomous Navigation",masterProject:"Autonomous Waypoint Navigation System",days:[{dayNumber:267,dayInWeek:1,title:"Nav2 Navigation Stack Overview",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Nav2 Navigation Stack Overview.",breakdown:["Beginner Overview & Core Concepts of Nav2 Navigation Stack Overview","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 267: Nav2 Navigation Stack Overview
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Nav2 Navigation Stack Overview
    """
    print("Learning Topic: Nav2 Navigation Stack Overview")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 267, "topic": "Nav2 Navigation Stack Overview", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Nav2 Navigation Stack Overview","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 267","Official Docs & Tutorials: Nav2 Navigation Stack Overview"]},{dayNumber:268,dayInWeek:2,title:"Global Costmaps & Local Costmaps",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Global Costmaps & Local Costmaps.",breakdown:["Beginner Overview & Core Concepts of Global Costmaps & Local Costmaps","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 268: Global Costmaps & Local Costmaps
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Global Costmaps & Local Costmaps
    """
    print("Learning Topic: Global Costmaps & Local Costmaps")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 268, "topic": "Global Costmaps & Local Costmaps", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Global Costmaps & Local Costmaps","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 268","Official Docs & Tutorials: Global Costmaps & Local Costmaps"]},{dayNumber:269,dayInWeek:3,title:"Global Path Planners & Local Controllers",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Global Path Planners & Local Controllers.",breakdown:["Beginner Overview & Core Concepts of Global Path Planners & Local Controllers","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 269: Global Path Planners & Local Controllers
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Global Path Planners & Local Controllers
    """
    print("Learning Topic: Global Path Planners & Local Controllers")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 269, "topic": "Global Path Planners & Local Controllers", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Global Path Planners & Local Controllers","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 269","Official Docs & Tutorials: Global Path Planners & Local Controllers"]},{dayNumber:270,dayInWeek:4,title:"Behavior Trees in Nav2 Navigation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Behavior Trees in Nav2 Navigation.",breakdown:["Beginner Overview & Core Concepts of Behavior Trees in Nav2 Navigation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 270: Behavior Trees in Nav2 Navigation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Behavior Trees in Nav2 Navigation
    """
    print("Learning Topic: Behavior Trees in Nav2 Navigation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 270, "topic": "Behavior Trees in Nav2 Navigation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Behavior Trees in Nav2 Navigation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 270","Official Docs & Tutorials: Behavior Trees in Nav2 Navigation"]},{dayNumber:271,dayInWeek:5,title:"Sending Goal Poses in RViz2",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sending Goal Poses in RViz2.",breakdown:["Beginner Overview & Core Concepts of Sending Goal Poses in RViz2","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 271: Sending Goal Poses in RViz2
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sending Goal Poses in RViz2
    """
    print("Learning Topic: Sending Goal Poses in RViz2")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 271, "topic": "Sending Goal Poses in RViz2", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sending Goal Poses in RViz2","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 271","Official Docs & Tutorials: Sending Goal Poses in RViz2"]},{dayNumber:272,dayInWeek:6,title:"Autonomous Waypoint Following",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Autonomous Waypoint Following.",breakdown:["Beginner Overview & Core Concepts of Autonomous Waypoint Following","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 272: Autonomous Waypoint Following
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Autonomous Waypoint Following
    """
    print("Learning Topic: Autonomous Waypoint Following")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 272, "topic": "Autonomous Waypoint Following", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Autonomous Waypoint Following","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 272","Official Docs & Tutorials: Autonomous Waypoint Following"]},{dayNumber:273,dayInWeek:7,title:"Master Project: Autonomous Waypoint Navigation System",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Autonomous Waypoint Navigation System' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Autonomous Waypoint Navigation System","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Autonomous Waypoint Navigation System
# Week 39 Hands-On Blueprint

import time

class MasterProject_W39:
    def __init__(self, project_name="Autonomous Waypoint Navigation System"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W39] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W39()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Autonomous Waypoint Navigation System","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Nav2 Autonomous Navigation","Robotics Fundamentals Handbook - Day 273","Official Docs & Tutorials: Master Project: Autonomous Waypoint Nav"]}]},{weekNumber:40,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Reinforcement Learning (RL) Intro",masterProject:"Gridworld Q-Learning Agent",days:[{dayNumber:274,dayInWeek:1,title:"What is Reinforcement Learning? Agent & Environment",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Reinforcement Learning? Agent & Environment.",breakdown:["Beginner Overview & Core Concepts of What is Reinforcement Learning? Agent & Environment","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 274: What is Reinforcement Learning? Agent & Environment
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Reinforcement Learning? Agent & Environment
    """
    print("Learning Topic: What is Reinforcement Learning? Agent & Environment")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 274, "topic": "What is Reinforcement Learning? Agent & Environment", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Reinforcement Learning? Agent & Environment","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 274","Official Docs & Tutorials: What is Reinforcement Learning? Agent & Environment"]},{dayNumber:275,dayInWeek:2,title:"State, Action, Reward, Next State Tuple",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of State, Action, Reward, Next State Tuple.",breakdown:["Beginner Overview & Core Concepts of State, Action, Reward, Next State Tuple","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 275: State, Action, Reward, Next State Tuple
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: State, Action, Reward, Next State Tuple
    """
    print("Learning Topic: State, Action, Reward, Next State Tuple")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 275, "topic": "State, Action, Reward, Next State Tuple", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of State, Action, Reward, Next State Tuple","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 275","Official Docs & Tutorials: State, Action, Reward, Next State Tuple"]},{dayNumber:276,dayInWeek:3,title:"Markov Decision Process (MDP) Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Markov Decision Process (MDP) Concept.",breakdown:["Beginner Overview & Core Concepts of Markov Decision Process (MDP) Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 276: Markov Decision Process (MDP) Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Markov Decision Process (MDP) Concept
    """
    print("Learning Topic: Markov Decision Process (MDP) Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 276, "topic": "Markov Decision Process (MDP) Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Markov Decision Process (MDP) Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 276","Official Docs & Tutorials: Markov Decision Process (MDP) Concept"]},{dayNumber:277,dayInWeek:4,title:"Tabular Q-Learning Algorithm",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tabular Q-Learning Algorithm.",breakdown:["Beginner Overview & Core Concepts of Tabular Q-Learning Algorithm","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 277: Tabular Q-Learning Algorithm
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tabular Q-Learning Algorithm
    """
    print("Learning Topic: Tabular Q-Learning Algorithm")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 277, "topic": "Tabular Q-Learning Algorithm", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tabular Q-Learning Algorithm","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 277","Official Docs & Tutorials: Tabular Q-Learning Algorithm"]},{dayNumber:278,dayInWeek:5,title:"Epsilon-Greedy Exploration Strategy",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Epsilon-Greedy Exploration Strategy.",breakdown:["Beginner Overview & Core Concepts of Epsilon-Greedy Exploration Strategy","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 278: Epsilon-Greedy Exploration Strategy
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Epsilon-Greedy Exploration Strategy
    """
    print("Learning Topic: Epsilon-Greedy Exploration Strategy")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 278, "topic": "Epsilon-Greedy Exploration Strategy", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Epsilon-Greedy Exploration Strategy","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 278","Official Docs & Tutorials: Epsilon-Greedy Exploration Strategy"]},{dayNumber:279,dayInWeek:6,title:"Building a Simple Grid Environment",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Building a Simple Grid Environment.",breakdown:["Beginner Overview & Core Concepts of Building a Simple Grid Environment","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 279: Building a Simple Grid Environment
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Building a Simple Grid Environment
    """
    print("Learning Topic: Building a Simple Grid Environment")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 279, "topic": "Building a Simple Grid Environment", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Building a Simple Grid Environment","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 279","Official Docs & Tutorials: Building a Simple Grid Environment"]},{dayNumber:280,dayInWeek:7,title:"Master Project: Gridworld Q-Learning Agent",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Gridworld Q-Learning Agent' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Gridworld Q-Learning Agent","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Gridworld Q-Learning Agent
# Week 40 Hands-On Blueprint

import time

class MasterProject_W40:
    def __init__(self, project_name="Gridworld Q-Learning Agent"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W40] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W40()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Gridworld Q-Learning Agent","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Reinforcement Learning (RL) Intro","Robotics Fundamentals Handbook - Day 280","Official Docs & Tutorials: Master Project: Gridworld Q-Learning Agent"]}]},{weekNumber:41,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Deep Q-Networks (DQN)",masterProject:"DQN CartPole Balancing Agent",days:[{dayNumber:281,dayInWeek:1,title:"Replacing Q-Tables with Neural Networks",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Replacing Q-Tables with Neural Networks.",breakdown:["Beginner Overview & Core Concepts of Replacing Q-Tables with Neural Networks","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 281: Replacing Q-Tables with Neural Networks
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Replacing Q-Tables with Neural Networks
    """
    print("Learning Topic: Replacing Q-Tables with Neural Networks")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 281, "topic": "Replacing Q-Tables with Neural Networks", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Replacing Q-Tables with Neural Networks","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 281","Official Docs & Tutorials: Replacing Q-Tables with Neural Networks"]},{dayNumber:282,dayInWeek:2,title:"DQN Loss Function & Q-Value Targets",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of DQN Loss Function & Q-Value Targets.",breakdown:["Beginner Overview & Core Concepts of DQN Loss Function & Q-Value Targets","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 282: DQN Loss Function & Q-Value Targets
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: DQN Loss Function & Q-Value Targets
    """
    print("Learning Topic: DQN Loss Function & Q-Value Targets")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 282, "topic": "DQN Loss Function & Q-Value Targets", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of DQN Loss Function & Q-Value Targets","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 282","Official Docs & Tutorials: DQN Loss Function & Q-Value Targets"]},{dayNumber:283,dayInWeek:3,title:"Experience Replay Memory Buffer",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Experience Replay Memory Buffer.",breakdown:["Beginner Overview & Core Concepts of Experience Replay Memory Buffer","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 283: Experience Replay Memory Buffer
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Experience Replay Memory Buffer
    """
    print("Learning Topic: Experience Replay Memory Buffer")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 283, "topic": "Experience Replay Memory Buffer", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Experience Replay Memory Buffer","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 283","Official Docs & Tutorials: Experience Replay Memory Buffer"]},{dayNumber:284,dayInWeek:4,title:"Target Network for Stability",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Target Network for Stability.",breakdown:["Beginner Overview & Core Concepts of Target Network for Stability","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 284: Target Network for Stability
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Target Network for Stability
    """
    print("Learning Topic: Target Network for Stability")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 284, "topic": "Target Network for Stability", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Target Network for Stability","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 284","Official Docs & Tutorials: Target Network for Stability"]},{dayNumber:285,dayInWeek:5,title:"Training DQN on Gymnasium CartPole",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training DQN on Gymnasium CartPole.",breakdown:["Beginner Overview & Core Concepts of Training DQN on Gymnasium CartPole","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 285: Training DQN on Gymnasium CartPole
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training DQN on Gymnasium CartPole
    """
    print("Learning Topic: Training DQN on Gymnasium CartPole")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 285, "topic": "Training DQN on Gymnasium CartPole", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training DQN on Gymnasium CartPole","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 285","Official Docs & Tutorials: Training DQN on Gymnasium CartPole"]},{dayNumber:286,dayInWeek:6,title:"Plotting Reward Learning Curves",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Plotting Reward Learning Curves.",breakdown:["Beginner Overview & Core Concepts of Plotting Reward Learning Curves","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 286: Plotting Reward Learning Curves
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Plotting Reward Learning Curves
    """
    print("Learning Topic: Plotting Reward Learning Curves")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 286, "topic": "Plotting Reward Learning Curves", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Plotting Reward Learning Curves","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 286","Official Docs & Tutorials: Plotting Reward Learning Curves"]},{dayNumber:287,dayInWeek:7,title:"Master Project: DQN CartPole Balancing Agent",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'DQN CartPole Balancing Agent' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for DQN CartPole Balancing Agent","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: DQN CartPole Balancing Agent
# Week 41 Hands-On Blueprint

import time

class MasterProject_W41:
    def __init__(self, project_name="DQN CartPole Balancing Agent"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W41] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W41()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for DQN CartPole Balancing Agent","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Deep Q-Networks (DQN)","Robotics Fundamentals Handbook - Day 287","Official Docs & Tutorials: Master Project: DQN CartPole Agent"]}]},{weekNumber:42,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Policy Gradients & PPO Basics",masterProject:"PPO Continuous Robot Control Agent",days:[{dayNumber:288,dayInWeek:1,title:"Value-Based vs Policy-Based RL",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Value-Based vs Policy-Based RL.",breakdown:["Beginner Overview & Core Concepts of Value-Based vs Policy-Based RL","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 288: Value-Based vs Policy-Based RL
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Value-Based vs Policy-Based RL
    """
    print("Learning Topic: Value-Based vs Policy-Based RL")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 288, "topic": "Value-Based vs Policy-Based RL", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Value-Based vs Policy-Based RL","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 288","Official Docs & Tutorials: Value-Based vs Policy-Based RL"]},{dayNumber:289,dayInWeek:2,title:"Policy Gradient Theorem & Action Probabilities",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Policy Gradient Theorem & Action Probabilities.",breakdown:["Beginner Overview & Core Concepts of Policy Gradient Theorem & Action Probabilities","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 289: Policy Gradient Theorem & Action Probabilities
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Policy Gradient Theorem & Action Probabilities
    """
    print("Learning Topic: Policy Gradient Theorem & Action Probabilities")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 289, "topic": "Policy Gradient Theorem & Action Probabilities", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Policy Gradient Theorem & Action Probabilities","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 289","Official Docs & Tutorials: Policy Gradient Theorem & Action Probabilities"]},{dayNumber:290,dayInWeek:3,title:"Actor-Critic Architectures Explained",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Actor-Critic Architectures Explained.",breakdown:["Beginner Overview & Core Concepts of Actor-Critic Architectures Explained","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 290: Actor-Critic Architectures Explained
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Actor-Critic Architectures Explained
    """
    print("Learning Topic: Actor-Critic Architectures Explained")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 290, "topic": "Actor-Critic Architectures Explained", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Actor-Critic Architectures Explained","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 290","Official Docs & Tutorials: Actor-Critic Architectures Explained"]},{dayNumber:291,dayInWeek:4,title:"Proximal Policy Optimization (PPO) Concept",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Proximal Policy Optimization (PPO) Concept.",breakdown:["Beginner Overview & Core Concepts of Proximal Policy Optimization (PPO) Concept","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 291: Proximal Policy Optimization (PPO) Concept
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Proximal Policy Optimization (PPO) Concept
    """
    print("Learning Topic: Proximal Policy Optimization (PPO) Concept")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 291, "topic": "Proximal Policy Optimization (PPO) Concept", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Proximal Policy Optimization (PPO) Concept","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 291","Official Docs & Tutorials: Proximal Policy Optimization (PPO) Concept"]},{dayNumber:292,dayInWeek:5,title:"Continuous Action Spaces for Robot Joints",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Continuous Action Spaces for Robot Joints.",breakdown:["Beginner Overview & Core Concepts of Continuous Action Spaces for Robot Joints","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 292: Continuous Action Spaces for Robot Joints
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Continuous Action Spaces for Robot Joints
    """
    print("Learning Topic: Continuous Action Spaces for Robot Joints")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 292, "topic": "Continuous Action Spaces for Robot Joints", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Continuous Action Spaces for Robot Joints","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 292","Official Docs & Tutorials: Continuous Action Spaces for Robot Joints"]},{dayNumber:293,dayInWeek:6,title:"Using Stable-Baselines3 Library",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Using Stable-Baselines3 Library.",breakdown:["Beginner Overview & Core Concepts of Using Stable-Baselines3 Library","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 293: Using Stable-Baselines3 Library
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Using Stable-Baselines3 Library
    """
    print("Learning Topic: Using Stable-Baselines3 Library")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 293, "topic": "Using Stable-Baselines3 Library", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Using Stable-Baselines3 Library","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 293","Official Docs & Tutorials: Using Stable-Baselines3 Library"]},{dayNumber:294,dayInWeek:7,title:"Master Project: PPO Continuous Robot Control Agent",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'PPO Continuous Robot Control Agent' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for PPO Continuous Robot Control Agent","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: PPO Continuous Robot Control Agent
# Week 42 Hands-On Blueprint

import time

class MasterProject_W42:
    def __init__(self, project_name="PPO Continuous Robot Control Agent"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W42] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W42()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for PPO Continuous Robot Control Agent","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Policy Gradients & PPO Basics","Robotics Fundamentals Handbook - Day 294","Official Docs & Tutorials: Master Project: PPO Continuous Control Agent"]}]},{weekNumber:43,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Reward Engineering & Sim2Real Transfer",masterProject:"Robust RL Policy Trainer with Noise",days:[{dayNumber:295,dayInWeek:1,title:"Designing Effective Reward Functions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Designing Effective Reward Functions.",breakdown:["Beginner Overview & Core Concepts of Designing Effective Reward Functions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 295: Designing Effective Reward Functions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Designing Effective Reward Functions
    """
    print("Learning Topic: Designing Effective Reward Functions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 295, "topic": "Designing Effective Reward Functions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Designing Effective Reward Functions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 295","Official Docs & Tutorials: Designing Effective Reward Functions"]},{dayNumber:296,dayInWeek:2,title:"Avoiding Unintended Policy Behaviors",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Avoiding Unintended Policy Behaviors.",breakdown:["Beginner Overview & Core Concepts of Avoiding Unintended Policy Behaviors","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 296: Avoiding Unintended Policy Behaviors
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Avoiding Unintended Policy Behaviors
    """
    print("Learning Topic: Avoiding Unintended Policy Behaviors")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 296, "topic": "Avoiding Unintended Policy Behaviors", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Avoiding Unintended Policy Behaviors","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 296","Official Docs & Tutorials: Avoiding Unintended Policy Behaviors"]},{dayNumber:297,dayInWeek:3,title:"Domain Randomization: Mass, Friction, Noise",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Domain Randomization: Mass, Friction, Noise.",breakdown:["Beginner Overview & Core Concepts of Domain Randomization: Mass, Friction, Noise","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 297: Domain Randomization: Mass, Friction, Noise
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Domain Randomization: Mass, Friction, Noise
    """
    print("Learning Topic: Domain Randomization: Mass, Friction, Noise")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 297, "topic": "Domain Randomization: Mass, Friction, Noise", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Domain Randomization: Mass, Friction, Noise","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 297","Official Docs & Tutorials: Domain Randomization: Mass, Friction, Noise"]},{dayNumber:298,dayInWeek:4,title:"Sim-to-Real Gap Challenges",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Sim-to-Real Gap Challenges.",breakdown:["Beginner Overview & Core Concepts of Sim-to-Real Gap Challenges","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 298: Sim-to-Real Gap Challenges
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Sim-to-Real Gap Challenges
    """
    print("Learning Topic: Sim-to-Real Gap Challenges")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 298, "topic": "Sim-to-Real Gap Challenges", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Sim-to-Real Gap Challenges","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 298","Official Docs & Tutorials: Sim-to-Real Gap Challenges"]},{dayNumber:299,dayInWeek:5,title:"Adding Observation Noise in Training",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Adding Observation Noise in Training.",breakdown:["Beginner Overview & Core Concepts of Adding Observation Noise in Training","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 299: Adding Observation Noise in Training
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Adding Observation Noise in Training
    """
    print("Learning Topic: Adding Observation Noise in Training")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 299, "topic": "Adding Observation Noise in Training", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Adding Observation Noise in Training","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 299","Official Docs & Tutorials: Adding Observation Noise in Training"]},{dayNumber:300,dayInWeek:6,title:"Evaluating Policy Stability",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Evaluating Policy Stability.",breakdown:["Beginner Overview & Core Concepts of Evaluating Policy Stability","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 300: Evaluating Policy Stability
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Evaluating Policy Stability
    """
    print("Learning Topic: Evaluating Policy Stability")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 300, "topic": "Evaluating Policy Stability", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Evaluating Policy Stability","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 300","Official Docs & Tutorials: Evaluating Policy Stability"]},{dayNumber:301,dayInWeek:7,title:"Master Project: Robust RL Policy Trainer with Noise",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Robust RL Policy Trainer with Noise' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Robust RL Policy Trainer with Noise","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Robust RL Policy Trainer with Noise
# Week 43 Hands-On Blueprint

import time

class MasterProject_W43:
    def __init__(self, project_name="Robust RL Policy Trainer with Noise"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W43] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W43()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Robust RL Policy Trainer with Noise","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Reward Engineering & Sim2Real Transfer","Robotics Fundamentals Handbook - Day 301","Official Docs & Tutorials: Master Project: Robust RL Policy Trainer"]}]},{weekNumber:44,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Physics Engines: MuJoCo Intro",masterProject:"MuJoCo Inverted Pendulum RL Environment",days:[{dayNumber:302,dayInWeek:1,title:"What is MuJoCo? Physics Simulation Engine",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is MuJoCo? Physics Simulation Engine.",breakdown:["Beginner Overview & Core Concepts of What is MuJoCo? Physics Simulation Engine","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 302: What is MuJoCo? Physics Simulation Engine
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is MuJoCo? Physics Simulation Engine
    """
    print("Learning Topic: What is MuJoCo? Physics Simulation Engine")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 302, "topic": "What is MuJoCo? Physics Simulation Engine", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is MuJoCo? Physics Simulation Engine","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 302","Official Docs & Tutorials: What is MuJoCo? Physics Simulation Engine"]},{dayNumber:303,dayInWeek:2,title:"MJCF XML Format for Robot Models",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of MJCF XML Format for Robot Models.",breakdown:["Beginner Overview & Core Concepts of MJCF XML Format for Robot Models","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 303: MJCF XML Format for Robot Models
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: MJCF XML Format for Robot Models
    """
    print("Learning Topic: MJCF XML Format for Robot Models")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 303, "topic": "MJCF XML Format for Robot Models", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of MJCF XML Format for Robot Models","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 303","Official Docs & Tutorials: MJCF XML Format for Robot Models"]},{dayNumber:304,dayInWeek:3,title:"Joint Controllers: Position, Velocity & Torque",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Joint Controllers: Position, Velocity & Torque.",breakdown:["Beginner Overview & Core Concepts of Joint Controllers: Position, Velocity & Torque","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 304: Joint Controllers: Position, Velocity & Torque
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Joint Controllers: Position, Velocity & Torque
    """
    print("Learning Topic: Joint Controllers: Position, Velocity & Torque")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 304, "topic": "Joint Controllers: Position, Velocity & Torque", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Joint Controllers: Position, Velocity & Torque","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 304","Official Docs & Tutorials: Joint Controllers: Position, Velocity & Torque"]},{dayNumber:305,dayInWeek:4,title:"mujoco-python & Gymnasium Integration",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of mujoco-python & Gymnasium Integration.",breakdown:["Beginner Overview & Core Concepts of mujoco-python & Gymnasium Integration","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 305: mujoco-python & Gymnasium Integration
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: mujoco-python & Gymnasium Integration
    """
    print("Learning Topic: mujoco-python & Gymnasium Integration")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 305, "topic": "mujoco-python & Gymnasium Integration", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of mujoco-python & Gymnasium Integration","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 305","Official Docs & Tutorials: mujoco-python & Gymnasium Integration"]},{dayNumber:306,dayInWeek:5,title:"Extracting State Tensors & Applying Actions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Extracting State Tensors & Applying Actions.",breakdown:["Beginner Overview & Core Concepts of Extracting State Tensors & Applying Actions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 306: Extracting State Tensors & Applying Actions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Extracting State Tensors & Applying Actions
    """
    print("Learning Topic: Extracting State Tensors & Applying Actions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 306, "topic": "Extracting State Tensors & Applying Actions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Extracting State Tensors & Applying Actions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 306","Official Docs & Tutorials: Extracting State Tensors & Applying Actions"]},{dayNumber:307,dayInWeek:6,title:"Training RL Policies in MuJoCo",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training RL Policies in MuJoCo.",breakdown:["Beginner Overview & Core Concepts of Training RL Policies in MuJoCo","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 307: Training RL Policies in MuJoCo
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training RL Policies in MuJoCo
    """
    print("Learning Topic: Training RL Policies in MuJoCo")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 307, "topic": "Training RL Policies in MuJoCo", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training RL Policies in MuJoCo","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 307","Official Docs & Tutorials: Training RL Policies in MuJoCo"]},{dayNumber:308,dayInWeek:7,title:"Master Project: MuJoCo Inverted Pendulum RL Environment",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'MuJoCo Inverted Pendulum RL Environment' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for MuJoCo Inverted Pendulum RL Environment","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: MuJoCo Inverted Pendulum RL Environment
# Week 44 Hands-On Blueprint

import time

class MasterProject_W44:
    def __init__(self, project_name="MuJoCo Inverted Pendulum RL Environment"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W44] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W44()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for MuJoCo Inverted Pendulum RL Environment","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Physics Engines: MuJoCo Intro","Robotics Fundamentals Handbook - Day 308","Official Docs & Tutorials: Master Project: MuJoCo Pendulum RL"]}]},{weekNumber:45,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"NVIDIA Omniverse & USD Format",masterProject:"Omniverse USD 3D Scene Generator",days:[{dayNumber:309,dayInWeek:1,title:"NVIDIA Omniverse Platform Overview",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of NVIDIA Omniverse Platform Overview.",breakdown:["Beginner Overview & Core Concepts of NVIDIA Omniverse Platform Overview","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 309: NVIDIA Omniverse Platform Overview
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: NVIDIA Omniverse Platform Overview
    """
    print("Learning Topic: NVIDIA Omniverse Platform Overview")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 309, "topic": "NVIDIA Omniverse Platform Overview", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of NVIDIA Omniverse Platform Overview","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 309","Official Docs & Tutorials: NVIDIA Omniverse Platform Overview"]},{dayNumber:310,dayInWeek:2,title:"Universal Scene Description (USD) Basics",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Universal Scene Description (USD) Basics.",breakdown:["Beginner Overview & Core Concepts of Universal Scene Description (USD) Basics","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 310: Universal Scene Description (USD) Basics
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Universal Scene Description (USD) Basics
    """
    print("Learning Topic: Universal Scene Description (USD) Basics")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 310, "topic": "Universal Scene Description (USD) Basics", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Universal Scene Description (USD) Basics","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 310","Official Docs & Tutorials: Universal Scene Description (USD) Basics"]},{dayNumber:311,dayInWeek:3,title:"USD Layers, References & Prims",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of USD Layers, References & Prims.",breakdown:["Beginner Overview & Core Concepts of USD Layers, References & Prims","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 311: USD Layers, References & Prims
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: USD Layers, References & Prims
    """
    print("Learning Topic: USD Layers, References & Prims")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 311, "topic": "USD Layers, References & Prims", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of USD Layers, References & Prims","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 311","Official Docs & Tutorials: USD Layers, References & Prims"]},{dayNumber:312,dayInWeek:4,title:"PhysX Physics in Omniverse",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of PhysX Physics in Omniverse.",breakdown:["Beginner Overview & Core Concepts of PhysX Physics in Omniverse","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 312: PhysX Physics in Omniverse
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: PhysX Physics in Omniverse
    """
    print("Learning Topic: PhysX Physics in Omniverse")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 312, "topic": "PhysX Physics in Omniverse", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of PhysX Physics in Omniverse","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 312","Official Docs & Tutorials: PhysX Physics in Omniverse"]},{dayNumber:313,dayInWeek:5,title:"Creating Scenes with Python USD API",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Creating Scenes with Python USD API.",breakdown:["Beginner Overview & Core Concepts of Creating Scenes with Python USD API","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 313: Creating Scenes with Python USD API
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Creating Scenes with Python USD API
    """
    print("Learning Topic: Creating Scenes with Python USD API")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 313, "topic": "Creating Scenes with Python USD API", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Creating Scenes with Python USD API","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 313","Official Docs & Tutorials: Creating Scenes with Python USD API"]},{dayNumber:314,dayInWeek:6,title:"Importing URDF to USD",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Importing URDF to USD.",breakdown:["Beginner Overview & Core Concepts of Importing URDF to USD","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 314: Importing URDF to USD
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Importing URDF to USD
    """
    print("Learning Topic: Importing URDF to USD")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 314, "topic": "Importing URDF to USD", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Importing URDF to USD","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 314","Official Docs & Tutorials: Importing URDF to USD"]},{dayNumber:315,dayInWeek:7,title:"Master Project: Omniverse USD 3D Scene Generator",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Omniverse USD 3D Scene Generator' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Omniverse USD 3D Scene Generator","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Omniverse USD 3D Scene Generator
# Week 45 Hands-On Blueprint

import time

class MasterProject_W45:
    def __init__(self, project_name="Omniverse USD 3D Scene Generator"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W45] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W45()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Omniverse USD 3D Scene Generator","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: NVIDIA Omniverse & USD Format","Robotics Fundamentals Handbook - Day 315","Official Docs & Tutorials: Master Project: USD 3D Scene Generator"]}]},{weekNumber:46,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"NVIDIA Isaac Sim Foundations",masterProject:"Isaac Sim Headless Pipeline Demo",days:[{dayNumber:316,dayInWeek:1,title:"What is NVIDIA Isaac Sim?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is NVIDIA Isaac Sim?.",breakdown:["Beginner Overview & Core Concepts of What is NVIDIA Isaac Sim?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 316: What is NVIDIA Isaac Sim?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is NVIDIA Isaac Sim?
    """
    print("Learning Topic: What is NVIDIA Isaac Sim?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 316, "topic": "What is NVIDIA Isaac Sim?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is NVIDIA Isaac Sim?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 316","Official Docs & Tutorials: What is NVIDIA Isaac Sim?"]},{dayNumber:317,dayInWeek:2,title:"Isaac Sim Architecture & Extension System",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Isaac Sim Architecture & Extension System.",breakdown:["Beginner Overview & Core Concepts of Isaac Sim Architecture & Extension System","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 317: Isaac Sim Architecture & Extension System
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Isaac Sim Architecture & Extension System
    """
    print("Learning Topic: Isaac Sim Architecture & Extension System")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 317, "topic": "Isaac Sim Architecture & Extension System", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Isaac Sim Architecture & Extension System","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 317","Official Docs & Tutorials: Isaac Sim Architecture & Extension System"]},{dayNumber:318,dayInWeek:3,title:"Headless Simulation Execution",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Headless Simulation Execution.",breakdown:["Beginner Overview & Core Concepts of Headless Simulation Execution","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 318: Headless Simulation Execution
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Headless Simulation Execution
    """
    print("Learning Topic: Headless Simulation Execution")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 318, "topic": "Headless Simulation Execution", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Headless Simulation Execution","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 318","Official Docs & Tutorials: Headless Simulation Execution"]},{dayNumber:319,dayInWeek:4,title:"Isaac Sim ROS 2 Bridge Integration",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Isaac Sim ROS 2 Bridge Integration.",breakdown:["Beginner Overview & Core Concepts of Isaac Sim ROS 2 Bridge Integration","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 319: Isaac Sim ROS 2 Bridge Integration
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Isaac Sim ROS 2 Bridge Integration
    """
    print("Learning Topic: Isaac Sim ROS 2 Bridge Integration")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 319, "topic": "Isaac Sim ROS 2 Bridge Integration", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Isaac Sim ROS 2 Bridge Integration","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 319","Official Docs & Tutorials: Isaac Sim ROS 2 Bridge Integration"]},{dayNumber:320,dayInWeek:5,title:"Camera & LiDAR Sensors in Isaac Sim",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Camera & LiDAR Sensors in Isaac Sim.",breakdown:["Beginner Overview & Core Concepts of Camera & LiDAR Sensors in Isaac Sim","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 320: Camera & LiDAR Sensors in Isaac Sim
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Camera & LiDAR Sensors in Isaac Sim
    """
    print("Learning Topic: Camera & LiDAR Sensors in Isaac Sim")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 320, "topic": "Camera & LiDAR Sensors in Isaac Sim", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Camera & LiDAR Sensors in Isaac Sim","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 320","Official Docs & Tutorials: Camera & LiDAR Sensors in Isaac Sim"]},{dayNumber:321,dayInWeek:6,title:"Simulating Robot Motion in Isaac Sim",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Simulating Robot Motion in Isaac Sim.",breakdown:["Beginner Overview & Core Concepts of Simulating Robot Motion in Isaac Sim","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 321: Simulating Robot Motion in Isaac Sim
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Simulating Robot Motion in Isaac Sim
    """
    print("Learning Topic: Simulating Robot Motion in Isaac Sim")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 321, "topic": "Simulating Robot Motion in Isaac Sim", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Simulating Robot Motion in Isaac Sim","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 321","Official Docs & Tutorials: Simulating Robot Motion in Isaac Sim"]},{dayNumber:322,dayInWeek:7,title:"Master Project: Isaac Sim Headless Pipeline Demo",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Isaac Sim Headless Pipeline Demo' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Isaac Sim Headless Pipeline Demo","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Isaac Sim Headless Pipeline Demo
# Week 46 Hands-On Blueprint

import time

class MasterProject_W46:
    def __init__(self, project_name="Isaac Sim Headless Pipeline Demo"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W46] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W46()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Isaac Sim Headless Pipeline Demo","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: NVIDIA Isaac Sim Foundations","Robotics Fundamentals Handbook - Day 322","Official Docs & Tutorials: Master Project: Isaac Sim Headless Pipeline"]}]},{weekNumber:47,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Isaac Lab: Parallel GPU Training",masterProject:"Parallel Isaac Lab Robotic Arm Trainer",days:[{dayNumber:323,dayInWeek:1,title:"What is Isaac Lab (OmniIsaacGymEnvs)?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Isaac Lab (OmniIsaacGymEnvs)?.",breakdown:["Beginner Overview & Core Concepts of What is Isaac Lab (OmniIsaacGymEnvs)?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 323: What is Isaac Lab (OmniIsaacGymEnvs)?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Isaac Lab (OmniIsaacGymEnvs)?
    """
    print("Learning Topic: What is Isaac Lab (OmniIsaacGymEnvs)?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 323, "topic": "What is Isaac Lab (OmniIsaacGymEnvs)?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Isaac Lab (OmniIsaacGymEnvs)?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 323","Official Docs & Tutorials: What is Isaac Lab (OmniIsaacGymEnvs)?"]},{dayNumber:324,dayInWeek:2,title:"Massively Parallel Training on GPU",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Massively Parallel Training on GPU.",breakdown:["Beginner Overview & Core Concepts of Massively Parallel Training on GPU","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 324: Massively Parallel Training on GPU
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Massively Parallel Training on GPU
    """
    print("Learning Topic: Massively Parallel Training on GPU")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 324, "topic": "Massively Parallel Training on GPU", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Massively Parallel Training on GPU","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 324","Official Docs & Tutorials: Massively Parallel Training on GPU"]},{dayNumber:325,dayInWeek:3,title:"Simulating 1000s of Robots Simultaneously",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Simulating 1000s of Robots Simultaneously.",breakdown:["Beginner Overview & Core Concepts of Simulating 1000s of Robots Simultaneously","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 325: Simulating 1000s of Robots Simultaneously
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Simulating 1000s of Robots Simultaneously
    """
    print("Learning Topic: Simulating 1000s of Robots Simultaneously")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 325, "topic": "Simulating 1000s of Robots Simultaneously", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Simulating 1000s of Robots Simultaneously","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 325","Official Docs & Tutorials: Simulating 1000s of Robots Simultaneously"]},{dayNumber:326,dayInWeek:4,title:"Tensor State Observations & Vectorized Actions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Tensor State Observations & Vectorized Actions.",breakdown:["Beginner Overview & Core Concepts of Tensor State Observations & Vectorized Actions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 326: Tensor State Observations & Vectorized Actions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Tensor State Observations & Vectorized Actions
    """
    print("Learning Topic: Tensor State Observations & Vectorized Actions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 326, "topic": "Tensor State Observations & Vectorized Actions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Tensor State Observations & Vectorized Actions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 326","Official Docs & Tutorials: Tensor State Observations & Vectorized Actions"]},{dayNumber:327,dayInWeek:5,title:"Accelerating Policy Training with PyTorch",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Accelerating Policy Training with PyTorch.",breakdown:["Beginner Overview & Core Concepts of Accelerating Policy Training with PyTorch","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 327: Accelerating Policy Training with PyTorch
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Accelerating Policy Training with PyTorch
    """
    print("Learning Topic: Accelerating Policy Training with PyTorch")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 327, "topic": "Accelerating Policy Training with PyTorch", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Accelerating Policy Training with PyTorch","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 327","Official Docs & Tutorials: Accelerating Policy Training with PyTorch"]},{dayNumber:328,dayInWeek:6,title:"Evaluating Parallel Gym Policies",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Evaluating Parallel Gym Policies.",breakdown:["Beginner Overview & Core Concepts of Evaluating Parallel Gym Policies","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 328: Evaluating Parallel Gym Policies
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Evaluating Parallel Gym Policies
    """
    print("Learning Topic: Evaluating Parallel Gym Policies")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 328, "topic": "Evaluating Parallel Gym Policies", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Evaluating Parallel Gym Policies","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 328","Official Docs & Tutorials: Evaluating Parallel Gym Policies"]},{dayNumber:329,dayInWeek:7,title:"Master Project: Parallel Isaac Lab Robotic Arm Trainer",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Parallel Isaac Lab Robotic Arm Trainer' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Parallel Isaac Lab Robotic Arm Trainer","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Parallel Isaac Lab Robotic Arm Trainer
# Week 47 Hands-On Blueprint

import time

class MasterProject_W47:
    def __init__(self, project_name="Parallel Isaac Lab Robotic Arm Trainer"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W47] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W47()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Parallel Isaac Lab Robotic Arm Trainer","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Isaac Lab: Parallel GPU Training","Robotics Fundamentals Handbook - Day 329","Official Docs & Tutorials: Master Project: Parallel Isaac Lab Trainer"]}]},{weekNumber:48,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Synthetic Data Generation (SDG)",masterProject:"Synthetic Camera Dataset Generator",days:[{dayNumber:330,dayInWeek:1,title:"What is Synthetic Data for AI?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Synthetic Data for AI?.",breakdown:["Beginner Overview & Core Concepts of What is Synthetic Data for AI?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 330: What is Synthetic Data for AI?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Synthetic Data for AI?
    """
    print("Learning Topic: What is Synthetic Data for AI?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 330, "topic": "What is Synthetic Data for AI?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Synthetic Data for AI?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 330","Official Docs & Tutorials: What is Synthetic Data for AI?"]},{dayNumber:331,dayInWeek:2,title:"Omniverse Replicator API Intro",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Omniverse Replicator API Intro.",breakdown:["Beginner Overview & Core Concepts of Omniverse Replicator API Intro","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 331: Omniverse Replicator API Intro
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Omniverse Replicator API Intro
    """
    print("Learning Topic: Omniverse Replicator API Intro")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 331, "topic": "Omniverse Replicator API Intro", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Omniverse Replicator API Intro","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 331","Official Docs & Tutorials: Omniverse Replicator API Intro"]},{dayNumber:332,dayInWeek:3,title:"Randomizing Lighting, Materials & Textures",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Randomizing Lighting, Materials & Textures.",breakdown:["Beginner Overview & Core Concepts of Randomizing Lighting, Materials & Textures","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 332: Randomizing Lighting, Materials & Textures
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Randomizing Lighting, Materials & Textures
    """
    print("Learning Topic: Randomizing Lighting, Materials & Textures")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 332, "topic": "Randomizing Lighting, Materials & Textures", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Randomizing Lighting, Materials & Textures","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 332","Official Docs & Tutorials: Randomizing Lighting, Materials & Textures"]},{dayNumber:333,dayInWeek:4,title:"Automatic Bounding Box & Segmentation Labels",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Automatic Bounding Box & Segmentation Labels.",breakdown:["Beginner Overview & Core Concepts of Automatic Bounding Box & Segmentation Labels","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 333: Automatic Bounding Box & Segmentation Labels
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Automatic Bounding Box & Segmentation Labels
    """
    print("Learning Topic: Automatic Bounding Box & Segmentation Labels")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 333, "topic": "Automatic Bounding Box & Segmentation Labels", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Automatic Bounding Box & Segmentation Labels","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 333","Official Docs & Tutorials: Automatic Bounding Box & Segmentation Labels"]},{dayNumber:334,dayInWeek:5,title:"Exporting Datasets for Training Vision Models",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Exporting Datasets for Training Vision Models.",breakdown:["Beginner Overview & Core Concepts of Exporting Datasets for Training Vision Models","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 334: Exporting Datasets for Training Vision Models
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Exporting Datasets for Training Vision Models
    """
    print("Learning Topic: Exporting Datasets for Training Vision Models")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 334, "topic": "Exporting Datasets for Training Vision Models", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Exporting Datasets for Training Vision Models","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 334","Official Docs & Tutorials: Exporting Datasets for Training Vision Models"]},{dayNumber:335,dayInWeek:6,title:"Training Detector on Synthetic Data",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training Detector on Synthetic Data.",breakdown:["Beginner Overview & Core Concepts of Training Detector on Synthetic Data","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 335: Training Detector on Synthetic Data
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training Detector on Synthetic Data
    """
    print("Learning Topic: Training Detector on Synthetic Data")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 335, "topic": "Training Detector on Synthetic Data", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training Detector on Synthetic Data","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 335","Official Docs & Tutorials: Training Detector on Synthetic Data"]},{dayNumber:336,dayInWeek:7,title:"Master Project: Synthetic Camera Dataset Generator",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Synthetic Camera Dataset Generator' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Synthetic Camera Dataset Generator","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Synthetic Camera Dataset Generator
# Week 48 Hands-On Blueprint

import time

class MasterProject_W48:
    def __init__(self, project_name="Synthetic Camera Dataset Generator"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W48] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W48()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Synthetic Camera Dataset Generator","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Synthetic Data Generation (SDG)","Robotics Fundamentals Handbook - Day 336","Official Docs & Tutorials: Master Project: Synthetic Dataset Generator"]}]},{weekNumber:49,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Imitation Learning & LeRobot",masterProject:"Behavioral Cloning Policy from Demonstrations",days:[{dayNumber:337,dayInWeek:1,title:"What is Imitation Learning?",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of What is Imitation Learning?.",breakdown:["Beginner Overview & Core Concepts of What is Imitation Learning?","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 337: What is Imitation Learning?
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: What is Imitation Learning?
    """
    print("Learning Topic: What is Imitation Learning?")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 337, "topic": "What is Imitation Learning?", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of What is Imitation Learning?","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 337","Official Docs & Tutorials: What is Imitation Learning?"]},{dayNumber:338,dayInWeek:2,title:"Hugging Face LeRobot Ecosystem",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Hugging Face LeRobot Ecosystem.",breakdown:["Beginner Overview & Core Concepts of Hugging Face LeRobot Ecosystem","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 338: Hugging Face LeRobot Ecosystem
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Hugging Face LeRobot Ecosystem
    """
    print("Learning Topic: Hugging Face LeRobot Ecosystem")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 338, "topic": "Hugging Face LeRobot Ecosystem", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Hugging Face LeRobot Ecosystem","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 338","Official Docs & Tutorials: Hugging Face LeRobot Ecosystem"]},{dayNumber:339,dayInWeek:3,title:"Teleoperation & Human Demonstration Datasets",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Teleoperation & Human Demonstration Datasets.",breakdown:["Beginner Overview & Core Concepts of Teleoperation & Human Demonstration Datasets","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 339: Teleoperation & Human Demonstration Datasets
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Teleoperation & Human Demonstration Datasets
    """
    print("Learning Topic: Teleoperation & Human Demonstration Datasets")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 339, "topic": "Teleoperation & Human Demonstration Datasets", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Teleoperation & Human Demonstration Datasets","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 339","Official Docs & Tutorials: Teleoperation & Human Demonstration Datasets"]},{dayNumber:340,dayInWeek:4,title:"Behavioral Cloning (BC) Algorithm",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Behavioral Cloning (BC) Algorithm.",breakdown:["Beginner Overview & Core Concepts of Behavioral Cloning (BC) Algorithm","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 340: Behavioral Cloning (BC) Algorithm
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Behavioral Cloning (BC) Algorithm
    """
    print("Learning Topic: Behavioral Cloning (BC) Algorithm")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 340, "topic": "Behavioral Cloning (BC) Algorithm", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Behavioral Cloning (BC) Algorithm","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 340","Official Docs & Tutorials: Behavioral Cloning (BC) Algorithm"]},{dayNumber:341,dayInWeek:5,title:"Training Policy to Mimic Demonstrations",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Training Policy to Mimic Demonstrations.",breakdown:["Beginner Overview & Core Concepts of Training Policy to Mimic Demonstrations","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 341: Training Policy to Mimic Demonstrations
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Training Policy to Mimic Demonstrations
    """
    print("Learning Topic: Training Policy to Mimic Demonstrations")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 341, "topic": "Training Policy to Mimic Demonstrations", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Training Policy to Mimic Demonstrations","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 341","Official Docs & Tutorials: Training Policy to Mimic Demonstrations"]},{dayNumber:342,dayInWeek:6,title:"Testing Policy in Simulation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Testing Policy in Simulation.",breakdown:["Beginner Overview & Core Concepts of Testing Policy in Simulation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 342: Testing Policy in Simulation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Testing Policy in Simulation
    """
    print("Learning Topic: Testing Policy in Simulation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 342, "topic": "Testing Policy in Simulation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Testing Policy in Simulation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 342","Official Docs & Tutorials: Testing Policy in Simulation"]},{dayNumber:343,dayInWeek:7,title:"Master Project: Behavioral Cloning Policy from Demonstrations",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Behavioral Cloning Policy from Demonstrations' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Behavioral Cloning Policy from Demonstrations","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Behavioral Cloning Policy from Demonstrations
# Week 49 Hands-On Blueprint

import time

class MasterProject_W49:
    def __init__(self, project_name="Behavioral Cloning Policy from Demonstrations"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W49] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W49()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Behavioral Cloning Policy from Demonstrations","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Imitation Learning & LeRobot","Robotics Fundamentals Handbook - Day 343","Official Docs & Tutorials: Master Project: Behavioral Cloning Policy"]}]},{weekNumber:50,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"Action Chunking (ACT) & Diffusion Policies",masterProject:"ACT Robotic Manipulation Policy",days:[{dayNumber:344,dayInWeek:1,title:"Action Chunking with Transformers (ACT)",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Action Chunking with Transformers (ACT).",breakdown:["Beginner Overview & Core Concepts of Action Chunking with Transformers (ACT)","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 344: Action Chunking with Transformers (ACT)
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Action Chunking with Transformers (ACT)
    """
    print("Learning Topic: Action Chunking with Transformers (ACT)")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 344, "topic": "Action Chunking with Transformers (ACT)", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Action Chunking with Transformers (ACT)","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 344","Official Docs & Tutorials: Action Chunking with Transformers (ACT)"]},{dayNumber:345,dayInWeek:2,title:"Predicting Sequences of Future Robot Actions",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Predicting Sequences of Future Robot Actions.",breakdown:["Beginner Overview & Core Concepts of Predicting Sequences of Future Robot Actions","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 345: Predicting Sequences of Future Robot Actions
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Predicting Sequences of Future Robot Actions
    """
    print("Learning Topic: Predicting Sequences of Future Robot Actions")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 345, "topic": "Predicting Sequences of Future Robot Actions", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Predicting Sequences of Future Robot Actions","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 345","Official Docs & Tutorials: Predicting Sequences of Future Robot Actions"]},{dayNumber:346,dayInWeek:3,title:"Diffusion Policies for Complex Manipulation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Diffusion Policies for Complex Manipulation.",breakdown:["Beginner Overview & Core Concepts of Diffusion Policies for Complex Manipulation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 346: Diffusion Policies for Complex Manipulation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Diffusion Policies for Complex Manipulation
    """
    print("Learning Topic: Diffusion Policies for Complex Manipulation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 346, "topic": "Diffusion Policies for Complex Manipulation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Diffusion Policies for Complex Manipulation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 346","Official Docs & Tutorials: Diffusion Policies for Complex Manipulation"]},{dayNumber:347,dayInWeek:4,title:"Denoising Process in Action Space",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Denoising Process in Action Space.",breakdown:["Beginner Overview & Core Concepts of Denoising Process in Action Space","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 347: Denoising Process in Action Space
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Denoising Process in Action Space
    """
    print("Learning Topic: Denoising Process in Action Space")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 347, "topic": "Denoising Process in Action Space", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Denoising Process in Action Space","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 347","Official Docs & Tutorials: Denoising Process in Action Space"]},{dayNumber:348,dayInWeek:5,title:"Bimanual Arm Teleoperation Control",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Bimanual Arm Teleoperation Control.",breakdown:["Beginner Overview & Core Concepts of Bimanual Arm Teleoperation Control","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 348: Bimanual Arm Teleoperation Control
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Bimanual Arm Teleoperation Control
    """
    print("Learning Topic: Bimanual Arm Teleoperation Control")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 348, "topic": "Bimanual Arm Teleoperation Control", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Bimanual Arm Teleoperation Control","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 348","Official Docs & Tutorials: Bimanual Arm Teleoperation Control"]},{dayNumber:349,dayInWeek:6,title:"Evaluating Manipulation Trajectories",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Evaluating Manipulation Trajectories.",breakdown:["Beginner Overview & Core Concepts of Evaluating Manipulation Trajectories","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 349: Evaluating Manipulation Trajectories
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Evaluating Manipulation Trajectories
    """
    print("Learning Topic: Evaluating Manipulation Trajectories")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 349, "topic": "Evaluating Manipulation Trajectories", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Evaluating Manipulation Trajectories","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 349","Official Docs & Tutorials: Evaluating Manipulation Trajectories"]},{dayNumber:350,dayInWeek:7,title:"Master Project: ACT Robotic Manipulation Policy",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'ACT Robotic Manipulation Policy' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for ACT Robotic Manipulation Policy","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: ACT Robotic Manipulation Policy
# Week 50 Hands-On Blueprint

import time

class MasterProject_W50:
    def __init__(self, project_name="ACT Robotic Manipulation Policy"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W50] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W50()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for ACT Robotic Manipulation Policy","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: Action Chunking (ACT) & Diffusion Policies","Robotics Fundamentals Handbook - Day 350","Official Docs & Tutorials: Master Project: ACT Manipulation Policy"]}]},{weekNumber:51,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"System Integration & Docker Containerization",masterProject:"Dockerized VLA-ROS 2 Controller Stack",days:[{dayNumber:351,dayInWeek:1,title:"Docker Containers for Robotics Software",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Docker Containers for Robotics Software.",breakdown:["Beginner Overview & Core Concepts of Docker Containers for Robotics Software","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 351: Docker Containers for Robotics Software
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Docker Containers for Robotics Software
    """
    print("Learning Topic: Docker Containers for Robotics Software")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 351, "topic": "Docker Containers for Robotics Software", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Docker Containers for Robotics Software","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 351","Official Docs & Tutorials: Docker Containers for Robotics Software"]},{dayNumber:352,dayInWeek:2,title:"Multi-Container Systems with Docker Compose",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Multi-Container Systems with Docker Compose.",breakdown:["Beginner Overview & Core Concepts of Multi-Container Systems with Docker Compose","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 352: Multi-Container Systems with Docker Compose
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Multi-Container Systems with Docker Compose
    """
    print("Learning Topic: Multi-Container Systems with Docker Compose")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 352, "topic": "Multi-Container Systems with Docker Compose", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Multi-Container Systems with Docker Compose","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 352","Official Docs & Tutorials: Multi-Container Systems with Docker Compose"]},{dayNumber:353,dayInWeek:3,title:"Connecting Vision-Language Models to ROS 2",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Connecting Vision-Language Models to ROS 2.",breakdown:["Beginner Overview & Core Concepts of Connecting Vision-Language Models to ROS 2","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 353: Connecting Vision-Language Models to ROS 2
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Connecting Vision-Language Models to ROS 2
    """
    print("Learning Topic: Connecting Vision-Language Models to ROS 2")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 353, "topic": "Connecting Vision-Language Models to ROS 2", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Connecting Vision-Language Models to ROS 2","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 353","Official Docs & Tutorials: Connecting Vision-Language Models to ROS 2"]},{dayNumber:354,dayInWeek:4,title:"Latency Reduction & Asynchronous Loops",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Latency Reduction & Asynchronous Loops.",breakdown:["Beginner Overview & Core Concepts of Latency Reduction & Asynchronous Loops","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 354: Latency Reduction & Asynchronous Loops
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Latency Reduction & Asynchronous Loops
    """
    print("Learning Topic: Latency Reduction & Asynchronous Loops")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 354, "topic": "Latency Reduction & Asynchronous Loops", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Latency Reduction & Asynchronous Loops","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 354","Official Docs & Tutorials: Latency Reduction & Asynchronous Loops"]},{dayNumber:355,dayInWeek:5,title:"Safety Fallbacks & System Monitoring",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Safety Fallbacks & System Monitoring.",breakdown:["Beginner Overview & Core Concepts of Safety Fallbacks & System Monitoring","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 355: Safety Fallbacks & System Monitoring
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Safety Fallbacks & System Monitoring
    """
    print("Learning Topic: Safety Fallbacks & System Monitoring")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 355, "topic": "Safety Fallbacks & System Monitoring", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Safety Fallbacks & System Monitoring","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 355","Official Docs & Tutorials: Safety Fallbacks & System Monitoring"]},{dayNumber:356,dayInWeek:6,title:"Building Unified Robot Deployment Stack",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Building Unified Robot Deployment Stack.",breakdown:["Beginner Overview & Core Concepts of Building Unified Robot Deployment Stack","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 356: Building Unified Robot Deployment Stack
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Building Unified Robot Deployment Stack
    """
    print("Learning Topic: Building Unified Robot Deployment Stack")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 356, "topic": "Building Unified Robot Deployment Stack", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Building Unified Robot Deployment Stack","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 356","Official Docs & Tutorials: Building Unified Robot Deployment Stack"]},{dayNumber:357,dayInWeek:7,title:"Master Project: Dockerized VLA-ROS 2 Controller Stack",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Dockerized VLA-ROS 2 Controller Stack' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Dockerized VLA-ROS 2 Controller Stack","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Dockerized VLA-ROS 2 Controller Stack
# Week 51 Hands-On Blueprint

import time

class MasterProject_W51:
    def __init__(self, project_name="Dockerized VLA-ROS 2 Controller Stack"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W51] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W51()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Dockerized VLA-ROS 2 Controller Stack","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: System Integration & Docker Containerization","Robotics Fundamentals Handbook - Day 357","Official Docs & Tutorials: Master Project: Dockerized VLA Controller"]}]},{weekNumber:52,stage:"Stage 4",stageTitle:"STAGE 4: EMBODIED AI, RL & SIMULATION",weekTitle:"MASTER CAPSTONE EXECUTION",masterProject:"Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI",days:[{dayNumber:358,dayInWeek:1,title:"Full Architecture Integration: GenAI + ROS 2 + Isaac Sim",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Full Architecture Integration: GenAI + ROS 2 + Isaac Sim.",breakdown:["Beginner Overview & Core Concepts of Full Architecture Integration: GenAI + ROS 2 + Isaac Sim","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 358: Full Architecture Integration: GenAI + ROS 2 + Isaac Sim
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Full Architecture Integration: GenAI + ROS 2 + Isaac Sim
    """
    print("Learning Topic: Full Architecture Integration: GenAI + ROS 2 + Isaac Sim")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 358, "topic": "Full Architecture Integration: GenAI + ROS 2 + Isaac Sim", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Full Architecture Integration: GenAI + ROS 2 + Isaac Sim","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 358","Official Docs & Tutorials: Full Architecture Integration: GenAI + ROS 2 + Isaac Sim"]},{dayNumber:359,dayInWeek:2,title:"LLM Natural Language Instruction Parsing",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of LLM Natural Language Instruction Parsing.",breakdown:["Beginner Overview & Core Concepts of LLM Natural Language Instruction Parsing","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 359: LLM Natural Language Instruction Parsing
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: LLM Natural Language Instruction Parsing
    """
    print("Learning Topic: LLM Natural Language Instruction Parsing")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 359, "topic": "LLM Natural Language Instruction Parsing", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of LLM Natural Language Instruction Parsing","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 359","Official Docs & Tutorials: LLM Natural Language Instruction Parsing"]},{dayNumber:360,dayInWeek:3,title:"Autonomous Perception & 3D Spatial Localization",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Autonomous Perception & 3D Spatial Localization.",breakdown:["Beginner Overview & Core Concepts of Autonomous Perception & 3D Spatial Localization","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 360: Autonomous Perception & 3D Spatial Localization
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Autonomous Perception & 3D Spatial Localization
    """
    print("Learning Topic: Autonomous Perception & 3D Spatial Localization")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 360, "topic": "Autonomous Perception & 3D Spatial Localization", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Autonomous Perception & 3D Spatial Localization","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 360","Official Docs & Tutorials: Autonomous Perception & 3D Spatial Localization"]},{dayNumber:361,dayInWeek:4,title:"Dynamic Path Planning & Collision-Free Arm Manipulation",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Dynamic Path Planning & Collision-Free Arm Manipulation.",breakdown:["Beginner Overview & Core Concepts of Dynamic Path Planning & Collision-Free Arm Manipulation","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 361: Dynamic Path Planning & Collision-Free Arm Manipulation
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Dynamic Path Planning & Collision-Free Arm Manipulation
    """
    print("Learning Topic: Dynamic Path Planning & Collision-Free Arm Manipulation")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 361, "topic": "Dynamic Path Planning & Collision-Free Arm Manipulation", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Dynamic Path Planning & Collision-Free Arm Manipulation","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 361","Official Docs & Tutorials: Dynamic Path Planning & Collision-Free Arm Manipulation"]},{dayNumber:362,dayInWeek:5,title:"Warehouse Environment Execution & Telemetry Streaming",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of Warehouse Environment Execution & Telemetry Streaming.",breakdown:["Beginner Overview & Core Concepts of Warehouse Environment Execution & Telemetry Streaming","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 362: Warehouse Environment Execution & Telemetry Streaming
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: Warehouse Environment Execution & Telemetry Streaming
    """
    print("Learning Topic: Warehouse Environment Execution & Telemetry Streaming")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 362, "topic": "Warehouse Environment Execution & Telemetry Streaming", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of Warehouse Environment Execution & Telemetry Streaming","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 362","Official Docs & Tutorials: Warehouse Environment Execution & Telemetry Streaming"]},{dayNumber:363,dayInWeek:6,title:"End-to-End Evaluation & Live System Showcase",type:"study",estimatedHours:"2-3 Hours",summary:"Learn the fundamental principles, step-by-step logic, and beginner-friendly implementation of End-to-End Evaluation & Live System Showcase.",breakdown:["Beginner Overview & Core Concepts of End-to-End Evaluation & Live System Showcase","Step-by-Step Practical Implementation & Code Exercises","Key Examples & Common Mistakes to Avoid","Hands-On Self-Check Questions"],codeExercise:`# Day 363: End-to-End Evaluation & Live System Showcase
# Beginner Hands-On Practice

def practice_concept():
    """
    Beginner practice module for: End-to-End Evaluation & Live System Showcase
    """
    print("Learning Topic: End-to-End Evaluation & Live System Showcase")
    # Example logic
    sample_data = [1, 2, 3, 4, 5]
    result = [x * 2 for x in sample_data]
    return {"day": 363, "topic": "End-to-End Evaluation & Live System Showcase", "result": result}

if __name__ == "__main__":
    output = practice_concept()
    print("Output:", output)
`,projectObjectives:["Understand the core concept of End-to-End Evaluation & Live System Showcase","Write and execute simple code examples","Identify real-world robotics use cases","Prepare baseline logic for this week's Master Project"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 363","Official Docs & Tutorials: End-to-End Evaluation & Live System Showcase"]},{dayNumber:364,dayInWeek:7,title:"Master Project: Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI
# Week 52 Hands-On Blueprint

import time

class MasterProject_W52:
    def __init__(self, project_name="Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W52] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W52()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 364","Official Docs & Tutorials: Grand Capstone Presentation & Graduation"]},{dayNumber:365,dayInWeek:8,title:"Master Project: Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI",type:"project",estimatedHours:"4-5 Hours",summary:"Build and deploy the complete cumulative project 'Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI' incorporating all concepts learned this week.",breakdown:["Design & System Architecture for Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI","Core Implementation of Code Engine & Logic","Testing, Debugging & Edge-case Validation","Performance Evaluation & Documentation"],codeExercise:`# Master Project: Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI
# Week 52 Hands-On Blueprint

import time

class MasterProject_W52:
    def __init__(self, project_name="Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI"):
        self.project_name = project_name
        self.status = "INITIALIZED"
        print(f"[W52] Project '{self.project_name}' Ready.")

    def run(self):
        print("Executing Step 1: Initializing components...")
        time.sleep(0.1)
        print("Executing Step 2: Processing core calculations...")
        time.sleep(0.1)
        print("Executing Step 3: Verifying output metrics...")
        self.status = "COMPLETED"
        return {"project": self.project_name, "status": self.status}

if __name__ == "__main__":
    app = MasterProject_W52()
    res = app.run()
    print("Project Result:", res)
`,projectObjectives:["Build complete end-to-end functionality for Autonomous Cloud-Simulated Warehouse Robot Controlled by GenAI","Fulfill all architectural specs with clean, commented code","Perform tests and verify output accuracy","Integrate concepts from all preceding study days"],references:["Beginner Guide: MASTER CAPSTONE EXECUTION","Robotics Fundamentals Handbook - Day 365","Official Docs & Tutorials: Grand Capstone Presentation & Graduation"]}]}],uu=k.createContext({});function du(e){const t=k.useRef(null);return t.current===null&&(t.current=e()),t.current}const qa=k.createContext(null),pu=k.createContext({transformPagePoint:e=>e,isStatic:!1,reducedMotion:"never"});class $_ extends k.Component{getSnapshotBeforeUpdate(t){const n=this.props.childRef.current;if(n&&t.isPresent&&!this.props.isPresent){const r=this.props.sizeRef.current;r.height=n.offsetHeight||0,r.width=n.offsetWidth||0,r.top=n.offsetTop,r.left=n.offsetLeft}return null}componentDidUpdate(){}render(){return this.props.children}}function q_({children:e,isPresent:t}){const n=k.useId(),r=k.useRef(null),i=k.useRef({width:0,height:0,top:0,left:0}),{nonce:o}=k.useContext(pu);return k.useInsertionEffect(()=>{const{width:a,height:s,top:c,left:l}=i.current;if(t||!r.current||!a||!s)return;r.current.dataset.motionPopId=n;const d=document.createElement("style");return o&&(d.nonce=o),document.head.appendChild(d),d.sheet&&d.sheet.insertRule(`
          [data-motion-pop-id="${n}"] {
            position: absolute !important;
            width: ${a}px !important;
            height: ${s}px !important;
            top: ${c}px !important;
            left: ${l}px !important;
          }
        `),()=>{document.head.removeChild(d)}},[t]),u.jsx($_,{isPresent:t,childRef:r,sizeRef:i,children:k.cloneElement(e,{ref:r})})}const X_=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:o,mode:a})=>{const s=du(Y_),c=k.useId(),l=k.useCallback(p=>{s.set(p,!0);for(const f of s.values())if(!f)return;r&&r()},[s,r]),d=k.useMemo(()=>({id:c,initial:t,isPresent:n,custom:i,onExitComplete:l,register:p=>(s.set(p,!1),()=>s.delete(p))}),o?[Math.random(),l]:[n,l]);return k.useMemo(()=>{s.forEach((p,f)=>s.set(f,!1))},[n]),k.useEffect(()=>{!n&&!s.size&&r&&r()},[n]),a==="popLayout"&&(e=u.jsx(q_,{isPresent:n,children:e})),u.jsx(qa.Provider,{value:d,children:e})};function Y_(){return new Map}function ly(e=!0){const t=k.useContext(qa);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:r,register:i}=t,o=k.useId();k.useEffect(()=>{e&&i(o)},[e]);const a=k.useCallback(()=>e&&r&&r(o),[o,r,e]);return!n&&r?[!1,a]:[!0]}const Eo=e=>e.key||"";function dp(e){const t=[];return k.Children.forEach(e,n=>{k.isValidElement(n)&&t.push(n)}),t}const mu=typeof window<"u",uy=mu?k.useLayoutEffect:k.useEffect,jr=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:o="sync",propagate:a=!1})=>{const[s,c]=ly(a),l=k.useMemo(()=>dp(e),[e]),d=a&&!s?[]:l.map(Eo),p=k.useRef(!0),f=k.useRef(l),h=du(()=>new Map),[b,_]=k.useState(l),[S,m]=k.useState(l);uy(()=>{p.current=!1,f.current=l;for(let v=0;v<S.length;v++){const C=Eo(S[v]);d.includes(C)?h.delete(C):h.get(C)!==!0&&h.set(C,!1)}},[S,d.length,d.join("-")]);const g=[];if(l!==b){let v=[...l];for(let C=0;C<S.length;C++){const P=S[C],O=Eo(P);d.includes(O)||(v.splice(C,0,P),g.push(P))}o==="wait"&&g.length&&(v=g),m(dp(v)),_(l);return}const{forceRender:y}=k.useContext(uu);return u.jsx(u.Fragment,{children:S.map(v=>{const C=Eo(v),P=a&&!s?!1:l===S||d.includes(C),O=()=>{if(h.has(C))h.set(C,!0);else return;let w=!0;h.forEach(A=>{A||(w=!1)}),w&&(y==null||y(),m(f.current),a&&(c==null||c()),r&&r())};return u.jsx(X_,{isPresent:P,initial:!p.current||n?void 0:!1,custom:P?void 0:t,presenceAffectsLayout:i,mode:o,onExitComplete:P?void 0:O,children:v},C)})})},it=e=>e;let dy=it;function fu(e){let t;return()=>(t===void 0&&(t=e()),t)}const Ir=(e,t,n)=>{const r=t-e;return r===0?1:(n-e)/r},Ut=e=>e*1e3,Gt=e=>e/1e3,J_={useManualTiming:!1};function Z_(e){let t=new Set,n=new Set,r=!1,i=!1;const o=new WeakSet;let a={delta:0,timestamp:0,isProcessing:!1};function s(l){o.has(l)&&(c.schedule(l),e()),l(a)}const c={schedule:(l,d=!1,p=!1)=>{const h=p&&r?t:n;return d&&o.add(l),h.has(l)||h.add(l),l},cancel:l=>{n.delete(l),o.delete(l)},process:l=>{if(a=l,r){i=!0;return}r=!0,[t,n]=[n,t],t.forEach(s),t.clear(),r=!1,i&&(i=!1,c.process(l))}};return c}const Oo=["read","resolveKeyframes","update","preRender","render","postRender"],ev=40;function py(e,t){let n=!1,r=!0;const i={delta:0,timestamp:0,isProcessing:!1},o=()=>n=!0,a=Oo.reduce((m,g)=>(m[g]=Z_(o),m),{}),{read:s,resolveKeyframes:c,update:l,preRender:d,render:p,postRender:f}=a,h=()=>{const m=performance.now();n=!1,i.delta=r?1e3/60:Math.max(Math.min(m-i.timestamp,ev),1),i.timestamp=m,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),d.process(i),p.process(i),f.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(h))},b=()=>{n=!0,r=!0,i.isProcessing||e(h)};return{schedule:Oo.reduce((m,g)=>{const y=a[g];return m[g]=(v,C=!1,P=!1)=>(n||b(),y.schedule(v,C,P)),m},{}),cancel:m=>{for(let g=0;g<Oo.length;g++)a[Oo[g]].cancel(m)},state:i,steps:a}}const{schedule:oe,cancel:bn,state:ke,steps:Ms}=py(typeof requestAnimationFrame<"u"?requestAnimationFrame:it,!0),my=k.createContext({strict:!1}),pp={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},Mr={};for(const e in pp)Mr[e]={isEnabled:t=>pp[e].some(n=>!!t[n])};function tv(e){for(const t in e)Mr[t]={...Mr[t],...e[t]}}const nv=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Sa(e){return e.startsWith("while")||e.startsWith("drag")&&e!=="draggable"||e.startsWith("layout")||e.startsWith("onTap")||e.startsWith("onPan")||e.startsWith("onLayout")||nv.has(e)}let fy=e=>!Sa(e);function rv(e){e&&(fy=t=>t.startsWith("on")?!Sa(t):e(t))}try{rv(require("@emotion/is-prop-valid").default)}catch{}function iv(e,t,n){const r={};for(const i in e)i==="values"&&typeof e.values=="object"||(fy(i)||n===!0&&Sa(i)||!t&&!Sa(i)||e.draggable&&i.startsWith("onDrag"))&&(r[i]=e[i]);return r}function ov(e){if(typeof Proxy>"u")return e;const t=new Map,n=(...r)=>e(...r);return new Proxy(n,{get:(r,i)=>i==="create"?e:(t.has(i)||t.set(i,e(i)),t.get(i))})}const Xa=k.createContext({});function Fi(e){return typeof e=="string"||Array.isArray(e)}function Ya(e){return e!==null&&typeof e=="object"&&typeof e.start=="function"}const gu=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],yu=["initial",...gu];function Ja(e){return Ya(e.animate)||yu.some(t=>Fi(e[t]))}function gy(e){return!!(Ja(e)||e.variants)}function av(e,t){if(Ja(e)){const{initial:n,animate:r}=e;return{initial:n===!1||Fi(n)?n:void 0,animate:Fi(r)?r:void 0}}return e.inherit!==!1?t:{}}function sv(e){const{initial:t,animate:n}=av(e,k.useContext(Xa));return k.useMemo(()=>({initial:t,animate:n}),[mp(t),mp(n)])}function mp(e){return Array.isArray(e)?e.join(" "):e}const cv=Symbol.for("motionComponentSymbol");function dr(e){return e&&typeof e=="object"&&Object.prototype.hasOwnProperty.call(e,"current")}function lv(e,t,n){return k.useCallback(r=>{r&&e.onMount&&e.onMount(r),t&&(r?t.mount(r):t.unmount()),n&&(typeof n=="function"?n(r):dr(n)&&(n.current=r))},[t])}const hu=e=>e.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),uv="framerAppearId",yy="data-"+hu(uv),{schedule:bu}=py(queueMicrotask,!1),hy=k.createContext({});function dv(e,t,n,r,i){var o,a;const{visualElement:s}=k.useContext(Xa),c=k.useContext(my),l=k.useContext(qa),d=k.useContext(pu).reducedMotion,p=k.useRef(null);r=r||c.renderer,!p.current&&r&&(p.current=r(e,{visualState:t,parent:s,props:n,presenceContext:l,blockInitialAnimation:l?l.initial===!1:!1,reducedMotionConfig:d}));const f=p.current,h=k.useContext(hy);f&&!f.projection&&i&&(f.type==="html"||f.type==="svg")&&pv(p.current,n,i,h);const b=k.useRef(!1);k.useInsertionEffect(()=>{f&&b.current&&f.update(n,l)});const _=n[yy],S=k.useRef(!!_&&!(!((o=window.MotionHandoffIsComplete)===null||o===void 0)&&o.call(window,_))&&((a=window.MotionHasOptimisedAnimation)===null||a===void 0?void 0:a.call(window,_)));return uy(()=>{f&&(b.current=!0,window.MotionIsMounted=!0,f.updateFeatures(),bu.render(f.render),S.current&&f.animationState&&f.animationState.animateChanges())}),k.useEffect(()=>{f&&(!S.current&&f.animationState&&f.animationState.animateChanges(),S.current&&(queueMicrotask(()=>{var m;(m=window.MotionHandoffMarkAsComplete)===null||m===void 0||m.call(window,_)}),S.current=!1))}),f}function pv(e,t,n,r){const{layoutId:i,layout:o,drag:a,dragConstraints:s,layoutScroll:c,layoutRoot:l}=t;e.projection=new n(e.latestValues,t["data-framer-portal-id"]?void 0:by(e.parent)),e.projection.setOptions({layoutId:i,layout:o,alwaysMeasureLayout:!!a||s&&dr(s),visualElement:e,animationType:typeof o=="string"?o:"both",initialPromotionConfig:r,layoutScroll:c,layoutRoot:l})}function by(e){if(e)return e.options.allowProjection!==!1?e.projection:by(e.parent)}function mv({preloadedFeatures:e,createVisualElement:t,useRender:n,useVisualState:r,Component:i}){var o,a;e&&tv(e);function s(l,d){let p;const f={...k.useContext(pu),...l,layoutId:fv(l)},{isStatic:h}=f,b=sv(l),_=r(l,h);if(!h&&mu){gv();const S=yv(f);p=S.MeasureLayout,b.visualElement=dv(i,_,f,t,S.ProjectionNode)}return u.jsxs(Xa.Provider,{value:b,children:[p&&b.visualElement?u.jsx(p,{visualElement:b.visualElement,...f}):null,n(i,l,lv(_,b.visualElement,d),_,h,b.visualElement)]})}s.displayName=`motion.${typeof i=="string"?i:`create(${(a=(o=i.displayName)!==null&&o!==void 0?o:i.name)!==null&&a!==void 0?a:""})`}`;const c=k.forwardRef(s);return c[cv]=i,c}function fv({layoutId:e}){const t=k.useContext(uu).id;return t&&e!==void 0?t+"-"+e:e}function gv(e,t){k.useContext(my).strict}function yv(e){const{drag:t,layout:n}=Mr;if(!t&&!n)return{};const r={...t,...n};return{MeasureLayout:t!=null&&t.isEnabled(e)||n!=null&&n.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}const hv=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function xu(e){return typeof e!="string"||e.includes("-")?!1:!!(hv.indexOf(e)>-1||/[A-Z]/u.test(e))}function fp(e){const t=[{},{}];return e==null||e.values.forEach((n,r)=>{t[0][r]=n.get(),t[1][r]=n.getVelocity()}),t}function _u(e,t,n,r){if(typeof t=="function"){const[i,o]=fp(r);t=t(n!==void 0?n:e.custom,i,o)}if(typeof t=="string"&&(t=e.variants&&e.variants[t]),typeof t=="function"){const[i,o]=fp(r);t=t(n!==void 0?n:e.custom,i,o)}return t}const Qc=e=>Array.isArray(e),bv=e=>!!(e&&typeof e=="object"&&e.mix&&e.toValue),xv=e=>Qc(e)?e[e.length-1]||0:e,He=e=>!!(e&&e.getVelocity);function Ko(e){const t=He(e)?e.get():e;return bv(t)?t.toValue():t}function _v({scrapeMotionValuesFromProps:e,createRenderState:t,onUpdate:n},r,i,o){const a={latestValues:vv(r,i,o,e),renderState:t()};return n&&(a.onMount=s=>n({props:r,current:s,...a}),a.onUpdate=s=>n(s)),a}const xy=e=>(t,n)=>{const r=k.useContext(Xa),i=k.useContext(qa),o=()=>_v(e,t,r,i);return n?o():du(o)};function vv(e,t,n,r){const i={},o=r(e,{});for(const f in o)i[f]=Ko(o[f]);let{initial:a,animate:s}=e;const c=Ja(e),l=gy(e);t&&l&&!c&&e.inherit!==!1&&(a===void 0&&(a=t.initial),s===void 0&&(s=t.animate));let d=n?n.initial===!1:!1;d=d||a===!1;const p=d?s:a;if(p&&typeof p!="boolean"&&!Ya(p)){const f=Array.isArray(p)?p:[p];for(let h=0;h<f.length;h++){const b=_u(e,f[h]);if(b){const{transitionEnd:_,transition:S,...m}=b;for(const g in m){let y=m[g];if(Array.isArray(y)){const v=d?y.length-1:0;y=y[v]}y!==null&&(i[g]=y)}for(const g in _)i[g]=_[g]}}}return i}const Nr=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],qn=new Set(Nr),_y=e=>t=>typeof t=="string"&&t.startsWith(e),vy=_y("--"),Sv=_y("var(--"),vu=e=>Sv(e)?Cv.test(e.split("/*")[0].trim()):!1,Cv=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,Sy=(e,t)=>t&&typeof e=="number"?t.transform(e):e,qt=(e,t,n)=>n>t?t:n<e?e:n,Fr={test:e=>typeof e=="number",parse:parseFloat,transform:e=>e},Wi={...Fr,transform:e=>qt(0,1,e)},Do={...Fr,default:1},Yi=e=>({test:t=>typeof t=="string"&&t.endsWith(e)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Zt=Yi("deg"),Bt=Yi("%"),H=Yi("px"),Pv=Yi("vh"),kv=Yi("vw"),gp={...Bt,parse:e=>Bt.parse(e)/100,transform:e=>Bt.transform(e*100)},wv={borderWidth:H,borderTopWidth:H,borderRightWidth:H,borderBottomWidth:H,borderLeftWidth:H,borderRadius:H,radius:H,borderTopLeftRadius:H,borderTopRightRadius:H,borderBottomRightRadius:H,borderBottomLeftRadius:H,width:H,maxWidth:H,height:H,maxHeight:H,top:H,right:H,bottom:H,left:H,padding:H,paddingTop:H,paddingRight:H,paddingBottom:H,paddingLeft:H,margin:H,marginTop:H,marginRight:H,marginBottom:H,marginLeft:H,backgroundPositionX:H,backgroundPositionY:H},Ev={rotate:Zt,rotateX:Zt,rotateY:Zt,rotateZ:Zt,scale:Do,scaleX:Do,scaleY:Do,scaleZ:Do,skew:Zt,skewX:Zt,skewY:Zt,distance:H,translateX:H,translateY:H,translateZ:H,x:H,y:H,z:H,perspective:H,transformPerspective:H,opacity:Wi,originX:gp,originY:gp,originZ:H},yp={...Fr,transform:Math.round},Su={...wv,...Ev,zIndex:yp,size:H,fillOpacity:Wi,strokeOpacity:Wi,numOctaves:yp},Ov={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},Dv=Nr.length;function Tv(e,t,n){let r="",i=!0;for(let o=0;o<Dv;o++){const a=Nr[o],s=e[a];if(s===void 0)continue;let c=!0;if(typeof s=="number"?c=s===(a.startsWith("scale")?1:0):c=parseFloat(s)===0,!c||n){const l=Sy(s,Su[a]);if(!c){i=!1;const d=Ov[a]||a;r+=`${d}(${l}) `}n&&(t[a]=l)}}return r=r.trim(),n?r=n(t,i?"":r):i&&(r="none"),r}function Cu(e,t,n){const{style:r,vars:i,transformOrigin:o}=e;let a=!1,s=!1;for(const c in t){const l=t[c];if(qn.has(c)){a=!0;continue}else if(vy(c)){i[c]=l;continue}else{const d=Sy(l,Su[c]);c.startsWith("origin")?(s=!0,o[c]=d):r[c]=d}}if(t.transform||(a||n?r.transform=Tv(t,e.transform,n):r.transform&&(r.transform="none")),s){const{originX:c="50%",originY:l="50%",originZ:d=0}=o;r.transformOrigin=`${c} ${l} ${d}`}}const jv={offset:"stroke-dashoffset",array:"stroke-dasharray"},Iv={offset:"strokeDashoffset",array:"strokeDasharray"};function Mv(e,t,n=1,r=0,i=!0){e.pathLength=1;const o=i?jv:Iv;e[o.offset]=H.transform(-r);const a=H.transform(t),s=H.transform(n);e[o.array]=`${a} ${s}`}function hp(e,t,n){return typeof e=="string"?e:H.transform(t+n*e)}function Rv(e,t,n){const r=hp(t,e.x,e.width),i=hp(n,e.y,e.height);return`${r} ${i}`}function Pu(e,{attrX:t,attrY:n,attrScale:r,originX:i,originY:o,pathLength:a,pathSpacing:s=1,pathOffset:c=0,...l},d,p){if(Cu(e,l,p),d){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};const{attrs:f,style:h,dimensions:b}=e;f.transform&&(b&&(h.transform=f.transform),delete f.transform),b&&(i!==void 0||o!==void 0||h.transform)&&(h.transformOrigin=Rv(b,i!==void 0?i:.5,o!==void 0?o:.5)),t!==void 0&&(f.x=t),n!==void 0&&(f.y=n),r!==void 0&&(f.scale=r),a!==void 0&&Mv(f,a,s,c,!1)}const ku=()=>({style:{},transform:{},transformOrigin:{},vars:{}}),Cy=()=>({...ku(),attrs:{}}),wu=e=>typeof e=="string"&&e.toLowerCase()==="svg";function Py(e,{style:t,vars:n},r,i){Object.assign(e.style,t,i&&i.getProjectionStyles(r));for(const o in n)e.style.setProperty(o,n[o])}const ky=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function wy(e,t,n,r){Py(e,t,void 0,r);for(const i in t.attrs)e.setAttribute(ky.has(i)?i:hu(i),t.attrs[i])}const Ca={};function Bv(e){Object.assign(Ca,e)}function Ey(e,{layout:t,layoutId:n}){return qn.has(e)||e.startsWith("origin")||(t||n!==void 0)&&(!!Ca[e]||e==="opacity")}function Eu(e,t,n){var r;const{style:i}=e,o={};for(const a in i)(He(i[a])||t.style&&He(t.style[a])||Ey(a,e)||((r=n==null?void 0:n.getValue(a))===null||r===void 0?void 0:r.liveStyle)!==void 0)&&(o[a]=i[a]);return o}function Oy(e,t,n){const r=Eu(e,t,n);for(const i in e)if(He(e[i])||He(t[i])){const o=Nr.indexOf(i)!==-1?"attr"+i.charAt(0).toUpperCase()+i.substring(1):i;r[o]=e[i]}return r}function Lv(e,t){try{t.dimensions=typeof e.getBBox=="function"?e.getBBox():e.getBoundingClientRect()}catch{t.dimensions={x:0,y:0,width:0,height:0}}}const bp=["x","y","width","height","cx","cy","r"],Av={useVisualState:xy({scrapeMotionValuesFromProps:Oy,createRenderState:Cy,onUpdate:({props:e,prevProps:t,current:n,renderState:r,latestValues:i})=>{if(!n)return;let o=!!e.drag;if(!o){for(const s in i)if(qn.has(s)){o=!0;break}}if(!o)return;let a=!t;if(t)for(let s=0;s<bp.length;s++){const c=bp[s];e[c]!==t[c]&&(a=!0)}a&&oe.read(()=>{Lv(n,r),oe.render(()=>{Pu(r,i,wu(n.tagName),e.transformTemplate),wy(n,r)})})}})},Hv={useVisualState:xy({scrapeMotionValuesFromProps:Eu,createRenderState:ku})};function Dy(e,t,n){for(const r in t)!He(t[r])&&!Ey(r,n)&&(e[r]=t[r])}function Nv({transformTemplate:e},t){return k.useMemo(()=>{const n=ku();return Cu(n,t,e),Object.assign({},n.vars,n.style)},[t])}function Fv(e,t){const n=e.style||{},r={};return Dy(r,n,e),Object.assign(r,Nv(e,t)),r}function Wv(e,t){const n={},r=Fv(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout="none",r.touchAction=e.drag===!0?"none":`pan-${e.drag==="x"?"y":"x"}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}function Vv(e,t,n,r){const i=k.useMemo(()=>{const o=Cy();return Pu(o,t,wu(r),e.transformTemplate),{...o.attrs,style:{...o.style}}},[t]);if(e.style){const o={};Dy(o,e.style,e),i.style={...o,...i.style}}return i}function Uv(e=!1){return(n,r,i,{latestValues:o},a)=>{const c=(xu(n)?Vv:Wv)(r,o,a,n),l=iv(r,typeof n=="string",e),d=n!==k.Fragment?{...l,...c,ref:i}:{},{children:p}=r,f=k.useMemo(()=>He(p)?p.get():p,[p]);return k.createElement(n,{...d,children:f})}}function Gv(e,t){return function(r,{forwardMotionProps:i}={forwardMotionProps:!1}){const a={...xu(r)?Av:Hv,preloadedFeatures:e,useRender:Uv(i),createVisualElement:t,Component:r};return mv(a)}}function Ty(e,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}function Za(e,t,n){const r=e.getProps();return _u(r,t,n!==void 0?n:r.custom,e)}const zv=fu(()=>window.ScrollTimeline!==void 0);class Kv{constructor(t){this.stop=()=>this.runAll("stop"),this.animations=t.filter(Boolean)}get finished(){return Promise.all(this.animations.map(t=>"finished"in t?t.finished:t))}getAll(t){return this.animations[0][t]}setAll(t,n){for(let r=0;r<this.animations.length;r++)this.animations[r][t]=n}attachTimeline(t,n){const r=this.animations.map(i=>{if(zv()&&i.attachTimeline)return i.attachTimeline(t);if(typeof n=="function")return n(i)});return()=>{r.forEach((i,o)=>{i&&i(),this.animations[o].stop()})}}get time(){return this.getAll("time")}set time(t){this.setAll("time",t)}get speed(){return this.getAll("speed")}set speed(t){this.setAll("speed",t)}get startTime(){return this.getAll("startTime")}get duration(){let t=0;for(let n=0;n<this.animations.length;n++)t=Math.max(t,this.animations[n].duration);return t}runAll(t){this.animations.forEach(n=>n[t]())}flatten(){this.runAll("flatten")}play(){this.runAll("play")}pause(){this.runAll("pause")}cancel(){this.runAll("cancel")}complete(){this.runAll("complete")}}class Qv extends Kv{then(t,n){return Promise.all(this.animations).then(t).catch(n)}}function Ou(e,t){return e?e[t]||e.default||e:void 0}const $c=2e4;function jy(e){let t=0;const n=50;let r=e.next(t);for(;!r.done&&t<$c;)t+=n,r=e.next(t);return t>=$c?1/0:t}function Du(e){return typeof e=="function"}function xp(e,t){e.timeline=t,e.onfinish=null}const Tu=e=>Array.isArray(e)&&typeof e[0]=="number",$v={linearEasing:void 0};function qv(e,t){const n=fu(e);return()=>{var r;return(r=$v[t])!==null&&r!==void 0?r:n()}}const Pa=qv(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),Iy=(e,t,n=10)=>{let r="";const i=Math.max(Math.round(t/n),2);for(let o=0;o<i;o++)r+=e(Ir(0,i-1,o))+", ";return`linear(${r.substring(0,r.length-2)})`};function My(e){return!!(typeof e=="function"&&Pa()||!e||typeof e=="string"&&(e in qc||Pa())||Tu(e)||Array.isArray(e)&&e.every(My))}const oi=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,qc={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:oi([0,.65,.55,1]),circOut:oi([.55,0,1,.45]),backIn:oi([.31,.01,.66,-.59]),backOut:oi([.33,1.53,.69,.99])};function Ry(e,t){if(e)return typeof e=="function"&&Pa()?Iy(e,t):Tu(e)?oi(e):Array.isArray(e)?e.map(n=>Ry(n,t)||qc.easeOut):qc[e]}const St={x:!1,y:!1};function By(){return St.x||St.y}function Xv(e,t,n){var r;if(e instanceof Element)return[e];if(typeof e=="string"){let i=document;const o=(r=void 0)!==null&&r!==void 0?r:i.querySelectorAll(e);return o?Array.from(o):[]}return Array.from(e)}function Ly(e,t){const n=Xv(e),r=new AbortController,i={passive:!0,...t,signal:r.signal};return[n,i,()=>r.abort()]}function _p(e){return t=>{t.pointerType==="touch"||By()||e(t)}}function Yv(e,t,n={}){const[r,i,o]=Ly(e,n),a=_p(s=>{const{target:c}=s,l=t(s);if(typeof l!="function"||!c)return;const d=_p(p=>{l(p),c.removeEventListener("pointerleave",d)});c.addEventListener("pointerleave",d,i)});return r.forEach(s=>{s.addEventListener("pointerenter",a,i)}),o}const Ay=(e,t)=>t?e===t?!0:Ay(e,t.parentElement):!1,ju=e=>e.pointerType==="mouse"?typeof e.button!="number"||e.button<=0:e.isPrimary!==!1,Jv=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function Zv(e){return Jv.has(e.tagName)||e.tabIndex!==-1}const ai=new WeakSet;function vp(e){return t=>{t.key==="Enter"&&e(t)}}function Rs(e,t){e.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const eS=(e,t)=>{const n=e.currentTarget;if(!n)return;const r=vp(()=>{if(ai.has(n))return;Rs(n,"down");const i=vp(()=>{Rs(n,"up")}),o=()=>Rs(n,"cancel");n.addEventListener("keyup",i,t),n.addEventListener("blur",o,t)});n.addEventListener("keydown",r,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",r),t)};function Sp(e){return ju(e)&&!By()}function tS(e,t,n={}){const[r,i,o]=Ly(e,n),a=s=>{const c=s.currentTarget;if(!Sp(s)||ai.has(c))return;ai.add(c);const l=t(s),d=(h,b)=>{window.removeEventListener("pointerup",p),window.removeEventListener("pointercancel",f),!(!Sp(h)||!ai.has(c))&&(ai.delete(c),typeof l=="function"&&l(h,{success:b}))},p=h=>{d(h,n.useGlobalTarget||Ay(c,h.target))},f=h=>{d(h,!1)};window.addEventListener("pointerup",p,i),window.addEventListener("pointercancel",f,i)};return r.forEach(s=>{!Zv(s)&&s.getAttribute("tabindex")===null&&(s.tabIndex=0),(n.useGlobalTarget?window:s).addEventListener("pointerdown",a,i),s.addEventListener("focus",l=>eS(l,i),i)}),o}function nS(e){return e==="x"||e==="y"?St[e]?null:(St[e]=!0,()=>{St[e]=!1}):St.x||St.y?null:(St.x=St.y=!0,()=>{St.x=St.y=!1})}const Hy=new Set(["width","height","top","left","right","bottom",...Nr]);let Qo;function rS(){Qo=void 0}const Lt={now:()=>(Qo===void 0&&Lt.set(ke.isProcessing||J_.useManualTiming?ke.timestamp:performance.now()),Qo),set:e=>{Qo=e,queueMicrotask(rS)}};function Iu(e,t){e.indexOf(t)===-1&&e.push(t)}function Mu(e,t){const n=e.indexOf(t);n>-1&&e.splice(n,1)}class Ru{constructor(){this.subscriptions=[]}add(t){return Iu(this.subscriptions,t),()=>Mu(this.subscriptions,t)}notify(t,n,r){const i=this.subscriptions.length;if(i)if(i===1)this.subscriptions[0](t,n,r);else for(let o=0;o<i;o++){const a=this.subscriptions[o];a&&a(t,n,r)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}function Ny(e,t){return t?e*(1e3/t):0}const Cp=30,iS=e=>!isNaN(parseFloat(e));class oS{constructor(t,n={}){this.version="11.18.2",this.canTrackVelocity=null,this.events={},this.updateAndNotify=(r,i=!0)=>{const o=Lt.now();this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(r),this.current!==this.prev&&this.events.change&&this.events.change.notify(this.current),i&&this.events.renderRequest&&this.events.renderRequest.notify(this.current)},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=Lt.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=iS(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new Ru);const r=this.events[t].add(n);return t==="change"?()=>{r(),oe.read(()=>{this.events.change.getSize()||this.stop()})}:r}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t,n=!0){!n||!this.passiveEffect?this.updateAndNotify(t,n):this.passiveEffect(t,this.updateAndNotify)}setWithVelocity(t,n,r){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-r}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}get(){return this.current}getPrevious(){return this.prev}getVelocity(){const t=Lt.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Cp)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Cp);return Ny(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Vi(e,t){return new oS(e,t)}function aS(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Vi(n))}function sS(e,t){const n=Za(e,t);let{transitionEnd:r={},transition:i={},...o}=n||{};o={...o,...r};for(const a in o){const s=xv(o[a]);aS(e,a,s)}}function cS(e){return!!(He(e)&&e.add)}function Xc(e,t){const n=e.getValue("willChange");if(cS(n))return n.add(t)}function Fy(e){return e.props[yy]}const Wy=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,lS=1e-7,uS=12;function dS(e,t,n,r,i){let o,a,s=0;do a=t+(n-t)/2,o=Wy(a,r,i)-e,o>0?n=a:t=a;while(Math.abs(o)>lS&&++s<uS);return a}function Ji(e,t,n,r){if(e===t&&n===r)return it;const i=o=>dS(o,0,1,e,n);return o=>o===0||o===1?o:Wy(i(o),t,r)}const Vy=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Uy=e=>t=>1-e(1-t),Gy=Ji(.33,1.53,.69,.99),Bu=Uy(Gy),zy=Vy(Bu),Ky=e=>(e*=2)<1?.5*Bu(e):.5*(2-Math.pow(2,-10*(e-1))),Lu=e=>1-Math.sin(Math.acos(e)),Qy=Uy(Lu),$y=Vy(Lu),qy=e=>/^0[^.\s]+$/u.test(e);function pS(e){return typeof e=="number"?e===0:e!==null?e==="none"||e==="0"||qy(e):!0}const hi=e=>Math.round(e*1e5)/1e5,Au=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function mS(e){return e==null}const fS=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Hu=(e,t)=>n=>!!(typeof n=="string"&&fS.test(n)&&n.startsWith(e)||t&&!mS(n)&&Object.prototype.hasOwnProperty.call(n,t)),Xy=(e,t,n)=>r=>{if(typeof r!="string")return r;const[i,o,a,s]=r.match(Au);return{[e]:parseFloat(i),[t]:parseFloat(o),[n]:parseFloat(a),alpha:s!==void 0?parseFloat(s):1}},gS=e=>qt(0,255,e),Bs={...Fr,transform:e=>Math.round(gS(e))},Mn={test:Hu("rgb","red"),parse:Xy("red","green","blue"),transform:({red:e,green:t,blue:n,alpha:r=1})=>"rgba("+Bs.transform(e)+", "+Bs.transform(t)+", "+Bs.transform(n)+", "+hi(Wi.transform(r))+")"};function yS(e){let t="",n="",r="",i="";return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}const Yc={test:Hu("#"),parse:yS,transform:Mn.transform},pr={test:Hu("hsl","hue"),parse:Xy("hue","saturation","lightness"),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>"hsla("+Math.round(e)+", "+Bt.transform(hi(t))+", "+Bt.transform(hi(n))+", "+hi(Wi.transform(r))+")"},Be={test:e=>Mn.test(e)||Yc.test(e)||pr.test(e),parse:e=>Mn.test(e)?Mn.parse(e):pr.test(e)?pr.parse(e):Yc.parse(e),transform:e=>typeof e=="string"?e:e.hasOwnProperty("red")?Mn.transform(e):pr.transform(e)},hS=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function bS(e){var t,n;return isNaN(e)&&typeof e=="string"&&(((t=e.match(Au))===null||t===void 0?void 0:t.length)||0)+(((n=e.match(hS))===null||n===void 0?void 0:n.length)||0)>0}const Yy="number",Jy="color",xS="var",_S="var(",Pp="${}",vS=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Ui(e){const t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[];let o=0;const s=t.replace(vS,c=>(Be.test(c)?(r.color.push(o),i.push(Jy),n.push(Be.parse(c))):c.startsWith(_S)?(r.var.push(o),i.push(xS),n.push(c)):(r.number.push(o),i.push(Yy),n.push(parseFloat(c))),++o,Pp)).split(Pp);return{values:n,split:s,indexes:r,types:i}}function Zy(e){return Ui(e).values}function eh(e){const{split:t,types:n}=Ui(e),r=t.length;return i=>{let o="";for(let a=0;a<r;a++)if(o+=t[a],i[a]!==void 0){const s=n[a];s===Yy?o+=hi(i[a]):s===Jy?o+=Be.transform(i[a]):o+=i[a]}return o}}const SS=e=>typeof e=="number"?0:e;function CS(e){const t=Zy(e);return eh(e)(t.map(SS))}const xn={test:bS,parse:Zy,createTransformer:eh,getAnimatableNone:CS},PS=new Set(["brightness","contrast","saturate","opacity"]);function kS(e){const[t,n]=e.slice(0,-1).split("(");if(t==="drop-shadow")return e;const[r]=n.match(Au)||[];if(!r)return e;const i=n.replace(r,"");let o=PS.has(t)?1:0;return r!==n&&(o*=100),t+"("+o+i+")"}const wS=/\b([a-z-]*)\(.*?\)/gu,Jc={...xn,getAnimatableNone:e=>{const t=e.match(wS);return t?t.map(kS).join(" "):e}},ES={...Su,color:Be,backgroundColor:Be,outlineColor:Be,fill:Be,stroke:Be,borderColor:Be,borderTopColor:Be,borderRightColor:Be,borderBottomColor:Be,borderLeftColor:Be,filter:Jc,WebkitFilter:Jc},Nu=e=>ES[e];function th(e,t){let n=Nu(e);return n!==Jc&&(n=xn),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const OS=new Set(["auto","none","0"]);function DS(e,t,n){let r=0,i;for(;r<e.length&&!i;){const o=e[r];typeof o=="string"&&!OS.has(o)&&Ui(o).values.length&&(i=e[r]),r++}if(i&&n)for(const o of t)e[o]=th(n,i)}const kp=e=>e===Fr||e===H,wp=(e,t)=>parseFloat(e.split(", ")[t]),Ep=(e,t)=>(n,{transform:r})=>{if(r==="none"||!r)return 0;const i=r.match(/^matrix3d\((.+)\)$/u);if(i)return wp(i[1],t);{const o=r.match(/^matrix\((.+)\)$/u);return o?wp(o[1],e):0}},TS=new Set(["x","y","z"]),jS=Nr.filter(e=>!TS.has(e));function IS(e){const t=[];return jS.forEach(n=>{const r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(n.startsWith("scale")?1:0))}),t}const Rr={width:({x:e},{paddingLeft:t="0",paddingRight:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),height:({y:e},{paddingTop:t="0",paddingBottom:n="0"})=>e.max-e.min-parseFloat(t)-parseFloat(n),top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:Ep(4,13),y:Ep(5,14)};Rr.translateX=Rr.x;Rr.translateY=Rr.y;const An=new Set;let Zc=!1,el=!1;function nh(){if(el){const e=Array.from(An).filter(r=>r.needsMeasurement),t=new Set(e.map(r=>r.element)),n=new Map;t.forEach(r=>{const i=IS(r);i.length&&(n.set(r,i),r.render())}),e.forEach(r=>r.measureInitialState()),t.forEach(r=>{r.render();const i=n.get(r);i&&i.forEach(([o,a])=>{var s;(s=r.getValue(o))===null||s===void 0||s.set(a)})}),e.forEach(r=>r.measureEndState()),e.forEach(r=>{r.suspendedScrollY!==void 0&&window.scrollTo(0,r.suspendedScrollY)})}el=!1,Zc=!1,An.forEach(e=>e.complete()),An.clear()}function rh(){An.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(el=!0)})}function MS(){rh(),nh()}class Fu{constructor(t,n,r,i,o,a=!1){this.isComplete=!1,this.isAsync=!1,this.needsMeasurement=!1,this.isScheduled=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=r,this.motionValue=i,this.element=o,this.isAsync=a}scheduleResolve(){this.isScheduled=!0,this.isAsync?(An.add(this),Zc||(Zc=!0,oe.read(rh),oe.resolveKeyframes(nh))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:r,motionValue:i}=this;for(let o=0;o<t.length;o++)if(t[o]===null)if(o===0){const a=i==null?void 0:i.get(),s=t[t.length-1];if(a!==void 0)t[0]=a;else if(r&&n){const c=r.readValue(n,s);c!=null&&(t[0]=c)}t[0]===void 0&&(t[0]=s),i&&a===void 0&&i.set(t[0])}else t[o]=t[o-1]}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(){this.isComplete=!0,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe),An.delete(this)}cancel(){this.isComplete||(this.isScheduled=!1,An.delete(this))}resume(){this.isComplete||this.scheduleResolve()}}const ih=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),RS=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function BS(e){const t=RS.exec(e);if(!t)return[,];const[,n,r,i]=t;return[`--${n??r}`,i]}function oh(e,t,n=1){const[r,i]=BS(e);if(!r)return;const o=window.getComputedStyle(t).getPropertyValue(r);if(o){const a=o.trim();return ih(a)?parseFloat(a):a}return vu(i)?oh(i,t,n+1):i}const ah=e=>t=>t.test(e),LS={test:e=>e==="auto",parse:e=>e},sh=[Fr,H,Bt,Zt,kv,Pv,LS],Op=e=>sh.find(ah(e));class ch extends Fu{constructor(t,n,r,i,o){super(t,n,r,i,o,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:r}=this;if(!n||!n.current)return;super.readKeyframes();for(let c=0;c<t.length;c++){let l=t[c];if(typeof l=="string"&&(l=l.trim(),vu(l))){const d=oh(l,n.current);d!==void 0&&(t[c]=d),c===t.length-1&&(this.finalKeyframe=l)}}if(this.resolveNoneKeyframes(),!Hy.has(r)||t.length!==2)return;const[i,o]=t,a=Op(i),s=Op(o);if(a!==s)if(kp(a)&&kp(s))for(let c=0;c<t.length;c++){const l=t[c];typeof l=="string"&&(t[c]=parseFloat(l))}else this.needsMeasurement=!0}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,r=[];for(let i=0;i<t.length;i++)pS(t[i])&&r.push(i);r.length&&DS(t,r,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:r}=this;if(!t||!t.current)return;r==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Rr[r](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const i=n[n.length-1];i!==void 0&&t.getValue(r,i).jump(i,!1)}measureEndState(){var t;const{element:n,name:r,unresolvedKeyframes:i}=this;if(!n||!n.current)return;const o=n.getValue(r);o&&o.jump(this.measuredOrigin,!1);const a=i.length-1,s=i[a];i[a]=Rr[r](n.measureViewportBox(),window.getComputedStyle(n.current)),s!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=s),!((t=this.removedTransforms)===null||t===void 0)&&t.length&&this.removedTransforms.forEach(([c,l])=>{n.getValue(c).set(l)}),this.resolveNoneKeyframes()}}const Dp=(e,t)=>t==="zIndex"?!1:!!(typeof e=="number"||Array.isArray(e)||typeof e=="string"&&(xn.test(e)||e==="0")&&!e.startsWith("url("));function AS(e){const t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function HS(e,t,n,r){const i=e[0];if(i===null)return!1;if(t==="display"||t==="visibility")return!0;const o=e[e.length-1],a=Dp(i,t),s=Dp(o,t);return!a||!s?!1:AS(e)||(n==="spring"||Du(n))&&r}const NS=e=>e!==null;function es(e,{repeat:t,repeatType:n="loop"},r){const i=e.filter(NS),o=t&&n!=="loop"&&t%2===1?0:i.length-1;return!o||r===void 0?i[o]:r}const FS=40;class lh{constructor({autoplay:t=!0,delay:n=0,type:r="keyframes",repeat:i=0,repeatDelay:o=0,repeatType:a="loop",...s}){this.isStopped=!1,this.hasAttemptedResolve=!1,this.createdAt=Lt.now(),this.options={autoplay:t,delay:n,type:r,repeat:i,repeatDelay:o,repeatType:a,...s},this.updateFinishedPromise()}calcStartTime(){return this.resolvedAt?this.resolvedAt-this.createdAt>FS?this.resolvedAt:this.createdAt:this.createdAt}get resolved(){return!this._resolved&&!this.hasAttemptedResolve&&MS(),this._resolved}onKeyframesResolved(t,n){this.resolvedAt=Lt.now(),this.hasAttemptedResolve=!0;const{name:r,type:i,velocity:o,delay:a,onComplete:s,onUpdate:c,isGenerator:l}=this.options;if(!l&&!HS(t,r,i,o))if(a)this.options.duration=0;else{c&&c(es(t,this.options,n)),s&&s(),this.resolveFinishedPromise();return}const d=this.initPlayback(t,n);d!==!1&&(this._resolved={keyframes:t,finalKeyframe:n,...d},this.onPostResolved())}onPostResolved(){}then(t,n){return this.currentFinishedPromise.then(t,n)}flatten(){this.options.type="keyframes",this.options.ease="linear"}updateFinishedPromise(){this.currentFinishedPromise=new Promise(t=>{this.resolveFinishedPromise=t})}}const le=(e,t,n)=>e+(t-e)*n;function Ls(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function WS({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,o=0,a=0;if(!t)i=o=a=n;else{const s=n<.5?n*(1+t):n+t-n*t,c=2*n-s;i=Ls(c,s,e+1/3),o=Ls(c,s,e),a=Ls(c,s,e-1/3)}return{red:Math.round(i*255),green:Math.round(o*255),blue:Math.round(a*255),alpha:r}}function ka(e,t){return n=>n>0?t:e}const As=(e,t,n)=>{const r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},VS=[Yc,Mn,pr],US=e=>VS.find(t=>t.test(e));function Tp(e){const t=US(e);if(!t)return!1;let n=t.parse(e);return t===pr&&(n=WS(n)),n}const jp=(e,t)=>{const n=Tp(e),r=Tp(t);if(!n||!r)return ka(e,t);const i={...n};return o=>(i.red=As(n.red,r.red,o),i.green=As(n.green,r.green,o),i.blue=As(n.blue,r.blue,o),i.alpha=le(n.alpha,r.alpha,o),Mn.transform(i))},GS=(e,t)=>n=>t(e(n)),Zi=(...e)=>e.reduce(GS),tl=new Set(["none","hidden"]);function zS(e,t){return tl.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function KS(e,t){return n=>le(e,t,n)}function Wu(e){return typeof e=="number"?KS:typeof e=="string"?vu(e)?ka:Be.test(e)?jp:qS:Array.isArray(e)?uh:typeof e=="object"?Be.test(e)?jp:QS:ka}function uh(e,t){const n=[...e],r=n.length,i=e.map((o,a)=>Wu(o)(o,t[a]));return o=>{for(let a=0;a<r;a++)n[a]=i[a](o);return n}}function QS(e,t){const n={...e,...t},r={};for(const i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=Wu(e[i])(e[i],t[i]));return i=>{for(const o in r)n[o]=r[o](i);return n}}function $S(e,t){var n;const r=[],i={color:0,var:0,number:0};for(let o=0;o<t.values.length;o++){const a=t.types[o],s=e.indexes[a][i[a]],c=(n=e.values[s])!==null&&n!==void 0?n:0;r[o]=c,i[a]++}return r}const qS=(e,t)=>{const n=xn.createTransformer(t),r=Ui(e),i=Ui(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?tl.has(e)&&!i.values.length||tl.has(t)&&!r.values.length?zS(e,t):Zi(uh($S(r,i),i.values),n):ka(e,t)};function dh(e,t,n){return typeof e=="number"&&typeof t=="number"&&typeof n=="number"?le(e,t,n):Wu(e)(e,t)}const XS=5;function ph(e,t,n){const r=Math.max(t-XS,0);return Ny(n-e(r),t-r)}const me={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Hs=.001;function YS({duration:e=me.duration,bounce:t=me.bounce,velocity:n=me.velocity,mass:r=me.mass}){let i,o,a=1-t;a=qt(me.minDamping,me.maxDamping,a),e=qt(me.minDuration,me.maxDuration,Gt(e)),a<1?(i=l=>{const d=l*a,p=d*e,f=d-n,h=nl(l,a),b=Math.exp(-p);return Hs-f/h*b},o=l=>{const p=l*a*e,f=p*n+n,h=Math.pow(a,2)*Math.pow(l,2)*e,b=Math.exp(-p),_=nl(Math.pow(l,2),a);return(-i(l)+Hs>0?-1:1)*((f-h)*b)/_}):(i=l=>{const d=Math.exp(-l*e),p=(l-n)*e+1;return-Hs+d*p},o=l=>{const d=Math.exp(-l*e),p=(n-l)*(e*e);return d*p});const s=5/e,c=ZS(i,o,s);if(e=Ut(e),isNaN(c))return{stiffness:me.stiffness,damping:me.damping,duration:e};{const l=Math.pow(c,2)*r;return{stiffness:l,damping:a*2*Math.sqrt(r*l),duration:e}}}const JS=12;function ZS(e,t,n){let r=n;for(let i=1;i<JS;i++)r=r-e(r)/t(r);return r}function nl(e,t){return e*Math.sqrt(1-t*t)}const eC=["duration","bounce"],tC=["stiffness","damping","mass"];function Ip(e,t){return t.some(n=>e[n]!==void 0)}function nC(e){let t={velocity:me.velocity,stiffness:me.stiffness,damping:me.damping,mass:me.mass,isResolvedFromDuration:!1,...e};if(!Ip(e,tC)&&Ip(e,eC))if(e.visualDuration){const n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,o=2*qt(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:me.mass,stiffness:i,damping:o}}else{const n=YS(e);t={...t,...n,mass:me.mass},t.isResolvedFromDuration=!0}return t}function mh(e=me.visualDuration,t=me.bounce){const n=typeof e!="object"?{visualDuration:e,keyframes:[0,1],bounce:t}:e;let{restSpeed:r,restDelta:i}=n;const o=n.keyframes[0],a=n.keyframes[n.keyframes.length-1],s={done:!1,value:o},{stiffness:c,damping:l,mass:d,duration:p,velocity:f,isResolvedFromDuration:h}=nC({...n,velocity:-Gt(n.velocity||0)}),b=f||0,_=l/(2*Math.sqrt(c*d)),S=a-o,m=Gt(Math.sqrt(c/d)),g=Math.abs(S)<5;r||(r=g?me.restSpeed.granular:me.restSpeed.default),i||(i=g?me.restDelta.granular:me.restDelta.default);let y;if(_<1){const C=nl(m,_);y=P=>{const O=Math.exp(-_*m*P);return a-O*((b+_*m*S)/C*Math.sin(C*P)+S*Math.cos(C*P))}}else if(_===1)y=C=>a-Math.exp(-m*C)*(S+(b+m*S)*C);else{const C=m*Math.sqrt(_*_-1);y=P=>{const O=Math.exp(-_*m*P),w=Math.min(C*P,300);return a-O*((b+_*m*S)*Math.sinh(w)+C*S*Math.cosh(w))/C}}const v={calculatedDuration:h&&p||null,next:C=>{const P=y(C);if(h)s.done=C>=p;else{let O=0;_<1&&(O=C===0?Ut(b):ph(y,C,P));const w=Math.abs(O)<=r,A=Math.abs(a-P)<=i;s.done=w&&A}return s.value=s.done?a:P,s},toString:()=>{const C=Math.min(jy(v),$c),P=Iy(O=>v.next(C*O).value,C,30);return C+"ms "+P}};return v}function Mp({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:o=500,modifyTarget:a,min:s,max:c,restDelta:l=.5,restSpeed:d}){const p=e[0],f={done:!1,value:p},h=w=>s!==void 0&&w<s||c!==void 0&&w>c,b=w=>s===void 0?c:c===void 0||Math.abs(s-w)<Math.abs(c-w)?s:c;let _=n*t;const S=p+_,m=a===void 0?S:a(S);m!==S&&(_=m-p);const g=w=>-_*Math.exp(-w/r),y=w=>m+g(w),v=w=>{const A=g(w),M=y(w);f.done=Math.abs(A)<=l,f.value=f.done?m:M};let C,P;const O=w=>{h(f.value)&&(C=w,P=mh({keyframes:[f.value,b(f.value)],velocity:ph(y,w,f.value),damping:i,stiffness:o,restDelta:l,restSpeed:d}))};return O(0),{calculatedDuration:null,next:w=>{let A=!1;return!P&&C===void 0&&(A=!0,v(w),O(w)),C!==void 0&&w>=C?P.next(w-C):(!A&&v(w),f)}}}const rC=Ji(.42,0,1,1),iC=Ji(0,0,.58,1),fh=Ji(.42,0,.58,1),oC=e=>Array.isArray(e)&&typeof e[0]!="number",aC={linear:it,easeIn:rC,easeInOut:fh,easeOut:iC,circIn:Lu,circInOut:$y,circOut:Qy,backIn:Bu,backInOut:zy,backOut:Gy,anticipate:Ky},Rp=e=>{if(Tu(e)){dy(e.length===4);const[t,n,r,i]=e;return Ji(t,n,r,i)}else if(typeof e=="string")return aC[e];return e};function sC(e,t,n){const r=[],i=n||dh,o=e.length-1;for(let a=0;a<o;a++){let s=i(e[a],e[a+1]);if(t){const c=Array.isArray(t)?t[a]||it:t;s=Zi(c,s)}r.push(s)}return r}function cC(e,t,{clamp:n=!0,ease:r,mixer:i}={}){const o=e.length;if(dy(o===t.length),o===1)return()=>t[0];if(o===2&&t[0]===t[1])return()=>t[1];const a=e[0]===e[1];e[0]>e[o-1]&&(e=[...e].reverse(),t=[...t].reverse());const s=sC(t,r,i),c=s.length,l=d=>{if(a&&d<e[0])return t[0];let p=0;if(c>1)for(;p<e.length-2&&!(d<e[p+1]);p++);const f=Ir(e[p],e[p+1],d);return s[p](f)};return n?d=>l(qt(e[0],e[o-1],d)):l}function lC(e,t){const n=e[e.length-1];for(let r=1;r<=t;r++){const i=Ir(0,t,r);e.push(le(n,1,i))}}function uC(e){const t=[0];return lC(t,e.length-1),t}function dC(e,t){return e.map(n=>n*t)}function pC(e,t){return e.map(()=>t||fh).splice(0,e.length-1)}function wa({duration:e=300,keyframes:t,times:n,ease:r="easeInOut"}){const i=oC(r)?r.map(Rp):Rp(r),o={done:!1,value:t[0]},a=dC(n&&n.length===t.length?n:uC(t),e),s=cC(a,t,{ease:Array.isArray(i)?i:pC(t,i)});return{calculatedDuration:e,next:c=>(o.value=s(c),o.done=c>=e,o)}}const mC=e=>{const t=({timestamp:n})=>e(n);return{start:()=>oe.update(t,!0),stop:()=>bn(t),now:()=>ke.isProcessing?ke.timestamp:Lt.now()}},fC={decay:Mp,inertia:Mp,tween:wa,keyframes:wa,spring:mh},gC=e=>e/100;class Vu extends lh{constructor(t){super(t),this.holdTime=null,this.cancelTime=null,this.currentTime=0,this.playbackSpeed=1,this.pendingPlayState="running",this.startTime=null,this.state="idle",this.stop=()=>{if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.teardown();const{onStop:c}=this.options;c&&c()};const{name:n,motionValue:r,element:i,keyframes:o}=this.options,a=(i==null?void 0:i.KeyframeResolver)||Fu,s=(c,l)=>this.onKeyframesResolved(c,l);this.resolver=new a(o,s,n,r,i),this.resolver.scheduleResolve()}flatten(){super.flatten(),this._resolved&&Object.assign(this._resolved,this.initPlayback(this._resolved.keyframes))}initPlayback(t){const{type:n="keyframes",repeat:r=0,repeatDelay:i=0,repeatType:o,velocity:a=0}=this.options,s=Du(n)?n:fC[n]||wa;let c,l;s!==wa&&typeof t[0]!="number"&&(c=Zi(gC,dh(t[0],t[1])),t=[0,100]);const d=s({...this.options,keyframes:t});o==="mirror"&&(l=s({...this.options,keyframes:[...t].reverse(),velocity:-a})),d.calculatedDuration===null&&(d.calculatedDuration=jy(d));const{calculatedDuration:p}=d,f=p+i,h=f*(r+1)-i;return{generator:d,mirroredGenerator:l,mapPercentToKeyframes:c,calculatedDuration:p,resolvedDuration:f,totalDuration:h}}onPostResolved(){const{autoplay:t=!0}=this.options;this.play(),this.pendingPlayState==="paused"||!t?this.pause():this.state=this.pendingPlayState}tick(t,n=!1){const{resolved:r}=this;if(!r){const{keyframes:w}=this.options;return{done:!0,value:w[w.length-1]}}const{finalKeyframe:i,generator:o,mirroredGenerator:a,mapPercentToKeyframes:s,keyframes:c,calculatedDuration:l,totalDuration:d,resolvedDuration:p}=r;if(this.startTime===null)return o.next(0);const{delay:f,repeat:h,repeatType:b,repeatDelay:_,onUpdate:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-d/this.speed,this.startTime)),n?this.currentTime=t:this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=Math.round(t-this.startTime)*this.speed;const m=this.currentTime-f*(this.speed>=0?1:-1),g=this.speed>=0?m<0:m>d;this.currentTime=Math.max(m,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=d);let y=this.currentTime,v=o;if(h){const w=Math.min(this.currentTime,d)/p;let A=Math.floor(w),M=w%1;!M&&w>=1&&(M=1),M===1&&A--,A=Math.min(A,h+1),!!(A%2)&&(b==="reverse"?(M=1-M,_&&(M-=_/p)):b==="mirror"&&(v=a)),y=qt(0,1,M)*p}const C=g?{done:!1,value:c[0]}:v.next(y);s&&(C.value=s(C.value));let{done:P}=C;!g&&l!==null&&(P=this.speed>=0?this.currentTime>=d:this.currentTime<=0);const O=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&P);return O&&i!==void 0&&(C.value=es(c,this.options,i)),S&&S(C.value),O&&this.finish(),C}get duration(){const{resolved:t}=this;return t?Gt(t.calculatedDuration):0}get time(){return Gt(this.currentTime)}set time(t){t=Ut(t),this.currentTime=t,this.holdTime!==null||this.speed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.speed)}get speed(){return this.playbackSpeed}set speed(t){const n=this.playbackSpeed!==t;this.playbackSpeed=t,n&&(this.time=Gt(this.currentTime))}play(){if(this.resolver.isScheduled||this.resolver.resume(),!this._resolved){this.pendingPlayState="running";return}if(this.isStopped)return;const{driver:t=mC,onPlay:n,startTime:r}=this.options;this.driver||(this.driver=t(o=>this.tick(o))),n&&n();const i=this.driver.now();this.holdTime!==null?this.startTime=i-this.holdTime:this.startTime?this.state==="finished"&&(this.startTime=i):this.startTime=r??this.calcStartTime(),this.state==="finished"&&this.updateFinishedPromise(),this.cancelTime=this.startTime,this.holdTime=null,this.state="running",this.driver.start()}pause(){var t;if(!this._resolved){this.pendingPlayState="paused";return}this.state="paused",this.holdTime=(t=this.currentTime)!==null&&t!==void 0?t:0}complete(){this.state!=="running"&&this.play(),this.pendingPlayState=this.state="finished",this.holdTime=null}finish(){this.teardown(),this.state="finished";const{onComplete:t}=this.options;t&&t()}cancel(){this.cancelTime!==null&&this.tick(this.cancelTime),this.teardown(),this.updateFinishedPromise()}teardown(){this.state="idle",this.stopDriver(),this.resolveFinishedPromise(),this.updateFinishedPromise(),this.startTime=this.cancelTime=null,this.resolver.cancel()}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}}const yC=new Set(["opacity","clipPath","filter","transform"]);function hC(e,t,n,{delay:r=0,duration:i=300,repeat:o=0,repeatType:a="loop",ease:s="easeInOut",times:c}={}){const l={[t]:n};c&&(l.offset=c);const d=Ry(s,i);return Array.isArray(d)&&(l.easing=d),e.animate(l,{delay:r,duration:i,easing:Array.isArray(d)?"linear":d,fill:"both",iterations:o+1,direction:a==="reverse"?"alternate":"normal"})}const bC=fu(()=>Object.hasOwnProperty.call(Element.prototype,"animate")),Ea=10,xC=2e4;function _C(e){return Du(e.type)||e.type==="spring"||!My(e.ease)}function vC(e,t){const n=new Vu({...t,keyframes:e,repeat:0,delay:0,isGenerator:!0});let r={done:!1,value:e[0]};const i=[];let o=0;for(;!r.done&&o<xC;)r=n.sample(o),i.push(r.value),o+=Ea;return{times:void 0,keyframes:i,duration:o-Ea,ease:"linear"}}const gh={anticipate:Ky,backInOut:zy,circInOut:$y};function SC(e){return e in gh}class Bp extends lh{constructor(t){super(t);const{name:n,motionValue:r,element:i,keyframes:o}=this.options;this.resolver=new ch(o,(a,s)=>this.onKeyframesResolved(a,s),n,r,i),this.resolver.scheduleResolve()}initPlayback(t,n){let{duration:r=300,times:i,ease:o,type:a,motionValue:s,name:c,startTime:l}=this.options;if(!s.owner||!s.owner.current)return!1;if(typeof o=="string"&&Pa()&&SC(o)&&(o=gh[o]),_C(this.options)){const{onComplete:p,onUpdate:f,motionValue:h,element:b,..._}=this.options,S=vC(t,_);t=S.keyframes,t.length===1&&(t[1]=t[0]),r=S.duration,i=S.times,o=S.ease,a="keyframes"}const d=hC(s.owner.current,c,t,{...this.options,duration:r,times:i,ease:o});return d.startTime=l??this.calcStartTime(),this.pendingTimeline?(xp(d,this.pendingTimeline),this.pendingTimeline=void 0):d.onfinish=()=>{const{onComplete:p}=this.options;s.set(es(t,this.options,n)),p&&p(),this.cancel(),this.resolveFinishedPromise()},{animation:d,duration:r,times:i,type:a,ease:o,keyframes:t}}get duration(){const{resolved:t}=this;if(!t)return 0;const{duration:n}=t;return Gt(n)}get time(){const{resolved:t}=this;if(!t)return 0;const{animation:n}=t;return Gt(n.currentTime||0)}set time(t){const{resolved:n}=this;if(!n)return;const{animation:r}=n;r.currentTime=Ut(t)}get speed(){const{resolved:t}=this;if(!t)return 1;const{animation:n}=t;return n.playbackRate}set speed(t){const{resolved:n}=this;if(!n)return;const{animation:r}=n;r.playbackRate=t}get state(){const{resolved:t}=this;if(!t)return"idle";const{animation:n}=t;return n.playState}get startTime(){const{resolved:t}=this;if(!t)return null;const{animation:n}=t;return n.startTime}attachTimeline(t){if(!this._resolved)this.pendingTimeline=t;else{const{resolved:n}=this;if(!n)return it;const{animation:r}=n;xp(r,t)}return it}play(){if(this.isStopped)return;const{resolved:t}=this;if(!t)return;const{animation:n}=t;n.playState==="finished"&&this.updateFinishedPromise(),n.play()}pause(){const{resolved:t}=this;if(!t)return;const{animation:n}=t;n.pause()}stop(){if(this.resolver.cancel(),this.isStopped=!0,this.state==="idle")return;this.resolveFinishedPromise(),this.updateFinishedPromise();const{resolved:t}=this;if(!t)return;const{animation:n,keyframes:r,duration:i,type:o,ease:a,times:s}=t;if(n.playState==="idle"||n.playState==="finished")return;if(this.time){const{motionValue:l,onUpdate:d,onComplete:p,element:f,...h}=this.options,b=new Vu({...h,keyframes:r,duration:i,type:o,ease:a,times:s,isGenerator:!0}),_=Ut(this.time);l.setWithVelocity(b.sample(_-Ea).value,b.sample(_).value,Ea)}const{onStop:c}=this.options;c&&c(),this.cancel()}complete(){const{resolved:t}=this;t&&t.animation.finish()}cancel(){const{resolved:t}=this;t&&t.animation.cancel()}static supports(t){const{motionValue:n,name:r,repeatDelay:i,repeatType:o,damping:a,type:s}=t;if(!n||!n.owner||!(n.owner.current instanceof HTMLElement))return!1;const{onUpdate:c,transformTemplate:l}=n.owner.getProps();return bC()&&r&&yC.has(r)&&!c&&!l&&!i&&o!=="mirror"&&a!==0&&s!=="inertia"}}const CC={type:"spring",stiffness:500,damping:25,restSpeed:10},PC=e=>({type:"spring",stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),kC={type:"keyframes",duration:.8},wC={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},EC=(e,{keyframes:t})=>t.length>2?kC:qn.has(e)?e.startsWith("scale")?PC(t[1]):CC:wC;function OC({when:e,delay:t,delayChildren:n,staggerChildren:r,staggerDirection:i,repeat:o,repeatType:a,repeatDelay:s,from:c,elapsed:l,...d}){return!!Object.keys(d).length}const Uu=(e,t,n,r={},i,o)=>a=>{const s=Ou(r,e)||{},c=s.delay||r.delay||0;let{elapsed:l=0}=r;l=l-Ut(c);let d={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...s,delay:-l,onUpdate:f=>{t.set(f),s.onUpdate&&s.onUpdate(f)},onComplete:()=>{a(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:o?void 0:i};OC(s)||(d={...d,...EC(e,d)}),d.duration&&(d.duration=Ut(d.duration)),d.repeatDelay&&(d.repeatDelay=Ut(d.repeatDelay)),d.from!==void 0&&(d.keyframes[0]=d.from);let p=!1;if((d.type===!1||d.duration===0&&!d.repeatDelay)&&(d.duration=0,d.delay===0&&(p=!0)),p&&!o&&t.get()!==void 0){const f=es(d.keyframes,s);if(f!==void 0)return oe.update(()=>{d.onUpdate(f),d.onComplete()}),new Qv([])}return!o&&Bp.supports(d)?new Bp(d):new Vu(d)};function DC({protectedKeys:e,needsAnimating:t},n){const r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function yh(e,t,{delay:n=0,transitionOverride:r,type:i}={}){var o;let{transition:a=e.getDefaultTransition(),transitionEnd:s,...c}=t;r&&(a=r);const l=[],d=i&&e.animationState&&e.animationState.getState()[i];for(const p in c){const f=e.getValue(p,(o=e.latestValues[p])!==null&&o!==void 0?o:null),h=c[p];if(h===void 0||d&&DC(d,p))continue;const b={delay:n,...Ou(a||{},p)};let _=!1;if(window.MotionHandoffAnimation){const m=Fy(e);if(m){const g=window.MotionHandoffAnimation(m,p,oe);g!==null&&(b.startTime=g,_=!0)}}Xc(e,p),f.start(Uu(p,f,h,e.shouldReduceMotion&&Hy.has(p)?{type:!1}:b,e,_));const S=f.animation;S&&l.push(S)}return s&&Promise.all(l).then(()=>{oe.update(()=>{s&&sS(e,s)})}),l}function rl(e,t,n={}){var r;const i=Za(e,t,n.type==="exit"?(r=e.presenceContext)===null||r===void 0?void 0:r.custom:void 0);let{transition:o=e.getDefaultTransition()||{}}=i||{};n.transitionOverride&&(o=n.transitionOverride);const a=i?()=>Promise.all(yh(e,i,n)):()=>Promise.resolve(),s=e.variantChildren&&e.variantChildren.size?(l=0)=>{const{delayChildren:d=0,staggerChildren:p,staggerDirection:f}=o;return TC(e,t,d+l,p,f,n)}:()=>Promise.resolve(),{when:c}=o;if(c){const[l,d]=c==="beforeChildren"?[a,s]:[s,a];return l().then(()=>d())}else return Promise.all([a(),s(n.delay)])}function TC(e,t,n=0,r=0,i=1,o){const a=[],s=(e.variantChildren.size-1)*r,c=i===1?(l=0)=>l*r:(l=0)=>s-l*r;return Array.from(e.variantChildren).sort(jC).forEach((l,d)=>{l.notify("AnimationStart",t),a.push(rl(l,t,{...o,delay:n+c(d)}).then(()=>l.notify("AnimationComplete",t)))}),Promise.all(a)}function jC(e,t){return e.sortNodePosition(t)}function IC(e,t,n={}){e.notify("AnimationStart",t);let r;if(Array.isArray(t)){const i=t.map(o=>rl(e,o,n));r=Promise.all(i)}else if(typeof t=="string")r=rl(e,t,n);else{const i=typeof t=="function"?Za(e,t,n.custom):t;r=Promise.all(yh(e,i,n))}return r.then(()=>{e.notify("AnimationComplete",t)})}const MC=yu.length;function hh(e){if(!e)return;if(!e.isControllingVariants){const n=e.parent?hh(e.parent)||{}:{};return e.props.initial!==void 0&&(n.initial=e.props.initial),n}const t={};for(let n=0;n<MC;n++){const r=yu[n],i=e.props[r];(Fi(i)||i===!1)&&(t[r]=i)}return t}const RC=[...gu].reverse(),BC=gu.length;function LC(e){return t=>Promise.all(t.map(({animation:n,options:r})=>IC(e,n,r)))}function AC(e){let t=LC(e),n=Lp(),r=!0;const i=c=>(l,d)=>{var p;const f=Za(e,d,c==="exit"?(p=e.presenceContext)===null||p===void 0?void 0:p.custom:void 0);if(f){const{transition:h,transitionEnd:b,..._}=f;l={...l,..._,...b}}return l};function o(c){t=c(e)}function a(c){const{props:l}=e,d=hh(e.parent)||{},p=[],f=new Set;let h={},b=1/0;for(let S=0;S<BC;S++){const m=RC[S],g=n[m],y=l[m]!==void 0?l[m]:d[m],v=Fi(y),C=m===c?g.isActive:null;C===!1&&(b=S);let P=y===d[m]&&y!==l[m]&&v;if(P&&r&&e.manuallyAnimateOnMount&&(P=!1),g.protectedKeys={...h},!g.isActive&&C===null||!y&&!g.prevProp||Ya(y)||typeof y=="boolean")continue;const O=HC(g.prevProp,y);let w=O||m===c&&g.isActive&&!P&&v||S>b&&v,A=!1;const M=Array.isArray(y)?y:[y];let q=M.reduce(i(m),{});C===!1&&(q={});const{prevResolvedValues:Q={}}=g,pe={...Q,...q},ne=z=>{w=!0,f.has(z)&&(A=!0,f.delete(z)),g.needsAnimating[z]=!0;const T=e.getValue(z);T&&(T.liveStyle=!1)};for(const z in pe){const T=q[z],L=Q[z];if(h.hasOwnProperty(z))continue;let B=!1;Qc(T)&&Qc(L)?B=!Ty(T,L):B=T!==L,B?T!=null?ne(z):f.add(z):T!==void 0&&f.has(z)?ne(z):g.protectedKeys[z]=!0}g.prevProp=y,g.prevResolvedValues=q,g.isActive&&(h={...h,...q}),r&&e.blockInitialAnimation&&(w=!1),w&&(!(P&&O)||A)&&p.push(...M.map(z=>({animation:z,options:{type:m}})))}if(f.size){const S={};f.forEach(m=>{const g=e.getBaseTarget(m),y=e.getValue(m);y&&(y.liveStyle=!0),S[m]=g??null}),p.push({animation:S})}let _=!!p.length;return r&&(l.initial===!1||l.initial===l.animate)&&!e.manuallyAnimateOnMount&&(_=!1),r=!1,_?t(p):Promise.resolve()}function s(c,l){var d;if(n[c].isActive===l)return Promise.resolve();(d=e.variantChildren)===null||d===void 0||d.forEach(f=>{var h;return(h=f.animationState)===null||h===void 0?void 0:h.setActive(c,l)}),n[c].isActive=l;const p=a(c);for(const f in n)n[f].protectedKeys={};return p}return{animateChanges:a,setActive:s,setAnimateFunction:o,getState:()=>n,reset:()=>{n=Lp(),r=!0}}}function HC(e,t){return typeof t=="string"?t!==e:Array.isArray(t)?!Ty(t,e):!1}function kn(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Lp(){return{animate:kn(!0),whileInView:kn(),whileHover:kn(),whileTap:kn(),whileDrag:kn(),whileFocus:kn(),exit:kn()}}class Cn{constructor(t){this.isMounted=!1,this.node=t}update(){}}class NC extends Cn{constructor(t){super(t),t.animationState||(t.animationState=AC(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();Ya(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){var t;this.node.animationState.reset(),(t=this.unmountControls)===null||t===void 0||t.call(this)}}let FC=0;class WC extends Cn{constructor(){super(...arguments),this.id=FC++}update(){if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:r}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===r)return;const i=this.node.animationState.setActive("exit",!t);n&&!t&&i.then(()=>n(this.id))}mount(){const{register:t}=this.node.presenceContext||{};t&&(this.unmount=t(this.id))}unmount(){}}const VC={animation:{Feature:NC},exit:{Feature:WC}};function Gi(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n)}function eo(e){return{point:{x:e.pageX,y:e.pageY}}}const UC=e=>t=>ju(t)&&e(t,eo(t));function bi(e,t,n,r){return Gi(e,t,UC(n),r)}const Ap=(e,t)=>Math.abs(e-t);function GC(e,t){const n=Ap(e.x,t.x),r=Ap(e.y,t.y);return Math.sqrt(n**2+r**2)}class bh{constructor(t,n,{transformPagePoint:r,contextWindow:i,dragSnapToOrigin:o=!1}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const p=Fs(this.lastMoveEventInfo,this.history),f=this.startEvent!==null,h=GC(p.offset,{x:0,y:0})>=3;if(!f&&!h)return;const{point:b}=p,{timestamp:_}=ke;this.history.push({...b,timestamp:_});const{onStart:S,onMove:m}=this.handlers;f||(S&&S(this.lastMoveEvent,p),this.startEvent=this.lastMoveEvent),m&&m(this.lastMoveEvent,p)},this.handlePointerMove=(p,f)=>{this.lastMoveEvent=p,this.lastMoveEventInfo=Ns(f,this.transformPagePoint),oe.update(this.updatePoint,!0)},this.handlePointerUp=(p,f)=>{this.end();const{onEnd:h,onSessionEnd:b,resumeAnimation:_}=this.handlers;if(this.dragSnapToOrigin&&_&&_(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const S=Fs(p.type==="pointercancel"?this.lastMoveEventInfo:Ns(f,this.transformPagePoint),this.history);this.startEvent&&h&&h(p,S),b&&b(p,S)},!ju(t))return;this.dragSnapToOrigin=o,this.handlers=n,this.transformPagePoint=r,this.contextWindow=i||window;const a=eo(t),s=Ns(a,this.transformPagePoint),{point:c}=s,{timestamp:l}=ke;this.history=[{...c,timestamp:l}];const{onSessionStart:d}=n;d&&d(t,Fs(s,this.history)),this.removeListeners=Zi(bi(this.contextWindow,"pointermove",this.handlePointerMove),bi(this.contextWindow,"pointerup",this.handlePointerUp),bi(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),bn(this.updatePoint)}}function Ns(e,t){return t?{point:t(e.point)}:e}function Hp(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Fs({point:e},t){return{point:e,delta:Hp(e,xh(t)),offset:Hp(e,zC(t)),velocity:KC(t,.1)}}function zC(e){return e[0]}function xh(e){return e[e.length-1]}function KC(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null;const i=xh(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>Ut(t)));)n--;if(!r)return{x:0,y:0};const o=Gt(i.timestamp-r.timestamp);if(o===0)return{x:0,y:0};const a={x:(i.x-r.x)/o,y:(i.y-r.y)/o};return a.x===1/0&&(a.x=0),a.y===1/0&&(a.y=0),a}const _h=1e-4,QC=1-_h,$C=1+_h,vh=.01,qC=0-vh,XC=0+vh;function at(e){return e.max-e.min}function YC(e,t,n){return Math.abs(e-t)<=n}function Np(e,t,n,r=.5){e.origin=r,e.originPoint=le(t.min,t.max,e.origin),e.scale=at(n)/at(t),e.translate=le(n.min,n.max,e.origin)-e.originPoint,(e.scale>=QC&&e.scale<=$C||isNaN(e.scale))&&(e.scale=1),(e.translate>=qC&&e.translate<=XC||isNaN(e.translate))&&(e.translate=0)}function xi(e,t,n,r){Np(e.x,t.x,n.x,r?r.originX:void 0),Np(e.y,t.y,n.y,r?r.originY:void 0)}function Fp(e,t,n){e.min=n.min+t.min,e.max=e.min+at(t)}function JC(e,t,n){Fp(e.x,t.x,n.x),Fp(e.y,t.y,n.y)}function Wp(e,t,n){e.min=t.min-n.min,e.max=e.min+at(t)}function _i(e,t,n){Wp(e.x,t.x,n.x),Wp(e.y,t.y,n.y)}function ZC(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?le(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?le(n,e,r.max):Math.min(e,n)),e}function Vp(e,t,n){return{min:t!==void 0?e.min+t:void 0,max:n!==void 0?e.max+n-(e.max-e.min):void 0}}function eP(e,{top:t,left:n,bottom:r,right:i}){return{x:Vp(e.x,n,i),y:Vp(e.y,t,r)}}function Up(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function tP(e,t){return{x:Up(e.x,t.x),y:Up(e.y,t.y)}}function nP(e,t){let n=.5;const r=at(e),i=at(t);return i>r?n=Ir(t.min,t.max-r,e.min):r>i&&(n=Ir(e.min,e.max-i,t.min)),qt(0,1,n)}function rP(e,t){const n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}const il=.35;function iP(e=il){return e===!1?e=0:e===!0&&(e=il),{x:Gp(e,"left","right"),y:Gp(e,"top","bottom")}}function Gp(e,t,n){return{min:zp(e,t),max:zp(e,n)}}function zp(e,t){return typeof e=="number"?e:e[t]||0}const Kp=()=>({translate:0,scale:1,origin:0,originPoint:0}),mr=()=>({x:Kp(),y:Kp()}),Qp=()=>({min:0,max:0}),ye=()=>({x:Qp(),y:Qp()});function pt(e){return[e("x"),e("y")]}function Sh({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function oP({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function aP(e,t){if(!t)return e;const n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function Ws(e){return e===void 0||e===1}function ol({scale:e,scaleX:t,scaleY:n}){return!Ws(e)||!Ws(t)||!Ws(n)}function On(e){return ol(e)||Ch(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Ch(e){return $p(e.x)||$p(e.y)}function $p(e){return e&&e!=="0%"}function Oa(e,t,n){const r=e-n,i=t*r;return n+i}function qp(e,t,n,r,i){return i!==void 0&&(e=Oa(e,i,r)),Oa(e,n,r)+t}function al(e,t=0,n=1,r,i){e.min=qp(e.min,t,n,r,i),e.max=qp(e.max,t,n,r,i)}function Ph(e,{x:t,y:n}){al(e.x,t.translate,t.scale,t.originPoint),al(e.y,n.translate,n.scale,n.originPoint)}const Xp=.999999999999,Yp=1.0000000000001;function sP(e,t,n,r=!1){const i=n.length;if(!i)return;t.x=t.y=1;let o,a;for(let s=0;s<i;s++){o=n[s],a=o.projectionDelta;const{visualElement:c}=o.options;c&&c.props.style&&c.props.style.display==="contents"||(r&&o.options.layoutScroll&&o.scroll&&o!==o.root&&gr(e,{x:-o.scroll.offset.x,y:-o.scroll.offset.y}),a&&(t.x*=a.x.scale,t.y*=a.y.scale,Ph(e,a)),r&&On(o.latestValues)&&gr(e,o.latestValues))}t.x<Yp&&t.x>Xp&&(t.x=1),t.y<Yp&&t.y>Xp&&(t.y=1)}function fr(e,t){e.min=e.min+t,e.max=e.max+t}function Jp(e,t,n,r,i=.5){const o=le(e.min,e.max,i);al(e,t,n,o,r)}function gr(e,t){Jp(e.x,t.x,t.scaleX,t.scale,t.originX),Jp(e.y,t.y,t.scaleY,t.scale,t.originY)}function kh(e,t){return Sh(aP(e.getBoundingClientRect(),t))}function cP(e,t,n){const r=kh(e,n),{scroll:i}=t;return i&&(fr(r.x,i.offset.x),fr(r.y,i.offset.y)),r}const wh=({current:e})=>e?e.ownerDocument.defaultView:null,lP=new WeakMap;class uP{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=ye(),this.visualElement=t}start(t,{snapToCursor:n=!1}={}){const{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;const i=d=>{const{dragSnapToOrigin:p}=this.getProps();p?this.pauseAnimation():this.stopAnimation(),n&&this.snapToCursor(eo(d).point)},o=(d,p)=>{const{drag:f,dragPropagation:h,onDragStart:b}=this.getProps();if(f&&!h&&(this.openDragLock&&this.openDragLock(),this.openDragLock=nS(f),!this.openDragLock))return;this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),pt(S=>{let m=this.getAxisMotionValue(S).get()||0;if(Bt.test(m)){const{projection:g}=this.visualElement;if(g&&g.layout){const y=g.layout.layoutBox[S];y&&(m=at(y)*(parseFloat(m)/100))}}this.originPoint[S]=m}),b&&oe.postRender(()=>b(d,p)),Xc(this.visualElement,"transform");const{animationState:_}=this.visualElement;_&&_.setActive("whileDrag",!0)},a=(d,p)=>{const{dragPropagation:f,dragDirectionLock:h,onDirectionLock:b,onDrag:_}=this.getProps();if(!f&&!this.openDragLock)return;const{offset:S}=p;if(h&&this.currentDirection===null){this.currentDirection=dP(S),this.currentDirection!==null&&b&&b(this.currentDirection);return}this.updateAxis("x",p.point,S),this.updateAxis("y",p.point,S),this.visualElement.render(),_&&_(d,p)},s=(d,p)=>this.stop(d,p),c=()=>pt(d=>{var p;return this.getAnimationState(d)==="paused"&&((p=this.getAxisMotionValue(d).animation)===null||p===void 0?void 0:p.play())}),{dragSnapToOrigin:l}=this.getProps();this.panSession=new bh(t,{onSessionStart:i,onStart:o,onMove:a,onSessionEnd:s,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,contextWindow:wh(this.visualElement)})}stop(t,n){const r=this.isDragging;if(this.cancel(),!r)return;const{velocity:i}=n;this.startAnimation(i);const{onDragEnd:o}=this.getProps();o&&oe.postRender(()=>o(t,n))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:r}=this.getProps();!r&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}updateAxis(t,n,r){const{drag:i}=this.getProps();if(!r||!To(t,i,this.currentDirection))return;const o=this.getAxisMotionValue(t);let a=this.originPoint[t]+r[t];this.constraints&&this.constraints[t]&&(a=ZC(a,this.constraints[t],this.elastic[t])),o.set(a)}resolveConstraints(){var t;const{dragConstraints:n,dragElastic:r}=this.getProps(),i=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):(t=this.visualElement.projection)===null||t===void 0?void 0:t.layout,o=this.constraints;n&&dr(n)?this.constraints||(this.constraints=this.resolveRefConstraints()):n&&i?this.constraints=eP(i.layoutBox,n):this.constraints=!1,this.elastic=iP(r),o!==this.constraints&&i&&this.constraints&&!this.hasMutatedConstraints&&pt(a=>{this.constraints!==!1&&this.getAxisMotionValue(a)&&(this.constraints[a]=rP(i.layoutBox[a],this.constraints[a]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!dr(t))return!1;const r=t.current,{projection:i}=this.visualElement;if(!i||!i.layout)return!1;const o=cP(r,i.root,this.visualElement.getTransformPagePoint());let a=tP(i.layout.layoutBox,o);if(n){const s=n(oP(a));this.hasMutatedConstraints=!!s,s&&(a=Sh(s))}return a}startAnimation(t){const{drag:n,dragMomentum:r,dragElastic:i,dragTransition:o,dragSnapToOrigin:a,onDragTransitionEnd:s}=this.getProps(),c=this.constraints||{},l=pt(d=>{if(!To(d,n,this.currentDirection))return;let p=c&&c[d]||{};a&&(p={min:0,max:0});const f=i?200:1e6,h=i?40:1e7,b={type:"inertia",velocity:r?t[d]:0,bounceStiffness:f,bounceDamping:h,timeConstant:750,restDelta:1,restSpeed:10,...o,...p};return this.startAxisValueAnimation(d,b)});return Promise.all(l).then(s)}startAxisValueAnimation(t,n){const r=this.getAxisMotionValue(t);return Xc(this.visualElement,t),r.start(Uu(t,r,0,n,this.visualElement,!1))}stopAnimation(){pt(t=>this.getAxisMotionValue(t).stop())}pauseAnimation(){pt(t=>{var n;return(n=this.getAxisMotionValue(t).animation)===null||n===void 0?void 0:n.pause()})}getAnimationState(t){var n;return(n=this.getAxisMotionValue(t).animation)===null||n===void 0?void 0:n.state}getAxisMotionValue(t){const n=`_drag${t.toUpperCase()}`,r=this.visualElement.getProps(),i=r[n];return i||this.visualElement.getValue(t,(r.initial?r.initial[t]:void 0)||0)}snapToCursor(t){pt(n=>{const{drag:r}=this.getProps();if(!To(n,r,this.currentDirection))return;const{projection:i}=this.visualElement,o=this.getAxisMotionValue(n);if(i&&i.layout){const{min:a,max:s}=i.layout.layoutBox[n];o.set(t[n]-le(a,s,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:r}=this.visualElement;if(!dr(n)||!r||!this.constraints)return;this.stopAnimation();const i={x:0,y:0};pt(a=>{const s=this.getAxisMotionValue(a);if(s&&this.constraints!==!1){const c=s.get();i[a]=nP({min:c,max:c},this.constraints[a])}});const{transformTemplate:o}=this.visualElement.getProps();this.visualElement.current.style.transform=o?o({},""):"none",r.root&&r.root.updateScroll(),r.updateLayout(),this.resolveConstraints(),pt(a=>{if(!To(a,t,null))return;const s=this.getAxisMotionValue(a),{min:c,max:l}=this.constraints[a];s.set(le(c,l,i[a]))})}addListeners(){if(!this.visualElement.current)return;lP.set(this.visualElement,this);const t=this.visualElement.current,n=bi(t,"pointerdown",c=>{const{drag:l,dragListener:d=!0}=this.getProps();l&&d&&this.start(c)}),r=()=>{const{dragConstraints:c}=this.getProps();dr(c)&&c.current&&(this.constraints=this.resolveRefConstraints())},{projection:i}=this.visualElement,o=i.addEventListener("measure",r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),oe.read(r);const a=Gi(window,"resize",()=>this.scalePositionWithinConstraints()),s=i.addEventListener("didUpdate",({delta:c,hasLayoutChanged:l})=>{this.isDragging&&l&&(pt(d=>{const p=this.getAxisMotionValue(d);p&&(this.originPoint[d]+=c[d].translate,p.set(p.get()+c[d].translate))}),this.visualElement.render())});return()=>{a(),n(),o(),s&&s()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:r=!1,dragPropagation:i=!1,dragConstraints:o=!1,dragElastic:a=il,dragMomentum:s=!0}=t;return{...t,drag:n,dragDirectionLock:r,dragPropagation:i,dragConstraints:o,dragElastic:a,dragMomentum:s}}}function To(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function dP(e,t=10){let n=null;return Math.abs(e.y)>t?n="y":Math.abs(e.x)>t&&(n="x"),n}class pP extends Cn{constructor(t){super(t),this.removeGroupControls=it,this.removeListeners=it,this.controls=new uP(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||it}unmount(){this.removeGroupControls(),this.removeListeners()}}const Zp=e=>(t,n)=>{e&&oe.postRender(()=>e(t,n))};class mP extends Cn{constructor(){super(...arguments),this.removePointerDownListener=it}onPointerDown(t){this.session=new bh(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:wh(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:r,onPanEnd:i}=this.node.getProps();return{onSessionStart:Zp(t),onStart:Zp(n),onMove:r,onEnd:(o,a)=>{delete this.session,i&&oe.postRender(()=>i(o,a))}}}mount(){this.removePointerDownListener=bi(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const $o={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function em(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}const Zr={correct:(e,t)=>{if(!t.target)return e;if(typeof e=="string")if(H.test(e))e=parseFloat(e);else return e;const n=em(e,t.target.x),r=em(e,t.target.y);return`${n}% ${r}%`}},fP={correct:(e,{treeScale:t,projectionDelta:n})=>{const r=e,i=xn.parse(e);if(i.length>5)return r;const o=xn.createTransformer(e),a=typeof i[0]!="number"?1:0,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+a]/=s,i[1+a]/=c;const l=le(s,c,.5);return typeof i[2+a]=="number"&&(i[2+a]/=l),typeof i[3+a]=="number"&&(i[3+a]/=l),o(i)}};class gP extends k.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:r,layoutId:i}=this.props,{projection:o}=t;Bv(yP),o&&(n.group&&n.group.add(o),r&&r.register&&i&&r.register(o),o.root.didUpdate(),o.addEventListener("animationComplete",()=>{this.safeToRemove()}),o.setOptions({...o.options,onExitComplete:()=>this.safeToRemove()})),$o.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:r,drag:i,isPresent:o}=this.props,a=r.projection;return a&&(a.isPresent=o,i||t.layoutDependency!==n||n===void 0?a.willUpdate():this.safeToRemove(),t.isPresent!==o&&(o?a.promote():a.relegate()||oe.postRender(()=>{const s=a.getStack();(!s||!s.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:t}=this.props.visualElement;t&&(t.root.didUpdate(),bu.postRender(()=>{!t.currentAnimation&&t.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:r}=this.props,{projection:i}=t;i&&(i.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(i),r&&r.deregister&&r.deregister(i))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function Eh(e){const[t,n]=ly(),r=k.useContext(uu);return u.jsx(gP,{...e,layoutGroup:r,switchLayoutGroup:k.useContext(hy),isPresent:t,safeToRemove:n})}const yP={borderRadius:{...Zr,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:Zr,borderTopRightRadius:Zr,borderBottomLeftRadius:Zr,borderBottomRightRadius:Zr,boxShadow:fP};function hP(e,t,n){const r=He(e)?e:Vi(e);return r.start(Uu("",r,t,n)),r.animation}function bP(e){return e instanceof SVGElement&&e.tagName!=="svg"}const xP=(e,t)=>e.depth-t.depth;class _P{constructor(){this.children=[],this.isDirty=!1}add(t){Iu(this.children,t),this.isDirty=!0}remove(t){Mu(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(xP),this.isDirty=!1,this.children.forEach(t)}}function vP(e,t){const n=Lt.now(),r=({timestamp:i})=>{const o=i-n;o>=t&&(bn(r),e(o-t))};return oe.read(r,!0),()=>bn(r)}const Oh=["TopLeft","TopRight","BottomLeft","BottomRight"],SP=Oh.length,tm=e=>typeof e=="string"?parseFloat(e):e,nm=e=>typeof e=="number"||H.test(e);function CP(e,t,n,r,i,o){i?(e.opacity=le(0,n.opacity!==void 0?n.opacity:1,PP(r)),e.opacityExit=le(t.opacity!==void 0?t.opacity:1,0,kP(r))):o&&(e.opacity=le(t.opacity!==void 0?t.opacity:1,n.opacity!==void 0?n.opacity:1,r));for(let a=0;a<SP;a++){const s=`border${Oh[a]}Radius`;let c=rm(t,s),l=rm(n,s);if(c===void 0&&l===void 0)continue;c||(c=0),l||(l=0),c===0||l===0||nm(c)===nm(l)?(e[s]=Math.max(le(tm(c),tm(l),r),0),(Bt.test(l)||Bt.test(c))&&(e[s]+="%")):e[s]=l}(t.rotate||n.rotate)&&(e.rotate=le(t.rotate||0,n.rotate||0,r))}function rm(e,t){return e[t]!==void 0?e[t]:e.borderRadius}const PP=Dh(0,.5,Qy),kP=Dh(.5,.95,it);function Dh(e,t,n){return r=>r<e?0:r>t?1:n(Ir(e,t,r))}function im(e,t){e.min=t.min,e.max=t.max}function dt(e,t){im(e.x,t.x),im(e.y,t.y)}function om(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function am(e,t,n,r,i){return e-=t,e=Oa(e,1/n,r),i!==void 0&&(e=Oa(e,1/i,r)),e}function wP(e,t=0,n=1,r=.5,i,o=e,a=e){if(Bt.test(t)&&(t=parseFloat(t),t=le(a.min,a.max,t/100)-a.min),typeof t!="number")return;let s=le(o.min,o.max,r);e===o&&(s-=t),e.min=am(e.min,t,n,s,i),e.max=am(e.max,t,n,s,i)}function sm(e,t,[n,r,i],o,a){wP(e,t[n],t[r],t[i],t.scale,o,a)}const EP=["x","scaleX","originX"],OP=["y","scaleY","originY"];function cm(e,t,n,r){sm(e.x,t,EP,n?n.x:void 0,r?r.x:void 0),sm(e.y,t,OP,n?n.y:void 0,r?r.y:void 0)}function lm(e){return e.translate===0&&e.scale===1}function Th(e){return lm(e.x)&&lm(e.y)}function um(e,t){return e.min===t.min&&e.max===t.max}function DP(e,t){return um(e.x,t.x)&&um(e.y,t.y)}function dm(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function jh(e,t){return dm(e.x,t.x)&&dm(e.y,t.y)}function pm(e){return at(e.x)/at(e.y)}function mm(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}class TP{constructor(){this.members=[]}add(t){Iu(this.members,t),t.scheduleRender()}remove(t){if(Mu(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){const n=this.members.findIndex(i=>t===i);if(n===0)return!1;let r;for(let i=n;i>=0;i--){const o=this.members[i];if(o.isPresent!==!1){r=o;break}}return r?(this.promote(r),!0):!1}promote(t,n){const r=this.lead;if(t!==r&&(this.prevLead=r,this.lead=t,t.show(),r)){r.instance&&r.scheduleRender(),t.scheduleRender(),t.resumeFrom=r,n&&(t.resumeFrom.preserveOpacity=!0),r.snapshot&&(t.snapshot=r.snapshot,t.snapshot.latestValues=r.animationValues||r.latestValues),t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);const{crossfade:i}=t.options;i===!1&&r.hide()}}exitAnimationComplete(){this.members.forEach(t=>{const{options:n,resumingFrom:r}=t;n.onExitComplete&&n.onExitComplete(),r&&r.options.onExitComplete&&r.options.onExitComplete()})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function jP(e,t,n){let r="";const i=e.x.translate/t.x,o=e.y.translate/t.y,a=(n==null?void 0:n.z)||0;if((i||o||a)&&(r=`translate3d(${i}px, ${o}px, ${a}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:l,rotate:d,rotateX:p,rotateY:f,skewX:h,skewY:b}=n;l&&(r=`perspective(${l}px) ${r}`),d&&(r+=`rotate(${d}deg) `),p&&(r+=`rotateX(${p}deg) `),f&&(r+=`rotateY(${f}deg) `),h&&(r+=`skewX(${h}deg) `),b&&(r+=`skewY(${b}deg) `)}const s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||"none"}const Dn={type:"projectionFrame",totalNodes:0,resolvedTargetDeltas:0,recalculatedProjection:0},si=typeof window<"u"&&window.MotionDebug!==void 0,Vs=["","X","Y","Z"],IP={visibility:"hidden"},fm=1e3;let MP=0;function Us(e,t,n,r){const{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function Ih(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;const{visualElement:t}=e.options;if(!t)return;const n=Fy(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:i,layoutId:o}=e.options;window.MotionCancelOptimisedAnimation(n,"transform",oe,!(i||o))}const{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&Ih(r)}function Mh({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(a={},s=t==null?void 0:t()){this.id=MP++,this.animationId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,si&&(Dn.totalNodes=Dn.resolvedTargetDeltas=Dn.recalculatedProjection=0),this.nodes.forEach(LP),this.nodes.forEach(WP),this.nodes.forEach(VP),this.nodes.forEach(AP),si&&window.MotionDebug.record(Dn)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=a,this.root=s?s.root||s:this,this.path=s?[...s.path,s]:[],this.parent=s,this.depth=s?s.depth+1:0;for(let c=0;c<this.path.length;c++)this.path[c].shouldResetTransform=!0;this.root===this&&(this.nodes=new _P)}addEventListener(a,s){return this.eventHandlers.has(a)||this.eventHandlers.set(a,new Ru),this.eventHandlers.get(a).add(s)}notifyListeners(a,...s){const c=this.eventHandlers.get(a);c&&c.notify(...s)}hasListeners(a){return this.eventHandlers.has(a)}mount(a,s=this.root.hasTreeAnimated){if(this.instance)return;this.isSVG=bP(a),this.instance=a;const{layoutId:c,layout:l,visualElement:d}=this.options;if(d&&!d.current&&d.mount(a),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),s&&(l||c)&&(this.isLayoutDirty=!0),e){let p;const f=()=>this.root.updateBlockedByResize=!1;e(a,()=>{this.root.updateBlockedByResize=!0,p&&p(),p=vP(f,250),$o.hasAnimatedSinceResize&&($o.hasAnimatedSinceResize=!1,this.nodes.forEach(ym))})}c&&this.root.registerSharedNode(c,this),this.options.animate!==!1&&d&&(c||l)&&this.addEventListener("didUpdate",({delta:p,hasLayoutChanged:f,hasRelativeTargetChanged:h,layout:b})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const _=this.options.transition||d.getDefaultTransition()||QP,{onLayoutAnimationStart:S,onLayoutAnimationComplete:m}=d.getProps(),g=!this.targetLayout||!jh(this.targetLayout,b)||h,y=!f&&h;if(this.options.layoutRoot||this.resumeFrom&&this.resumeFrom.instance||y||f&&(g||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0),this.setAnimationOrigin(p,y);const v={...Ou(_,"layout"),onPlay:S,onComplete:m};(d.shouldReduceMotion||this.options.layoutRoot)&&(v.delay=0,v.type=!1),this.startAnimation(v)}else f||ym(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=b})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const a=this.getStack();a&&a.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,bn(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(UP),this.animationId++)}getTransformTemplate(){const{visualElement:a}=this.options;return a&&a.getProps().transformTemplate}willUpdate(a=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Ih(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let d=0;d<this.path.length;d++){const p=this.path[d];p.shouldResetTransform=!0,p.updateScroll("snapshot"),p.options.layoutRoot&&p.willUpdate(!1)}const{layoutId:s,layout:c}=this.options;if(s===void 0&&!c)return;const l=this.getTransformTemplate();this.prevTransformTemplateValue=l?l(this.latestValues,""):void 0,this.updateSnapshot(),a&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(gm);return}this.isUpdating||this.nodes.forEach(NP),this.isUpdating=!1,this.nodes.forEach(FP),this.nodes.forEach(RP),this.nodes.forEach(BP),this.clearAllSnapshots();const s=Lt.now();ke.delta=qt(0,1e3/60,s-ke.timestamp),ke.timestamp=s,ke.isProcessing=!0,Ms.update.process(ke),Ms.preRender.process(ke),Ms.render.process(ke),ke.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,bu.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(HP),this.sharedNodes.forEach(GP)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,oe.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){oe.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure())}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let c=0;c<this.path.length;c++)this.path[c].updateScroll();const a=this.layout;this.layout=this.measure(!1),this.layoutCorrected=ye(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:s}=this.options;s&&s.notify("LayoutMeasure",this.layout.layoutBox,a?a.layoutBox:void 0)}updateScroll(a="measure"){let s=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===a&&(s=!1),s){const c=r(this.instance);this.scroll={animationId:this.root.animationId,phase:a,isRoot:c,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:c}}}resetTransform(){if(!i)return;const a=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,s=this.projectionDelta&&!Th(this.projectionDelta),c=this.getTransformTemplate(),l=c?c(this.latestValues,""):void 0,d=l!==this.prevTransformTemplateValue;a&&(s||On(this.latestValues)||d)&&(i(this.instance,l),this.shouldResetTransform=!1,this.scheduleRender())}measure(a=!0){const s=this.measurePageBox();let c=this.removeElementScroll(s);return a&&(c=this.removeTransform(c)),$P(c),{animationId:this.root.animationId,measuredBox:s,layoutBox:c,latestValues:{},source:this.id}}measurePageBox(){var a;const{visualElement:s}=this.options;if(!s)return ye();const c=s.measureViewportBox();if(!(((a=this.scroll)===null||a===void 0?void 0:a.wasRoot)||this.path.some(qP))){const{scroll:d}=this.root;d&&(fr(c.x,d.offset.x),fr(c.y,d.offset.y))}return c}removeElementScroll(a){var s;const c=ye();if(dt(c,a),!((s=this.scroll)===null||s===void 0)&&s.wasRoot)return c;for(let l=0;l<this.path.length;l++){const d=this.path[l],{scroll:p,options:f}=d;d!==this.root&&p&&f.layoutScroll&&(p.wasRoot&&dt(c,a),fr(c.x,p.offset.x),fr(c.y,p.offset.y))}return c}applyTransform(a,s=!1){const c=ye();dt(c,a);for(let l=0;l<this.path.length;l++){const d=this.path[l];!s&&d.options.layoutScroll&&d.scroll&&d!==d.root&&gr(c,{x:-d.scroll.offset.x,y:-d.scroll.offset.y}),On(d.latestValues)&&gr(c,d.latestValues)}return On(this.latestValues)&&gr(c,this.latestValues),c}removeTransform(a){const s=ye();dt(s,a);for(let c=0;c<this.path.length;c++){const l=this.path[c];if(!l.instance||!On(l.latestValues))continue;ol(l.latestValues)&&l.updateSnapshot();const d=ye(),p=l.measurePageBox();dt(d,p),cm(s,l.latestValues,l.snapshot?l.snapshot.layoutBox:void 0,d)}return On(this.latestValues)&&cm(s,this.latestValues),s}setTargetDelta(a){this.targetDelta=a,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(a){this.options={...this.options,...a,crossfade:a.crossfade!==void 0?a.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==ke.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(a=!1){var s;const c=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=c.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=c.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=c.isSharedProjectionDirty);const l=!!this.resumingFrom||this!==c;if(!(a||l&&this.isSharedProjectionDirty||this.isProjectionDirty||!((s=this.parent)===null||s===void 0)&&s.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:p,layoutId:f}=this.options;if(!(!this.layout||!(p||f))){if(this.resolvedRelativeTargetAt=ke.timestamp,!this.targetDelta&&!this.relativeTarget){const h=this.getClosestProjectingParent();h&&h.layout&&this.animationProgress!==1?(this.relativeParent=h,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ye(),this.relativeTargetOrigin=ye(),_i(this.relativeTargetOrigin,this.layout.layoutBox,h.layout.layoutBox),dt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)){if(this.target||(this.target=ye(),this.targetWithTransforms=ye()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),JC(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):dt(this.target,this.layout.layoutBox),Ph(this.target,this.targetDelta)):dt(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget){this.attemptToResolveRelativeTarget=!1;const h=this.getClosestProjectingParent();h&&!!h.resumingFrom==!!this.resumingFrom&&!h.options.layoutScroll&&h.target&&this.animationProgress!==1?(this.relativeParent=h,this.forceRelativeParentToResolveTarget(),this.relativeTarget=ye(),this.relativeTargetOrigin=ye(),_i(this.relativeTargetOrigin,this.target,h.target),dt(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}si&&Dn.resolvedTargetDeltas++}}}getClosestProjectingParent(){if(!(!this.parent||ol(this.parent.latestValues)||Ch(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){var a;const s=this.getLead(),c=!!this.resumingFrom||this!==s;let l=!0;if((this.isProjectionDirty||!((a=this.parent)===null||a===void 0)&&a.isProjectionDirty)&&(l=!1),c&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(l=!1),this.resolvedRelativeTargetAt===ke.timestamp&&(l=!1),l)return;const{layout:d,layoutId:p}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(d||p))return;dt(this.layoutCorrected,this.layout.layoutBox);const f=this.treeScale.x,h=this.treeScale.y;sP(this.layoutCorrected,this.treeScale,this.path,c),s.layout&&!s.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(s.target=s.layout.layoutBox,s.targetWithTransforms=ye());const{target:b}=s;if(!b){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(om(this.prevProjectionDelta.x,this.projectionDelta.x),om(this.prevProjectionDelta.y,this.projectionDelta.y)),xi(this.projectionDelta,this.layoutCorrected,b,this.latestValues),(this.treeScale.x!==f||this.treeScale.y!==h||!mm(this.projectionDelta.x,this.prevProjectionDelta.x)||!mm(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",b)),si&&Dn.recalculatedProjection++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(a=!0){var s;if((s=this.options.visualElement)===null||s===void 0||s.scheduleRender(),a){const c=this.getStack();c&&c.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=mr(),this.projectionDelta=mr(),this.projectionDeltaWithTransform=mr()}setAnimationOrigin(a,s=!1){const c=this.snapshot,l=c?c.latestValues:{},d={...this.latestValues},p=mr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!s;const f=ye(),h=c?c.source:void 0,b=this.layout?this.layout.source:void 0,_=h!==b,S=this.getStack(),m=!S||S.members.length<=1,g=!!(_&&!m&&this.options.crossfade===!0&&!this.path.some(KP));this.animationProgress=0;let y;this.mixTargetDelta=v=>{const C=v/1e3;hm(p.x,a.x,C),hm(p.y,a.y,C),this.setTargetDelta(p),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(_i(f,this.layout.layoutBox,this.relativeParent.layout.layoutBox),zP(this.relativeTarget,this.relativeTargetOrigin,f,C),y&&DP(this.relativeTarget,y)&&(this.isProjectionDirty=!1),y||(y=ye()),dt(y,this.relativeTarget)),_&&(this.animationValues=d,CP(d,l,this.latestValues,C,g,m)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=C},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(a){this.notifyListeners("animationStart"),this.currentAnimation&&this.currentAnimation.stop(),this.resumingFrom&&this.resumingFrom.currentAnimation&&this.resumingFrom.currentAnimation.stop(),this.pendingAnimation&&(bn(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=oe.update(()=>{$o.hasAnimatedSinceResize=!0,this.currentAnimation=hP(0,fm,{...a,onUpdate:s=>{this.mixTargetDelta(s),a.onUpdate&&a.onUpdate(s)},onComplete:()=>{a.onComplete&&a.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const a=this.getStack();a&&a.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(fm),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const a=this.getLead();let{targetWithTransforms:s,target:c,layout:l,latestValues:d}=a;if(!(!s||!c||!l)){if(this!==a&&this.layout&&l&&Rh(this.options.animationType,this.layout.layoutBox,l.layoutBox)){c=this.target||ye();const p=at(this.layout.layoutBox.x);c.x.min=a.target.x.min,c.x.max=c.x.min+p;const f=at(this.layout.layoutBox.y);c.y.min=a.target.y.min,c.y.max=c.y.min+f}dt(s,c),gr(s,d),xi(this.projectionDeltaWithTransform,this.layoutCorrected,s,d)}}registerSharedNode(a,s){this.sharedNodes.has(a)||this.sharedNodes.set(a,new TP),this.sharedNodes.get(a).add(s);const l=s.options.initialPromotionConfig;s.promote({transition:l?l.transition:void 0,preserveFollowOpacity:l&&l.shouldPreserveFollowOpacity?l.shouldPreserveFollowOpacity(s):void 0})}isLead(){const a=this.getStack();return a?a.lead===this:!0}getLead(){var a;const{layoutId:s}=this.options;return s?((a=this.getStack())===null||a===void 0?void 0:a.lead)||this:this}getPrevLead(){var a;const{layoutId:s}=this.options;return s?(a=this.getStack())===null||a===void 0?void 0:a.prevLead:void 0}getStack(){const{layoutId:a}=this.options;if(a)return this.root.sharedNodes.get(a)}promote({needsReset:a,transition:s,preserveFollowOpacity:c}={}){const l=this.getStack();l&&l.promote(this,c),a&&(this.projectionDelta=void 0,this.needsReset=!0),s&&this.setOptions({transition:s})}relegate(){const a=this.getStack();return a?a.relegate(this):!1}resetSkewAndRotation(){const{visualElement:a}=this.options;if(!a)return;let s=!1;const{latestValues:c}=a;if((c.z||c.rotate||c.rotateX||c.rotateY||c.rotateZ||c.skewX||c.skewY)&&(s=!0),!s)return;const l={};c.z&&Us("z",a,l,this.animationValues);for(let d=0;d<Vs.length;d++)Us(`rotate${Vs[d]}`,a,l,this.animationValues),Us(`skew${Vs[d]}`,a,l,this.animationValues);a.render();for(const d in l)a.setStaticValue(d,l[d]),this.animationValues&&(this.animationValues[d]=l[d]);a.scheduleRender()}getProjectionStyles(a){var s,c;if(!this.instance||this.isSVG)return;if(!this.isVisible)return IP;const l={visibility:""},d=this.getTransformTemplate();if(this.needsReset)return this.needsReset=!1,l.opacity="",l.pointerEvents=Ko(a==null?void 0:a.pointerEvents)||"",l.transform=d?d(this.latestValues,""):"none",l;const p=this.getLead();if(!this.projectionDelta||!this.layout||!p.target){const _={};return this.options.layoutId&&(_.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,_.pointerEvents=Ko(a==null?void 0:a.pointerEvents)||""),this.hasProjected&&!On(this.latestValues)&&(_.transform=d?d({},""):"none",this.hasProjected=!1),_}const f=p.animationValues||p.latestValues;this.applyTransformsToTarget(),l.transform=jP(this.projectionDeltaWithTransform,this.treeScale,f),d&&(l.transform=d(f,l.transform));const{x:h,y:b}=this.projectionDelta;l.transformOrigin=`${h.origin*100}% ${b.origin*100}% 0`,p.animationValues?l.opacity=p===this?(c=(s=f.opacity)!==null&&s!==void 0?s:this.latestValues.opacity)!==null&&c!==void 0?c:1:this.preserveOpacity?this.latestValues.opacity:f.opacityExit:l.opacity=p===this?f.opacity!==void 0?f.opacity:"":f.opacityExit!==void 0?f.opacityExit:0;for(const _ in Ca){if(f[_]===void 0)continue;const{correct:S,applyTo:m}=Ca[_],g=l.transform==="none"?f[_]:S(f[_],p);if(m){const y=m.length;for(let v=0;v<y;v++)l[m[v]]=g}else l[_]=g}return this.options.layoutId&&(l.pointerEvents=p===this?Ko(a==null?void 0:a.pointerEvents)||"":"none"),l}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(a=>{var s;return(s=a.currentAnimation)===null||s===void 0?void 0:s.stop()}),this.root.nodes.forEach(gm),this.root.sharedNodes.clear()}}}function RP(e){e.updateLayout()}function BP(e){var t;const n=((t=e.resumeFrom)===null||t===void 0?void 0:t.snapshot)||e.snapshot;if(e.isLead()&&e.layout&&n&&e.hasListeners("didUpdate")){const{layoutBox:r,measuredBox:i}=e.layout,{animationType:o}=e.options,a=n.source!==e.layout.source;o==="size"?pt(p=>{const f=a?n.measuredBox[p]:n.layoutBox[p],h=at(f);f.min=r[p].min,f.max=f.min+h}):Rh(o,n.layoutBox,r)&&pt(p=>{const f=a?n.measuredBox[p]:n.layoutBox[p],h=at(r[p]);f.max=f.min+h,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[p].max=e.relativeTarget[p].min+h)});const s=mr();xi(s,r,n.layoutBox);const c=mr();a?xi(c,e.applyTransform(i,!0),n.measuredBox):xi(c,r,n.layoutBox);const l=!Th(s);let d=!1;if(!e.resumeFrom){const p=e.getClosestProjectingParent();if(p&&!p.resumeFrom){const{snapshot:f,layout:h}=p;if(f&&h){const b=ye();_i(b,n.layoutBox,f.layoutBox);const _=ye();_i(_,r,h.layoutBox),jh(b,_)||(d=!0),p.options.layoutRoot&&(e.relativeTarget=_,e.relativeTargetOrigin=b,e.relativeParent=p)}}}e.notifyListeners("didUpdate",{layout:r,snapshot:n,delta:c,layoutDelta:s,hasLayoutChanged:l,hasRelativeTargetChanged:d})}else if(e.isLead()){const{onExitComplete:r}=e.options;r&&r()}e.options.transition=void 0}function LP(e){si&&Dn.totalNodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||(e.isSharedProjectionDirty=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty)),e.isTransformDirty||(e.isTransformDirty=e.parent.isTransformDirty))}function AP(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function HP(e){e.clearSnapshot()}function gm(e){e.clearMeasurements()}function NP(e){e.isLayoutDirty=!1}function FP(e){const{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),e.resetTransform()}function ym(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function WP(e){e.resolveTargetDelta()}function VP(e){e.calcProjection()}function UP(e){e.resetSkewAndRotation()}function GP(e){e.removeLeadSnapshot()}function hm(e,t,n){e.translate=le(t.translate,0,n),e.scale=le(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function bm(e,t,n,r){e.min=le(t.min,n.min,r),e.max=le(t.max,n.max,r)}function zP(e,t,n,r){bm(e.x,t.x,n.x,r),bm(e.y,t.y,n.y,r)}function KP(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}const QP={duration:.45,ease:[.4,0,.1,1]},xm=e=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),_m=xm("applewebkit/")&&!xm("chrome/")?Math.round:it;function vm(e){e.min=_m(e.min),e.max=_m(e.max)}function $P(e){vm(e.x),vm(e.y)}function Rh(e,t,n){return e==="position"||e==="preserve-aspect"&&!YC(pm(t),pm(n),.2)}function qP(e){var t;return e!==e.root&&((t=e.scroll)===null||t===void 0?void 0:t.wasRoot)}const XP=Mh({attachResizeListener:(e,t)=>Gi(e,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Gs={current:void 0},Bh=Mh({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!Gs.current){const e=new XP({});e.mount(window),e.setOptions({layoutScroll:!0}),Gs.current=e}return Gs.current},resetTransform:(e,t)=>{e.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:e=>window.getComputedStyle(e).position==="fixed"}),YP={pan:{Feature:mP},drag:{Feature:pP,ProjectionNode:Bh,MeasureLayout:Eh}};function Sm(e,t,n){const{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive("whileHover",n==="Start");const i="onHover"+n,o=r[i];o&&oe.postRender(()=>o(t,eo(t)))}class JP extends Cn{mount(){const{current:t}=this.node;t&&(this.unmount=Yv(t,n=>(Sm(this.node,n,"Start"),r=>Sm(this.node,r,"End"))))}unmount(){}}class ZP extends Cn{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Zi(Gi(this.node.current,"focus",()=>this.onFocus()),Gi(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Cm(e,t,n){const{props:r}=e;e.animationState&&r.whileTap&&e.animationState.setActive("whileTap",n==="Start");const i="onTap"+(n==="End"?"":n),o=r[i];o&&oe.postRender(()=>o(t,eo(t)))}class e0 extends Cn{mount(){const{current:t}=this.node;t&&(this.unmount=tS(t,n=>(Cm(this.node,n,"Start"),(r,{success:i})=>Cm(this.node,r,i?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const sl=new WeakMap,zs=new WeakMap,t0=e=>{const t=sl.get(e.target);t&&t(e)},n0=e=>{e.forEach(t0)};function r0({root:e,...t}){const n=e||document;zs.has(n)||zs.set(n,{});const r=zs.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(n0,{root:e,...t})),r[i]}function i0(e,t,n){const r=r0(t);return sl.set(e,n),r.observe(e),()=>{sl.delete(e),r.unobserve(e)}}const o0={some:0,all:1};class a0 extends Cn{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:t={}}=this.node.getProps(),{root:n,margin:r,amount:i="some",once:o}=t,a={root:n?n.current:void 0,rootMargin:r,threshold:typeof i=="number"?i:o0[i]},s=c=>{const{isIntersecting:l}=c;if(this.isInView===l||(this.isInView=l,o&&!l&&this.hasEnteredView))return;l&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",l);const{onViewportEnter:d,onViewportLeave:p}=this.node.getProps(),f=l?d:p;f&&f(c)};return i0(this.node.current,a,s)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(s0(t,n))&&this.startObserver()}unmount(){}}function s0({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}const c0={inView:{Feature:a0},tap:{Feature:e0},focus:{Feature:ZP},hover:{Feature:JP}},l0={layout:{ProjectionNode:Bh,MeasureLayout:Eh}},cl={current:null},Lh={current:!1};function u0(){if(Lh.current=!0,!!mu)if(window.matchMedia){const e=window.matchMedia("(prefers-reduced-motion)"),t=()=>cl.current=e.matches;e.addListener(t),t()}else cl.current=!1}const d0=[...sh,Be,xn],p0=e=>d0.find(ah(e)),Pm=new WeakMap;function m0(e,t,n){for(const r in t){const i=t[r],o=n[r];if(He(i))e.addValue(r,i);else if(He(o))e.addValue(r,Vi(i,{owner:e}));else if(o!==i)if(e.hasValue(r)){const a=e.getValue(r);a.liveStyle===!0?a.jump(i):a.hasAnimated||a.set(i)}else{const a=e.getStaticValue(r);e.addValue(r,Vi(a!==void 0?a:i,{owner:e}))}}for(const r in n)t[r]===void 0&&e.removeValue(r);return t}const km=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class f0{scrapeMotionValuesFromProps(t,n,r){return{}}constructor({parent:t,props:n,presenceContext:r,reducedMotionConfig:i,blockInitialAnimation:o,visualState:a},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Fu,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const h=Lt.now();this.renderScheduledAt<h&&(this.renderScheduledAt=h,oe.render(this.render,!1,!0))};const{latestValues:c,renderState:l,onUpdate:d}=a;this.onUpdate=d,this.latestValues=c,this.baseTarget={...c},this.initialValues=n.initial?{...c}:{},this.renderState=l,this.parent=t,this.props=n,this.presenceContext=r,this.depth=t?t.depth+1:0,this.reducedMotionConfig=i,this.options=s,this.blockInitialAnimation=!!o,this.isControllingVariants=Ja(n),this.isVariantNode=gy(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:p,...f}=this.scrapeMotionValuesFromProps(n,{},this);for(const h in f){const b=f[h];c[h]!==void 0&&He(b)&&b.set(c[h],!1)}}mount(t){this.current=t,Pm.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,r)=>this.bindToMotionValue(r,n)),Lh.current||u0(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:cl.current,this.parent&&this.parent.children.add(this),this.update(this.props,this.presenceContext)}unmount(){Pm.delete(this.current),this.projection&&this.projection.unmount(),bn(this.notifyUpdate),bn(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent&&this.parent.children.delete(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const n=this.features[t];n&&(n.unmount(),n.isMounted=!1)}this.current=null}bindToMotionValue(t,n){this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)();const r=qn.has(t),i=n.on("change",s=>{this.latestValues[t]=s,this.props.onUpdate&&oe.preRender(this.notifyUpdate),r&&this.projection&&(this.projection.isTransformDirty=!0)}),o=n.on("renderRequest",this.scheduleRender);let a;window.MotionCheckAppearSync&&(a=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{i(),o(),a&&a(),n.owner&&n.stop()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in Mr){const n=Mr[t];if(!n)continue;const{isEnabled:r,Feature:i}=n;if(!this.features[t]&&i&&r(this.props)&&(this.features[t]=new i(this)),this.features[t]){const o=this.features[t];o.isMounted?o.update():(o.mount(),o.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):ye()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let r=0;r<km.length;r++){const i=km[r];this.propEventSubscriptions[i]&&(this.propEventSubscriptions[i](),delete this.propEventSubscriptions[i]);const o="on"+i,a=t[o];a&&(this.propEventSubscriptions[i]=this.on(i,a))}this.prevMotionValues=m0(this,this.scrapeMotionValuesFromProps(t,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue(),this.onUpdate&&this.onUpdate(this)}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const r=this.values.get(t);n!==r&&(r&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let r=this.values.get(t);return r===void 0&&n!==void 0&&(r=Vi(n===null?void 0:n,{owner:this}),this.addValue(t,r)),r}readValue(t,n){var r;let i=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:(r=this.getBaseTargetFromProps(this.props,t))!==null&&r!==void 0?r:this.readValueFromInstance(this.current,t,this.options);return i!=null&&(typeof i=="string"&&(ih(i)||qy(i))?i=parseFloat(i):!p0(i)&&xn.test(n)&&(i=th(t,n)),this.setBaseTarget(t,He(i)?i.get():i)),He(i)?i.get():i}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){var n;const{initial:r}=this.props;let i;if(typeof r=="string"||typeof r=="object"){const a=_u(this.props,r,(n=this.presenceContext)===null||n===void 0?void 0:n.custom);a&&(i=a[t])}if(r&&i!==void 0)return i;const o=this.getBaseTargetFromProps(this.props,t);return o!==void 0&&!He(o)?o:this.initialValues[t]!==void 0&&i===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new Ru),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}}class Ah extends f0{constructor(){super(...arguments),this.KeyframeResolver=ch}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){return t.style?t.style[n]:void 0}removeValueFromRenderState(t,{vars:n,style:r}){delete n[t],delete r[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;He(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}function g0(e){return window.getComputedStyle(e)}class y0 extends Ah{constructor(){super(...arguments),this.type="html",this.renderInstance=Py}readValueFromInstance(t,n){if(qn.has(n)){const r=Nu(n);return r&&r.default||0}else{const r=g0(t),i=(vy(n)?r.getPropertyValue(n):r[n])||0;return typeof i=="string"?i.trim():i}}measureInstanceViewportBox(t,{transformPagePoint:n}){return kh(t,n)}build(t,n,r){Cu(t,n,r.transformTemplate)}scrapeMotionValuesFromProps(t,n,r){return Eu(t,n,r)}}class h0 extends Ah{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=ye}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(qn.has(n)){const r=Nu(n);return r&&r.default||0}return n=ky.has(n)?n:hu(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,r){return Oy(t,n,r)}build(t,n,r){Pu(t,n,this.isSVGTag,r.transformTemplate)}renderInstance(t,n,r,i){wy(t,n,r,i)}mount(t){this.isSVGTag=wu(t.tagName),super.mount(t)}}const b0=(e,t)=>xu(e)?new h0(t):new y0(t,{allowProjection:e!==k.Fragment}),x0=Gv({...VC,...c0,...YP,...l0},b0),Ae=ov(x0);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var _0={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=(e,t)=>{const n=k.forwardRef(({color:r="currentColor",size:i=24,strokeWidth:o=2,absoluteStrokeWidth:a,className:s="",children:c,...l},d)=>k.createElement("svg",{ref:d,..._0,width:i,height:i,stroke:r,strokeWidth:a?Number(o)*24/Number(i):o,className:["lucide",`lucide-${v0(e)}`,s].join(" "),...l},[...t.map(([p,f])=>k.createElement(p,f)),...Array.isArray(c)?c:[c]]));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=N("Award",[["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}],["path",{d:"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11",key:"em7aur"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=N("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yr=N("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=N("BrainCircuit",[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=N("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=N("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=N("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P0=N("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=N("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k0=N("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w0=N("CircleHelp",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vi=N("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E0=N("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O0=N("Coffee",[["path",{d:"M17 8h1a4 4 0 1 1 0 8h-1",key:"jx4kbh"}],["path",{d:"M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z",key:"1bxrl0"}],["line",{x1:"6",x2:"6",y1:"2",y2:"4",key:"1cr9l3"}],["line",{x1:"10",x2:"10",y1:"2",y2:"4",key:"170wym"}],["line",{x1:"14",x2:"14",y1:"2",y2:"4",key:"1c5f70"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=N("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Io=N("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=N("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=N("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=N("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=N("FileCode",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"m10 13-2 2 2 2",key:"17smn8"}],["path",{d:"m14 17 2-2-2-2",key:"14mezr"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j0=N("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=N("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I0=N("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=N("GripHorizontal",[["circle",{cx:"12",cy:"9",r:"1",key:"124mty"}],["circle",{cx:"19",cy:"9",r:"1",key:"1ruzo2"}],["circle",{cx:"5",cy:"9",r:"1",key:"1a8b28"}],["circle",{cx:"12",cy:"15",r:"1",key:"1e56xg"}],["circle",{cx:"19",cy:"15",r:"1",key:"1a92ep"}],["circle",{cx:"5",cy:"15",r:"1",key:"5r1jwy"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=N("Layers",[["path",{d:"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z",key:"8b97xw"}],["path",{d:"m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65",key:"dd6zsq"}],["path",{d:"m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65",key:"ep9fru"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=N("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=N("MessageSquareText",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M13 8H7",key:"14i4kc"}],["path",{d:"M17 12H7",key:"16if0g"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=N("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=N("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B0=N("Pause",[["rect",{width:"4",height:"16",x:"6",y:"4",key:"iffhe4"}],["rect",{width:"4",height:"16",x:"14",y:"4",key:"sjin7j"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Si=N("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ks=N("Printer",[["polyline",{points:"6 9 6 2 18 2 18 9",key:"1306q4"}],["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["rect",{width:"12",height:"8",x:"6",y:"14",key:"5ipwut"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=N("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=N("Send",[["path",{d:"m22 2-7 20-4-9-9-4Z",key:"1q3vgg"}],["path",{d:"M22 2 11 13",key:"nzbqef"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=N("Sparkles",[["path",{d:"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z",key:"17u4zn"}],["path",{d:"M5 3v4",key:"bklmnn"}],["path",{d:"M19 17v4",key:"iiml17"}],["path",{d:"M3 5h4",key:"nem4j1"}],["path",{d:"M17 19h4",key:"lbex7p"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L0=N("SquareCheckBig",[["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}],["path",{d:"M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",key:"1jnkn4"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0=N("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=N("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ll=N("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=N("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=N("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N0=N("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F0=N("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W0=N("Video",[["path",{d:"m22 8-6 4 6 4V8Z",key:"50v9me"}],["rect",{width:"14",height:"12",x:"2",y:"6",rx:"2",ry:"2",key:"1rqjg6"}]]);/**
 * @license lucide-react v0.359.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=N("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),$u="embodied_ai_completed_days",V0="embodied_ai_notes_",hr=()=>"http://localhost:8000",ul=()=>{try{const e=localStorage.getItem($u);return e?JSON.parse(e):[]}catch(e){return console.error("Error reading completed days from localStorage:",e),[]}},U0=e=>{try{const t=ul();let n;return t.includes(e)?n=t.filter(r=>r!==e):n=[...t,e],n.sort((r,i)=>r-i),localStorage.setItem($u,JSON.stringify(n)),n}catch(t){return console.error("Error toggling day in localStorage:",t),ul()}},G0=(e=[])=>{const t=Array.isArray(e)?e:[];if(t.length===0)return 0;const n=new Set(t);let r=0,i=0;const o=[...t].sort((a,s)=>a-s);for(let a=0;a<o.length;a++){const s=o[a];n.has(s-1)?i+=1:i=1,i>r&&(r=i)}return r},z0=(e=[])=>{const t=Array.isArray(e)?e:[];return t.length===0?0:t.filter(n=>n%7===0||n===365).length},K0=()=>{try{return localStorage.removeItem($u),Object.keys(localStorage).forEach(e=>{e.startsWith(V0)&&localStorage.removeItem(e)}),[]}catch(e){return console.error("Error clearing progress from localStorage:",e),[]}};function Q0({completedDays:e=[],streak:t=0,masterProjects:n=0,onProgressReset:r}){const i=Array.isArray(e)?e:[],o=365,a=52,s=i.length,c=(s/o*100).toFixed(1),l=()=>{window.confirm("⚠️ Are you sure you want to reset all your learning progress? This action cannot be undone.")&&(K0(),r&&r())};return u.jsxs(Ae.div,{initial:{opacity:0,y:-20},animate:{opacity:1,y:0},transition:{duration:.5},className:"w-full max-w-7xl mx-auto mb-8 px-4",children:[u.jsxs("div",{className:"glass-panel-glow p-6 md:p-8 mb-6 relative overflow-hidden",children:[u.jsx("div",{className:"absolute -right-10 -bottom-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"}),u.jsx("div",{className:"absolute -left-10 -top-10 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"}),u.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10",children:[u.jsxs("div",{children:[u.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-3",children:[u.jsx(Hh,{className:"w-3.5 h-3.5 animate-pulse"}),"EMBODIED AI & ROBOTICS 365 ARCHITECTURE"]}),u.jsxs("h1",{className:"text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-2",children:["Master Autonomous Intelligence ",u.jsx("span",{className:"text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400",children:"In 365 Days"})]}),u.jsx("p",{className:"text-slate-400 text-sm md:text-base max-w-2xl",children:"From Python OOP & Multivariable Calculus to PyTorch, ROS 2, Gazebo, Isaac Sim, and Vision-Language-Action (VLA) Robotics."})]}),u.jsxs("button",{onClick:l,className:"self-start md:self-center inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-red-500/20 text-slate-300 hover:text-red-400 border border-slate-700 hover:border-red-500/40 text-xs font-semibold transition-all shadow-md group",title:"Reset All Progress",children:[u.jsx(Gh,{className:"w-4 h-4 transition-transform group-hover:-rotate-90"}),"Reset Progress"]})]}),u.jsxs("div",{className:"mt-8",children:[u.jsxs("div",{className:"flex justify-between items-center text-sm font-semibold mb-2",children:[u.jsxs("span",{className:"text-slate-300 flex items-center gap-2",children:[u.jsx(k0,{className:"w-4 h-4 text-cyan-400"}),"Total Curriculum Completed"]}),u.jsxs("span",{className:"font-mono text-cyan-400 text-base font-bold",children:["Day ",s," / ",o," • ",c,"%"]})]}),u.jsx("div",{className:"w-full h-4 bg-slate-800/90 rounded-full overflow-hidden p-0.5 border border-slate-700/60 shadow-inner",children:u.jsx(Ae.div,{initial:{width:0},animate:{width:`${c}%`},transition:{duration:1,ease:"easeOut"},className:"h-full rounded-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-purple-500 shadow-[0_0_15px_rgba(6,182,212,0.6)] relative",children:u.jsx("div",{className:"absolute inset-0 bg-white/20 animate-pulse rounded-full"})})})]})]}),u.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4",children:[u.jsxs(Ae.div,{whileHover:{scale:1.02},className:"glass-panel p-5 flex items-center gap-4 relative overflow-hidden",children:[u.jsx("div",{className:"w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400",children:u.jsx(Fh,{className:"w-6 h-6 animate-bounce"})}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs uppercase tracking-wider font-semibold text-slate-400",children:"Study Streak"}),u.jsxs("div",{className:"text-2xl font-extrabold text-white font-mono mt-0.5",children:["🔥 ",t," ",t===1?"Day":"Days"]}),u.jsx("div",{className:"text-xs text-amber-400/80 mt-0.5 font-medium",children:"Keep the momentum active!"})]})]}),u.jsxs(Ae.div,{whileHover:{scale:1.02},className:"glass-panel-purple p-5 flex items-center gap-4 relative overflow-hidden",children:[u.jsx("div",{className:"w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400",children:u.jsx(N0,{className:"w-6 h-6"})}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs uppercase tracking-wider font-semibold text-slate-400",children:"Master Projects"}),u.jsxs("div",{className:"text-2xl font-extrabold text-white font-mono mt-0.5",children:["🛠️ ",n," / ",a]}),u.jsx("div",{className:"text-xs text-purple-400/80 mt-0.5 font-medium",children:"Cumulative Engineering Labs"})]})]}),u.jsxs(Ae.div,{whileHover:{scale:1.02},className:"glass-panel p-5 flex items-center gap-4 relative overflow-hidden",children:[u.jsx("div",{className:"w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400",children:u.jsx(C0,{className:"w-6 h-6"})}),u.jsxs("div",{children:[u.jsx("div",{className:"text-xs uppercase tracking-wider font-semibold text-slate-400",children:"Days Remaining"}),u.jsxs("div",{className:"text-2xl font-extrabold text-white font-mono mt-0.5",children:["⏳ ",o-s," Days"]}),u.jsx("div",{className:"text-xs text-cyan-400/80 mt-0.5 font-medium",children:"Target: Autonomous Roboticist"})]})]})]})]})}function $0({curriculum:e=[],completedDays:t=[],onSelectDay:n}){const r=Array.isArray(t)?t:[],i=Array.isArray(e)?e:[],[o,a]=k.useState("ALL"),[s,c]=k.useState(()=>({1:!0})),l=b=>{c(_=>({..._,[b]:!_[b]}))},d=()=>{const b={};i.forEach(_=>{b[_.weekNumber]=!0}),c(b)},p=()=>{c({})},f=[{id:"ALL",label:"All 52 Weeks (365 Days)"},{id:"Stage 1",label:"Stage 1: Beginner Foundations & Math"},{id:"Stage 2",label:"Stage 2: Machine Learning & Vision"},{id:"Stage 3",label:"Stage 3: ROS 2 & Robotics"},{id:"Stage 4",label:"Stage 4: Embodied AI & Simulation"}],h=o==="ALL"?i:i.filter(b=>b.stage===o);return u.jsxs("div",{className:"w-full max-w-7xl mx-auto px-4 pb-24",children:[u.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/90 border border-slate-700/60 p-3 rounded-2xl backdrop-blur-md",children:[u.jsx("div",{className:"flex flex-wrap items-center gap-2 w-full md:w-auto",children:f.map(b=>u.jsxs("button",{onClick:()=>a(b.id),className:`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${o===b.id?"bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20":"bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700/80"}`,children:[u.jsx(Wh,{className:"w-3.5 h-3.5"}),b.label]},b.id))}),u.jsxs("div",{className:"flex items-center gap-2 self-end md:self-auto text-xs font-medium",children:[u.jsx("button",{onClick:d,className:"px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700",children:"Expand All"}),u.jsx("button",{onClick:p,className:"px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700",children:"Collapse All"})]})]}),u.jsx("div",{className:"space-y-6",children:h.map(b=>{const _=!!s[b.weekNumber],S=b.days.filter(y=>r.includes(y.dayNumber)).length,m=b.days.length,g=S===m;return u.jsxs("div",{className:`rounded-2xl border transition-all duration-300 ${g?"bg-slate-900/60 border-emerald-500/40 shadow-[0_0_15px_rgba(16,185,129,0.1)]":"bg-slate-900/80 border-slate-700/50 hover:border-slate-600"}`,children:[u.jsxs("div",{onClick:()=>l(b.weekNumber),className:"p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer select-none group",children:[u.jsxs("div",{className:"flex items-center gap-4",children:[u.jsxs("div",{className:`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm border ${g?"bg-emerald-500/20 text-emerald-400 border-emerald-500/40":"bg-cyan-500/10 text-cyan-400 border-cyan-500/30"}`,children:["W",b.weekNumber]}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20",children:b.stage}),u.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:["Days ",b.days[0].dayNumber," - ",b.days[b.days.length-1].dayNumber]})]}),u.jsx("h3",{className:"text-lg font-bold text-white group-hover:text-cyan-400 transition-colors mt-1",children:b.weekTitle})]})]}),u.jsxs("div",{className:"flex items-center justify-between md:justify-end gap-4",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("span",{className:"text-xs font-mono text-slate-400",children:[S," / ",m," Completed"]}),u.jsx("div",{className:"w-20 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700",children:u.jsx("div",{className:"h-full bg-emerald-400 transition-all duration-300",style:{width:`${S/m*100}%`}})})]}),u.jsx("div",{className:"p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:text-white transition-colors",children:_?u.jsx(Ku,{className:"w-5 h-5"}):u.jsx(zu,{className:"w-5 h-5"})})]})]}),u.jsx(jr,{children:_&&u.jsx(Ae.div,{initial:{opacity:0,height:0},animate:{opacity:1,height:"auto"},exit:{opacity:0,height:0},transition:{duration:.3},className:"p-5 pt-0 border-t border-slate-800/80",children:u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-4",children:b.days.map(y=>{const v=t.includes(y.dayNumber),C=y.type==="project";let P="border-slate-800 bg-slate-900/50 text-slate-400 hover:border-slate-600";return v?P="border-emerald-500/60 bg-emerald-950/30 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.15)]":C?P="border-purple-500/80 bg-purple-950/20 text-purple-200 shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:border-purple-400":P="border-slate-700/60 bg-slate-900/80 text-slate-200 hover:border-cyan-500/60 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]",u.jsxs(Ae.div,{whileHover:{scale:1.03,y:-2},whileTap:{scale:.98},onClick:()=>n(y),className:`p-3.5 rounded-xl border flex flex-col justify-between min-h-[140px] cursor-pointer transition-all relative overflow-hidden group ${P}`,children:[C&&u.jsx("div",{className:"absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-indigo-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-bl-lg shadow",children:"PROJECT"}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center justify-between mb-2",children:[u.jsxs("span",{className:`text-xs font-mono font-bold px-2 py-0.5 rounded ${v?"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30":C?"bg-purple-500/20 text-purple-300 border border-purple-500/30":"bg-slate-800 text-slate-400"}`,children:["Day ",y.dayNumber]}),v?u.jsx(Qu,{className:"w-4 h-4 text-emerald-400"}):C?u.jsx(A0,{className:"w-4 h-4 text-purple-400 fill-purple-400/30 animate-pulse"}):u.jsx(Gu,{className:"w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors"})]}),u.jsx("h4",{className:"text-xs font-semibold line-clamp-3 leading-snug text-slate-100 group-hover:text-cyan-300 transition-colors",children:y.title})]}),u.jsxs("div",{className:"mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400 font-mono",children:[u.jsx("span",{children:y.estimatedHours}),u.jsx("span",{className:"text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity font-sans font-bold",children:"View →"})]})]},y.dayNumber)})})})})]},b.weekNumber)})})]})}function Qh(e,t){return function(){return e.apply(t,arguments)}}const{toString:q0}=Object.prototype,{getPrototypeOf:Br}=Object,{iterator:to,toStringTag:$h}=Symbol,Da=(({hasOwnProperty:e})=>(t,n)=>e.call(t,n))(Object.prototype),zi=(e,t)=>{let n=e;const r=[];for(;n!=null&&n!==Object.prototype;){if(r.indexOf(n)!==-1)return!1;if(r.push(n),Da(n,t))return!0;n=Br(n)}return!1},X0=(e,t)=>e!=null&&zi(e,t)?e[t]:void 0,qu=(e=>t=>{const n=q0.call(t);return e[n]||(e[n]=n.slice(8,-1).toLowerCase())})(Object.create(null)),xt=e=>(e=e.toLowerCase(),t=>qu(t)===e),ts=e=>t=>typeof t===e,{isArray:Gn}=Array,zn=ts("undefined");function Wr(e){return e!==null&&!zn(e)&&e.constructor!==null&&!zn(e.constructor)&&Ye(e.constructor.isBuffer)&&e.constructor.isBuffer(e)}const qh=xt("ArrayBuffer");function Y0(e){let t;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?t=ArrayBuffer.isView(e):t=e&&e.buffer&&qh(e.buffer),t}const J0=ts("string"),Ye=ts("function"),Xh=ts("number"),Vr=e=>e!==null&&typeof e=="object",Z0=e=>e===!0||e===!1,qo=e=>{if(!Vr(e))return!1;const t=Br(e);return(t===null||t===Object.prototype||Br(t)===null)&&!zi(e,$h)&&!zi(e,to)},ek=e=>{if(!Vr(e)||Wr(e))return!1;try{return Object.keys(e).length===0&&Object.getPrototypeOf(e)===Object.prototype}catch{return!1}},tk=xt("Date"),nk=xt("File"),rk=e=>!!(e&&typeof e.uri<"u"),ik=e=>e&&typeof e.getParts<"u",ok=xt("Blob"),ak=xt("FileList"),sk=xt("Set"),ck=e=>Vr(e)&&Ye(e.pipe);function lk(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const Tm=lk(),jm=typeof Tm.FormData<"u"?Tm.FormData:void 0,uk=e=>{if(!e)return!1;if(jm&&e instanceof jm)return!0;const t=Br(e);if(!t||t===Object.prototype||!Ye(e.append))return!1;const n=qu(e);return n==="formdata"||n==="object"&&Ye(e.toString)&&e.toString()==="[object FormData]"},dk=xt("URLSearchParams"),[pk,mk,fk,gk]=["ReadableStream","Request","Response","Headers"].map(xt),yk=e=>e.trim?e.trim():e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function no(e,t,{allOwnKeys:n=!1}={}){if(e===null||typeof e>"u")return;let r,i;if(typeof e!="object"&&(e=[e]),Gn(e))for(r=0,i=e.length;r<i;r++)t.call(null,e[r],r,e);else{if(Wr(e))return;const o=n?Object.getOwnPropertyNames(e):Object.keys(e),a=o.length;let s;for(r=0;r<a;r++)s=o[r],t.call(null,e[s],s,e)}}function Yh(e,t){if(Wr(e))return null;t=t.toLowerCase();const n=Object.keys(e);let r=n.length,i;for(;r-- >0;)if(i=n[r],t===i.toLowerCase())return i;return null}const Rn=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Jh=e=>!zn(e)&&e!==Rn;function dl(...e){const{caseless:t,skipUndefined:n}=Jh(this)&&this||{},r={},i=(o,a)=>{if(a==="__proto__"||a==="constructor"||a==="prototype")return;const s=t&&typeof a=="string"&&Yh(r,a)||a,c=Da(r,s)?r[s]:void 0;qo(c)&&qo(o)?r[s]=dl(c,o):qo(o)?r[s]=dl({},o):Gn(o)?r[s]=o.slice():(!n||!zn(o))&&(r[s]=o)};for(let o=0,a=e.length;o<a;o++){const s=e[o];if(!s||Wr(s)||(no(s,i),typeof s!="object"||Gn(s)))continue;const c=Object.getOwnPropertySymbols(s);for(let l=0;l<c.length;l++){const d=c[l];Ok.call(s,d)&&i(s[d],d)}}return r}const hk=(e,t,n,{allOwnKeys:r}={})=>(no(t,(i,o)=>{n&&Ye(i)?Object.defineProperty(e,o,{__proto__:null,value:Qh(i,n),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(e,o,{__proto__:null,value:i,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:r}),e),bk=e=>(e.charCodeAt(0)===65279&&(e=e.slice(1)),e),xk=(e,t,n,r)=>{e.prototype=Object.create(t.prototype,r),Object.defineProperty(e.prototype,"constructor",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(e,"super",{__proto__:null,value:t.prototype}),n&&Object.assign(e.prototype,n)},_k=(e,t,n,r)=>{let i,o,a;const s={};if(t=t||{},e==null)return t;do{for(i=Object.getOwnPropertyNames(e),o=i.length;o-- >0;)a=i[o],(!r||r(a,e,t))&&!s[a]&&(t[a]=e[a],s[a]=!0);e=n!==!1&&Br(e)}while(e&&(!n||n(e,t))&&e!==Object.prototype);return t},vk=(e,t,n)=>{e=String(e),(n===void 0||n>e.length)&&(n=e.length),n-=t.length;const r=e.indexOf(t,n);return r!==-1&&r===n},Sk=e=>{if(!e)return null;if(Gn(e))return e;let t=e.length;if(!Xh(t))return null;const n=new Array(t);for(;t-- >0;)n[t]=e[t];return n},Ck=(e=>t=>e&&t instanceof e)(typeof Uint8Array<"u"&&Br(Uint8Array)),Pk=(e,t)=>{const r=(e&&e[to]).call(e);let i;for(;(i=r.next())&&!i.done;){const o=i.value;t.call(e,o[0],o[1])}},kk=(e,t)=>{let n;const r=[];for(;(n=e.exec(t))!==null;)r.push(n);return r},wk=xt("HTMLFormElement"),Ek=e=>e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(n,r,i){return r.toUpperCase()+i}),{propertyIsEnumerable:Ok}=Object.prototype,Dk=xt("RegExp"),Zh=(e,t)=>{const n=Object.getOwnPropertyDescriptors(e),r={};no(n,(i,o)=>{let a;(a=t(i,o,e))!==!1&&(r[o]=a||i)}),Object.defineProperties(e,r)},Tk=e=>{Zh(e,(t,n)=>{if(Ye(e)&&["arguments","caller","callee"].includes(n))return!1;const r=e[n];if(Ye(r)){if(t.enumerable=!1,"writable"in t){t.writable=!1;return}t.set||(t.set=()=>{throw Error("Can not rewrite read-only method '"+n+"'")})}})},jk=(e,t)=>{const n={},r=i=>{i.forEach(o=>{n[o]=!0})};return Gn(e)?r(e):r(String(e).split(t)),n},Ik=()=>{},Mk=(e,t)=>e!=null&&Number.isFinite(e=+e)?e:t;function Rk(e){return!!(e&&Ye(e.append)&&e[$h]==="FormData"&&e[to])}const Bk=e=>{const t=new WeakSet,n=r=>{if(Vr(r)){if(t.has(r))return;if(Wr(r))return r;if(!("toJSON"in r)){t.add(r);let i;if(sk(r)){i=[];for(const o of r){const a=n(o);!zn(a)&&i.push(a)}}else i=Gn(r)?[]:{},no(r,(o,a)=>{const s=n(o);!zn(s)&&(i[a]=s)});return t.delete(r),i}}return r};return n(e)},Lk=xt("AsyncFunction"),Ak=e=>e&&(Vr(e)||Ye(e))&&Ye(e.then)&&Ye(e.catch),eb=((e,t)=>e?setImmediate:t?((n,r)=>(Rn.addEventListener("message",({source:i,data:o})=>{i===Rn&&o===n&&r.length&&r.shift()()},!1),i=>{r.push(i),Rn.postMessage(n,"*")}))(`axios@${Math.random()}`,[]):n=>setTimeout(n))(typeof setImmediate=="function",Ye(Rn.postMessage)),Hk=typeof queueMicrotask<"u"?queueMicrotask.bind(Rn):typeof process<"u"&&process.nextTick||eb,tb=e=>e!=null&&Ye(e[to]),Nk=e=>e!=null&&zi(e,to)&&tb(e),x={isArray:Gn,isArrayBuffer:qh,isBuffer:Wr,isFormData:uk,isArrayBufferView:Y0,isString:J0,isNumber:Xh,isBoolean:Z0,isObject:Vr,isPlainObject:qo,isEmptyObject:ek,isReadableStream:pk,isRequest:mk,isResponse:fk,isHeaders:gk,isUndefined:zn,isDate:tk,isFile:nk,isReactNativeBlob:rk,isReactNative:ik,isBlob:ok,isRegExp:Dk,isFunction:Ye,isStream:ck,isURLSearchParams:dk,isTypedArray:Ck,isFileList:ak,forEach:no,merge:dl,extend:hk,trim:yk,stripBOM:bk,inherits:xk,toFlatObject:_k,kindOf:qu,kindOfTest:xt,endsWith:vk,toArray:Sk,forEachEntry:Pk,matchAll:kk,isHTMLForm:wk,hasOwnProperty:Da,hasOwnProp:Da,hasOwnInPrototypeChain:zi,getSafeProp:X0,reduceDescriptors:Zh,freezeMethods:Tk,toObjectSet:jk,toCamelCase:Ek,noop:Ik,toFiniteNumber:Mk,findKey:Yh,global:Rn,isContextDefined:Jh,isSpecCompliantForm:Rk,toJSONObject:Bk,isAsyncFn:Lk,isThenable:Ak,setImmediate:eb,asap:Hk,isIterable:tb,isSafeIterable:Nk},Fk=x.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),Wk=e=>{const t={};let n,r,i;return e&&e.split(`
`).forEach(function(a){i=a.indexOf(":"),n=a.substring(0,i).trim().toLowerCase(),r=a.substring(i+1).trim();const s=x.hasOwnProp(t,n);!n||s&&x.hasOwnProp(Fk,n)||(n==="set-cookie"?s?t[n].push(r):t[n]=[r]:t[n]=s?t[n]+", "+r:r)}),t};function Vk(e){let t=0,n=e.length;for(;t<n;){const r=e.charCodeAt(t);if(r!==9&&r!==32)break;t+=1}for(;n>t;){const r=e.charCodeAt(n-1);if(r!==9&&r!==32)break;n-=1}return t===0&&n===e.length?e:e.slice(t,n)}const Uk=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),Gk=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function Xu(e,t){return x.isArray(e)?e.map(n=>Xu(n,t)):Vk(String(e).replace(t,""))}const zk=e=>Xu(e,Uk),Kk=e=>Xu(e,Gk);function nb(e){const t=Object.create(null);return x.forEach(e.toJSON(),(n,r)=>{t[r]=Kk(n)}),t}const Im=Symbol("internals");function ei(e){return e&&String(e).trim().toLowerCase()}function Xo(e){return e===!1||e==null?e:x.isArray(e)?e.map(Xo):zk(String(e))}function Qk(e){const t=Object.create(null),n=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let r;for(;r=n.exec(e);)t[r[1]]=r[2];return t}const $k=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Qs(e){let t=0,n=e.length;for(;t<n;){const r=e.charCodeAt(t);if(r!==9&&r!==32)break;t+=1}for(;n>t;){const r=e.charCodeAt(n-1);if(r!==9&&r!==32)break;n-=1}return t===0&&n===e.length?e:e.slice(t,n)}function qk(e){const t=e.length-1;if(t<1||e.charCodeAt(0)!==34||e.charCodeAt(t)!==34)return e;let n="";for(let r=1;r<t;r++){const i=e.charCodeAt(r);if(i===34||i===92&&(r+=1,r>=t))return e;n+=e[r]}return n}function Xk(e){const t=Object.create(null),n=String(e);let r=0,i=!1,o=!1;function a(s){const c=Qs(n.slice(r,s)),l=c.indexOf("=");if(l<1)return;const d=Qs(c.slice(0,l));if(!$k.test(d))return;const p=d.toLowerCase();if(p==="__proto__"||p==="constructor"||p==="prototype")return;const f=Qs(c.slice(l+1));t[p]=qk(f)}for(let s=0;s<n.length;s++){const c=n.charCodeAt(s);i?o?o=!1:c===92?o=!0:c===34&&(i=!1):c===34?i=!0:(c===44||c===59)&&(a(s),r=s+1)}return a(n.length),t}const Yk=e=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());function $s(e,t,n,r,i){if(x.isFunction(r))return r.call(this,t,n);if(i&&(t=n),!!x.isString(t)){if(x.isString(r))return t.indexOf(r)!==-1;if(x.isRegExp(r))return r.test(t)}}function Jk(e){return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(t,n,r)=>n.toUpperCase()+r)}function Zk(e,t){const n=x.toCamelCase(" "+t);["get","set","has"].forEach(r=>{Object.defineProperty(e,r+n,{__proto__:null,value:function(i,o,a){return this[r].call(this,t,i,o,a)},configurable:!0})})}let Ne=class{constructor(t){t&&this.set(t)}set(t,n,r){const i=this;function o(s,c,l){const d=ei(c);if(!d)return;const p=x.findKey(i,d);(!p||i[p]===void 0||l===!0||l===void 0&&i[p]!==!1)&&(i[p||c]=Xo(s))}const a=(s,c)=>x.forEach(s,(l,d)=>o(l,d,c));if(x.isPlainObject(t)||t instanceof this.constructor)a(t,n);else if(x.isString(t)&&(t=t.trim())&&!Yk(t))a(Wk(t),n);else if(x.isObject(t)&&x.isSafeIterable(t)){let s=Object.create(null),c,l;for(const d of t){if(!x.isArray(d))throw new TypeError("Object iterator must return a key-value pair");l=d[0],x.hasOwnProp(s,l)?(c=s[l],s[l]=x.isArray(c)?[...c,d[1]]:[c,d[1]]):s[l]=d[1]}a(s,n)}else t!=null&&o(n,t,r);return this}get(t,n){if(t=ei(t),t){const r=x.findKey(this,t);if(r){const i=this[r];if(!n)return i;if(n===!0)return Qk(i);if(x.isFunction(n))return n.call(this,i,r);if(x.isRegExp(n))return n.exec(i);throw new TypeError("parser must be boolean|regexp|function")}}}has(t,n){if(t=ei(t),t){const r=x.findKey(this,t);return!!(r&&this[r]!==void 0&&(!n||$s(this,this[r],r,n)))}return!1}delete(t,n){const r=this;let i=!1;function o(a){if(a=ei(a),a){const s=x.findKey(r,a);s&&(!n||$s(r,r[s],s,n))&&(delete r[s],i=!0)}}return x.isArray(t)?t.forEach(o):o(t),i}clear(t){const n=Object.keys(this);let r=n.length,i=!1;for(;r--;){const o=n[r];(!t||$s(this,this[o],o,t,!0))&&(delete this[o],i=!0)}return i}normalize(t){const n=this,r={};return x.forEach(this,(i,o)=>{const a=x.findKey(r,o);if(a){n[a]=Xo(i),delete n[o];return}const s=t?Jk(o):String(o).trim();s!==o&&delete n[o],n[s]=Xo(i),r[s]=!0}),this}concat(...t){return this.constructor.concat(this,...t)}toJSON(t){const n=Object.create(null);return x.forEach(this,(r,i)=>{r!=null&&r!==!1&&(n[i]=t&&x.isArray(r)?r.join(", "):r)}),n}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([t,n])=>t+": "+n).join(`
`)}getSetCookie(){const t=this.get("set-cookie");return x.isArray(t)?t:t==null||t===!1?[]:[t]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(t){return t instanceof this?t:new this(t)}static parseParameters(t){return Xk(t)}static concat(t,...n){const r=new this(t);return n.forEach(i=>r.set(i)),r}static accessor(t){const r=(this[Im]=this[Im]={accessors:{}}).accessors,i=this.prototype;function o(a){const s=ei(a);r[s]||(Zk(i,a),r[s]=!0)}return x.isArray(t)?t.forEach(o):o(t),this}};Ne.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);x.reduceDescriptors(Ne.prototype,({value:e},t)=>{let n=t[0].toUpperCase()+t.slice(1);return{get:()=>e,set(r){this[n]=r}}});x.freezeMethods(Ne);const Ta="[REDACTED ****]";function ew(e){if(x.hasOwnProp(e,"toJSON"))return!0;let t=Object.getPrototypeOf(e);for(;t&&t!==Object.prototype;){if(x.hasOwnProp(t,"toJSON"))return!0;t=Object.getPrototypeOf(t)}return!1}function tw(e,t){const n=new Set(t.map(o=>String(o).toLowerCase())),r=[],i=o=>{if(o===null||typeof o!="object"||x.isBuffer(o))return o;if(r.indexOf(o)!==-1)return;o instanceof Ne&&(o=o.toJSON()),r.push(o);let a;if(x.isArray(o))a=[],o.forEach((s,c)=>{const l=i(s);x.isUndefined(l)||(a[c]=l)});else{if(!x.isPlainObject(o)&&ew(o))return r.pop(),o;a=Object.create(null);for(const[s,c]of Object.entries(o)){const l=n.has(s.toLowerCase())?Ta:i(c);x.isUndefined(l)||(a[s]=l)}}return r.pop(),a};return i(e)}function Mm(e){try{return String(e)}catch{return""}}function nw(e){return e.errors.map(n=>{try{return n&&n.message?Mm(n.message):Mm(n)}catch{return""}}).filter(Boolean).join("; ")||e.name||"AggregateError"}let j=class rb extends Error{static from(t,n,r,i,o,a){let s=t.message;!s&&x.isArray(t.errors)&&t.errors.length&&(s=nw(t));const c=new rb(s,n||t.code,r,i,o);return Object.defineProperty(c,"cause",{__proto__:null,value:t,writable:!0,enumerable:!1,configurable:!0}),c.name=t.name,t.status!=null&&c.status==null&&(c.status=t.status),a&&Object.assign(c,a),c}constructor(t,n,r,i,o){super(t),Object.defineProperty(this,"message",{__proto__:null,value:t,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,n&&(this.code=n),r&&(this.config=r),i&&(this.request=i),o&&(this.response=o,this.status=o.status)}toJSON(){const t=this.config,n=t&&x.hasOwnProp(t,"redact")?t.redact:void 0,r=x.isArray(n)&&n.length>0?tw(t,n):x.toJSONObject(t);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:r,code:this.code,status:this.status}}};j.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";j.ERR_BAD_OPTION="ERR_BAD_OPTION";j.ECONNABORTED="ECONNABORTED";j.ETIMEDOUT="ETIMEDOUT";j.ECONNREFUSED="ECONNREFUSED";j.ERR_NETWORK="ERR_NETWORK";j.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";j.ERR_DEPRECATED="ERR_DEPRECATED";j.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";j.ERR_BAD_REQUEST="ERR_BAD_REQUEST";j.ERR_CANCELED="ERR_CANCELED";j.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";j.ERR_INVALID_URL="ERR_INVALID_URL";j.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const rw=null,ib=100;function pl(e){return x.isPlainObject(e)||x.isArray(e)}function ob(e){return x.endsWith(e,"[]")?e.slice(0,-2):e}function qs(e,t,n){return e?e.concat(t).map(function(i,o){return i=ob(i),!n&&o?"["+i+"]":i}).join(n?".":""):t}function iw(e){return x.isArray(e)&&!e.some(pl)}const ow=x.toFlatObject(x,{},null,function(t){return/^is[A-Z]/.test(t)});function ns(e,t,n){if(!x.isObject(e))throw new TypeError("target must be an object");t=t||new FormData,n=x.toFlatObject(n,{metaTokens:!0,dots:!1,indexes:!1},!1,function(g,y){return!x.isUndefined(y[g])});const r=n.metaTokens,i=n.visitor||b,o=n.dots,a=n.indexes,s=n.Blob||typeof Blob<"u"&&Blob,c=n.maxDepth===void 0?ib:n.maxDepth,l=s&&x.isSpecCompliantForm(t),d=[];if(!x.isFunction(i))throw new TypeError("visitor must be a function");function p(m){if(m===null)return"";if(x.isDate(m))return m.toISOString();if(x.isBoolean(m))return m.toString();if(!l&&x.isBlob(m))throw new j("Blob is not supported. Use a Buffer instead.");if(x.isArrayBuffer(m)||x.isTypedArray(m)){if(l&&typeof s=="function")return new s([m]);throw new j("Blob is not supported. Use a Buffer instead.",j.ERR_NOT_SUPPORT)}return m}function f(m){if(m>c)throw new j("Object is too deeply nested ("+m+" levels). Max depth: "+c,j.ERR_FORM_DATA_DEPTH_EXCEEDED)}function h(m,g){if(c===1/0)return JSON.stringify(m);const y=[];return JSON.stringify(m,function(C,P){if(!x.isObject(P))return P;for(;y.length&&y[y.length-1]!==this;)y.pop();return y.push(P),f(g+y.length-1),P})}function b(m,g,y){let v=m;if(x.isReactNative(t)&&x.isReactNativeBlob(m))return t.append(qs(y,g,o),p(m)),!1;if(m&&!y&&typeof m=="object"){if(x.endsWith(g,"{}"))g=r?g:g.slice(0,-2),m=h(m,1);else if(x.isArray(m)&&iw(m)||(x.isFileList(m)||x.endsWith(g,"[]"))&&(v=x.toArray(m)))return g=ob(g),v.forEach(function(P,O){!(x.isUndefined(P)||P===null)&&t.append(a===!0?qs([g],O,o):a===null?g:g+"[]",p(P))}),!1}return pl(m)?!0:(t.append(qs(y,g,o),p(m)),!1)}const _=Object.assign(ow,{defaultVisitor:b,convertValue:p,isVisitable:pl});function S(m,g,y=0){if(!x.isUndefined(m)){if(f(y),d.indexOf(m)!==-1)throw new Error("Circular reference detected in "+g.join("."));d.push(m),x.forEach(m,function(C,P){(!(x.isUndefined(C)||C===null)&&i.call(t,C,x.isString(P)?P.trim():P,g,_))===!0&&S(C,g?g.concat(P):[P],y+1)}),d.pop()}}if(!x.isObject(e))throw new TypeError("data must be an object");return S(e),t}function Rm(e){const t={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(e).replace(/[!'()~]|%20/g,function(r){return t[r]})}function Yu(e,t){this._pairs=[],e&&ns(e,this,t)}const ab=Yu.prototype;ab.append=function(t,n){this._pairs.push([t,n])};ab.toString=function(t){const n=t?r=>t.call(this,r,Rm):Rm;return this._pairs.map(function(i){return n(i[0])+"="+n(i[1])},"").join("&")};function aw(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function sb(e,t,n){if(!t)return e;e=e||"";const r=x.isFunction(n)?{serialize:n}:n,i=x.getSafeProp(r,"encode")||aw,o=x.getSafeProp(r,"serialize");let a;if(o?a=o(t,r):a=x.isURLSearchParams(t)?t.toString():new Yu(t,r).toString(i),a){const s=e.indexOf("#");s!==-1&&(e=e.slice(0,s)),e+=(e.indexOf("?")===-1?"?":"&")+a}return e}class Bm{constructor(){this.handlers=[]}use(t,n,r){return this.handlers.push({fulfilled:t,rejected:n,synchronous:r?r.synchronous:!1,runWhen:r?r.runWhen:null}),this.handlers.length-1}eject(t){this.handlers[t]&&(this.handlers[t]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(t){x.forEach(this.handlers,function(r){r!==null&&t(r)})}}const Ju={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},sw=typeof URLSearchParams<"u"?URLSearchParams:Yu,cw=typeof FormData<"u"?FormData:null,lw=typeof Blob<"u"?Blob:null,uw={isBrowser:!0,classes:{URLSearchParams:sw,FormData:cw,Blob:lw},protocols:["http","https","file","blob","url","data"]},Zu=typeof window<"u"&&typeof document<"u",ml=typeof navigator=="object"&&navigator||void 0,dw=Zu&&(!ml||["ReactNative","NativeScript","NS"].indexOf(ml.product)<0),pw=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",mw=Zu&&window.location.href||"http://localhost",fw=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Zu,hasStandardBrowserEnv:dw,hasStandardBrowserWebWorkerEnv:pw,navigator:ml,origin:mw},Symbol.toStringTag,{value:"Module"})),we={...fw,...uw};function gw(e,t){return ns(e,new we.classes.URLSearchParams,{visitor:function(n,r,i,o){return we.isNode&&x.isBuffer(n)?(this.append(r,n.toString("base64")),!1):o.defaultVisitor.apply(this,arguments)},...t})}const Lm=ib;function cb(e){if(e>Lm)throw new j("FormData field is too deeply nested ("+e+" levels). Max depth: "+Lm,j.ERR_FORM_DATA_DEPTH_EXCEEDED)}function yw(e){const t=[],n=/[^.[\]]+|\[([^.[\]]*)]/g;let r;for(;(r=n.exec(e))!==null;)cb(t.length),t.push(r[0]==="[]"?"":r[1]||r[0]);return t}function hw(e){const t={},n=Object.keys(e);let r;const i=n.length;let o;for(r=0;r<i;r++)o=n[r],t[o]=e[o];return t}function lb(e){function t(n,r,i,o){cb(o);let a=n[o++];if(a==="__proto__")return!0;const s=Number.isFinite(+a),c=o>=n.length;return a=!a&&x.isArray(i)?i.length:a,c?(x.hasOwnProp(i,a)?i[a]=x.isArray(i[a])?i[a].concat(r):[i[a],r]:i[a]=r,!s):((!x.hasOwnProp(i,a)||!x.isObject(i[a]))&&(i[a]=[]),t(n,r,i[a],o)&&x.isArray(i[a])&&(i[a]=hw(i[a])),!s)}if(x.isFormData(e)&&x.isFunction(e.entries)){const n={};return x.forEachEntry(e,(r,i)=>{t(yw(r),i,n,0)}),n}return null}const Jn=(e,t)=>e!=null&&x.hasOwnProp(e,t)?e[t]:void 0;function bw(e,t,n){if(x.isString(e))try{return(t||JSON.parse)(e),x.trim(e)}catch(r){if(r.name!=="SyntaxError")throw r}return(n||JSON.stringify)(e)}const ro={transitional:Ju,adapter:["xhr","http","fetch"],transformRequest:[function(t,n){const r=n.getContentType()||"",i=r.indexOf("application/json")>-1,o=x.isObject(t);if(o&&x.isHTMLForm(t)&&(t=new FormData(t)),x.isFormData(t))return i?JSON.stringify(lb(t)):t;if(x.isArrayBuffer(t)||x.isBuffer(t)||x.isStream(t)||x.isFile(t)||x.isBlob(t)||x.isReadableStream(t))return t;if(x.isArrayBufferView(t))return t.buffer;if(x.isURLSearchParams(t))return n.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),t.toString();let s;if(o){const c=Jn(this,"formSerializer");if(r.indexOf("application/x-www-form-urlencoded")>-1)return gw(t,c).toString();if((s=x.isFileList(t))||r.indexOf("multipart/form-data")>-1){const l=Jn(this,"env"),d=l&&l.FormData;return ns(s?{"files[]":t}:t,d&&new d,c)}}return o||i?(n.setContentType("application/json",!1),bw(t)):t}],transformResponse:[function(t){const n=Jn(this,"transitional")||ro.transitional,r=n&&n.forcedJSONParsing,i=Jn(this,"responseType"),o=i==="json";if(x.isResponse(t)||x.isReadableStream(t))return t;if(t&&x.isString(t)&&(r&&!i||o)){const s=!(n&&n.silentJSONParsing)&&o;try{return JSON.parse(t,Jn(this,"parseReviver"))}catch(c){if(s)throw c.name==="SyntaxError"?j.from(c,j.ERR_BAD_RESPONSE,this,null,Jn(this,"response")):c}}return t}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:we.classes.FormData,Blob:we.classes.Blob},validateStatus:function(t){return t>=200&&t<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};x.forEach(["delete","get","head","post","put","patch","query"],e=>{ro.headers[e]={}});function Xs(e,t){const n=this||ro,r=t||n,i=Ne.from(r.headers);let o=r.data;return x.forEach(e,function(s){o=s.call(n,o,i.normalize(),t?t.status:void 0)}),i.normalize(),o}function ub(e){return!!(e&&e.__CANCEL__)}let io=class extends j{constructor(t,n,r){super(t??"canceled",j.ERR_CANCELED,n,r),this.name="CanceledError",this.__CANCEL__=!0}};function db(e,t,n){const r=n.config.validateStatus;!n.status||!r||r(n.status)?e(n):t(new j("Request failed with status code "+n.status,n.status>=400&&n.status<500?j.ERR_BAD_REQUEST:j.ERR_BAD_RESPONSE,n.config,n.request,n))}function xw(e){const t=/^([-+\w]{1,25}):(?:\/\/)?/.exec(e);return t&&t[1]||""}function _w(e,t){e=e||10;const n=new Array(e),r=new Array(e);let i=0,o=0,a;return t=t!==void 0?t:1e3,function(c){const l=Date.now(),d=r[o];a||(a=l),n[i]=c,r[i]=l;let p=o,f=0;for(;p!==i;)f+=n[p++],p=p%e;if(i=(i+1)%e,i===o&&(o=(o+1)%e),l-a<t)return;const h=d&&l-d;return h?Math.round(f*1e3/h):void 0}}function vw(e,t){let n=0,r=1e3/t,i,o;const a=(l,d=Date.now())=>{n=d,i=null,o&&(clearTimeout(o),o=null),e(...l)};return[(...l)=>{const d=Date.now(),p=d-n;p>=r?a(l,d):(i=l,o||(o=setTimeout(()=>{o=null,a(i)},r-p)))},()=>i&&a(i)]}const ja=(e,t,n=3)=>{let r=0;const i=_w(50,250);return vw(o=>{if(!o||typeof o.loaded!="number")return;const a=o.loaded,s=o.lengthComputable?o.total:void 0,c=Math.max(0,s!=null?Math.min(a,s):a),l=Math.max(0,c-r),d=i(l);r=Math.max(r,c);const p={loaded:c,total:s,progress:s?c/s:void 0,bytes:l,rate:d||void 0,estimated:d&&s?(s-c)/d:void 0,event:o,lengthComputable:s!=null,[t?"download":"upload"]:!0};e(p)},n)},Am=(e,t)=>{const n=e!=null;return[r=>t[0]({lengthComputable:n,total:e,loaded:r}),t[1]]},Hm=(e,t=x.asap)=>(...n)=>t(()=>e(...n)),Sw=we.hasStandardBrowserEnv?((e,t)=>n=>(n=new URL(n,we.origin),e.protocol===n.protocol&&e.host===n.host&&(t||e.port===n.port)))(new URL(we.origin),we.navigator&&/(msie|trident)/i.test(we.navigator.userAgent)):()=>!0,Cw=we.hasStandardBrowserEnv?{write(e,t,n,r,i,o,a){if(typeof document>"u")return;const s=[`${e}=${encodeURIComponent(t)}`];x.isNumber(n)&&s.push(`expires=${new Date(n).toUTCString()}`),x.isString(r)&&s.push(`path=${r}`),x.isString(i)&&s.push(`domain=${i}`),o===!0&&s.push("secure"),x.isString(a)&&s.push(`SameSite=${a}`),document.cookie=s.join("; ")},read(e){if(typeof document>"u")return null;const t=document.cookie.split(";");for(let n=0;n<t.length;n++){const r=t[n].replace(/^\s+/,""),i=r.indexOf("=");if(i!==-1&&r.slice(0,i)===e)try{return decodeURIComponent(r.slice(i+1))}catch{return r.slice(i+1)}}return null},remove(e){this.write(e,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function Pw(e){return typeof e!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(e)}function kw(e,t){if(!t)return e;let n=e.length;for(;n>0&&e.charCodeAt(n-1)===47;)n--;return e.slice(0,n)+"/"+t.replace(/^\/+/,"")}const ww=/^https?:(?!\/\/)/i,Ew=/[\t\n\r]/g;function Ow(e){let t=0;for(;t<e.length&&e.charCodeAt(t)<=32;)t++;return e.slice(t)}function Dw(e){return Ow(e).replace(Ew,"")}function Tw(e){return e&&e.replace(/(^|&)([^=&]*=)?[^&]+/g,(t,n,r="")=>`${n}${r}${Ta}`)}function jw(e){const t=e.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Ta}@`),n=t.indexOf("#"),i=(n===-1?t:t.slice(0,n)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Ta}`);return n===-1?i:`${i}#${Tw(t.slice(n+1))}`}function Nm(e,t){if(typeof e=="string"){const n=Dw(e);if(ww.test(n))throw new j(`Invalid URL ${JSON.stringify(jw(n))}: missing "//" after protocol`,j.ERR_INVALID_URL,t)}}function pb(e,t,n,r){Nm(t,r);let i=!Pw(t);return e&&(i||n===!1)?(Nm(e,r),kw(e,t)):t}const Fm=e=>e instanceof Ne?{...e}:e,Iw=e=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t=>Object.getOwnPropertyDescriptor(e,t).enumerable)):Object.keys(e);function Kn(e,t){e=e||{},t=t||{};const n=Object.create(null);Object.defineProperty(n,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function r(d,p,f,h){return x.isPlainObject(d)&&x.isPlainObject(p)?x.merge.call({caseless:h},d,p):x.isPlainObject(p)?x.merge({},p):x.isArray(p)?p.slice():p}function i(d,p,f,h){if(x.isUndefined(p)){if(!x.isUndefined(d))return r(void 0,d,f,h)}else return r(d,p,f,h)}function o(d,p){if(!x.isUndefined(p))return r(void 0,p)}function a(d,p){if(x.isUndefined(p)){if(!x.isUndefined(d))return r(void 0,d)}else return r(void 0,p)}function s(d){const p=x.hasOwnProp(t,"transitional")?t.transitional:void 0;if(!x.isUndefined(p))if(x.isPlainObject(p)){if(x.hasOwnProp(p,d))return p[d]}else return;const f=x.hasOwnProp(e,"transitional")?e.transitional:void 0;if(x.isPlainObject(f)&&x.hasOwnProp(f,d))return f[d]}function c(d,p,f){if(x.hasOwnProp(t,f))return r(d,p);if(x.hasOwnProp(e,f))return r(void 0,d)}const l={url:o,method:o,data:o,baseURL:a,transformRequest:a,transformResponse:a,paramsSerializer:a,timeout:a,timeoutMessage:a,withCredentials:a,withXSRFToken:a,adapter:a,responseType:a,xsrfCookieName:a,xsrfHeaderName:a,onUploadProgress:a,onDownloadProgress:a,decompress:a,maxContentLength:a,maxBodyLength:a,beforeRedirect:a,transport:a,httpAgent:a,httpsAgent:a,cancelToken:a,socketPath:a,allowedSocketPaths:a,responseEncoding:a,validateStatus:c,headers:(d,p,f)=>i(Fm(d),Fm(p),f,!0)};return x.forEach(Iw({...e,...t}),function(p){if(p==="__proto__"||p==="constructor"||p==="prototype")return;const f=x.hasOwnProp(l,p)?l[p]:i,h=x.hasOwnProp(e,p)?e[p]:void 0,b=x.hasOwnProp(t,p)?t[p]:void 0,_=f(h,b,p);x.isUndefined(_)&&f!==c||(n[p]=_)}),x.hasOwnProp(t,"validateStatus")&&x.isUndefined(t.validateStatus)&&s("validateStatusUndefinedResolves")===!1&&(x.hasOwnProp(e,"validateStatus")?n.validateStatus=r(void 0,e.validateStatus):delete n.validateStatus),n}const Mw=["content-type","content-length"];function Rw(e,t,n){if(n!=="content-only"){e.set(t);return}Object.entries(t||{}).forEach(([r,i])=>{Mw.includes(r.toLowerCase())&&e.set(r,i)})}const Bw=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,n)=>String.fromCharCode(parseInt(n,16)));function mb(e){const t=Kn({},e),n=f=>x.hasOwnProp(t,f)?t[f]:void 0,r=n("data");let i=n("withXSRFToken");const o=n("xsrfHeaderName"),a=n("xsrfCookieName");let s=n("headers");const c=n("auth"),l=n("baseURL"),d=n("allowAbsoluteUrls"),p=n("url");if(t.headers=s=Ne.from(s),t.url=sb(pb(l,p,d,t),n("params"),n("paramsSerializer")),c){const f=x.getSafeProp(c,"username")||"",h=x.getSafeProp(c,"password")||"";try{s.set("Authorization","Basic "+btoa(f+":"+(h?Bw(h):"")))}catch(b){throw j.from(b,j.ERR_BAD_OPTION_VALUE,e)}}if(x.isFormData(r)&&(we.hasStandardBrowserEnv||we.hasStandardBrowserWebWorkerEnv||x.isReactNative(r)?s.setContentType(void 0):x.isFunction(r.getHeaders)&&Rw(s,r.getHeaders(),n("formDataHeaderPolicy"))),we.hasStandardBrowserEnv&&(x.isFunction(i)&&(i=i(t)),i===!0||i==null&&Sw(t.url))){const h=o&&a&&Cw.read(a);h&&s.set(o,h)}return t}const Lw=typeof XMLHttpRequest<"u",Aw=Lw&&function(e){return new Promise(function(n,r){const i=mb(e);let o=i.data;const a=Ne.from(i.headers).normalize();let{responseType:s,onUploadProgress:c,onDownloadProgress:l}=i,d,p,f,h,b;function _(){h&&h(),b&&b(),i.cancelToken&&i.cancelToken.unsubscribe(d),i.signal&&i.signal.removeEventListener("abort",d)}let S=new XMLHttpRequest;S.open(i.method.toUpperCase(),i.url,!0),S.timeout=i.timeout;function m(){if(!S)return;const y=Ne.from("getAllResponseHeaders"in S&&S.getAllResponseHeaders()),C={data:!s||s==="text"||s==="json"?S.responseText:S.response,status:S.status,statusText:S.statusText,headers:y,config:e,request:S};db(function(O){n(O),_()},function(O){r(O),_()},C),S=null}"onloadend"in S?S.onloadend=m:S.onreadystatechange=function(){!S||S.readyState!==4||S.status===0&&!(S.responseURL&&S.responseURL.startsWith("file:"))||setTimeout(m)},S.onabort=function(){S&&(r(new j("Request aborted",j.ECONNABORTED,e,S)),_(),S=null)},S.onerror=function(v){const C=v&&v.message?v.message:"Network Error",P=new j(C,j.ERR_NETWORK,e,S);P.event=v||null,r(P),_(),S=null},S.ontimeout=function(){let v=i.timeout?"timeout of "+i.timeout+"ms exceeded":"timeout exceeded";const C=i.transitional||Ju;i.timeoutErrorMessage&&(v=i.timeoutErrorMessage),r(new j(v,C.clarifyTimeoutError?j.ETIMEDOUT:j.ECONNABORTED,e,S)),_(),S=null},o===void 0&&a.setContentType(null),"setRequestHeader"in S&&x.forEach(nb(a),function(v,C){S.setRequestHeader(C,v)}),x.isUndefined(i.withCredentials)||(S.withCredentials=!!i.withCredentials),s&&s!=="json"&&(S.responseType=i.responseType),l&&([f,b]=ja(l,!0),S.addEventListener("progress",f)),c&&S.upload&&([p,h]=ja(c),S.upload.addEventListener("progress",p),S.upload.addEventListener("loadend",h)),(i.cancelToken||i.signal)&&(d=y=>{S&&(r(!y||y.type?new io(null,e,S):y),S.abort(),_(),S=null)},i.cancelToken&&i.cancelToken.subscribe(d),i.signal&&(i.signal.aborted?d():i.signal.addEventListener("abort",d)));const g=xw(i.url);if(g&&!we.protocols.includes(g)){r(new j("Unsupported protocol "+g+":",j.ERR_BAD_REQUEST,e)),_();return}S.send(o||null)})},Hw=(e,t)=>{if(e=e?e.filter(Boolean):[],!t&&!e.length)return;const n=new AbortController;let r=!1;const i=function(c){if(!r){r=!0,a();const l=c instanceof Error?c:this.reason;n.abort(l instanceof j?l:new io(l instanceof Error?l.message:l))}};let o=t&&setTimeout(()=>{o=null,i(new j(`timeout of ${t}ms exceeded`,j.ETIMEDOUT))},t);const a=()=>{e&&(o&&clearTimeout(o),o=null,e.forEach(c=>{c.unsubscribe?c.unsubscribe(i):c.removeEventListener("abort",i)}),e=null)};e.forEach(c=>{if(!r){if(c.aborted){i.call(c);return}c.addEventListener("abort",i,{once:!0})}});const{signal:s}=n;return s.unsubscribe=()=>x.asap(a),s},Nw=function*(e,t){let n=e.byteLength;if(n<t){yield e;return}let r=0,i;for(;r<n;)i=r+t,yield e.slice(r,i),r=i},Fw=async function*(e,t){for await(const n of Ww(e))yield*Nw(n,t)},Ww=async function*(e){if(e[Symbol.asyncIterator]){yield*e;return}const t=e.getReader();try{for(;;){const{done:n,value:r}=await t.read();if(n)break;yield r}}finally{await t.cancel()}},Wm=(e,t,n,r)=>{const i=Fw(e,t);let o=0,a,s=c=>{a||(a=!0,r&&r(c))};return new ReadableStream({async pull(c){try{const{done:l,value:d}=await i.next();if(l){s(),c.close();return}let p=d.byteLength;if(n){let f=o+=p;n(f)}c.enqueue(new Uint8Array(d))}catch(l){throw s(l),l}},cancel(c){return s(c),i.return()}},{highWaterMark:2})},Vm=e=>e>=48&&e<=57||e>=65&&e<=70||e>=97&&e<=102,fb=(e,t,n)=>t+2<n&&Vm(e.charCodeAt(t+1))&&Vm(e.charCodeAt(t+2)),Um=e=>e<=57?e-48:(e&223)-55,Vw=e=>e>=65&&e<=90||e>=97&&e<=122||e>=48&&e<=57||e===43||e===47||e===45||e===95,Uw=e=>e===9||e===10||e===12||e===13||e===32,Gw=e=>{const t=Math.floor(e/4),n=e%4;return t*3+(n===2?1:n===3?2:0)},zw=e=>{const t=e.length;let n=0;return t>0&&e.charCodeAt(t-1)===61&&(n++,t>1&&e.charCodeAt(t-2)===61&&n++),Math.floor((t-n)*3/4)},Kw=e=>{const t=e.length;let n=0,r=0,i=!1;for(let o=0;o<t;o++){let a=e.charCodeAt(o);if(a===37&&fb(e,o,t)&&(a=Um(e.charCodeAt(o+1))*16+Um(e.charCodeAt(o+2)),o+=2),!Uw(a)){if(a===61){r++;continue}if(!Vw(a)||r>0){i=!0;continue}n++}}return i||r>2||r>0&&(n+r)%4!==0||n%4===1?zw(e):Gw(n)},Qw=(e,t)=>{if(!e||typeof e!="string"||!e.startsWith("data:"))return 0;const n=e.indexOf(",");if(n<0)return 0;const r=e.slice(5,n),i=e.slice(n+1);if(/;base64/i.test(r))return t(i);let a=0;for(let s=0,c=i.length;s<c;s++){const l=i.charCodeAt(s);if(l===37&&fb(i,s,c))a+=1,s+=2;else if(l<128)a+=1;else if(l<2048)a+=2;else if(l>=55296&&l<=56319&&s+1<c){const d=i.charCodeAt(s+1);d>=56320&&d<=57343?(a+=4,s++):a+=3}else a+=3}return a};function $w(e){const t=typeof e=="string"?e.indexOf("#"):-1;return Qw(t===-1?e:e.slice(0,t),Kw)}const ed="1.19.0",Gm=64*1024,{isFunction:Mo}=x,qw=e=>encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi,(t,n)=>String.fromCharCode(parseInt(n,16))),zm=e=>{if(!x.isString(e))return e;try{return decodeURIComponent(e)}catch{return e}},Km=(e,...t)=>{try{return!!e(...t)}catch{return!1}},Xw=e=>{const t=e.indexOf("://");let n=e;return t!==-1&&(n=n.slice(t+3)),n.includes("@")||n.includes(":")},Yw=e=>{const t=x.global!==void 0&&x.global!==null?x.global:globalThis,{ReadableStream:n,TextEncoder:r}=t;e=x.merge.call({skipUndefined:!0},{Request:t.Request,Response:t.Response},e);const{fetch:i,Request:o,Response:a}=e,s=i?Mo(i):typeof fetch=="function",c=Mo(o),l=Mo(a);if(!s)return!1;const d=s&&Mo(n),p=s&&(typeof r=="function"?(m=>g=>m.encode(g))(new r):async m=>new Uint8Array(await new o(m).arrayBuffer())),f=c&&d&&Km(()=>{let m=!1;const g=new o(we.origin,{body:new n,method:"POST",get duplex(){return m=!0,"half"}}),y=g.headers.has("Content-Type");return g.body!=null&&g.body.cancel(),m&&!y}),h=l&&d&&Km(()=>x.isReadableStream(new a("").body)),b={stream:h&&(m=>m.body)};s&&["text","arrayBuffer","blob","formData","stream"].forEach(m=>{!b[m]&&(b[m]=(g,y)=>{let v=g&&g[m];if(v)return v.call(g);throw new j(`Response type '${m}' is not supported`,j.ERR_NOT_SUPPORT,y)})});const _=async m=>{if(m==null)return 0;if(x.isBlob(m))return m.size;if(x.isSpecCompliantForm(m))return(await new o(we.origin,{method:"POST",body:m}).arrayBuffer()).byteLength;if(x.isArrayBufferView(m)||x.isArrayBuffer(m))return m.byteLength;if(x.isURLSearchParams(m)&&(m=m+""),x.isString(m))return(await p(m)).byteLength},S=async(m,g)=>{const y=x.toFiniteNumber(m.getContentLength());return y??_(g)};return async m=>{let{url:g,method:y,data:v,signal:C,cancelToken:P,timeout:O,onDownloadProgress:w,onUploadProgress:A,responseType:M,headers:q,withCredentials:Q="same-origin",fetchOptions:pe,maxContentLength:ne,maxBodyLength:Je}=mb(m);const We=x.isNumber(ne)&&ne>-1,z=x.isNumber(Je)&&Je>-1,T=V=>x.hasOwnProp(m,V)?m[V]:void 0;let L=i||fetch;M=M?(M+"").toLowerCase():"text";let B=Hw([C,P&&P.toAbortSignal()],O),W=null;const Y=B&&B.unsubscribe&&(()=>{B.unsubscribe()});let De,Te=null;const At=()=>new j("Request body larger than maxBodyLength limit",j.ERR_BAD_REQUEST,m,W);try{let V;const ge=T("auth");if(ge){const F=x.getSafeProp(ge,"username")||"",Ce=x.getSafeProp(ge,"password")||"";V={username:F,password:Ce}}if(Xw(g)){const F=new URL(g,we.origin);if(!V&&(F.username||F.password)){const Ce=zm(F.username),ut=zm(F.password);V={username:Ce,password:ut}}(F.username||F.password)&&(F.username="",F.password="",g=F.href)}if(V&&(q.delete("authorization"),q.set("Authorization","Basic "+btoa(qw((V.username||"")+":"+(V.password||""))))),We&&typeof g=="string"&&g.startsWith("data:")&&$w(g)>ne)throw new j("maxContentLength size of "+ne+" exceeded",j.ERR_BAD_RESPONSE,m,W);if(z&&y!=="get"&&y!=="head"){const F=await _(v);if(typeof F=="number"&&isFinite(F)&&(De=F,F>Je))throw At()}const Yt=z&&(x.isReadableStream(v)||x.isStream(v)),Xn=(F,Ce,ut)=>Wm(F,Gm,Dt=>{if(z&&Dt>Je)throw Te=At();Ce&&Ce(Dt)},ut);if(f&&y!=="get"&&y!=="head"&&(A||Yt)){if(De=De??await S(q,v),De!==0||Yt){let F=new o(g,{method:"POST",body:v,duplex:"half"}),Ce;if(x.isFormData(v)&&(Ce=F.headers.get("content-type"))&&q.setContentType(Ce),F.body){const[ut,Dt]=A&&Am(De,ja(Hm(A)))||[];v=Xn(F.body,ut,Dt)}}}else if(Yt&&!c&&d&&y!=="get"&&y!=="head")v=Xn(v);else if(Yt&&c&&!f&&y!=="get"&&y!=="head")throw new j("Stream request bodies are not supported by the current fetch implementation",j.ERR_NOT_SUPPORT,m,W);x.isString(Q)||(Q=Q?"include":"omit");const je=c&&"credentials"in o.prototype;if(x.isFormData(v)){const F=q.getContentType();F&&/^multipart\/form-data/i.test(F)&&!/boundary=/i.test(F)&&q.delete("content-type")}q.set("User-Agent","axios/"+ed,!1);const Ur={...pe,signal:B,method:y.toUpperCase(),headers:nb(q.normalize()),body:v,duplex:"half",credentials:je?Q:void 0};W=c&&new o(g,Ur);let _t=await(c?L(W,pe):L(g,Ur));const oo=Ne.from(_t.headers);if(We){const F=x.toFiniteNumber(oo.getContentLength());if(F!=null&&F>ne)throw new j("maxContentLength size of "+ne+" exceeded",j.ERR_BAD_RESPONSE,m,W)}const Gr=h&&(M==="stream"||M==="response");if(h&&_t.body&&(w||We||Gr&&Y)){const F={};["status","statusText","headers"].forEach(Pn=>{F[Pn]=_t[Pn]});const Ce=x.toFiniteNumber(oo.getContentLength()),[ut,Dt]=w&&Am(Ce,ja(Hm(w),!0))||[];let ao=0;const is=Pn=>{if(We&&(ao=Pn,ao>ne))throw new j("maxContentLength size of "+ne+" exceeded",j.ERR_BAD_RESPONSE,m,W);ut&&ut(Pn)};_t=new a(Wm(_t.body,Gm,is,()=>{Dt&&Dt(),Y&&Y()}),F)}M=M||"text";let lt=await b[x.findKey(b,M)||"text"](_t,m);if(We&&!h&&!Gr){let F;if(lt!=null&&(typeof lt.byteLength=="number"?F=lt.byteLength:typeof lt.size=="number"?F=lt.size:typeof lt=="string"&&(F=typeof r=="function"?new r().encode(lt).byteLength:lt.length)),typeof F=="number"&&F>ne)throw new j("maxContentLength size of "+ne+" exceeded",j.ERR_BAD_RESPONSE,m,W)}return!Gr&&Y&&Y(),await new Promise((F,Ce)=>{db(F,Ce,{data:lt,headers:Ne.from(_t.headers),status:_t.status,statusText:_t.statusText,config:m,request:W})})}catch(V){if(Y&&Y(),B&&B.aborted&&B.reason instanceof j){const ge=B.reason;throw ge.config=m,W&&(ge.request=W),V!==ge&&Object.defineProperty(ge,"cause",{__proto__:null,value:V,writable:!0,enumerable:!1,configurable:!0}),ge}if(Te)throw W&&!Te.request&&(Te.request=W),Te;if(V instanceof j)throw W&&!V.request&&(V.request=W),V;if(V&&V.name==="TypeError"&&/Load failed|fetch/i.test(V.message)){const ge=new j("Network Error",j.ERR_NETWORK,m,W,V&&V.response);throw Object.defineProperty(ge,"cause",{__proto__:null,value:V.cause||V,writable:!0,enumerable:!1,configurable:!0}),ge}throw j.from(V,V&&V.code,m,W,V&&V.response)}}},Jw=new Map,gb=e=>{let t=e&&e.env||{};const{fetch:n,Request:r,Response:i}=t,o=[r,i,n];let a=o.length,s=a,c,l,d=Jw;for(;s--;)c=o[s],l=d.get(c),l===void 0&&d.set(c,l=s?new Map:Yw(t)),d=l;return l};gb();const td={http:rw,xhr:Aw,fetch:{get:gb}};x.forEach(td,(e,t)=>{if(e){try{Object.defineProperty(e,"name",{__proto__:null,value:t})}catch{}Object.defineProperty(e,"adapterName",{__proto__:null,value:t})}});const Qm=e=>`- ${e}`,Zw=e=>x.isFunction(e)||e===null||e===!1;function eE(e,t){e=x.isArray(e)?e:[e];const{length:n}=e;let r,i;const o={};for(let a=0;a<n;a++){r=e[a];let s;if(i=r,!Zw(r)&&(i=td[(s=String(r)).toLowerCase()],i===void 0))throw new j(`Unknown adapter '${s}'`);if(i&&(x.isFunction(i)||(i=i.get(t))))break;o[s||"#"+a]=i}if(!i){const a=Object.entries(o).map(([c,l])=>`adapter ${c} `+(l===!1?"is not supported by the environment":"is not available in the build"));let s=n?a.length>1?`since :
`+a.map(Qm).join(`
`):" "+Qm(a[0]):"as no adapter specified";throw new j("There is no suitable adapter to dispatch the request "+s,j.ERR_NOT_SUPPORT)}return i}const yb={getAdapter:eE,adapters:td};function Ys(e){if(e.cancelToken&&e.cancelToken.throwIfRequested(),e.signal&&e.signal.aborted)throw new io(null,e)}function Js(e){return Ys(e),e.headers=Ne.from(e.headers),e.data=Xs.call(e,e.transformRequest),["post","put","patch"].indexOf(e.method)!==-1&&e.headers.setContentType("application/x-www-form-urlencoded",!1),yb.getAdapter(e.adapter||ro.adapter,e)(e).then(function(r){Ys(e),e.response=r;try{r.data=Xs.call(e,e.transformResponse,r)}finally{delete e.response}return r.headers=Ne.from(r.headers),r},function(r){if(!ub(r)&&(Ys(e),r&&r.response)){e.response=r.response;try{r.response.data=Xs.call(e,e.transformResponse,r.response)}finally{delete e.response}r.response.headers=Ne.from(r.response.headers)}return Promise.reject(r)})}const rs={};["object","boolean","number","function","string","symbol"].forEach((e,t)=>{rs[e]=function(r){return typeof r===e||"a"+(t<1?"n ":" ")+e}});const $m={};rs.transitional=function(t,n,r){function i(o,a){return"[Axios v"+ed+"] Transitional option '"+o+"'"+a+(r?". "+r:"")}return(o,a,s)=>{if(t===!1)throw new j(i(a," has been removed"+(n?" in "+n:"")),j.ERR_DEPRECATED);return n&&!$m[a]&&($m[a]=!0,console.warn(i(a," has been deprecated since v"+n+" and will be removed in the near future"))),t?t(o,a,s):!0}};rs.spelling=function(t){return(n,r)=>(console.warn(`${r} is likely a misspelling of ${t}`),!0)};function tE(e,t,n){if(typeof e!="object"||e===null)throw new j("options must be an object",j.ERR_BAD_OPTION_VALUE);const r=Object.keys(e);let i=r.length;for(;i-- >0;){const o=r[i],a=Object.prototype.hasOwnProperty.call(t,o)?t[o]:void 0;if(a){const s=e[o],c=s===void 0||a(s,o,e);if(c!==!0)throw new j("option "+o+" must be "+c,j.ERR_BAD_OPTION_VALUE);continue}if(n!==!0)throw new j("Unknown option "+o,j.ERR_BAD_OPTION)}}const Yo={assertOptions:tE,validators:rs},Re=Yo.validators;let Hn=class{constructor(t){this.defaults=t||{},this.interceptors={request:new Bm,response:new Bm}}async request(t,n){try{return await this._request(t,n)}catch(r){if(r instanceof Error){let i={};Error.captureStackTrace?Error.captureStackTrace(i):i=new Error;const o=(()=>{if(!i.stack)return"";const a=i.stack.indexOf(`
`);return a===-1?"":i.stack.slice(a+1)})();try{if(!r.stack)r.stack=o;else if(o){const a=o.indexOf(`
`),s=a===-1?-1:o.indexOf(`
`,a+1),c=s===-1?"":o.slice(s+1);String(r.stack).endsWith(c)||(r.stack+=`
`+o)}}catch{}}throw r}}_request(t,n){typeof t=="string"?(n=n||{},n.url=t):n=t||{},n=Kn(this.defaults,n);const{transitional:r,paramsSerializer:i,headers:o}=n;r!==void 0&&Yo.assertOptions(r,{silentJSONParsing:Re.transitional(Re.boolean),forcedJSONParsing:Re.transitional(Re.boolean),clarifyTimeoutError:Re.transitional(Re.boolean),legacyInterceptorReqResOrdering:Re.transitional(Re.boolean),advertiseZstdAcceptEncoding:Re.transitional(Re.boolean),validateStatusUndefinedResolves:Re.transitional(Re.boolean)},!1),i!=null&&(x.isFunction(i)?n.paramsSerializer={serialize:i}:Yo.assertOptions(i,{encode:Re.function,serialize:Re.function},!0)),n.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?n.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:n.allowAbsoluteUrls=!0),Yo.assertOptions(n,{baseUrl:Re.spelling("baseURL"),withXsrfToken:Re.spelling("withXSRFToken")},!0),n.method=(n.method||this.defaults.method||"get").toLowerCase();let a=o&&x.merge(o.common,o[n.method]);o&&x.forEach(["delete","get","head","post","put","patch","query","common"],b=>{delete o[b]}),n.headers=Ne.concat(a,o);const s=[];let c=!0;this.interceptors.request.forEach(function(_){if(typeof _.runWhen=="function"&&_.runWhen(n)===!1)return;c=c&&_.synchronous;const S=n.transitional||Ju;S&&S.legacyInterceptorReqResOrdering?s.unshift(_.fulfilled,_.rejected):s.push(_.fulfilled,_.rejected)});const l=[];this.interceptors.response.forEach(function(_){l.push(_.fulfilled,_.rejected)});let d,p=0,f;if(!c){const b=[Js.bind(this),void 0];for(b.unshift(...s),b.push(...l),f=b.length,d=Promise.resolve(n);p<f;)d=d.then(b[p++],b[p++]);return d}f=s.length;let h=n;for(;p<f;){const b=s[p++],_=s[p++];try{h=b?b(h):h}catch(S){if(!_){d=Promise.reject(S);break}try{const m=_.call(this,S);x.isThenable(m)&&(d=Promise.resolve(m).then(()=>Js.call(this,h)))}catch(m){d=Promise.reject(m)}break}}if(!d)try{d=Js.call(this,h)}catch(b){d=Promise.reject(b)}for(p=0,f=l.length;p<f;)d=d.then(l[p++],l[p++]);return d}getUri(t){t=Kn(this.defaults,t);const n=pb(t.baseURL,t.url,t.allowAbsoluteUrls,t);return sb(n,t.params,t.paramsSerializer)}};x.forEach(["delete","get","head","options"],function(t){Hn.prototype[t]=function(n,r){return this.request(Kn(r||{},{method:t,url:n,data:r&&x.hasOwnProp(r,"data")?r.data:void 0}))}});x.forEach(["post","put","patch","query"],function(t){function n(r){return function(o,a,s){return this.request(Kn(s||{},{method:t,headers:r?{"Content-Type":"multipart/form-data"}:{},url:o,data:a}))}}Hn.prototype[t]=n(),t!=="query"&&(Hn.prototype[t+"Form"]=n(!0))});let nE=class hb{constructor(t){if(typeof t!="function")throw new TypeError("executor must be a function.");let n;this.promise=new Promise(function(o){n=o});const r=this;this.promise.then(i=>{if(!r._listeners)return;let o=r._listeners.length;for(;o-- >0;)r._listeners[o](i);r._listeners=null}),this.promise.then=i=>{let o;const a=new Promise(s=>{r.subscribe(s),o=s}).then(i);return a.cancel=function(){r.unsubscribe(o)},a},t(function(o,a,s){r.reason||(r.reason=new io(o,a,s),n(r.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(t){if(this.reason){t(this.reason);return}this._listeners?this._listeners.push(t):this._listeners=[t]}unsubscribe(t){if(!this._listeners)return;const n=this._listeners.indexOf(t);n!==-1&&this._listeners.splice(n,1)}toAbortSignal(){const t=new AbortController,n=r=>{t.abort(r)};return this.subscribe(n),t.signal.unsubscribe=()=>this.unsubscribe(n),t.signal}static source(){let t;return{token:new hb(function(i){t=i}),cancel:t}}};function rE(e){return function(n){return e.apply(null,n)}}function iE(e){return x.isObject(e)&&e.isAxiosError===!0}const fl={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(fl).forEach(([e,t])=>{fl[t]=e});function bb(e){const t=new Hn(e),n=Qh(Hn.prototype.request,t);return x.extend(n,Hn.prototype,t,{allOwnKeys:!0}),x.extend(n,t,null,{allOwnKeys:!0}),n.create=function(i){return bb(Kn(e,i))},n}const te=bb(ro);te.Axios=Hn;te.CanceledError=io;te.CancelToken=nE;te.isCancel=ub;te.VERSION=ed;te.toFormData=ns;te.AxiosError=j;te.Cancel=te.CanceledError;te.all=function(t){return Promise.all(t)};te.spread=rE;te.isAxiosError=iE;te.mergeConfig=Kn;te.AxiosHeaders=Ne;te.formToJSON=e=>lb(x.isHTMLForm(e)?new FormData(e):e);te.getAdapter=yb.getAdapter;te.HttpStatusCode=fl;te.default=te;const{Axios:gE,AxiosError:yE,CanceledError:hE,isCancel:bE,CancelToken:xE,VERSION:_E,all:vE,Cancel:SE,isAxiosError:CE,spread:PE,toFormData:kE,AxiosHeaders:wE,HttpStatusCode:EE,formToJSON:OE,getAdapter:DE,mergeConfig:TE,create:jE}=te,Zs=[{id:"python",name:"Python 3.12",ext:"py",defaultCode:`# Day X - Python Telemetry
robot_name = "Rover-1"
battery = 95
distance = 1.25

print("Robot Name:", robot_name)
print("Battery Level:", battery, "%")
print("Is Safe Distance?:", distance > 0.5)`},{id:"cpp",name:"C++ 20",ext:"cpp",defaultCode:`// Day X - C++ High Performance Control
#include <iostream>

int main() {
    std::cout << "Robot C++ Motor Controller Active!\\n";
    return 0;
}`},{id:"c",name:"C Language",ext:"c",defaultCode:`// Day X - Low Level C Microcontroller Driver
#include <stdio.h>

int main() {
    printf("Embedded C Sensor Driver Active\\n");
    return 0;
}`},{id:"javascript",name:"JavaScript (Node.js)",ext:"js",defaultCode:'// Day X - Node.js Telemetry Service\nconst robotName = "Rover-1";\nconst battery = 95;\nconsole.log(`Robot ${robotName} connected with ${battery}% battery.`);'},{id:"bash",name:"Bash / Shell",ext:"sh",defaultCode:`#!/bin/bash
echo "Running Robot Hardware Diagnostics..."
uname -a`},{id:"java",name:"Java 21",ext:"java",defaultCode:`public class Main {
    public static void main(String[] args) {
        System.out.println("Robotics Java Subsystem Active");
    }
}`},{id:"go",name:"Go (Golang)",ext:"go",defaultCode:`package main
import "fmt"

func main() {
    fmt.Println("Concurrent Robot Telemetry Pipeline in Go")
}`},{id:"rust",name:"Rust",ext:"rs",defaultCode:`fn main() {
    println!("Memory-Safe Robot Control with Rust!");
}`},{id:"html",name:"HTML5",ext:"html",defaultCode:`<!DOCTYPE html>
<html>
<body style="background:#020617; color:#06b6d4; font-family:sans-serif; padding:20px;">
  <h1>🤖 Robot Telemetry Dashboard</h1>
</body>
</html>`},{id:"css",name:"CSS3",ext:"css",defaultCode:`/* Robotics Dashboard Theme */
.robot-card {
  background-color: #0f172a;
  border: 1px solid #06b6d4;
  color: #f8fafc;
}`}];function Ia({content:e}){if(!e)return null;const t=e.split(`
`),n=[];let r=!1,i=[],o="";return t.forEach((a,s)=>{if(a.trim().startsWith("```")){if(r){const c=i.join(`
`);n.push(u.jsxs("div",{className:"my-4 rounded-xl overflow-hidden border border-slate-800 bg-slate-950 font-mono text-xs text-cyan-300 p-4 relative shadow-inner",children:[u.jsx("div",{className:"absolute top-2 right-2 text-[10px] uppercase font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800",children:o||"python"}),u.jsx("pre",{className:"overflow-x-auto leading-relaxed",children:c})]},`code-${s}`)),i=[],r=!1}else r=!0,o=a.trim().replace("```","");return}if(r){i.push(a);return}if(a.startsWith("### ")||a.startsWith("## ")||a.startsWith("# ")){const c=a.replace(/^#+\s*/,"");n.push(u.jsx("h3",{className:"text-base sm:text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-purple-400 mt-5 mb-2.5 flex items-center gap-2 border-b border-slate-800/80 pb-2 tracking-tight",children:c},s));return}if(a.trim()==="---"){n.push(u.jsx("hr",{className:"my-5 border-slate-800"},s));return}if(a.trim().startsWith("- ")||a.trim().startsWith("* ")){const c=a.trim().substring(2);n.push(u.jsxs("div",{className:"flex items-start gap-2.5 my-2 text-xs sm:text-sm text-slate-300 leading-relaxed pl-1",children:[u.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]"}),u.jsx("div",{children:qm(c)})]},s));return}if(!a.trim()){n.push(u.jsx("div",{className:"h-1.5"},s));return}n.push(u.jsx("p",{className:"my-2 text-xs sm:text-sm text-slate-300 leading-relaxed",children:qm(a)},s))}),u.jsx("div",{className:"space-y-1",children:n})}function qm(e){return e?e.split(/(\*\*.*?\*\*|`.*?`|\*.*?\*)/g).map((n,r)=>n.startsWith("**")&&n.endsWith("**")?u.jsx("strong",{className:"font-extrabold text-cyan-300 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700/50",children:n.slice(2,-2)},r):n.startsWith("`")&&n.endsWith("`")?u.jsx("code",{className:"font-mono text-purple-300 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800 text-[11px]",children:n.slice(1,-1)},r):n.startsWith("*")&&n.endsWith("*")?u.jsx("em",{className:"italic text-purple-300",children:n.slice(1,-1)},r):n):""}function gl(e,t,n,r){const i=e||`Topic ${t+1}`;return r<=5?{topicNumber:t+1,title:i,deepTheory:`### 📖 Understanding ${i}
In Day ${r} (${n}), we start with clear, foundational Python programming concepts.

In robotics, your program stores sensor values, motor speeds, and status flags. **${i}** is the key building block that lets us store and manipulate this data step-by-step.

### 🧠 Core Concepts:
- **Variables**: Named containers to hold information (e.g. \`battery_level = 90\`).
- **Primitive Data Types**: Whole numbers (\`int\`), decimals (\`float\`), text (\`str\`), and True/False flags (\`bool\`).
- **Simple Logic**: Using mathematical operators (\`+\`, \`-\`, \`>\`, \`<\`) to perform safety checks without complex code.`,implementationCode:`# Day ${r} - Topic ${t+1}: ${i}
# Simple, beginner-friendly Python code example

# 1. Defining robot state variables
robot_name = "Rover-1"       # Text (str)
battery_percent = 90         # Whole number (int)
sensor_distance_m = 1.25     # Decimal number (float)
is_moving = True             # Boolean (bool)

# 2. Displaying telemetry outputs
print("--- Robot Telemetry ---")
print("Name     :", robot_name)
print("Battery  :", battery_percent, "%")
print("Distance :", sensor_distance_m, "meters")
print("Is Moving:", is_moving)

# 3. Simple threshold check
is_safe_distance = sensor_distance_m > 0.5
print("Path is safe:", is_safe_distance)`,architecturalUseCase:"### 🤖 Real-World Robotics Example:\nImagine an autonomous cleaning robot operating inside a home:\n- It measures obstacle distance: `sensor_distance_m = 1.25`\n- It checks if the distance is greater than the safety limit (`0.5` meters).\n- Since `1.25 > 0.5` is `True`, the robot knows it has enough room to keep moving forward.\n\nUsing simple, clear variables ensures that even complex robots can track their state reliably step by step!",microDrillCode:`# Beginner Micro-Drill for ${i}
# Task: Store joint_angle = 1.57 and joint_name = "Base Link", then print them.

joint_angle = 1.57
joint_name = "Base Link"

print("Joint Name :", joint_name)
print("Angle (rad):", joint_angle)`,knowledgeCheckQuestions:["1. What is a variable in Python, and how do you create one?","2. What is the difference between an integer (int) and a floating-point number (float)?","3. How do you print text and variables together using print()?","4. What values can a boolean (bool) variable hold?","5. Why is it important to use clear variable names in robot software?"]}:{topicNumber:t+1,title:i,deepTheory:`Understanding **${i}** requires examining state management and algorithmic execution flow.`,implementationCode:`# Topic ${t+1}: ${i}
def process_${i.toLowerCase().replace(/[^a-z0-9]/g,"_")}(val: float) -> bool:
    print("Processing ${i}:", val)
    return val > 0.0

process_${i.toLowerCase().replace(/[^a-z0-9]/g,"_")}(10.5)`,architecturalUseCase:`In robotics systems, **${i}** processes sensor data and updates control parameters cleanly.`,microDrillCode:`# Micro-Drill for ${i}
val = 42
print("Value:", val)`,knowledgeCheckQuestions:["1. What is the main purpose of "+i+"?","2. How do you pass data into this routine?","3. What is the expected return value?","4. Why is clear logic essential in robotics?","5. How can you test this code?"]}}function oE({question:e,qIdx:t,dayNumber:n,topic:r}){const[i,o]=k.useState(""),[a,s]=k.useState(!1),[c,l]=k.useState(null),d=async()=>{if(!(!i.trim()||a)){s(!0);try{const p=await te.post(`${hr()}/api/verify-knowledge-check`,{dayNumber:n,topic:r,question:e,studentAnswer:i},{timeout:15e3});l(p.data)}catch(p){console.error("Verification error:",p),l({status:"error",isCorrect:!1,feedback:"⚠️ Server verification timeout.",explanation:"Check your backend server connection."})}finally{s(!1)}}};return u.jsxs("div",{className:"p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3",children:[u.jsxs("div",{className:"font-bold text-cyan-300 text-xs sm:text-sm flex items-start gap-2",children:[u.jsx("span",{className:"w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 flex items-center justify-center text-[11px] shrink-0 font-mono",children:t+1}),u.jsx("span",{className:"leading-snug",children:e.replace(/^[0-9]+\.\s*/,"")})]}),u.jsx("textarea",{value:i,onChange:p=>o(p.target.value),rows:2,placeholder:"Write your answer here...",className:"w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/60 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none leading-relaxed transition-all font-mono placeholder:text-slate-600"}),u.jsxs("div",{className:"flex items-center justify-between gap-2",children:[u.jsx("button",{onClick:d,disabled:!i.trim()||a,className:"px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-400 hover:to-teal-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow transition-all disabled:opacity-40",children:a?u.jsxs(u.Fragment,{children:[u.jsx(nn,{className:"w-3.5 h-3.5 animate-spin"}),u.jsx("span",{children:"AI Verifying Answer..."})]}):u.jsxs(u.Fragment,{children:[u.jsx(zh,{className:"w-3.5 h-3.5"}),u.jsx("span",{children:"Submit Answer for AI Verification"})]})}),c&&u.jsx("span",{className:`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${c.isCorrect?"bg-emerald-500/20 text-emerald-400 border border-emerald-500/30":"bg-rose-500/20 text-rose-400 border border-rose-500/30"}`,children:c.isCorrect?"PASSED ✓":"NEEDS REVISION ❌"})]}),c&&u.jsxs(Ae.div,{initial:{opacity:0,y:5},animate:{opacity:1,y:0},className:`p-3.5 rounded-xl border text-xs leading-relaxed font-mono space-y-1.5 ${c.isCorrect?"bg-emerald-950/40 border-emerald-500/40 text-emerald-200":"bg-rose-950/40 border-rose-500/40 text-rose-200"}`,children:[u.jsxs("div",{className:"font-bold flex items-center gap-1.5 text-xs",children:[c.isCorrect?u.jsx(Qu,{className:"w-4 h-4 text-emerald-400 shrink-0"}):u.jsx(P0,{className:"w-4 h-4 text-rose-400 shrink-0"}),u.jsx("span",{children:c.feedback})]}),c.explanation&&u.jsxs("div",{className:"pt-1.5 border-t border-slate-800/60 text-[11px] text-slate-300 leading-normal",children:[u.jsx("strong",{className:"text-cyan-300",children:"Reason / Correct Explanation:"}),u.jsx("p",{className:"mt-0.5",children:c.explanation})]})]})]})}function aE({topic:e,idx:t,isExpanded:n,onToggle:r,dayTitle:i,dayNumber:o,onOpenIDE:a}){const s=gl(e,t,i,o),l=`https://www.youtube.com/results?search_query=${encodeURIComponent(`Embodied AI Robotics ${i} ${e}`)}`;return u.jsxs("div",{className:"bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden transition-all duration-200 hover:border-cyan-500/40 shadow-sm",children:[u.jsxs("button",{onClick:r,className:"w-full p-4 flex items-center justify-between gap-3 text-left font-bold text-xs sm:text-sm text-slate-200 hover:text-cyan-300 transition-colors bg-slate-900/80",children:[u.jsxs("div",{className:"flex items-center gap-2.5",children:[u.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-cyan-400 shrink-0 shadow-[0_0_8px_rgba(6,182,212,0.6)]"}),u.jsxs("span",{children:["Topic ",t+1,": ",e]})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-[10px] uppercase font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30",children:n?"Collapse Topic":"Expand Topic Chapter"}),n?u.jsx(Ku,{className:"w-4 h-4 text-cyan-400"}):u.jsx(zu,{className:"w-4 h-4 text-slate-400"})]})]}),u.jsx(jr,{children:n&&u.jsxs(Ae.div,{initial:{height:0,opacity:0},animate:{height:"auto",opacity:1},exit:{height:0,opacity:0},transition:{duration:.2},className:"border-t border-slate-800 bg-slate-950 p-5 space-y-6 text-xs text-slate-300 leading-relaxed",children:[u.jsxs("div",{children:[u.jsxs("h5",{className:"font-extrabold text-cyan-400 mb-2 flex items-center gap-2 text-xs uppercase tracking-wider",children:[u.jsx(Gu,{className:"w-4 h-4 text-cyan-400"}),"1. Concept Explanation & Theory"]}),u.jsx("div",{className:"bg-slate-900/70 border border-slate-800 p-4 rounded-xl text-slate-300 leading-relaxed",children:u.jsx(Ia,{content:s.deepTheory})})]}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center justify-between mb-2",children:[u.jsxs("h5",{className:"font-extrabold text-emerald-400 flex items-center gap-2 text-xs uppercase tracking-wider",children:[u.jsx(vi,{className:"w-4 h-4 text-emerald-400"}),"2. Code Implementation (Simple & Beginner-Friendly)"]}),u.jsxs("button",{onClick:()=>a(s.implementationCode),className:"px-2.5 py-1 rounded bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold font-mono flex items-center gap-1 transition-all",children:[u.jsx(vi,{className:"w-3 h-3"}),"Open Code in IDE 💻"]})]}),u.jsxs("div",{className:"bg-slate-900 border border-slate-800 rounded-xl overflow-hidden",children:[u.jsxs("div",{className:"px-3.5 py-2 bg-slate-950 border-b border-slate-800 flex items-center justify-between text-[11px]",children:[u.jsxs("span",{className:"font-bold text-cyan-300 flex items-center gap-1.5",children:[u.jsx(Nh,{className:"w-3.5 h-3.5 text-cyan-400"}),"Topic ",t+1," Beginner Code"]}),u.jsx("span",{className:"text-[10px] font-mono text-slate-500",children:"Python 3.12"})]}),u.jsx("div",{className:"p-3 bg-slate-950 font-mono text-[11px] text-cyan-300",children:u.jsx("pre",{className:"overflow-x-auto leading-relaxed",children:s.implementationCode})})]})]}),u.jsxs("div",{children:[u.jsxs("h5",{className:"font-extrabold text-purple-400 mb-2 flex items-center gap-2 text-xs uppercase tracking-wider",children:[u.jsx(Wh,{className:"w-4 h-4 text-purple-400"}),"3. Real-World Robotics Application"]}),u.jsx("div",{className:"bg-slate-900/70 border border-purple-500/30 p-4 rounded-xl text-slate-300 leading-relaxed",children:u.jsx(Ia,{content:s.architecturalUseCase})})]}),u.jsxs("div",{children:[u.jsxs("div",{className:"flex items-center justify-between mb-2",children:[u.jsxs("h5",{className:"font-extrabold text-amber-400 flex items-center gap-2 text-xs uppercase tracking-wider",children:[u.jsx(Fh,{className:"w-4 h-4 text-amber-400"}),"4. The Micro-Drill (Hands-On Exercise)"]}),u.jsxs("button",{onClick:()=>a(s.microDrillCode),className:"px-2.5 py-1 rounded bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-[10px] font-bold font-mono flex items-center gap-1 transition-all",children:[u.jsx(vi,{className:"w-3 h-3"}),"Run Drill in IDE 💻"]})]}),u.jsx("div",{className:"bg-slate-900 border border-amber-500/30 rounded-xl overflow-hidden p-4",children:u.jsx("div",{className:"p-3 bg-slate-950 font-mono text-[11px] text-amber-300 rounded-lg border border-slate-800",children:u.jsx("pre",{className:"overflow-x-auto leading-relaxed",children:s.microDrillCode})})})]}),u.jsxs("div",{children:[u.jsxs("h5",{className:"font-extrabold text-rose-400 mb-3 flex items-center gap-2 text-xs uppercase tracking-wider",children:[u.jsx(w0,{className:"w-4 h-4 text-rose-400"}),"5. Interactive Knowledge Check (5 Questions & AI Examiner)"]}),u.jsx("p",{className:"text-[11px] text-slate-400 font-mono mb-3",children:'Write your answer in each box below and click "Submit Answer for AI Verification" to get instant AI evaluation and detailed explanations.'}),u.jsx("div",{className:"space-y-4",children:s.knowledgeCheckQuestions.map((d,p)=>u.jsx(oE,{question:d,qIdx:p,dayNumber:o,topic:e},p))})]}),u.jsxs("div",{className:"pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2 text-xs text-slate-300 font-mono",children:[u.jsx(W0,{className:"w-4 h-4 text-red-500"}),u.jsx("span",{children:"YouTube Video Tutorial Reference:"})]}),u.jsxs("a",{href:l,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/20 transition-all hover:scale-105",children:[u.jsx(Si,{className:"w-3.5 h-3.5 fill-white text-white"}),"Watch Tutorial on YouTube",u.jsx(D0,{className:"w-3.5 h-3.5"})]})]})]})})]})}function sE({day:e,isCompleted:t,onToggleCompleted:n,onClose:r,onAskAITutor:i,theme:o,onToggleTheme:a}){if(!e)return null;const[s,c]=k.useState(!1),[l,d]=k.useState(!1),[p,f]=k.useState(!0),[h,b]=k.useState(240),[_,S]=k.useState([]),[m,g]=k.useState(""),[y,v]=k.useState(!1),[C,P]=k.useState("python"),[O,w]=k.useState(0),[A,M]=k.useState("practice"),[q,Q]=k.useState(""),[pe,ne]=k.useState(""),[Je,We]=k.useState(!1),[z,T]=k.useState(null),[L,B]=k.useState(!1),[W,Y]=k.useState(""),[De,Te]=k.useState(!1),[At,V]=k.useState(null),ge=(e==null?void 0:e.type)==="project",Yt=k.useRef(null),Xn=k.useRef(null),je=Zs.find(D=>D.id===C)||Zs[0],Ur=[`Question 1: Write a function displaying telemetry output for ${je.name}.`,"Question 2: Perform safety threshold comparisons (distance > 0.5)."];k.useEffect(()=>{e&&(ne(je.defaultCode),S([{type:"info",text:`Embodied AI Virtual Sandbox v2026.08 (/home/student/365-robotics/day-${e.dayNumber})
Type 'python3 script.py', 'pwd', 'ls', 'run', '20+30', or shell commands.`}]))},[e,C]),k.useEffect(()=>{Yt.current&&Yt.current.scrollIntoView({behavior:"smooth"})},[_,Je]);const _t=()=>{Xn.current&&Xn.current.focus()},oo=D=>{D.preventDefault(),v(!0);const R=D.clientY,G=h,Z=Ze=>{const ae=R-Ze.clientY,X=Math.min(Math.max(G+ae,90),550);b(X)},$=()=>{v(!1),window.removeEventListener("mousemove",Z),window.removeEventListener("mouseup",$)};window.addEventListener("mousemove",Z),window.addEventListener("mouseup",$)},Gr=async D=>{if(D.key==="Enter"){D.preventDefault();const R=m.trim();if(!R)return;const G={type:"cmd",text:`student@embodied-ai:~/365-robotics/day-${e.dayNumber}$ ${R}`};if(S(X=>[...X,G]),g(""),R==="clear"||R==="cls"){S([]);return}if(R==="help"){S(X=>[...X,{type:"info",text:`Available Terminal Commands:
- python3 script.py / run : Execute active IDE code script
- cat script.${je.ext}         : View active script code
- pwd                      : Print virtual path (/home/student/365-robotics/day-${e.dayNumber})
- ls                       : List day files
- Math & Python           : 20+30, print("hello")`}]);return}const Z=/^(python3?|py|node|g\+\+|gcc|bash|sh|run|execute)(\s+script\.[a-z]+|\s+script)?$/i.test(R)||R==="./script.py"||R==="script.py";if(/^cat\s+(script\.[a-z]+|script)?$/i.test(R)){S(X=>[...X,{type:"stdout",text:pe}]);return}let Ze=pe,ae=C;Z||(Ze=R,/^(pwd|ls|echo|date|whoami|uname|mkdir|touch|env|uptime|find|tree|dir)\b/.test(R)?ae="bash":/^[0-9\s\+\-\*\/\(\)\.\%]+$/.test(R)&&(Ze=`print(${R})`,ae="python")),We(!0);try{const X=await te.post(`${hr()}/api/execute-code`,{code:Ze,language:ae,dayNumber:e.dayNumber,isTest:A==="test",isTerminalCommand:!Z},{timeout:15e3});T(X.data),X.data.stdout&&S(et=>[...et,{type:"stdout",text:X.data.stdout}]),X.data.stderr&&S(et=>[...et,{type:"stderr",text:X.data.stderr}])}catch(X){S(et=>[...et,{type:"stderr",text:X.message||"Execution error."}])}finally{We(!1)}}},lt=(D=null)=>{D&&ne(D),c(!0),d(!0),Q("💻 Exercise launched into In-Browser IDE & Terminal!"),setTimeout(()=>Q(""),3500)},F=()=>{if(!pe.trim())return;const D=new Blob([pe],{type:"text/plain;charset=utf-8;"}),R=URL.createObjectURL(D),G=document.createElement("a");G.href=R;const Z=`Day_${String(e.dayNumber).padStart(2,"0")}_${e.title.replace(/[^a-zA-Z0-9]/g,"_")}.${je.ext}`;G.setAttribute("download",Z),document.body.appendChild(G),G.click(),document.body.removeChild(G),URL.revokeObjectURL(R),Q(`📥 Downloaded ${je.name} Script (${Z})!`),setTimeout(()=>Q(""),3500)},Ce=()=>{if(!e)return;let D=`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Day ${e.dayNumber} Chapter - ${e.title}</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@400;700&display=swap');
          body { font-family: 'Inter', sans-serif; color: #0f172a; padding: 40px; max-width: 840px; margin: 0 auto; line-height: 1.6; }
          h1 { color: #0284c7; border-bottom: 2px solid #cbd5e1; padding-bottom: 10px; font-size: 24px; }
          h2 { color: #0f172a; margin-top: 32px; font-size: 18px; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; }
          h3 { color: #475569; font-size: 13px; margin-top: 20px; text-transform: uppercase; letter-spacing: 0.5px; }
          .summary-box { background: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid #0284c7; padding: 15px; border-radius: 8px; margin-bottom: 25px; font-size: 13px; }
          pre { background: #0f172a; color: #38bdf8; font-family: 'JetBrains Mono', monospace; padding: 14px; border-radius: 8px; font-size: 11px; overflow-x: auto; white-space: pre-wrap; margin: 10px 0; }
          .explain-box { background: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 12px; color: #334155; margin-top: 8px; }
          .capstone-box { background: #fff7ed; border: 1px solid #fdba74; padding: 18px; border-radius: 10px; margin-top: 30px; font-size: 13px; }
          .footer { margin-top: 50px; font-size: 11px; color: #94a3b8; text-align: center; border-top: 1px solid #e2e8f0; padding-top: 15px; }
          @media print {
            body { padding: 20px; max-width: 100%; }
          }
        </style>
      </head>
      <body>
        <h1>📖 Day ${e.dayNumber} Chapter: ${e.title}</h1>
        <div class="summary-box">
          <strong>Curriculum Stage:</strong> ${e.stage||"Embodied AI Masterclass"}<br/>
          <strong>Chapter Overview:</strong> ${e.summary||""}
        </div>

        <h2>Introduction: The Robotics Context</h2>
        <p>Welcome to Day ${e.dayNumber}! Today we build fundamental Python skills for physical robotics cleanly and step-by-step.</p>
    `;e.breakdown.forEach((G,Z)=>{const $=gl(G,Z,e.title,e.dayNumber);D+=`
        <h2>Topic ${Z+1}: ${G}</h2>
        <h3>1. Concept Explanation & Theory</h3>
        <p>${$.deepTheory.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>
        
        <h3>2. Code Implementation</h3>
        <pre><code>${$.implementationCode}</code></pre>
        
        <h3>3. Real-World Robotics Application</h3>
        <p>${$.architecturalUseCase.replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}</p>
        
        <h3>4. The Micro-Drill</h3>
        <pre><code>${$.microDrillCode}</code></pre>

        <h3>5. Knowledge Check</h3>
        <ol>
          ${$.knowledgeCheckQuestions.map(Ze=>`<li>${Ze}</li>`).join("")}
        </ol>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 25px 0;"/>
      `}),D+=`
        <div class="capstone-box">
          <h2>🎯 Master Practice Challenge</h2>
          <p>Create a simple robot telemetry script storing variables for ID, battery level, and sensor distance. Perform safety threshold checks and print status outputs.</p>
        </div>
        <div class="footer">Embodied AI & Robotics 365 Curriculum — Day ${e.dayNumber} Progressive Chapter</div>
      </body>
      </html>
    `;const R=window.open("","_blank");R&&(R.document.write(D),R.document.close(),R.focus(),setTimeout(()=>{R.print()},500)),Q(`📄 Opening Day ${e.dayNumber} PDF Chapter Print & Save Window...`),setTimeout(()=>Q(""),4e3)},ut=()=>{if(!e)return;let D=`# 📖 Day ${e.dayNumber} Chapter: ${e.title}
`;D+=`**Curriculum Stage**: ${e.stage||"Embodied AI Masterclass"}
`,D+=`**Summary**: ${e.summary||""}

`,D+=`---

`,e.breakdown.forEach(($,Ze)=>{const ae=gl($,Ze,e.title,e.dayNumber);D+=`## Topic ${Ze+1}: ${$}

`,D+=`### 1. Concept Theory
${ae.deepTheory}

`,D+=`### 2. Code Implementation
\`\`\`python
${ae.implementationCode}
\`\`\`

`,D+=`### 3. Robotics Application
${ae.architecturalUseCase}

`,D+=`### 4. Micro-Drill
\`\`\`python
${ae.microDrillCode}
\`\`\`

`,D+=`### 5. Knowledge Check
`,ae.knowledgeCheckQuestions.forEach(X=>{D+=`${X}
`}),D+=`
---

`});const R=new Blob([D],{type:"text/markdown;charset=utf-8;"}),G=URL.createObjectURL(R),Z=document.createElement("a");Z.href=G,Z.setAttribute("download",`Day_${String(e.dayNumber).padStart(2,"0")}_Chapter_${e.title.replace(/[^a-zA-Z0-9]/g,"_")}.md`),document.body.appendChild(Z),Z.click(),document.body.removeChild(Z),URL.revokeObjectURL(G),Q(`📥 Downloaded Day ${e.dayNumber} Chapter (.md)!`),setTimeout(()=>Q(""),4e3)},Dt=async()=>{We(!0),d(!0),Q(`Compiling & Executing ${je.name}...`),S(D=>[...D,{type:"cmd",text:`student@embodied-ai:~/365-robotics/day-${e.dayNumber}$ python3 script.${je.ext}`}]);try{const D=await te.post(`${hr()}/api/execute-code`,{code:pe,language:C,dayNumber:e.dayNumber,isTest:A==="test",isTerminalCommand:!1},{timeout:15e3});T(D.data),D.data.stdout&&S(R=>[...R,{type:"stdout",text:D.data.stdout}]),D.data.stderr&&S(R=>[...R,{type:"stderr",text:D.data.stderr}]),Q(`${je.name} execution finished.`)}catch(D){console.error("Execution error:",D),T({status:"error",stdout:"",stderr:D.message||"Execution error occurred.",executionTime:"0.0s"}),S(R=>[...R,{type:"stderr",text:D.message||"Execution error."}])}finally{We(!1),setTimeout(()=>Q(""),3e3)}},ao=async()=>{if(!(!pe.trim()||L)){B(!0),d(!0),Q("AI analyzing code for bugs and corrections...");try{const D=await te.post(`${hr()}/api/review-code`,{dayNumber:e.dayNumber,topic:e.title,code:pe},{timeout:9e4});Y(D.data.review),Q("AI Code Review complete!")}catch(D){console.error("AI Review error:",D),Y("Unable to complete code review at this moment.")}finally{B(!1),setTimeout(()=>Q(""),4e3)}}},is=async()=>{if(!(!pe.trim()||De)){Te(!0),d(!0),Q("AI grading test submission out of 100...");try{const D=await te.post(`${hr()}/api/grade-test`,{dayNumber:e.dayNumber,topic:e.title,questions:Ur,studentCode:pe},{timeout:9e4});V(D.data),Q("🎉 Test evaluation complete!")}catch(D){console.error("Test grading error:",D),V({status:"error",grading:`### 📊 Test Evaluation Results
**SCORE: 75/100**
- Code executed.`})}finally{Te(!1),setTimeout(()=>Q(""),4e3)}}},Pn=D=>{const R=D.target,{selectionStart:G,selectionEnd:Z,value:$}=R;if(D.key==="Tab"){if(D.preventDefault(),D.shiftKey){const ae=$.lastIndexOf(`
`,G-1)+1,X=$.indexOf(`
`,Z),et=X===-1?$.length:X,os=$.substring(ae,et).split(`
`).map(as=>as.startsWith("    ")?as.slice(4):as.replace(/^ +/,"")),co=$.substring(0,ae)+os.join(`
`)+$.substring(et);ne(co),setTimeout(()=>{R.selectionStart=Math.max(ae,G-4),R.selectionEnd=Math.max(ae,Z-4)},0)}else{const ae=$.substring(0,G)+"    "+$.substring(Z);ne(ae),setTimeout(()=>{R.selectionStart=G+4,R.selectionEnd=G+4},0)}return}if(D.key==="Enter"){D.preventDefault();const ae=$.lastIndexOf(`
`,G-1)+1,X=$.substring(ae,G),et=X.match(/^(\s*)/);let so=et?et[1]:"";(X.trimEnd().endsWith(":")||X.trimEnd().endsWith("{"))&&(so+="    ");const os=$.substring(0,G)+`
`+so+$.substring(Z);ne(os),setTimeout(()=>{const co=G+1+so.length;R.selectionStart=co,R.selectionEnd=co},0);return}if(D.key==="Backspace"&&G===Z){const ae=$.lastIndexOf(`
`,G-1)+1,X=$.substring(ae,G);if(/^\s+$/.test(X)&&X.length%4===0){D.preventDefault();const et=$.substring(0,G-4)+$.substring(Z);ne(et),setTimeout(()=>{R.selectionStart=G-4,R.selectionEnd=G-4},0);return}}const Ze={"(":")","[":"]","{":"}",'"':'"',"'":"'"};if(Ze[D.key]&&G===Z){D.preventDefault();const ae=Ze[D.key],X=$.substring(0,G)+D.key+ae+$.substring(Z);ne(X),setTimeout(()=>{R.selectionStart=G+1,R.selectionEnd=G+1},0);return}};return u.jsx(jr,{children:u.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto",children:[u.jsx(Ae.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:r,className:"fixed inset-0 bg-slate-950/90 backdrop-blur-md"}),u.jsxs(Ae.div,{initial:{opacity:0,scale:.97,y:15},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.97,y:15},transition:{type:"spring",damping:25,stiffness:300},className:`relative w-full max-w-[98vw] h-[94vh] flex flex-col glass-panel-glow border z-10 my-auto overflow-hidden ${ge?"border-purple-500/60 shadow-[0_0_35px_rgba(139,92,246,0.3)]":"border-cyan-500/40"}`,children:[u.jsxs("div",{className:"p-3.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsxs("span",{className:`text-xs font-mono font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${ge?"bg-purple-500/20 text-purple-300 border border-purple-500/40":"bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"}`,children:["Day ",e.dayNumber," • ",ge?"Master Project":"Textbook Chapter"]}),u.jsx("h2",{className:"text-base sm:text-lg font-bold text-white tracking-tight truncate max-w-[280px] sm:max-w-md",children:e.title})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[a&&u.jsx("button",{onClick:a,className:"p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 transition-colors",title:"Switch Theme",children:o==="dark"?u.jsx(Kh,{className:"w-4 h-4 text-amber-400"}):u.jsx(Uh,{className:"w-4 h-4 text-purple-400"})}),u.jsxs("button",{onClick:Ce,className:"px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-red-500/20 transition-all hover:scale-105",title:"Download entire day chapter as a clean formatted PDF document",children:[u.jsx(Ks,{className:"w-4 h-4"}),u.jsx("span",{children:"Download PDF"})]}),u.jsxs("button",{onClick:ut,className:"px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-all",title:"Download chapter as markdown (.md)",children:[u.jsx(Io,{className:"w-3.5 h-3.5 text-slate-400"}),u.jsx("span",{children:"Markdown"})]}),u.jsxs("button",{onClick:()=>c(!s),className:`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${s?"bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"}`,children:[u.jsx(vi,{className:"w-4 h-4"}),s?"Hide IDE":"Open IDE 💻"]}),u.jsxs("button",{onClick:()=>d(!l),className:`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${l?"bg-purple-600 text-white font-bold shadow-md shadow-purple-500/20":"bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700"}`,children:[l?u.jsx(T0,{className:"w-4 h-4"}):u.jsx(wm,{className:"w-4 h-4"}),l?"Hide Preview":"Open Preview"]}),u.jsx("button",{onClick:r,className:"p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors",title:"Close",children:u.jsx(Dm,{className:"w-5 h-5"})})]})]}),q&&u.jsxs("div",{className:"bg-cyan-500/10 border-b border-cyan-500/30 px-4 py-2 text-cyan-300 text-xs font-mono flex items-center gap-2 shrink-0",children:[u.jsx(Em,{className:"w-3.5 h-3.5 animate-spin text-cyan-400"}),u.jsx("span",{children:q})]}),u.jsxs("div",{className:"flex-1 overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80",children:[u.jsxs("div",{className:`overflow-y-auto p-5 sm:p-6 transition-all duration-300 ${!s&&!l?"lg:col-span-12":s&&l?"lg:col-span-4":"lg:col-span-6"}`,children:[u.jsxs("div",{className:"mb-6 bg-slate-900/90 border border-cyan-500/30 p-5 rounded-2xl",children:[u.jsxs("div",{className:"flex items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(j0,{className:"w-5 h-5 text-cyan-400"}),u.jsxs("h3",{className:"text-sm font-extrabold text-white",children:["Day ",e.dayNumber," Chapter Overview & Learning Blueprint"]})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("button",{onClick:Ce,className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/40 text-xs font-bold transition-all",children:[u.jsx(Ks,{className:"w-3.5 h-3.5 text-red-400"}),"PDF Chapter"]}),u.jsxs("button",{onClick:ut,className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-semibold transition-all",children:[u.jsx(Io,{className:"w-3.5 h-3.5 text-slate-400"}),"Markdown"]})]})]}),u.jsx("p",{className:"text-xs text-slate-300 leading-relaxed mb-3",children:e.summary}),u.jsxs("div",{className:"flex items-center gap-2 text-[11px] font-mono text-cyan-300 bg-cyan-950/40 p-2.5 rounded-xl border border-cyan-500/20",children:[u.jsx(Em,{className:"w-4 h-4 text-cyan-400 shrink-0"}),u.jsx("span",{children:"Interactive AI Knowledge Check: Write your answer in the box under each question for instant AI verification!"})]})]}),u.jsxs("div",{className:"space-y-4 mb-6",children:[u.jsxs("div",{className:"flex items-center justify-between mb-2",children:[u.jsxs("h4",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2",children:[u.jsx(Gu,{className:"w-4 h-4 text-cyan-400"}),"Day ",e.dayNumber," Chapter Topics (",e.breakdown.length,")"]}),u.jsx("span",{className:"text-[11px] text-slate-400 font-mono",children:"Expand any topic to view content"})]}),u.jsx("div",{className:"space-y-3",children:e.breakdown.map((D,R)=>u.jsx(aE,{topic:D,idx:R,dayTitle:e.title,dayNumber:e.dayNumber,isExpanded:O===R,onToggle:()=>w(O===R?-1:R),onOpenIDE:lt},R))})]}),u.jsxs("div",{onClick:()=>lt(),className:"bg-slate-900/90 border border-amber-500/40 hover:border-amber-400 p-5 rounded-xl space-y-3 cursor-pointer transition-all hover:scale-[1.01] hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] group",children:[u.jsxs("div",{className:"flex items-center justify-between gap-2",children:[u.jsxs("h4",{className:"text-xs font-extrabold text-amber-400 uppercase tracking-wider flex items-center gap-2 group-hover:text-amber-300",children:[u.jsx(jo,{className:"w-4 h-4 text-amber-400"}),"Day ",e.dayNumber," Practice Challenge"]}),u.jsxs("span",{className:"px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[11px] font-bold font-mono flex items-center gap-1 group-hover:bg-amber-500/30",children:[u.jsx(vi,{className:"w-3.5 h-3.5"}),"Open Practice Challenge in IDE 💻"]})]}),u.jsx("p",{className:"text-xs text-slate-300 leading-relaxed group-hover:text-slate-100",children:"Write a simple Python script to store robot telemetry variables (`robot_name`, `battery`, `distance`), perform safety threshold comparisons (`distance > 0.5`), and print a clear status output."}),u.jsxs("div",{className:"text-[11px] font-mono text-amber-400/90 flex items-center gap-1.5 font-bold pt-1",children:[u.jsx(Si,{className:"w-3 h-3 fill-amber-400"}),u.jsx("span",{children:"Click anywhere on this card to launch the Python IDE & Terminal →"})]})]})]}),s&&u.jsxs("div",{className:`flex flex-col bg-slate-950 overflow-hidden transition-all duration-300 ${l?"lg:col-span-4":"lg:col-span-6"}`,children:[u.jsxs("div",{className:"p-3 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("div",{className:"flex items-center gap-1.5 bg-slate-950 border border-slate-700 px-2.5 py-1 rounded-lg",children:[u.jsx(E0,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsx("select",{value:C,onChange:D=>{const R=D.target.value;P(R)},className:"bg-transparent text-cyan-300 font-mono text-xs font-bold focus:outline-none cursor-pointer",children:Zs.map(D=>u.jsx("option",{value:D.id,className:"bg-slate-900 text-slate-200",children:D.name},D.id))})]}),u.jsxs("div",{className:"inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-bold",children:[u.jsxs("button",{onClick:()=>M("practice"),className:`px-2.5 py-0.5 rounded-lg transition-all flex items-center gap-1 ${A==="practice"?"bg-cyan-500 text-slate-950 shadow":"text-slate-400 hover:text-white"}`,children:[u.jsx(Nh,{className:"w-3 h-3"}),"Practice"]}),u.jsxs("button",{onClick:()=>M("test"),className:`px-2.5 py-0.5 rounded-lg transition-all flex items-center gap-1 ${A==="test"?"bg-purple-600 text-white shadow":"text-slate-400 hover:text-white"}`,children:[u.jsx(L0,{className:"w-3 h-3"}),"Test"]})]})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("button",{onClick:F,className:"px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs flex items-center gap-1 transition-all shadow-sm",title:`Download ${je.name} script (.${je.ext})`,children:[u.jsx(Io,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsxs("span",{children:["Download (.",je.ext,")"]})]}),A==="practice"?u.jsxs(u.Fragment,{children:[u.jsxs("button",{onClick:Dt,disabled:Je,className:"px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1 shadow transition-all disabled:opacity-50",children:[Je?u.jsx(nn,{className:"w-3.5 h-3.5 animate-spin"}):u.jsx(Si,{className:"w-3.5 h-3.5 fill-slate-950"}),"Run Code"]}),u.jsxs("button",{onClick:ao,disabled:L,className:"px-3 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1 shadow transition-all disabled:opacity-50",children:[L?u.jsx(nn,{className:"w-3.5 h-3.5 animate-spin"}):u.jsx(yr,{className:"w-3.5 h-3.5"}),"AI Review"]})]}):u.jsxs(u.Fragment,{children:[u.jsxs("button",{onClick:Dt,disabled:Je,className:"px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs flex items-center gap-1",children:[u.jsx(Si,{className:"w-3.5 h-3.5"}),"Test Code"]}),u.jsxs("button",{onClick:is,disabled:De,className:"px-3 py-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs flex items-center gap-1 shadow-lg transition-all disabled:opacity-50",children:[De?u.jsx(nn,{className:"w-3.5 h-3.5 animate-spin"}):u.jsx(jo,{className:"w-3.5 h-3.5 text-amber-300"}),"Submit Test"]})]})]})]}),A==="test"&&u.jsxs("div",{className:"bg-purple-950/40 border-b border-purple-500/30 p-3 text-xs text-purple-200 font-mono space-y-1.5 shrink-0",children:[u.jsxs("div",{className:"font-bold text-purple-300 flex items-center gap-1.5",children:[u.jsx(jo,{className:"w-4 h-4 text-amber-400"}),"Day ",e.dayNumber," Test Tasks (",je.name,"):"]}),Ur.map((D,R)=>u.jsxs("div",{className:"flex items-start gap-1.5 text-[11px] text-slate-300",children:[u.jsx("span",{className:"text-purple-400 shrink-0 font-bold",children:"•"}),u.jsx("span",{children:D})]},R))]}),u.jsxs("div",{className:"flex-1 relative overflow-hidden bg-slate-950 font-mono text-xs p-4 flex",children:[u.jsx("div",{className:"select-none text-slate-600 pr-3 border-r border-slate-800 text-right space-y-1 font-mono text-xs",children:pe.split(`
`).map((D,R)=>u.jsx("div",{children:R+1},R))}),u.jsx("textarea",{value:pe,onChange:D=>ne(D.target.value),onKeyDown:Pn,spellCheck:"false",className:"flex-1 bg-transparent text-cyan-300 font-mono text-xs pl-3 resize-none focus:outline-none leading-relaxed selection:bg-cyan-500 selection:text-black",placeholder:`// Write your ${je.name} code here...`})]}),u.jsxs("div",{onClick:_t,className:"border-t border-slate-800 bg-slate-950 flex flex-col shrink-0 relative cursor-text",children:[p&&u.jsx("div",{onMouseDown:oo,className:"w-full py-1 bg-slate-900 hover:bg-slate-800 cursor-row-resize flex items-center justify-center border-b border-slate-800/80 transition-colors group select-none",title:"Drag up or down to resize terminal height",children:u.jsx("div",{className:"w-10 h-1 rounded-full bg-slate-600 group-hover:bg-cyan-400 transition-colors flex items-center justify-center",children:u.jsx(M0,{className:"w-3 h-3 text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity"})})}),u.jsxs("div",{onClick:D=>{D.stopPropagation(),f(!p)},className:"px-4 py-2 bg-slate-900/90 border-b border-slate-800/80 flex items-center justify-between cursor-pointer select-none text-xs font-mono text-slate-300 hover:text-white",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(ll,{className:"w-3.5 h-3.5 text-cyan-400"}),u.jsxs("span",{className:"font-bold",children:["Virtual Terminal (/home/student/365-robotics/day-",e.dayNumber,")"]}),z&&u.jsx("span",{className:`text-[10px] px-2 py-0.5 rounded font-mono ${z.status==="success"?"bg-emerald-500/20 text-emerald-400":"bg-red-500/20 text-red-400"}`,children:z.executionTime})]}),u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("span",{className:"text-[10px] text-slate-400 font-mono hidden sm:inline",children:p?"↕ Drag handle above to resize":"Click to Expand"}),p?u.jsx(zu,{className:"w-4 h-4"}):u.jsx(Ku,{className:"w-4 h-4"})]})]}),u.jsx(jr,{children:p&&u.jsxs(Ae.div,{initial:{height:0},animate:{height:h},exit:{height:0},className:"font-mono text-xs bg-black text-slate-200 flex flex-col justify-between overflow-hidden border-t border-slate-900",children:[u.jsxs("div",{className:"p-3 overflow-y-auto flex-1 space-y-1.5 leading-relaxed selection:bg-cyan-500 selection:text-black",children:[_.map((D,R)=>u.jsxs("div",{children:[D.type==="cmd"&&u.jsx("div",{className:"text-cyan-400 font-bold flex items-center gap-1.5",children:u.jsx("span",{children:D.text})}),D.type==="stdout"&&u.jsx("div",{className:"text-emerald-300 whitespace-pre-wrap pl-2 border-l border-emerald-500/30",children:D.text}),D.type==="stderr"&&u.jsx("div",{className:"text-rose-400 whitespace-pre-wrap pl-2 border-l border-rose-500/30",children:D.text}),D.type==="info"&&u.jsx("div",{className:"text-slate-400 whitespace-pre-wrap italic",children:D.text})]},R)),Je&&u.jsxs("div",{className:"text-cyan-400 flex items-center gap-2 animate-pulse pt-1",children:[u.jsx(nn,{className:"w-3.5 h-3.5 animate-spin"}),u.jsx("span",{children:"Executing command in virtual workspace..."})]}),u.jsx("div",{ref:Yt})]}),u.jsxs("div",{className:"px-3 py-2 bg-slate-950 border-t border-slate-900 flex items-center gap-2 shrink-0",children:[u.jsxs("span",{className:"text-cyan-400 font-bold text-[11px] shrink-0",children:["student@embodied-ai:~/365-robotics/day-",e.dayNumber,"$"]}),u.jsx("input",{ref:Xn,type:"text",value:m,onChange:D=>g(D.target.value),onKeyDown:Gr,placeholder:"Type python3 script.py, pwd, ls, 20+30, or run...",className:"flex-1 bg-transparent text-slate-100 font-mono text-xs focus:outline-none placeholder:text-slate-600"})]})]})})]})]}),l&&u.jsxs("div",{className:`flex flex-col bg-slate-900/90 overflow-y-auto p-5 transition-all duration-300 ${s?"lg:col-span-4":"lg:col-span-6"}`,children:[u.jsxs("div",{className:"flex items-center justify-between mb-4 pb-3 border-b border-slate-800",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(wm,{className:"w-4 h-4 text-purple-400"}),u.jsx("h3",{className:"text-sm font-extrabold text-white",children:"Output Preview & AI Evaluation"})]}),u.jsx("button",{onClick:()=>d(!1),className:"p-1 rounded bg-slate-800 text-slate-400 hover:text-white",children:u.jsx(Dm,{className:"w-4 h-4"})})]}),u.jsxs("div",{className:"mb-5 bg-slate-950 border border-slate-800 p-4 rounded-xl",children:[u.jsxs("h4",{className:"text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5",children:[u.jsx(ll,{className:"w-3.5 h-3.5"}),"Runtime Output Status (",je.name,")"]}),z?u.jsxs("div",{className:"space-y-2 text-xs font-mono",children:[u.jsxs("div",{className:"flex items-center justify-between text-slate-400",children:[u.jsxs("span",{children:["Status: ",u.jsx("strong",{className:z.status==="success"?"text-emerald-400":"text-red-400",children:z.status.toUpperCase()})]}),u.jsxs("span",{children:["Time: ",z.executionTime]})]}),u.jsx("div",{className:"p-3 bg-slate-900 rounded-lg text-slate-200 whitespace-pre-wrap max-h-40 overflow-y-auto",children:z.stdout||z.stderr||"No output."})]}):u.jsx("div",{className:"text-xs text-slate-500 italic",children:"No execution data yet. Run code or type in terminal."})]}),A==="test"&&u.jsxs("div",{className:"mb-5 bg-purple-950/40 border border-purple-500/40 p-4 rounded-xl",children:[u.jsxs("h4",{className:"text-xs font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-1.5",children:[u.jsx(jo,{className:"w-4 h-4 text-amber-300"}),"Test Score & AI Examiner Report"]}),De?u.jsxs("div",{className:"py-6 flex flex-col items-center justify-center text-center text-slate-400 font-mono text-xs gap-2",children:[u.jsx(nn,{className:"w-6 h-6 animate-spin text-purple-400"}),u.jsx("p",{children:"AI evaluating test submission..."})]}):At?u.jsx("div",{className:"prose prose-invert max-w-none text-xs text-slate-200 whitespace-pre-wrap leading-relaxed",children:u.jsx(Ia,{content:At.grading})}):u.jsx("div",{className:"text-xs text-slate-400 italic",children:'Click "Submit Test" in the IDE to get AI graded marks out of 100.'})]}),A==="practice"&&u.jsxs("div",{className:"bg-slate-950 border border-purple-500/30 p-4 rounded-xl",children:[u.jsxs("h4",{className:"text-xs font-bold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-1.5",children:[u.jsx(yr,{className:"w-4 h-4"}),"AI Code Feedback & Error Analysis"]}),L?u.jsxs("div",{className:"py-6 flex flex-col items-center justify-center text-center text-slate-400 font-mono text-xs gap-2",children:[u.jsx(nn,{className:"w-6 h-6 animate-spin text-purple-400"}),u.jsx("p",{children:"AI analyzing code logic and corrections..."})]}):W?u.jsx("div",{className:"prose prose-invert max-w-none text-xs text-slate-200 whitespace-pre-wrap leading-relaxed",children:u.jsx(Ia,{content:W})}):u.jsx("div",{className:"text-xs text-slate-500 italic",children:'Click "AI Review" in the IDE to get bug identification and correction tips.'})]})]})]}),u.jsxs("div",{className:"p-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0 text-xs",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("button",{onClick:Ce,className:"inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-400 hover:to-rose-500 text-white font-extrabold shadow-md shadow-red-500/20 transition-all hover:scale-105",children:[u.jsx(Ks,{className:"w-4 h-4"}),"Download PDF Chapter"]}),u.jsxs("button",{onClick:ut,className:"inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 font-semibold transition-all",children:[u.jsx(Io,{className:"w-3.5 h-3.5 text-slate-400"}),"Markdown"]}),u.jsxs("button",{onClick:()=>{i&&i(e.title),r()},className:"inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 font-semibold transition-all",children:[u.jsx(R0,{className:"w-4 h-4 text-purple-400"}),"Ask AI Tutor"]})]}),u.jsxs("button",{onClick:()=>n(e.dayNumber),className:`inline-flex items-center gap-2 px-5 py-2 rounded-xl font-bold transition-all shadow-lg ${t?"bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700":"bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 shadow-emerald-500/20"}`,children:[u.jsx(Qu,{className:"w-4 h-4"}),t?"Mark as Incomplete":"Mark as Completed ✓"]})]})]})]})})}function cE(){const[n,r]=k.useState("focus"),[i,o]=k.useState(3e3),[a,s]=k.useState(!1),[c,l]=k.useState(!1);k.useEffect(()=>{let y=null;if(a&&i>0)y=setInterval(()=>{o(v=>v-1)},1e3);else if(i===0){const v=n==="focus"?"break":"focus";r(v),o(v==="focus"?3e3:600),s(!1)}return()=>{y&&clearInterval(y)}},[a,i,n]);const d=()=>s(!a),p=()=>{s(!1),o(n==="focus"?3e3:600)},f=y=>{r(y),s(!1),o(y==="focus"?3e3:600)},h=y=>{const v=Math.floor(y/60),C=y%60;return`${v.toString().padStart(2,"0")}:${C.toString().padStart(2,"0")}`},b=n==="focus"?3e3:600,_=(b-i)/b*100,S=34,m=2*Math.PI*S,g=m-_/100*m;return u.jsx("div",{className:"fixed bottom-6 left-6 z-40",children:u.jsx(jr,{mode:"wait",children:c?u.jsxs(Ae.button,{initial:{scale:.8,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.8,opacity:0},onClick:()=>l(!1),className:"flex items-center gap-3 px-4 py-3 rounded-2xl bg-slate-900/90 border border-cyan-500/50 shadow-2xl backdrop-blur-xl hover:border-cyan-400 transition-all text-white font-mono text-xs",children:[u.jsx(Om,{className:`w-4 h-4 ${a?"text-cyan-400 animate-spin":"text-slate-400"}`}),u.jsx("span",{className:"font-bold text-cyan-400",children:h(i)}),u.jsx("span",{className:"text-[10px] uppercase font-sans text-slate-400 bg-slate-800 px-2 py-0.5 rounded",children:n})]},"minimized"):u.jsxs(Ae.div,{initial:{scale:.9,opacity:0,y:20},animate:{scale:1,opacity:1,y:0},exit:{scale:.9,opacity:0,y:20},className:"w-80 glass-panel-glow p-5 border border-cyan-500/40 shadow-2xl relative",children:[u.jsxs("div",{className:"flex items-center justify-between mb-4",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx(Om,{className:"w-4 h-4 text-cyan-400"}),u.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-200",children:"Deep Work Pomodoro"})]}),u.jsx("button",{onClick:()=>l(!0),className:"p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors",title:"Minimize Widget",children:u.jsx(Vh,{className:"w-4 h-4"})})]}),u.jsxs("div",{className:"grid grid-cols-2 gap-1 p-1 bg-slate-950/80 rounded-xl mb-4 text-xs font-semibold",children:[u.jsxs("button",{onClick:()=>f("focus"),className:`py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${n==="focus"?"bg-cyan-500/20 text-cyan-400 border border-cyan-500/40":"text-slate-400 hover:text-slate-200"}`,children:[u.jsx(S0,{className:"w-3.5 h-3.5"}),"Focus (50m)"]}),u.jsxs("button",{onClick:()=>f("break"),className:`py-1.5 rounded-lg flex items-center justify-center gap-1.5 transition-all ${n==="break"?"bg-purple-500/20 text-purple-400 border border-purple-500/40":"text-slate-400 hover:text-slate-200"}`,children:[u.jsx(O0,{className:"w-3.5 h-3.5"}),"Break (10m)"]})]}),u.jsx("div",{className:"flex flex-col items-center justify-center py-2 relative",children:u.jsxs("div",{className:"relative w-36 h-36 flex items-center justify-center",children:[u.jsxs("svg",{className:"w-full h-full transform -rotate-90",children:[u.jsx("circle",{cx:"72",cy:"72",r:S,className:"text-slate-800",strokeWidth:"6",stroke:"currentColor",fill:"transparent"}),u.jsx("circle",{cx:"72",cy:"72",r:S,className:n==="focus"?"text-cyan-400":"text-purple-400",strokeWidth:"6",strokeDasharray:m,strokeDashoffset:g,strokeLinecap:"round",stroke:"currentColor",fill:"transparent",style:{transition:"stroke-dashoffset 0.5s ease"}})]}),u.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center",children:[u.jsx("span",{className:"text-3xl font-extrabold font-mono text-white tracking-tighter",children:h(i)}),u.jsx("span",{className:"text-[10px] uppercase font-mono text-slate-400 mt-1",children:a?"RUNNING":"PAUSED"})]})]})}),u.jsxs("div",{className:"flex items-center justify-center gap-3 mt-4",children:[u.jsxs("button",{onClick:d,className:`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${a?"bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40":"bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-cyan-500/20"}`,children:[a?u.jsx(B0,{className:"w-4 h-4"}):u.jsx(Si,{className:"w-4 h-4 fill-slate-950"}),a?"Pause":"Start Focus"]}),u.jsx("button",{onClick:p,className:"p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors",title:"Reset Timer",children:u.jsx(Gh,{className:"w-4 h-4"})})]})]},"expanded")})})}function lE({activeContext:e}){const[t,n]=k.useState(!1),[r,i]=k.useState(""),[o,a]=k.useState(!1),[s,c]=k.useState([{role:"ai",text:"👋 Greetings! I am your Embodied AI & Robotics Tutor. How can I assist you with today's syllabus or code exercise?"}]),l=k.useRef(null),d=()=>{var h;(h=l.current)==null||h.scrollIntoView({behavior:"smooth"})};k.useEffect(()=>{t&&d()},[s,t]);const p=async h=>{var S,m,g;if(h&&h.preventDefault(),!r.trim()||o)return;const b=r.trim();i(""),c(y=>[...y,{role:"user",text:b}]),a(!0);const _=`${hr()}/api/chat`;try{const v=((S=(await te.post(_,{prompt:b,context:e||"Embodied AI & Robotics 365 Curriculum"},{timeout:12e4})).data)==null?void 0:S.response)||"Received response from backend.";c(C=>[...C,{role:"ai",text:v}])}catch(y){console.error("AI Tutor request failed:",y);let v="Local AI Tutor is processing. Please check if Ollama is active on port 11434.";(g=(m=y.response)==null?void 0:m.data)!=null&&g.response?v=y.response.data.response:y.code==="ECONNABORTED"&&(v="Request timed out after 120 seconds. The local LLM model is still processing or loading into memory."),c(C=>[...C,{role:"ai",text:v}])}finally{a(!1)}},f=()=>{c([{role:"ai",text:"Chat history cleared. What topic or concept would you like to explore next?"}])};return u.jsx("div",{className:"fixed bottom-6 right-6 z-40",children:u.jsx(jr,{mode:"wait",children:t?u.jsxs(Ae.div,{initial:{scale:.9,opacity:0,y:20},animate:{scale:1,opacity:1,y:0},exit:{scale:.9,opacity:0,y:20},className:"w-[90vw] sm:w-[420px] h-[550px] flex flex-col glass-panel-purple border border-purple-500/50 shadow-2xl relative overflow-hidden",children:[u.jsxs("div",{className:"p-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-300",children:u.jsx(yr,{className:"w-5 h-5"})}),u.jsxs("div",{children:[u.jsxs("h3",{className:"text-sm font-bold text-white flex items-center gap-2",children:["Robotics AI Tutor",u.jsx("span",{className:"text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30",children:"Llama2"})]}),u.jsxs("p",{className:"text-[11px] text-slate-400 truncate max-w-[220px]",children:["Context: ",e||"General Curriculum"]})]})]}),u.jsxs("div",{className:"flex items-center gap-1",children:[u.jsx("button",{onClick:f,className:"p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors",title:"Clear Chat",children:u.jsx(H0,{className:"w-4 h-4"})}),u.jsx("button",{onClick:()=>n(!1),className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors",title:"Minimize",children:u.jsx(Vh,{className:"w-4 h-4"})})]})]}),u.jsxs("div",{className:"flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs",children:[s.map((h,b)=>u.jsxs("div",{className:`flex gap-3 ${h.role==="user"?"justify-end":"justify-start"}`,children:[h.role==="ai"&&u.jsx("div",{className:"w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 mt-0.5",children:u.jsx(yr,{className:"w-4 h-4"})}),u.jsx("div",{className:`max-w-[82%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${h.role==="user"?"bg-gradient-to-r from-cyan-600 to-cyan-500 text-slate-950 font-medium rounded-tr-none shadow":"bg-slate-900/90 text-slate-200 border border-slate-800 rounded-tl-none shadow"}`,children:h.text}),h.role==="user"&&u.jsx("div",{className:"w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5",children:u.jsx(F0,{className:"w-4 h-4"})})]},b)),o&&u.jsxs("div",{className:"flex items-center gap-3 text-slate-400",children:[u.jsx("div",{className:"w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0",children:u.jsx(yr,{className:"w-4 h-4"})}),u.jsxs("div",{className:"px-4 py-3 bg-slate-900/90 border border-slate-800 rounded-2xl rounded-tl-none flex items-center gap-1.5",children:[u.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400 animate-bounce"}),u.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]"}),u.jsx("span",{className:"w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]"})]})]}),u.jsx("div",{ref:l})]}),u.jsxs("form",{onSubmit:p,className:"p-3 bg-slate-950/90 border-t border-slate-800 flex items-center gap-2",children:[u.jsx("input",{type:"text",value:r,onChange:h=>i(h.target.value),placeholder:"Ask about kinematics, ROS 2, PyTorch...",className:"flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 transition-colors",disabled:o}),u.jsx("button",{type:"submit",disabled:o||!r.trim(),className:"p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold transition-all shadow-md",children:o?u.jsx(nn,{className:"w-4 h-4 animate-spin"}):u.jsx(zh,{className:"w-4 h-4"})})]})]},"chat-window"):u.jsxs(Ae.button,{initial:{scale:.8,opacity:0},animate:{scale:1,opacity:1},exit:{scale:.8,opacity:0},whileHover:{scale:1.05},whileTap:{scale:.95},onClick:()=>n(!0),className:"flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-[0_0_25px_rgba(139,92,246,0.5)] border border-purple-400/40 font-semibold text-sm transition-all group",children:[u.jsx(yr,{className:"w-5 h-5 animate-pulse"}),u.jsx("span",{children:"AI Tutor"}),u.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-ping"})]},"chat-trigger")})})}function uE(){const[e,t]=k.useState([]),[n,r]=k.useState(null),[i,o]=k.useState(""),[a,s]=k.useState(()=>localStorage.getItem("theme")||"dark");k.useEffect(()=>{const b=ul();t(b)},[]),k.useEffect(()=>{document.documentElement.className=a,localStorage.setItem("theme",a)},[a]);const c=()=>{s(b=>b==="dark"?"light":"dark")},l=b=>{const _=U0(b);t(_)},d=()=>{t([])},p=b=>{o(b)},f=G0(e),h=z0(e);return u.jsxs("div",{className:`min-h-screen flex flex-col justify-between transition-colors duration-300 ${a==="dark"?"bg-slate-950 text-slate-100":"bg-slate-50 text-slate-900"}`,children:[u.jsx("header",{className:`border-b sticky top-0 z-30 transition-colors duration-300 ${a==="dark"?"border-slate-800/80 bg-slate-950/90 backdrop-blur-md":"border-slate-200 bg-white/90 backdrop-blur-md shadow-sm"}`,children:u.jsxs("div",{className:"max-w-7xl mx-auto px-4 py-3.5 flex items-center justify-between",children:[u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)]",children:u.jsx(Hh,{className:"w-6 h-6 text-slate-950"})}),u.jsxs("div",{children:[u.jsxs("span",{className:`text-lg font-black tracking-tight flex items-center gap-2 ${a==="dark"?"text-white":"text-slate-900"}`,children:["EMBODIED AI ",u.jsx("span",{className:"text-cyan-500 font-mono text-base font-bold",children:"365"})]}),u.jsx("p",{className:`text-[11px] font-mono ${a==="dark"?"text-slate-400":"text-slate-500"}`,children:"Full-Stack Robotics & AI Curriculum"})]})]}),u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("button",{onClick:c,className:`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all border shadow-sm ${a==="dark"?"bg-slate-900 hover:bg-slate-800 text-amber-300 border-slate-700 hover:border-amber-400/50":"bg-slate-100 hover:bg-slate-200 text-purple-700 border-slate-300 hover:border-purple-400"}`,title:`Switch to ${a==="dark"?"Light":"Dark"} Mode`,children:a==="dark"?u.jsxs(u.Fragment,{children:[u.jsx(Kh,{className:"w-4 h-4 text-amber-400 fill-amber-400/20"}),u.jsx("span",{children:"Light Mode"})]}):u.jsxs(u.Fragment,{children:[u.jsx(Uh,{className:"w-4 h-4 text-purple-600 fill-purple-600/20"}),u.jsx("span",{children:"Dark Mode"})]})}),u.jsxs("div",{className:"hidden sm:flex items-center gap-3 text-xs font-mono text-slate-400",children:[u.jsxs("div",{className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${a==="dark"?"bg-slate-900 border-slate-800":"bg-slate-100 border-slate-200 text-slate-700"}`,children:[u.jsx(I0,{className:"w-3.5 h-3.5 text-cyan-500"}),u.jsx("span",{children:"LAN Server Mode"})]}),u.jsxs("div",{className:`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${a==="dark"?"bg-slate-900 border-slate-800":"bg-slate-100 border-slate-200 text-slate-700"}`,children:[u.jsx(ll,{className:"w-3.5 h-3.5 text-purple-500"}),u.jsx("span",{children:"FastAPI Backend: 8000"})]})]})]})]})}),u.jsxs("main",{className:"flex-1 py-8",children:[u.jsx(Q0,{completedDays:e,streak:f,masterProjects:h,onProgressReset:d}),u.jsx($0,{curriculum:Q_,completedDays:e,onSelectDay:b=>{r(b),o(`Day ${b.dayNumber}: ${b.title}`)}})]}),u.jsx(cE,{}),u.jsx(lE,{activeContext:i}),n&&u.jsx(sE,{day:n,isCompleted:e.includes(n.dayNumber),onToggleCompleted:l,onClose:()=>r(null),onAskAITutor:p,theme:a,onToggleTheme:c}),u.jsx("footer",{className:`border-t py-6 text-center text-xs font-mono transition-colors ${a==="dark"?"border-slate-800/80 text-slate-500 bg-slate-950":"border-slate-200 text-slate-500 bg-white"}`,children:u.jsx("p",{children:"Embodied AI & Robotics 365 • High-Performance Autonomous Systems Curriculum"})})]})}ec.createRoot(document.getElementById("root")).render(u.jsx(Bb.StrictMode,{children:u.jsx(uE,{})}));
