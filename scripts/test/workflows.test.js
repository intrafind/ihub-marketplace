// Tests of the workflow checks of scripts/validate.js: every workflow item
// names the iHub versions it runs on (`compatibility.ihub`), an item on the
// old node types has an upper bound there, and a version 2 file uses steps of
// the kinds iHub knows. A workflow iHub 6 ships itself is not offered again.
//
// Run: node --test scripts/test/*.test.js
'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Repo } = require('./fixture');

const OLD = {
  id: 'old-flow',
  name: { en: 'Old flow' },
  nodes: [
    { id: 'start', type: 'start' },
    { id: 'end', type: 'end' }
  ],
  edges: [{ id: 'e', source: 'start', target: 'end' }]
};

const STEPS = {
  id: 'step-flow',
  name: { en: 'Step flow' },
  schemaVersion: 2,
  steps: [
    { id: 'start', kind: 'start' },
    { id: 'answer', kind: 'agent-step', instructions: 'Answer.' }
  ]
};

/** Validate a repository whose catalog holds one workflow item for `workflow`. */
function validateWorkflow(workflow, compatibility) {
  const repo = new Repo();
  try {
    fs.mkdirSync(path.join(repo.root, 'workflows'));
    fs.writeFileSync(
      path.join(repo.root, 'workflows', 'flow.json'),
      typeof workflow === 'string' ? workflow : JSON.stringify(workflow)
    );
    const item = {
      type: 'workflow',
      name: 'flow',
      displayName: { en: 'Flow' },
      version: '1.0.0',
      ...(compatibility === undefined ? {} : { compatibility: { ihub: compatibility } }),
      source: { type: 'relative', path: 'workflows/flow.json' }
    };
    fs.writeFileSync(path.join(repo.root, 'catalog.json'), JSON.stringify({ items: [item] }));
    return repo.validate();
  } finally {
    repo.remove();
  }
}

function assertFails(result, ...messages) {
  assert.equal(result.status, 1, result.output);
  for (const message of messages) assert.ok(result.output.includes(message), `expected "${message}" in:\n${result.output}`);
}

function assertPasses(result) {
  assert.equal(result.status, 0, result.output);
}

describe('workflow version gate', () => {
  it('fails on a workflow item without compatibility.ihub', () => {
    assertFails(validateWorkflow(STEPS), 'workflow/flow: compatibility.ihub is missing');
  });

  it('needs an upper bound for a workflow on the old node types', () => {
    assertFails(validateWorkflow(OLD, '>=5.0.0'), 'needs an upper bound');
    assertFails(validateWorkflow(OLD, '<6.0.0 || >=7.0.0'), 'needs an upper bound');
    assertFails(validateWorkflow(OLD, '*'), 'needs an upper bound');
    for (const range of ['<6.0.0', '>=5.0.0 <6.0.0', '5.x', '^5.6.0', '~5.7.0', '5.0.0 - 5.9.9', '5.7.11']) {
      assertPasses(validateWorkflow(OLD, range));
    }
  });

  it('accepts a version 2 workflow with any valid range', () => {
    assertPasses(validateWorkflow(STEPS, '>=5.8.0'));
  });
});

describe('workflows iHub 6 ships itself', () => {
  it('refuses a version 2 copy, under its id or the id the copy once had', () => {
    assertFails(validateWorkflow({ ...STEPS, id: 'knowledge-qa' }, '>=6.0.0'), 'iHub 6 ships "knowledge-qa" itself');
    assertFails(validateWorkflow({ ...STEPS, id: 'knowledge-qa-steps' }, '>=6.0.0'), 'iHub 6 ships "knowledge-qa-steps" itself');
  });

  it('keeps the version for iHub 5 under the same id', () => {
    assertPasses(validateWorkflow({ ...OLD, id: 'knowledge-qa' }, '<6.0.0'));
  });
});

describe('workflow format', () => {
  it('refuses a file that is not JSON or not an object', () => {
    assertFails(validateWorkflow('{ not json', '<6.0.0'), 'is not valid JSON');
    assertFails(validateWorkflow([], '<6.0.0'), 'does not hold a workflow object');
  });

  it('refuses an old-format file without nodes or with steps', () => {
    assertFails(validateWorkflow({ id: 'x', nodes: [] }, '<6.0.0'), 'needs nodes');
    assertFails(validateWorkflow({ ...OLD, steps: [] }, '<6.0.0'), 'uses nodes and edges, not steps');
  });

  it('refuses an unknown format version and a version 2 file that mixes in nodes', () => {
    assertFails(validateWorkflow({ ...STEPS, schemaVersion: 3 }, '>=5.8.0'), 'schemaVersion 3 is not a workflow format');
    assertFails(validateWorkflow({ ...STEPS, edges: [] }, '>=5.8.0'), 'cannot also have nodes or edges');
  });

  it('checks the steps of a version 2 file: present, with ids, known kinds and one start', () => {
    assertFails(validateWorkflow({ ...STEPS, steps: [] }, '>=5.8.0'), 'needs steps');
    assertFails(
      validateWorkflow(
        {
          ...STEPS,
          steps: [
            { id: 'start', kind: 'start' },
            { id: 'start', kind: 'prompt' },
            { kind: 'action', action: 'x' },
            'text'
          ]
        },
        '>=5.8.0'
      ),
      'step id "start" is used twice',
      'unknown step kind "prompt"',
      'steps[2] has no id',
      'steps[3] is not an object'
    );
    assertFails(
      validateWorkflow({ ...STEPS, steps: [{ id: 'a', kind: 'agent-step' }] }, '>=5.8.0'),
      'exactly one start step, it has 0'
    );
  });
});
