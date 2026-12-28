// Tests of the agent checks of scripts/validate.js: an agent item names the
// iHub versions it runs on, and its file holds only what iHub accepts.
//
// Run: node --test scripts/test/*.test.js
'use strict';

const { it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Repo } = require('./fixture');

const AGENT = {
  id: 'helper',
  name: { en: 'Helper' },
  description: { en: 'Helps' },
  goal: { en: 'Help me' },
  instructions: { en: 'Read, then answer.' },
  tools: { integrations: [{ definition: 'com.example/mail', name: 'Mail', actions: ['read'] }] }
};

/** Validate a repository whose catalog holds one agent item for `agent`. */
function validateAgent(agent, compatibility = { ihub: '>=6.0.0' }) {
  const repo = new Repo();
  try {
    fs.mkdirSync(path.join(repo.root, 'agents'));
    fs.writeFileSync(path.join(repo.root, 'agents', 'helper.json'), JSON.stringify(agent));
    const item = {
      type: 'agent',
      name: 'helper',
      version: '1.0.0',
      compatibility,
      source: { type: 'relative', path: 'agents/helper.json' }
    };
    fs.writeFileSync(path.join(repo.root, 'catalog.json'), JSON.stringify({ items: [item] }));
    return repo.validate();
  } finally {
    repo.remove();
  }
}

it('accepts a complete agent', () => {
  const result = validateAgent(AGENT);
  assert.equal(result.status, 0, result.output);
});

for (const [what, agent, compatibility, message] of [
  ['no version range', AGENT, {}, 'compatibility.ihub is missing'],
  ['a model', { ...AGENT, model: 'x' }, undefined, 'unknown key "model"'],
  ['another id', { ...AGENT, id: 'other' }, undefined, 'is not the catalog name'],
  ['no English goal', { ...AGENT, goal: { de: 'Ziel' } }, undefined, 'goal.en is missing'],
  [
    'an installation in place of a definition',
    { ...AGENT, tools: { integrations: [{ id: 'mail', actions: ['read'] }] } },
    undefined,
    'needs a definition ID'
  ]
]) {
  it(`refuses an agent with ${what}`, () => {
    const result = validateAgent(agent, compatibility);
    assert.equal(result.status, 1, result.output);
    assert.ok(result.output.includes(message), result.output);
  });
}
