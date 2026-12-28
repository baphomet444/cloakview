import { test } from "node:test";
import assert from "node:assert/strict";
import { initialSandbox, sandboxCopy, sandboxReducer, transcriptTiming } from "../src/lib/sandbox-demo.ts";
test("simulation starts only on request, reveals three lines, then allows a reply and both views", () => {
  assert.equal(sandboxReducer(initialSandbox, {type:"ask"}), initialSandbox);
  assert.equal(sandboxReducer(initialSandbox, {type:"share"}), initialSandbox);
  let state = sandboxReducer(initialSandbox, {type:"start"});
  assert.equal(state.phase, "listening");
  for (let i=0;i<transcriptTiming.length;i++) state = sandboxReducer(state, {type:"tick"});
  assert.equal(state.phase, "ready");
  assert.equal(state.lines,3);
  assert.equal(sandboxReducer(state,{type:"tick"}),state);
  assert.equal(sandboxReducer(state,{type:"share"}),state);
  state=sandboxReducer(state,{type:"ask"});
  assert.equal(state.phase,"answered");
  state=sandboxReducer(state,{type:"share"});
  assert.ok(state.shared && state.compared);
  state=sandboxReducer(state,{type:"private"});
  assert.ok(!state.shared && state.compared);
  assert.equal(state.phase,"answered");
  assert.deepEqual(sandboxReducer(state,{type:"reset"}),initialSandbox);
  assert.equal(sandboxReducer(initialSandbox,{type:"tick"}),initialSandbox);
});
test("English and Spanish demo copy include the same steps and clear fictional disclosure", () => {
  assert.deepEqual(Object.keys(sandboxCopy.en), Object.keys(sandboxCopy.es));
  for (const copy of Object.values(sandboxCopy)) {
    assert.equal(copy.steps.length, 3);
    assert.equal(copy.transcript.length, transcriptTiming.length);
    assert.equal(copy.tasks.length, copy.statuses.length);
    assert.equal(copy.guide.length, 5);
    assert.match(copy.disclosure, /fictional|ficticio/);
  }
  assert.ok(transcriptTiming.at(-1)! < 10000);
});
