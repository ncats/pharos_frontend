import { Component } from '@angular/core';
import package_info from '../../../../package.json';

import {FlexLayoutModule} from '@ngbracket/ngx-layout';

/**
 * component to show pharos footer
 */
@Component({
    imports: [FlexLayoutModule],
    selector: 'app-pharos-footer',
    templateUrl: './pharos-footer.component.html',
    styleUrls: ['./pharos-footer.component.scss']
})

export class PharosFooterComponent {
  version: string = package_info.version;
  tcrd_version: string = package_info.tcrd_version;
}
