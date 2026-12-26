import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";
import ts from "typescript";

const source = await readFile(new URL("../src/lib/enquiry.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
});
const { confirmEnquiry, enquiryPrefill, enquiryServiceLabel, enquiryServices } = await import(
  "data:text/javascript;base64," + Buffer.from(outputText).toString("base64")
);

test("all listed service tokens prefill; unknown, prototype and arbitrary market values do not", () => {
  for (const [key,label] of Object.entries(enquiryServices)) {
    assert.deepEqual(enquiryPrefill(`?service=${key}`), {service:key,market:"",audience:""});
    assert.equal(enquiryServiceLabel(key),label);
  }
  for(const bad of ["__proto__","constructor","x<script>","unlisted"]) {
    assert.deepEqual(enquiryPrefill(`?service=${encodeURIComponent(bad)}&market=uae&audience=agency`),{service:"",market:"",audience:""});
    assert.equal(enquiryServiceLabel(bad),"");
  }
});
test("UK agency context is explicit and allowlisted, with compatibility aliases", () => {
  assert.deepEqual(enquiryPrefill("?service=woo&market=uk&audience=agency"), {service:"woocommerce",market:"uk",audience:"agency"});
  assert.deepEqual(enquiryPrefill("?service=WORDPRESS&country=uk"), {service:"wordpress",market:"uk",audience:""});
  assert.equal(enquiryPrefill("?service=maintenance").service, "website-maintenance");
});
test("UAE and GCC enquiries retain the market and distinguish agency delivery; AU stays business-only", () => {
  assert.deepEqual(enquiryPrefill("?service=website&market=uae"), {service:"website",market:"uae",audience:""});
  assert.deepEqual(enquiryPrefill("?service=crm&market=gcc"), {service:"crm",market:"gcc",audience:""});
  assert.deepEqual(enquiryPrefill("?service=web-development&market=uae&audience=agency"), {service:"web-development",market:"uae",audience:"agency"});
  assert.deepEqual(enquiryPrefill("?service=website&market=au&audience=agency"), {service:"website",market:"au",audience:""});
  assert.deepEqual(enquiryPrefill("?service=website&market=unknown&audience=agency"), {service:"website",market:"",audience:""});
});
const data = new FormData();
data.set("message","Synthetic test only");
const url = "https://example.invalid/form";
const json = (data,status=200) => new Response(JSON.stringify(data),{status,headers:{"content-type":"application/json; charset=utf-8"}});
test("only explicitly accepted JSON + HTTP OK is accepted", async () => {
  for(const success of [true,"true"]) await confirmEnquiry(url,data,async (input,init)=>{
    assert.equal(input,url);
    assert.equal(init.method,"POST"); assert.equal(init.headers.Accept,"application/json");
    assert.equal(init.body,data); assert.equal(init.redirect,"error"); assert.equal(init.credentials,"omit");
    return json({success});
  });
});
test("provider refusal, malformed or HTML body, error status and network failures are never accepted",async () => {
  for (const response of [
    json({success:false}),json({success:"false"}),json({success:1}),json({}),json(null),
    json({success:true},429),json({success:true},503),
    new Response("<html>Thank you!</html>", {headers:{"content-type":"text/html"}}),
    new Response("{invalid",{headers:{"content-type":"application/json"}}),
  ]) await assert.rejects(confirmEnquiry(url,data,async()=>response));
  await assert.rejects(confirmEnquiry(url,data,async()=>{throw new Error("Synthetic network failure");}));
});
