// D-49 schema-instance checks (real JSON Schema Draft 2020-12 validation with Ajv) for voice_contract_check.js.
// Needs Ajv 8 (dist/2020): `npm i --no-save ajv@8` in any folder on the require path, or set AJV_DIR to an existing ajv package folder.
'use strict';
const fs = require('fs'), path = require('path');
function loadAjv() {
  const tries = [() => require('ajv/dist/2020'), () => require(path.join(process.env.AJV_DIR || '', 'dist', '2020'))];
  for (const t of tries) { try { const m = t(); return m.default || m; } catch (e) { /* next */ } }
  return null;
}
module.exports = function (P, ok) {
  const Ajv = loadAjv();
  if (!Ajv) { ok('schema validation: Ajv 2020 available (npm i --no-save ajv@8, or set AJV_DIR)', false, 'ajv not found'); return; }
  const oa = JSON.parse(fs.readFileSync(path.join(P, 'openapi.public.json'), 'utf8'));
  const names = Object.keys(oa.components.schemas);
  const bundle = JSON.parse(JSON.stringify({ $id: 'urn:cq:bundle', $schema: 'https://json-schema.org/draft/2020-12/schema', $defs: oa.components.schemas }).replace(/#\/components\/schemas\//g, '#/$defs/'));
  const ajv = new Ajv({ strict: false, allErrors: true, validateFormats: false });
  let metaOk = false, metaErr = '';
  try { metaOk = ajv.validateSchema(bundle) === true; if (!metaOk) metaErr = ajv.errorsText(ajv.errors).slice(0, 200); ajv.addSchema(bundle); } catch (e) { metaErr = e.message.slice(0, 200); }
  ok(`schema validation: all ${names.length} component schemas pass the Draft 2020-12 meta-schema`, metaOk && names.length === 75, metaErr || `${names.length} schemas`);
  const fx = JSON.parse(fs.readFileSync(path.join(P, 'D49_CONTRACT_FIXTURES.json'), 'utf8')).fixtures;
  const bad = { valid: [], invalid: [] };
  for (const f of fx) {
    let v; try { v = ajv.getSchema('urn:cq:bundle#/$defs/' + f.schema); } catch (e) { v = null; }
    if (!v) { (f.valid ? bad.valid : bad.invalid).push(`${f.schema}: no schema`); continue; }
    const pass = v(f.instance) === true;
    if (f.valid && !pass) bad.valid.push(`${f.schema}: ${f.name}`);
    if (!f.valid && pass) bad.invalid.push(`${f.schema}: ${f.name}`);
  }
  const nv = fx.filter(f => f.valid).length, ni = fx.length - nv;
  ok(`schema validation: ${nv} valid D-49 fixtures are accepted`, nv >= 27 && bad.valid.length === 0, bad.valid.join('; '));
  ok(`schema validation: ${ni} invalid D-49 fixtures are rejected`, ni >= 39 && bad.invalid.length === 0, bad.invalid.join('; '));
  const need = ['AudioUpload', 'SchemaBrief', 'SchemaRevision', 'ChangeRequest', 'ChangeClarify', 'Clarify', 'Ask', 'Refine', 'Transcript'];
  const miss = need.filter(s => !fx.some(f => f.schema === s && f.valid) || !fx.some(f => f.schema === s && !f.valid));
  ok('schema validation: every voice-consuming and admission schema has both a valid and an invalid fixture', miss.length === 0, miss.join(','));
};
