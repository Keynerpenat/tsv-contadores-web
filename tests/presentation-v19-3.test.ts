import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { Navbar } from "../src/components/Navbar";
import { PracticeAreas } from "../src/components/PracticeAreas";
import { BookingSection } from "../src/components/BookingSection";
import { PanelApp } from "../src/components/panel/PanelApp";
import type { Actor } from "../src/panel/model";
import { SERVICES_DATA } from "../src/data/servicesData";

test("V19.3 cabecera original, inicio de sesión y talento público", () => {
  const html = renderToStaticMarkup(createElement(Navbar));
  const mainNav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert.match(mainNav, /Inicio/);
  assert.match(mainNav, /Servicios/);
  assert.match(mainNav, /Diagnóstico Fiscal/);
  assert.doesNotMatch(mainNav, /Metodología|Trabaja con nosotros/);
  assert.match(html, /href="\/trabaja-con-nosotros"/);
  assert.match(html, /aria-label="Iniciar sesión"/);
  assert.doesNotMatch(html, /Acceso privado/);
});
test("V19.3 portada sin fotografía inyectada y recursos reales locales", () => {
  const css = readFileSync("src/components/public-editorial.css", "utf8");
  assert.doesNotMatch(css, /\.tsv-institutional-card|url\(/);
  const html = renderToStaticMarkup(createElement(PracticeAreas));
  assert.match(html, /tsv-real-servicios\.webp/);
  assert.match(html, /tsv-real-talento\.webp/);
  assert.doesNotMatch(html, /tsv-(auditoria|tax|finanzas|analisis-financiero|talento)\.webp/);
  for (const service of SERVICES_DATA) {
    assert.ok(html.includes('/servicios/'+service.slug));
    assert.ok(html.includes('/?servicio='+encodeURIComponent(service.shortTitle)+'#agenda'));
  }
  assert.match(renderToStaticMarkup(createElement(BookingSection)), /tsv-real-asesoria\.webp/);
  for (const name of ["servicios","talento","asesoria"]) assert.ok(existsSync("public/images/tsv-real-"+name+".webp"));
});
test("V19.3 navegación accesible: control separado, activo y permisos externos", () => {
  const noop=()=>{};
  const router={back:noop,forward:noop,refresh:noop,hmrRefresh:noop,push:noop,replace:noop,prefetch:noop};
  const admin:Actor={id:"qa",name:"QA",email:"qa@example.test",role:"superadmin",orgId:null,permissions:{},mustChange:false,mfaEnabled:true};
  const client:Actor={...admin,role:"cliente",orgId:"org-qa"};
  function markup(actor:Actor,portal:boolean){
    return renderToStaticMarkup(createElement(AppRouterContext.Provider,{value:router},createElement(PanelApp,{actor,viewActor:actor,csrf:"test",section:"inicio",requiredMfa:false,portal})));
  }
  const html=markup(admin,false);
  const sidebar = html.match(/<aside\b[^>]*>[\s\S]*?<\/aside>/)?.[0] ?? "";
  assert.match(html, /class="tsv-p-sidebar-toggle"[^>]*aria-label="Contraer menú"[^>]*aria-controls="tsv-panel-sidebar"[^>]*aria-expanded="true"/);
  assert.doesNotMatch(sidebar,/tsv-p-sidebar-toggle|tsv-p-collapse/);
  assert.match(sidebar,/id="tsv-panel-sidebar"/);
  assert.match(sidebar,/aria-current="page"/);
  assert.match(sidebar,/href="\/admin\/usuarios"/);
  const external = markup(client,true);
  assert.match(external,/aria-label="Mis reuniones"/);
  assert.doesNotMatch(external,/href="\/portal\/(usuarios|candidatos|auditoria)"/);
});
