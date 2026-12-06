import{l as n}from"./Locations.Data-PTJ1Cg6v.js";import{r as d}from"./interfaceLoader.util-4QQelWwt.js";function r(t){const o=Math.floor(t),a=Math.round((t-o)*60);return`${o.toString().padStart(2,"0")}:${a.toString().padStart(2,"0")}`}function s(t){const[o,a]=t;return`${r(o)} - ${r(a)}`}function u(t){const o={Monday:"Lunes",Tuesday:"Martes",Wednesday:"Miércoles",Thursday:"Jueves",Friday:"Viernes",Saturday:"Sábado",Sunday:"Domingo"};return Object.entries(t).map(([a,e])=>`
                <div class="Layout_OrientationHorizontal Layout_JustifySpaceBetween">
                    <p class="PrimaryCaptionText SecondaryTextFillColor">${o[a]}</p>
                    <p class="PrimaryCaptionText SemiboldTextWeight">${s(e)}</p>
                </div>
            `).join("")}function L(t){return`contacto.${t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g,"")}@labtec.com.mx`}function g(){let t=document.getElementById("LocationDialog");return t||(t=document.createElement("dialog"),t.className="LocationDialog",t.id="LocationDialog",t.innerHTML=`
        <div class="ContainerWithStandardPadding CardItem CardItemHeader Layout_OrientationHorizontal Layout_JustifySpaceBetween Layout_VerticalAlignment">
            <h5 id="LocationDialogTitle"></h5>

            <button class="SubtleButton" id="DismissLocationDialog" type="button">
                <div data-icon="Dismiss" data-icon-size="Default"></div>
            </button>
        </div>

        <div class="ContainerWithStandardPadding DialogContent">
            <div class="Layout_OrientationVertical Layout_Spacing240">

                <p id="LocationDialogDirection" class="PrimaryBodyText"></p>
                <div id="LocationDialogSchedule" class="Layout_OrientationVertical Layout_Spacing080"></div>

                <div class="Layout_OrientationHorizontal Layout_Spacing080">
                    <a id="LocationDialogPhone" class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing080">
                        <button class="SecondaryButton" data-icon="Call" data-icon-size="Default"></button>
                    </a>

                    <a id="LocationDialogEmail" class="Layout_OrientationHorizontal Layout_VerticalAlignment Layout_Spacing080">
                        <button class="SecondaryButton" data-icon="Mail" data-icon-size="Default"></button>
                    </a>
                </div>

            </div>
            
            <div class="" style="flex: 1; min-width: 300px;">
                <iframe id="LocationDialogMap" width="100%" height="100%" style="border: 0; min-height: 250px; border-radius: 8px;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
            </div>
        </div>
    `,document.body.appendChild(t),t.querySelector("#DismissLocationDialog").addEventListener("click",()=>{t.close()}),t.addEventListener("click",o=>{o.target===t&&t.close()}),t)}function c(t){if(!t)return;const o=g(),a=encodeURIComponent(`${t.Direction}, ${t.Location}, México`),e=o.querySelector("#LocationDialogPhone"),i=o.querySelector("#LocationDialogEmail");o.querySelector("#LocationDialogTitle").textContent=t.Location,o.querySelector("#LocationDialogMap").src=`https://www.google.com/maps?q=${a}&output=embed`,o.querySelector("#LocationDialogDirection").textContent=t.Direction,o.querySelector("#LocationDialogSchedule").innerHTML=u(t.Schedule),e.href=`tel:${t.Phone.replace(/\s+/g,"")}`;const l=t.Email||L(t.Location);i.href=`mailto:${l}`,d(),o.showModal()}function y(){const t=document.getElementById("BranchesGrid");t&&(t.innerHTML="",n.Data.forEach((o,a)=>{const e=document.createElement("div");e.className="Layout_OrientationVertical Layout_Spacing160 CardItem",e.setAttribute("data-location-index",a);const i=o.Location!=="Ciudad de México"?"":`
            <div class="Badge BadgeOnElement_Right">
                Sede principal
            </div>
        `;e.innerHTML=`
            <div data-icon="Location" data-icon-size="Big"></div>
            ${i}
            <div class="Layout_OrientationVertical Layout_Spacing160">
                <p class="SemiboldTextWeight PrimaryBodyLarge">${o.Location}</p>
                <p class="PrimaryCaptionText SecondaryTextFillColor">${o.Direction}</p>
            </div>

            <div class="Layout_OrientationHorizontal Layout_HorizontalItemsAlignment_End"
                 data-icon="Open"
                 data-icon-size="Default"></div>
        `,e.addEventListener("click",()=>c(o)),t.appendChild(e)}),d())}function m(){document.querySelectorAll("[data-location-index]").forEach(o=>{o.parentElement?.id!=="BranchesGrid"&&o.addEventListener("click",()=>{const a=Number(o.getAttribute("data-location-index")),e=n.Data[a];e&&c(e)})});const t=document.getElementById("MainLocationButton");t&&t.addEventListener("click",()=>{const o=n.Data.find(a=>a.Location.toLowerCase().includes("ciudad de méxico")||a.Location.toLowerCase().includes("cdmx"));c(o)})}document.addEventListener("DOMContentLoaded",()=>{y(),m()});
