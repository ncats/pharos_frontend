import { provideServerRendering } from '@angular/ssr';
import {ApplicationConfig, importProvidersFrom, mergeApplicationConfig} from '@angular/core';
import {appConfig} from './app.config';
import {FlexLayoutServerModule} from '@ngbracket/ngx-layout/server';


const serverConfig: ApplicationConfig = {
    providers: [
        importProvidersFrom(FlexLayoutServerModule),
        provideServerRendering()
    ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
