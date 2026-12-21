'use strict';
const fs = require('node:fs');
const path = require('node:path');

const configPath = (memDir) => path.join(memDir, 'config.json');

// Returns the parsed config object, or {} when it is missing or invalid.
function readConfig(memDir) {
  try {
    const c = JSON.parse(fs.readFileSync(configPath(memDir), 'utf8'));
    return c && typeof c === 'object' && !Array.isArray(c) ? c : {};
  } catch {
    return {};
  }
}

// Off unless config.json says exactly true.
const deadEndCheckOn = (config) => config.deadEndCheck === true;

// Roadmap sections the user chose to keep; never proposed for folding again.
const roadmapKeep = (config) =>
  Array.isArray(config.roadmapKeep) ? config.roadmapKeep.filter((s) => typeof s === 'string' && s.trim()) : [];

// The Todoist project new tasks go to, or null: Todoist sync is off unless one is named.
const todoistProject = (config) =>
  typeof config.todoistProject === 'string' && config.todoistProject.trim() ? config.todoistProject.trim() : null;

module.exports = { configPath, readConfig, deadEndCheckOn, roadmapKeep, todoistProject };
