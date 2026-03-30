// This file is required by karma.conf.js and loads recursively all the .spec and framework files

import 'zone.js/testing';

declare const require: any;

let getTestBed: any;
let BrowserDynamicTestingModule: any;
let platformBrowserDynamicTesting: any;

try {
  const testing = require('@angular/core/testing');
  getTestBed = testing && testing.getTestBed;
  const platform = require('@angular/platform-browser-dynamic/testing');
  BrowserDynamicTestingModule = platform && platform.BrowserDynamicTestingModule;
  platformBrowserDynamicTesting = platform && platform.platformBrowserDynamicTesting;
} catch (e) {
  // testing packages not installed — skip initialization
}

if (typeof getTestBed === 'function' && BrowserDynamicTestingModule && typeof platformBrowserDynamicTesting === 'function') {
  getTestBed().initTestEnvironment(
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting(),
  );
}
