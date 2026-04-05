'use strict';

const fs = require('fs');
const path = require('path');

class DataLoader {
  static load(file) {
    const filePath = path.resolve(__dirname, '../test-data', file);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Test data file not found: ${file}`);
    }

    try {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (err) {
      throw new Error(`Invalid JSON in ${file}: ${err.message}`);
    }
  }

  static navigation() {
    return this.load('navigation.json');
  }

  static content() {
    return this.load('content.json');
  }

  static trading() {
    return this.load('trading.json');
  }
}

module.exports = { DataLoader };