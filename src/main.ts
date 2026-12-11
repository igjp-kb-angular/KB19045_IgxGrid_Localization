import { bootstrapApplication } from '@angular/platform-browser';
import { registerI18n, setCurrentI18n } from '@infragistics/igniteui-angular/core';
import { IgxResourceStringsJA } from 'igniteui-angular-i18n';
import { appConfig } from './app/app.config';
import { App } from './app/app';

registerI18n(IgxResourceStringsJA, 'ja');
setCurrentI18n('ja');

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
