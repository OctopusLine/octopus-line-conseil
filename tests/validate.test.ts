// Tests unitaires de la validation du formulaire de contact.
// Lancement : npm test   (Node 22+, sans dépendance)

import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizePhone, isValidEmail, validateContact, stripControl } from "../supabase/functions/_shared/validate.ts";

const base = {
  name: "Jeanne Martin", email: "jeanne.martin@exemple-test.fr", phone: "06 12 34 56 78",
  company: "Société Fictive", role: "DSI", message: "Bonjour,\nceci est un test.", consent: true, website: "",
};

test("téléphone : format national converti en international", () => {
  assert.equal(normalizePhone("06 12 34 56 78"), "+33612345678");
  assert.equal(normalizePhone("06.12.34.56.78"), "+33612345678");
  assert.equal(normalizePhone("+33 6 12 34 56 78"), "+33612345678");
  assert.equal(normalizePhone("+33 (0)6 12 34 56 78"), "+33612345678");
  assert.equal(normalizePhone("0041 22 123 45 67"), "+41221234567");
});

test("téléphone : invalide refusé", () => {
  assert.equal(normalizePhone("12345"), null);
  assert.equal(normalizePhone("abc"), null);
  assert.equal(normalizePhone(""), null);
  assert.equal(normalizePhone("+0612345678"), null);
});

test("e-mail : valide et invalide", () => {
  assert.ok(isValidEmail("a.b@exemple-test.fr"));
  assert.ok(!isValidEmail("pas-un-email"));
  assert.ok(!isValidEmail("a@b"));
  assert.ok(!isValidEmail("a b@exemple.fr"));
  assert.ok(!isValidEmail("x".repeat(195) + "@ex.fr"));
});

test("piège à robots : champ website rempli → ok sans données", () => {
  const r = validateContact({ ...base, website: "http://spam.example" });
  assert.deepEqual(r, { ok: true, bot: true });
});

test("consentement obligatoire", () => {
  const r = validateContact({ ...base, consent: false });
  assert.equal(r.ok, false);
  if (!r.ok) assert.ok(r.errors.includes("consent"));
  const r2 = validateContact({ ...base, consent: "true" });
  assert.equal(r2.ok, false);
});

test("demande valide : données nettoyées", () => {
  const r = validateContact({ ...base, name: "  Jeanne\u0007 Martin  ", email: "Jeanne.Martin@Exemple-Test.FR" });
  assert.ok(r.ok && !r.bot);
  if (r.ok && !r.bot) {
    assert.equal(r.data.name, "Jeanne Martin");
    assert.equal(r.data.email, "jeanne.martin@exemple-test.fr");
    assert.equal(r.data.phone, "+33612345678");
    assert.equal(r.data.message, "Bonjour,\nceci est un test.");
  }
});

test("fonction : liste fermée, « Autre » avec champ libre", () => {
  assert.equal(validateContact({ ...base, role: "Pirate" }).ok, false);
  const r = validateContact({ ...base, role: "Autre", role_other: "Directeur des opérations" });
  assert.ok(r.ok && !r.bot && r.data.role === "Autre : Directeur des opérations");
});

test("longueurs maximales appliquées", () => {
  const r = validateContact({ ...base, message: "x".repeat(5000), company: "y".repeat(500) });
  assert.ok(r.ok && !r.bot);
  if (r.ok && !r.bot) { assert.equal(r.data.message.length, 2000); assert.equal(r.data.company.length, 160); }
});

test("caractères de contrôle retirés", () => {
  assert.equal(stripControl("a\u0000b\u001Fc"), "abc");
  assert.equal(stripControl("ligne1\r\nligne2", true), "ligne1\nligne2");
});
