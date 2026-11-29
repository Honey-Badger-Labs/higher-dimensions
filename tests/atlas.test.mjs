// Checks the Dimensions Atlas: every stage complete, labelled, sourced, honest about metaphor, and in step with the renderer.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const atlas = JSON.parse(read("data/stages.json"));
const sources = JSON.parse(read("data/sources.json")).sources;
const html = read("index.html");
const stages = atlas.stages;
const byId = new Map(sources.map((s) => [s.id, s]));
const LABELS = new Set(["observed", "math", "spec", "art"]);

test("stage count matches the renderer's shape count", () => {
  const m = html.match(/var SHAPE_COUNT=(\d+);/);
  assert.ok(m, "SHAPE_COUNT not found in index.html");
  assert.equal(stages.length, Number(m[1]));
  const branches = (html.match(/else if\(id==\d+\)/g) || []).length + 2;
  assert.equal(branches, stages.length, "shape() branches out of step with the Atlas");
});

test("stages are numbered 0..n-1 with unique ids", () => {
  stages.forEach((s, i) => assert.equal(s.stage, i, `stage ${s.id} out of order`));
  assert.equal(new Set(stages.map((s) => s.id)).size, stages.length);
});

test("every stage is complete", () => {
  for (const s of stages) {
    for (const f of ["id", "tick", "title", "label", "note", "drawn"]) assert.ok(s[f], `${s.id} lacks ${f}`);
    assert.ok(LABELS.has(s.label), `${s.id} has unknown label ${s.label}`);
    assert.ok(s.dims && Number.isInteger(s.dims.space) && (s.dims.time === 0 || s.dims.time === 1) && s.dims.label && s.dims.words, `${s.id} has bad dims`);
    assert.ok(Array.isArray(s.details) && s.details.length === 3, `${s.id} needs three details`);
    s.details.forEach((d) => assert.ok(d.h && d.t, `${s.id} has an empty detail`));
    assert.ok(s.voice && s.voice.root > 0 && s.voice.chord.length, `${s.id} lacks a voice`);
  }
});

test("the counter agrees with the dimension numbers", () => {
  for (const s of stages) {
    const total = s.dims.space + s.dims.time;
    const nums = (s.dims.label.match(/\d+/g) || []).map(Number);
    assert.equal(nums.reduce((a, b) => a + b, 0), total, `${s.id}: label "${s.dims.label}" does not add up to ${total}`);
  }
  const at = (id) => stages.find((s) => s.id === id).dims;
  assert.equal(at("spacetime").space + at("spacetime").time, 4, "relativity: 4 dimensions");
  assert.equal(at("calabi-yau").space + at("calabi-yau").time, 10, "superstrings: 10 dimensions");
  assert.equal(at("branes").space + at("branes").time, 11, "M-theory: 11 dimensions");
});

test("every stage cites sources that exist, and every source is used", () => {
  const used = new Set();
  for (const s of stages) {
    assert.ok(s.sources.length >= 1, `${s.id} is unsourced`);
    s.sources.forEach((id) => { assert.ok(byId.has(id), `${s.id} cites unknown source ${id}`); used.add(id); });
  }
  for (const so of sources) {
    assert.ok(used.has(so.id), `source ${so.id} is never cited`);
    assert.match(so.url, /^https?:\/\//);
    assert.ok(so.supports && so.title && so.publisher, `source ${so.id} is incomplete`);
  }
});

test("transitions are valid", () => {
  stages.slice(0, -1).forEach((s) => {
    const tr = s.transition;
    assert.ok(tr && (tr.type === "zoom" || tr.type === "morph"), `${s.id} has a bad transition`);
    assert.ok(tr.secs > 0, `${s.id} transition has no duration`);
    if (tr.type === "zoom") {
      assert.ok(tr.depth > 0, `${s.id} zoom needs a depth`);
      assert.ok(Array.isArray(tr.aim) && tr.aim.length === 3, `${s.id} zoom needs an aim point`);
    }
  });
});

test("speculation and metaphor are labelled and say so", () => {
  for (const s of stages) {
    if (s.label === "art") assert.match(s.note + s.drawn, /metaphor|artistic/i, `${s.id} must say it is a metaphor`);
    if (s.label === "spec") assert.match(s.details.map((d) => d.t).join(" "), /not (yet )?(been )?(found|established|tested)|none so far|incomplete|without finding/i, `${s.id} must say it is untested`);
  }
  for (const id of ["calabi-yau", "branes", "curled"]) assert.equal(stages.find((s) => s.id === id).label, "spec", `${id} must be labelled speculative`);
  assert.equal(stages.find((s) => s.id === "branches").label, "art", "the branching fifth dimension is a metaphor");
});
