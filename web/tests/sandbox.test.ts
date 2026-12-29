import { test } from "node:test";
import assert from "node:assert/strict";
import { initialSandbox, sandboxCopy, sandboxReducer, transcriptTiming, answerTiming, answerDelay } from "../src/lib/sandbox-demo.ts";
test("interviewer question triggers a scripted answer automatically after transcription, then allows both views", () => {
  assert.equal(sandboxReducer(initialSandbox, {type:"answer"}), initialSandbox);
  assert.equal(sandboxReducer(initialSandbox, {type:"share"}), initialSandbox);
  let state = sandboxReducer(initialSandbox, {type:"start"});
  for (let i=0;i<transcriptTiming.length;i++) state = sandboxReducer(state, {type:"tick"});
  assert.equal(state.phase, "ready");
  assert.equal(state.lines,3);
  assert.equal(sandboxReducer(state,{type:"share"}),state);
  state=sandboxReducer(state,{type:"answer"});
  assert.equal(state.phase,"streaming");
  for (let i=0;i<answerTiming.length;i++) state=sandboxReducer(state,{type:"answerTick"});
  assert.equal(state.phase,"answered");
  assert.equal(state.answerChunks,3);
  state=sandboxReducer(state,{type:"share"});
  assert.ok(state.shared && state.compared);
  state=sandboxReducer(state,{type:"private"});
  assert.ok(!state.shared && state.compared);
  assert.deepEqual(sandboxReducer(state,{type:"reset"}),initialSandbox);
  for (const type of ["tick","answer","answerTick"] as const) assert.equal(sandboxReducer(initialSandbox,{type}),initialSandbox);
});
test("English/Spanish automatic interview flow uses fictional data and matched steps", () => {
  assert.deepEqual(Object.keys(sandboxCopy.en), Object.keys(sandboxCopy.es));
  for (const copy of Object.values(sandboxCopy)) {
    assert.equal(copy.steps.length,3); assert.equal(copy.transcript.length,transcriptTiming.length);
    assert.equal(copy.answer.length,answerTiming.length); assert.equal(copy.toolbar.length,6);
    assert.match(copy.intro,/autom[aá]t/); assert.match(copy.disclosure,/fictional|ficticio/);
  }
  assert.ok(transcriptTiming.at(-1)! + answerDelay + answerTiming.at(-1)! < 10000);
});
