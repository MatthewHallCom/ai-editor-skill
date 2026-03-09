#!/usr/bin/env node

import { readFileSync } from 'fs';
import { criticMarkupLanguage } from 'lang-criticmarkup';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node validate-criticmarkup.mjs <file>');
  process.exit(2);
}

const text = readFileSync(file, 'utf-8');
const lines = text.split('\n');
const parser = criticMarkupLanguage.parser;
const tree = parser.parse(text);
const errors = [];

// Walk the tree looking for error nodes (⚠)
const cursor = tree.cursor();
do {
  if (cursor.type.isError) {
    // Find the parent node to understand which markup type failed
    const parent = cursor.node.parent;
    const parentType = parent ? parent.name : 'unknown';

    // Convert byte offset to line:col
    let offset = cursor.from;
    let line = 1;
    let col = 1;
    for (let i = 0; i < offset && i < text.length; i++) {
      if (text[i] === '\n') {
        line++;
        col = 1;
      } else {
        col++;
      }
    }

    // Extract context around the error
    const lineText = lines[line - 1] || '';
    const contextStart = Math.max(0, col - 20);
    const contextEnd = Math.min(lineText.length, col + 30);
    const context = lineText.slice(contextStart, contextEnd).trim();

    let message = `Malformed ${parentType}`;
    if (parentType === 'Substitution') {
      message += ' (missing ~> separator?)';
    } else if (parentType === 'Addition' || parentType === 'Deletion' ||
               parentType === 'Highlight' || parentType === 'Comment') {
      message += ' (unclosed tag?)';
    }

    errors.push({ line, col, message, context });
  }
} while (cursor.next());

if (errors.length === 0) {
  console.log('CriticMarkup validation passed.');
  process.exit(0);
} else {
  console.error(`CriticMarkup validation failed — ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  Line ${err.line}, col ${err.col}: ${err.message}`);
    console.error(`    ...${err.context}...`);
    console.error();
  }
  process.exit(1);
}
