/* eslint-disable max-classes-per-file */
import { isPlatformBrowser } from '@angular/common';
import { ClassProvider, FactoryProvider, InjectionToken, PLATFORM_ID } from '@angular/core';

export const WINDOW = new InjectionToken('WindowToken');

export abstract class WindowRef {
  get nativeWindow(): Window {
    throw new Error('Not implemented.');
  }
}

export class BrowserWindowRef extends WindowRef {
  // eslint-disable-next-line @typescript-eslint/no-useless-constructor
  constructor() {
    super();
  }

  get nativeWindow(): Window {
    return window;
  }
}

export function windowFactory(browserWindowRef: BrowserWindowRef, platformId: unknown): Window | unknown {
  if (isPlatformBrowser(platformId)) {
    return browserWindowRef.nativeWindow;
  }
  // eslint-disable-next-line no-new-object
  return new Object();
}

const browserWindowProvider: ClassProvider = {
  provide: WindowRef,
  useClass: BrowserWindowRef,
};

const windowProvider: FactoryProvider = {
  provide: WINDOW,
  useFactory: windowFactory,
  deps: [WindowRef, PLATFORM_ID],
};

export const WINDOW_PROVIDERS = [browserWindowProvider, windowProvider];
