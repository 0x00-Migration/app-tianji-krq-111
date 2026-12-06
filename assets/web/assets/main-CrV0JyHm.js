import{R as A,u as N,r as y,a as E,j as W,F as I}from"./index-BVsL1vPj.js";const v=`
interface AxiosConfig {
  url?: string;
  method?:
    | 'get' | 'GET'
    | 'delete' | 'DELETE'
    | 'head' | 'HEAD'
    | 'options' | 'OPTIONS'
    | 'post' | 'POST'
    | 'put' | 'PUT'
    | 'patch' | 'PATCH'
    | 'purge' | 'PURGE'
    | 'link' | 'LINK'
    | 'unlink' | 'UNLINK';
  baseURL?: string;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined | null>;
  data?: any;
  timeout?: number;
  withCredentials?: boolean;
  auth?: {
    username: string;
    password: string;
  };
  responseType?:
    | 'arraybuffer'
    | 'blob'
    | 'document'
    | 'json'
    | 'text'
    | 'stream';
  responseEncoding?: string;
  xsrfCookieName?: string;
  xsrfHeaderName?: string;
  maxContentLength?: number;
  proxy?: {
    host: string;
    port: number;
    auth?: {
      username: string;
      password: string;
    };
    protocol?: string;
  } | false;
}

interface RequestReturn {
  headers: Record<string, string>;
  data: any;
  status: number;
}

interface FetchContext {
  type: 'http' | 'cron' | 'manual' | 'test';
  env: Record<string, string>;
  request?: {
    method: string;
    url: string;
    headers: Record<string, string>;
  };
}

interface Console {
  log(...data: any[]): void;
  info(...data: any[]): void;
  warn(...data: any[]): void;
  error(...data: any[]): void;
}

declare const console: Console;

declare function request(config: AxiosConfig): Promise<RequestReturn>;


type KVValue =
  | null
  | string
  | number
  | boolean
  | KVValue[]
  | { [key: string]: KVValue };

interface KVScope {
  get<T extends KVValue = KVValue>(key: string): Promise<T | undefined>;
  set(key: string, value: KVValue, ttl?: number): Promise<void>;
  delete(key: string): Promise<boolean>;
}

declare const kv: KVScope & {
  workspace: KVScope;
};

type WorkerPayload = Record<string, any>;
type WorkerResult = unknown;
type WorkerFunction = (
  payload: WorkerPayload,
  context: FetchContext
) => WorkerResult | Promise<WorkerResult>;

interface TianjiWorker {
  fetch: WorkerFunction;
}

declare function fetch(
  payload: WorkerPayload,
  context: FetchContext
): WorkerResult | Promise<WorkerResult>;
`,O="/tianji/shared-modules/",q=new Set(["class","enum","interface","type"]),K=2,_=8,F=6e3,k=new Map;let R;function H(e,a){const t=e.Uri.parse(a.filePath),r=t.toString();let i=k.get(r);if(!i){const n=e.editor.getModel(t);i={model:n??e.editor.createModel(a.content,"typescript",t),owned:!n,references:0},k.set(r,i)}i.references+=1,i.model.getValue()!==a.content&&i.model.setValue(a.content);let o=!1;return{dispose:()=>{if(o)return;o=!0;const n=k.get(r);n&&(n.references-=1,!(n.references>0)&&(k.delete(r),n.owned&&!n.model.isDisposed()&&n.model.dispose()))}}}function U(e){if(R?.monaco===e)return;R?.disposables.forEach(t=>t.dispose());const a={provideHover:async(t,r,i)=>{const o=t.getWordAtPosition(r);if(!o||!t.getValue().includes("@shared/"))return null;try{const n=t.getLanguageId()==="javascript"?await e.languages.typescript.getJavaScriptWorker():await e.languages.typescript.getTypeScriptWorker();if(i.isCancellationRequested)return null;const u=await n(t.uri),s=t.uri.toString(),p=t.getOffsetAt(r),[f,g]=await Promise.all([u.getDefinitionAtPosition(s,p),u.getQuickInfoAtPosition(s,p)]);if(i.isCancellationRequested)return null;const m=f?.find(h=>D(h.fileName));if(!m)return null;const[x,l]=await Promise.all([u.getScriptText(m.fileName),u.getNavigationTree(m.fileName)]);if(!x||!l||i.isCancellationRequested)return null;const d=(g?.displayParts??[]).map(h=>h.text??"").join(""),c=$(x,l,d);return c?{range:new e.Range(r.lineNumber,o.startColumn,r.lineNumber,o.endColumn),contents:[{value:"**Shared module type details**"},{value:`\`\`\`typescript
${c}
\`\`\``},{value:"Use **Peek Definition** (`Alt+F12`) to inspect the complete declaration. **Go to Definition** (`F12`) opens shared modules in the same read-only Peek view."}]}:null}catch{return null}}};R={monaco:e,disposables:[...["typescript","javascript"].map(t=>e.languages.registerHoverProvider(t,a)),e.editor.registerEditorOpener({openCodeEditor:(t,r)=>D(r.toString())?(queueMicrotask(()=>t.trigger("tianji.sharedModules","editor.action.peekDefinition",void 0)),!0):!1})]}}function $(e,a,t){const r=new Map;L(a,r);const i=M(t).map(s=>({name:s,depth:0})),o=new Set,n=[];let u=0;for(;i.length>0&&n.length<_;){const s=i.shift();if(!s||s.depth>=K||o.has(s.name))continue;o.add(s.name);const p=r.get(s.name);if(!p)continue;const f=G(e,p);if(f){if(u+f.length>F){n.push("// Additional type details were truncated.");break}n.push(f),u+=f.length;for(const g of M(f))!o.has(g)&&r.has(g)&&i.push({name:g,depth:s.depth+1})}}return n.length>0?n.join(`

`):null}function D(e){return typeof e=="string"&&e.includes(O)}function L(e,a){q.has(e.kind)&&!a.has(e.text)&&a.set(e.text,e),e.childItems?.forEach(t=>L(t,a))}function M(e){return e.match(/[A-Za-z_$][\w$]*/g)??[]}function G(e,a){const t=a.spans?.[0];if(t){const r=e.slice(t.start,t.start+t.length).trim();if(Y(r,a.text))return r}return X(e,a.text)}function Y(e,a){return new RegExp(`\\b(?:class|enum|interface|type)\\s+${w(a)}\\b`).test(e)}function X(e,a){const t=new RegExp(`(?:export\\s+)?(?:declare\\s+)?(?:abstract\\s+)?(class|enum|interface|type)\\s+${w(a)}\\b`),r=t.exec(e);if(!r)return null;const i=r.index;if(r[1]==="type"){const s=z(e,i);return e.slice(i,s).trim()}const n=e.indexOf("{",t.lastIndex);if(n<0)return null;const u=B(e,n);return u<0?null:e.slice(i,u+1).trim()}function z(e,a){let t=0,r=0,i=0,o="",n=!1;for(let u=a;u<e.length;u+=1){const s=e[u];if(o){n?n=!1:s==="\\"?n=!0:s===o&&(o="");continue}if(s==='"'||s==="'"||s==="`")o=s;else if(s==="{")t+=1;else if(s==="}")t-=1;else if(s==="[")r+=1;else if(s==="]")r-=1;else if(s==="(")i+=1;else if(s===")")i-=1;else if(s===";"&&t===0&&r===0&&i===0)return u+1}return e.length}function B(e,a){let t=0,r="",i=!1;for(let o=a;o<e.length;o+=1){const n=e[o];if(r){i?i=!1:n==="\\"?i=!0:n===r&&(r="");continue}if(n==='"'||n==="'"||n==="`")r=n;else if(n==="{")t+=1;else if(n==="}"&&(t-=1,t===0))return o}return-1}function w(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const Z=A.memo(e=>{const{readOnly:a=!1,codeValidator:t=[],language:r="typescript"}=e,o=N()==="dark"?"vs-dark":"light",n=y.useRef(null),u=y.useRef(null),s=y.useRef([]),p=y.useRef([]),f=E((l,d)=>{s.current.forEach(c=>c.dispose()),p.current.forEach(c=>c.dispose()),s.current=d.flatMap(c=>[l.languages.typescript.javascriptDefaults.addExtraLib(c.content,c.filePath),l.languages.typescript.typescriptDefaults.addExtraLib(c.content,c.filePath)]),p.current=d.map(c=>H(l,c))});y.useEffect(()=>{u.current&&f(u.current,e.extraLibraries??[])},[e.extraLibraries,f]),y.useEffect(()=>()=>{s.current.forEach(l=>l.dispose()),s.current=[],p.current.forEach(l=>l.dispose()),p.current=[]},[]);const g=E(l=>{for(const d of t){const c=d(l);if(!c.isValid)return c}return{isValid:!0,errors:[]}}),m=E((l,d)=>{n.current=l,u.current=d,U(d),f(d,e.extraLibraries??[]);const c=d.languages.typescript.typescriptDefaults;c.setCompilerOptions({...c.getCompilerOptions(),lib:["es2021"]});const h=d.languages.typescript.javascriptDefaults;h.setCompilerOptions({...h.getCompilerOptions(),lib:["es2021"]}),d.languages.typescript.javascriptDefaults.addExtraLib(v,"global.ts"),d.languages.typescript.typescriptDefaults.addExtraLib(v,"ts:global.d.ts");const T=()=>{const b=l.getModel();if(!b)return;const S=b.getValue(),C=g(S);if(C.isValid)d.editor.setModelMarkers(b,"tianji-validator",[]);else{const V=C.errors.map((j,J)=>({severity:d.MarkerSeverity.Error,startLineNumber:1,startColumn:1,endLineNumber:1,endColumn:1,message:j,source:"tianji-validator"}));d.editor.setModelMarkers(b,"tianji-validator",V)}};e.value&&setTimeout(T,100);const P=l.getModel();P&&P.onDidChangeContent(()=>{setTimeout(T,300)})}),x=E(l=>{l.languages.typescript.javascriptDefaults.addExtraLib(v,"global.ts"),l.languages.typescript.typescriptDefaults.addExtraLib(v,"ts:global.d.ts")});return W.jsx(I,{height:e.height,theme:o,defaultLanguage:r,value:e.value,options:{tabSize:2,readOnly:a,automaticLayout:!0,scrollBeyondLastLine:!1,wordWrap:"off",wrappingIndent:"indent",formatOnPaste:!0,formatOnType:!0},onChange:l=>e.onChange?.(l??""),beforeMount:x,onMount:m})});export{Z as CodeEditor};
