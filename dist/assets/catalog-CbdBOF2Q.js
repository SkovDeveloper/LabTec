import{r as H}from"./interfaceLoader.util-4QQelWwt.js";import{l as rt,s as R,c as K,f as D,p as y,a as st}from"./main-Bu9sWXcA.js";import{c as ct}from"./pagination.util-D-ckbqW1.js";import"./Locations.Data-PTJ1Cg6v.js";const lt=[{DoctorName:"Ary",Password:"1",OriginLaboratory:"Laboratorios Olab"},{DoctorName:"Norma Monserrat Bustamante Laferte",Password:"olab2026",OriginLaboratory:"Laboratorios Olab"},{DoctorName:"Paul Julian Banks",Password:"simi2026",OriginLaboratory:"Farmacias Similares"},{DoctorName:"Andrés Calamaro Masel",Password:"falcon2026",OriginLaboratory:"Laboratorios Falcón"},{DoctorName:"Sam Fogarino",Password:"imss2026",OriginLaboratory:"Instituto Mexicano del Seguro Social"},{DoctorName:"Daniel Kessler",Password:"issste2026",OriginLaboratory:"ISSSTE"},{DoctorName:"Ángel Ariel Morales González",Password:"labtec2026",OriginLaboratory:"Laboratorio de referencia LabTec"}],I={Data:lt},dt=[{Id:"PAC-1001",Uuid:"a1b2c3d4-e5f6-7890abcd1234",PatientName:"Carlos Alejandro Mendoza Ruiz",OriginLaboratory:"Laboratorios Olab"},{Id:"PAC-1002",Uuid:"f47ac10b-58cc-4372a5670e02",PatientName:"Valeria Sofía Castillo Ortega",OriginLaboratory:"Laboratorios Olab"},{Id:"PAC-1003",Uuid:"9c8b7a65-4321-0fedcba98765",PatientName:"Diego Armando Vargas Soto",OriginLaboratory:"Farmacias Similares"},{Id:"PAC-1004",Uuid:"3e4f5a6b-7c8d-9e0f1a2b3c4d",PatientName:"Fernanda Guadalupe Ríos Navarro",OriginLaboratory:"Farmacias Similares"},{Id:"PAC-1005",Uuid:"7d8e9f0a-1b2c-3d4e5f6a7b8c",PatientName:"Javier Eduardo Herrera Domínguez",OriginLaboratory:"Laboratorios Falcón"},{Id:"PAC-1006",Uuid:"2b3c4d5e-6f7a-8b9c0d1e2f3a",PatientName:"Mariana Lizbeth Paredes Salinas",OriginLaboratory:"Instituto Mexicano del Seguro Social"},{Id:"PAC-1007",Uuid:"8f9e0d1c-2b3a-4f5e6d7c8b9a",PatientName:"Héctor Manuel Guzmán Torres",OriginLaboratory:"ISSSTE"},{Id:"PAC-1008",Uuid:"5a6b7c8d-9e0f-1a2b3c4d5e6f",PatientName:"Sofía Montserrat Delgado Chávez",OriginLaboratory:"Laboratorio de referencia LabTec"}],E={Data:dt},F="LabTec_ActiveDoctorSession",P=rt.Data,ut=Array.isArray(I.Data)?I.Data:Array.isArray(I)?I:[],mt=Array.isArray(E.Data)?E.Data:Array.isArray(E)?E:[],gt=P.length,yt=P.filter(t=>Number(t.Promotion)>0).length,pt=8,B=document.getElementById("CatalogTitle"),f=document.getElementById("StudySummary"),G=document.getElementById("ProductsContainer"),Q=document.getElementById("StudyFilter"),ft=document.getElementById("EmptyResults"),bt=document.getElementById("PreviousPage"),Lt=document.getElementById("NextPage"),x=document.getElementById("OrderActionButton"),C=document.getElementById("OrderActionButtonIcon"),j=document.getElementById("OrderActionButtonText"),$=document.getElementById("OrderNextButton"),z=document.getElementById("FilterButton"),_=document.getElementById("FilterFlyout"),A=document.getElementById("FilterCategoriesList"),V=document.getElementById("SortButton"),b=document.getElementById("SortFlyout"),M=t=>Number(t??0).toLocaleString("es-MX",{minimumFractionDigits:0,maximumFractionDigits:0}),l=t=>String(t??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("es-MX").trim(),v=(t,e)=>t.Code??t.Id??t.StudyCode??t.StudyName??e,St=t=>l(Object.values(t).filter(e=>e!=null&&["string","number","boolean"].includes(typeof e)).join(" ")),Y=t=>t.reduce((e,o)=>{const{basePrice:a,discountAmount:n,finalPrice:r}=K(o);return e.netTotal+=a,e.discountTotal+=n,e.finalTotal+=r,e},{netTotal:0,discountTotal:0,finalTotal:0}),Pt=t=>t?{doctorName:t.DoctorName??t.Name??t.Nombre??t.nombre??t.User??"",password:String(t.Password??t.Contrasena??t.Contraseña??t.password??""),originLaboratory:t.OriginLaboratory??t.Laboratory??t.LaboratorioDeProcedencia??t.laboratorioDeProcedencia??t.Laboratorio??""}:null,Ct=t=>t?{id:String(t.Id??t.id??""),uuid:String(t.Uuid??t.UUID??t.uuid??""),patientName:t.PatientName??t.Name??t.Nombre??t.nombre??"",originLaboratory:t.OriginLaboratory??t.Laboratory??t.LaboratorioDeProcedencia??t.laboratorioDeProcedencia??t.Laboratorio??""}:null,w=()=>{try{const t=localStorage.getItem(F);if(!t)return null;const e=JSON.parse(t);if(e&&e.doctorName&&e.originLaboratory)return e}catch{localStorage.removeItem(F)}return null},Dt=t=>{try{localStorage.setItem(F,JSON.stringify({doctorName:t.doctorName,originLaboratory:t.originLaboratory}))}catch{}},Bt=(t,e)=>{const o=l(t);if(!o||!e)return null;for(const a of ut){const n=Pt(a);if(!n)continue;const r=l(n.doctorName)===o,s=n.password===String(e);if(r&&s)return{doctorName:n.doctorName,originLaboratory:n.originLaboratory}}return null},Tt=(t,e)=>{const o=l(t);if(!o)return{status:"Empty",patient:null};let a=null;for(const s of mt){const i=Ct(s);if(!i)continue;const c=i.patientName&&l(i.patientName)===o,g=i.id&&l(i.id)===o,k=i.uuid&&l(i.uuid)===o;if(c||g||k){a=i;break}}if(!a)return{status:"NotFound",patient:null};const n=l(e?.originLaboratory),r=l(a.originLaboratory);return n!==r?{status:"LabMismatch",patient:a}:{status:"Verified",patient:a}},Nt=B?.textContent?.trim()||"Catálogo en línea",Z=`Contamos con ${M(gt)} estudios y ${M(yt)} descuentos disponibles`;f&&(f.textContent=Z);let U="All",h="Code",tt="Asc",T=!1,u=!1,d=w(),L="",m=null,O=[...P];const S=new Map,et=()=>Array.from(S.values()),ht=()=>{let t=document.getElementById("LoginDialog");return t||(t=document.createElement("dialog"),t.id="LoginDialog",t.className="LoginDialog",document.body.append(t),t.addEventListener("click",e=>{(e.target===t||e.target.closest("#DismissLoginDialog"))&&t.close()}),t)},vt=()=>{let t=document.getElementById("PatientDialog");return t||(t=document.createElement("dialog"),t.id="PatientDialog",t.className="PatientDialog",document.body.append(t),t.addEventListener("click",e=>{(e.target===t||e.target.closest("#DismissPatientDialog"))&&t.close()}),t)},ot=()=>{const t=ht();t.innerHTML=`
        <div class="Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_Spacing240 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>Iniciar sesión</h5>

                    <button class="SubtleButton" id="DismissLoginDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>

                <p class="PrimaryBodyText SecondaryTextFillColor">
                    Te damos la bienvenida a LabTec. Inicia sesión con tu cuenta institucional y lleva la gestión de tus órdenes
                    clínicas al estándar más alto.
                </p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_Spacing160">
                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Médico titular</p>
                    <input id="LoginUserInput"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Nombre completo del médico"
                           autocomplete="off"/>
                </div>

                <div class="Layout_OrientationVertical Layout_Spacing080" style="flex: 1;">
                    <p class="PrimaryBodyText">Contraseña</p>
                    <input id="LoginPasswordInput"
                           type="password"
                           class="PrimaryBodyText"
                           placeholder="••••••"/>
                </div>
            </div>

            <div id="LoginStatusFeedback" hidden></div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <button id="ConfirmLoginButton" class="Width200" type="button">
                    <p class="PrimaryBodyText">Aceptar</p>
                </button>
            </div>
        </div>
    `;const e=t.querySelector("#LoginUserInput"),o=t.querySelector("#LoginPasswordInput"),a=t.querySelector("#ConfirmLoginButton"),n=t.querySelector("#LoginStatusFeedback"),r=()=>{const i=e?.value?.trim()??"",c=o?.value??"",g=Bt(i,c);if(!g){n&&(n.hidden=!1,n.className="InfoBar InfoBarError Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120",n.innerHTML=`
                    <p class="PrimaryCaptionText SemiboldTextWeight">
                        Credenciales inválidas. Verifica tu nombre de médico titular y contraseña.
                    </p>
                `);return}d=g,Dt(g),t.close(),at()};a?.addEventListener("click",r);const s=i=>{i.key==="Enter"&&(i.preventDefault(),r())};e?.addEventListener("keydown",s),o?.addEventListener("keydown",s),H(),t.showModal(),e?.focus()},at=()=>{if(d||(d=w()),!d){ot();return}m=null;const t=vt();t.innerHTML=`
        <div class="ContainerWithStandardPadding Layout_OrientationVertical Layout_Spacing240">
            <div class="Layout_Spacing160 Layout_OrientationVertical">
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                    <h5>Datos de la solicitud</h5>

                    <button class="SubtleButton" id="DismissPatientDialog" type="button">
                        <div data-icon="Dismiss" data-icon-size="Default"></div>
                    </button>
                </div>

                <p class="PrimaryBodyText SecondaryTextFillColor">
                    Has iniciado sesión como <span class="SemiboldTextWeight">${d.doctorName}</span> en
                    representación de <span class="SemiboldTextWeight">${d.originLaboratory}</span>. Para comenzar a
                    integrar la orden clínica, ingresa el nombre completo, ID o UUID del paciente.
                </p>
            </div>

            <div class="Layout_Proportion6To4_Column Layout_OrientationVertical Layout_Spacing200">
                <div class="Layout_OrientationVertical Layout_Spacing080">
                    <p class="PrimaryBodyText SemiboldTextWeight">Nombre, ID o UUID del paciente</p>
                    <input id="PatientNameInput"
                           type="text"
                           class="PrimaryBodyText"
                           placeholder="Ej. Carlos Alejandro Mendoza Ruiz o PAC-1001"
                           autocomplete="off"/>
                </div>

                <button id="VerifyPatientButton" class="SecondaryButton" type="button">Comprobar</button>
            </div>

            <div id="PatientVerificationFeedback" hidden></div>

            <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
                <button id="ContinuePatientButton" class="Width200" type="button" disabled>
                    <p class="PrimaryBodyText">Continuar</p>
                </button>
            </div>
        </div>
    `;const e=t.querySelector("#PatientNameInput"),o=t.querySelector("#VerifyPatientButton"),a=t.querySelector("#PatientVerificationFeedback"),n=t.querySelector("#ContinuePatientButton"),r=()=>{const s=e?.value?.trim()??"",{status:i,patient:c}=Tt(s,d);if(a.hidden=!1,i==="Verified"&&c){m=c,n.disabled=!1,a.className="InfoBar InfoBarSuccess Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120",a.innerHTML=`
                <p class="PrimaryCaptionText SemiboldTextWeight">
                    Expediente validado: ${c.patientName} · ${c.originLaboratory} (ID: ${c.id||c.uuid}).
                </p>
            `;return}if(m=null,n.disabled=!0,a.className="InfoBar InfoBarError Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing120",i==="LabMismatch"&&c){a.innerHTML=`
                <p class="PrimaryCaptionText SemiboldTextWeight">
                    Acceso restringido: El paciente ${c.patientName} pertenece a ${c.originLaboratory}. Tu cuenta solo puede emitir órdenes para pacientes de ${d.originLaboratory}.
                </p>
            `;return}a.innerHTML=`
            <p class="PrimaryCaptionText SemiboldTextWeight">
                No se encontró ningún paciente registrado con ese nombre, ID o UUID en el padrón.
            </p>
        `};e?.addEventListener("input",()=>{m=null,n.disabled=!0,a.hidden=!0}),e?.addEventListener("keydown",s=>{s.key==="Enter"&&(s.preventDefault(),!n.disabled&&m?J():r())}),o?.addEventListener("click",r),n?.addEventListener("click",()=>{m&&J()}),H(),t.showModal(),e?.focus()},It=()=>{const t=w();t?(d=t,at()):ot()},J=()=>{if(!m)return;L=m.patientName,document.getElementById("PatientDialog")?.close(),u=!0,S.clear(),W(),q.render()},Et=(t,e,o)=>{const a=String(v(t,t.StudyName));e?S.set(a,t):S.delete(a);const n=o?.target?.closest("[data-study-code]");n&&n.classList.toggle("IsCardSelected",e),W()},q=ct({container:G,previousButton:bt,nextButton:Lt,emptyElement:ft,items:O,itemsPerPage:pt,createItem:(t,e)=>{const o=String(v(t,e));return st(t,e,{showSelection:u,isSelected:S.has(o),onSelectionChange:Et})}}),W=()=>{const t=et(),e=t.length,o=Y(t);if(x&&j&&C){x.setAttribute("aria-pressed",String(u)),x.classList.toggle("IsSelectionActive",u),j.textContent=u?"Cancelar":"Solicitar estudios";const a=u?"Dismiss":"ClipboardTaskAdd";C.getAttribute("data-icon")!==a&&(C.setAttribute("data-icon",a),C.removeAttribute("data-icon-loaded"),C.replaceChildren())}$&&($.hidden=!(u&&e>0)),B&&f&&(u?e>0?(B.textContent=e===1?"1 estudio seleccionado":`${M(e)} estudios seleccionados`,f.textContent=`Paciente: ${L} · Total: $${D(o.finalTotal)} MXN`):(B.textContent=`Solicitud para ${L}`,f.textContent=`Médico: ${d?.doctorName??""} · Selecciona los estudios clínicos`):(B.textContent=Nt,f.textContent=Z)),H(),window.dispatchEvent(new CustomEvent("StudyOrderSelectionChange",{detail:{isSelectionModeActive:u,doctor:d,patient:m,patientName:L,selectedStudies:t,totalCount:e,netTotal:o.netTotal,discountTotal:o.discountTotal,totalAmount:o.finalTotal}}))},nt=()=>{u=!1,L="",m=null,S.clear(),W(),q.render()},xt=()=>{const t=et();if(t.length===0)return;const{netTotal:e,discountTotal:o,finalTotal:a}=Y(t),n=L||"Paciente",r=d?.doctorName||"Médico acreditado",s=d?.originLaboratory||"Laboratorio de referencia LabTec",i=t.map((g,k)=>{const{finalPrice:it}=K(g);return`${k+1}. ${g.StudyName} - MXN $${D(it)}`}).join(`
`),c=["RESUMEN DE SOLICITUD CLÍNICA",`Paciente: ${n}`,`Médico: ${r}`,`Laboratorio: ${s}`,"",`Estudios seleccionados (${M(t.length)}):`,i,"",`Subtotal base: MXN $${D(e)}`,`Descuento institucional: - MXN $${D(o)}`,`Total a pagar: MXN $${D(a)}`].join(`
`);alert(c),nt()},At=(t,e)=>{let o=0;if(h==="Price")o=y(t.Price)-y(e.Price);else if(h==="TurnaroundTime")o=y(t.TurnaroundTime)-y(e.TurnaroundTime);else if(h==="Promotion")o=y(t.Promotion)-y(e.Promotion);else{const a=String(v(t,"")),n=String(v(e,""));o=a.localeCompare(n,"es-MX",{numeric:!0,sensitivity:"base"})}return tt==="Asc"?o:-o},Ot=()=>{if(!A)return;const t=new Set(Array.from(A.querySelectorAll("[data-category]")).map(o=>l(o.dataset.category))),e=[];P.forEach(o=>{if(!o.Category)return;const a=l(o.Category);t.has(a)||(t.add(a),e.push(`
                <button type="button"
                        class="SubtleButton FlyoutOption"
                        data-category="${o.Category}">
                    <span class="FlyoutDot"></span>
                    <div data-icon="Tag" data-icon-size="Default"></div>
                    <span class="PrimaryBodyText">${o.Category}</span>
                </button>
            `))}),e.length>0&&A.insertAdjacentHTML("beforeend",e.join(""))},N=()=>{const t=l(Q?.value),e=l(U);O=P.filter(o=>{const a=!t||St(o).includes(t),n=U==="All"||l(o.Category)===e,r=!T||Number(o.Promotion)>0;return a&&n&&r}),O.sort(At),q.setItems(O,!0)},p=()=>{_&&(_.hidden=!0),b&&(b.hidden=!0),z?.setAttribute("aria-expanded","false"),V?.setAttribute("aria-expanded","false")},X=(t,e)=>{if(!t||!e)return;const o=t.hidden;p(),o&&(t.hidden=!1,e.setAttribute("aria-expanded","true"))},_t=()=>{x?.addEventListener("click",()=>{u?nt():It()}),$?.addEventListener("click",xt),G?.addEventListener("click",t=>{const e=t.target.closest("[data-study-code]");if(!e)return;const o=e.getAttribute("data-study-code"),a=P.find((s,i)=>String(v(s,i))===String(o));if(t.target.closest('.CardItemFooter, [data-action="info"]')&&a){t.stopPropagation(),R(a);return}if(!u){a&&R(a);return}if(t.target.closest(".CheckBox"))return;e.querySelector('input[type="checkbox"]')?.click()}),z?.addEventListener("click",t=>{t.stopPropagation(),X(_,z)}),V?.addEventListener("click",t=>{t.stopPropagation(),X(b,V)}),_?.addEventListener("click",t=>{t.stopPropagation();const e=t.target.closest("[data-category]");if(e){U=e.dataset.category,A.querySelectorAll("[data-category]").forEach(a=>a.classList.toggle("IsSelected",a===e)),p(),N();return}const o=t.target.closest("[data-promotion-filter]");o&&(T=!T,o.classList.toggle("IsSelected",T),p(),N())}),b?.addEventListener("click",t=>{t.stopPropagation();const e=t.target.closest("[data-sort-by]"),o=t.target.closest("[data-sort-direction]");e&&(h=e.dataset.sortBy,T=h==="Promotion",b.querySelectorAll("[data-sort-by]").forEach(a=>a.classList.toggle("IsSelected",a===e))),o&&(tt=o.dataset.sortDirection,b.querySelectorAll("[data-sort-direction]").forEach(a=>a.classList.toggle("IsSelected",a===o))),(e||o)&&(p(),N())}),document.addEventListener("click",p),document.addEventListener("keydown",t=>{t.key==="Escape"&&p()}),Q?.addEventListener("input",N)};Ot();_t();N();
