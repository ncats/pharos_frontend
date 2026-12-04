import { Component } from '@angular/core';

import {FlexLayoutModule} from '@ngbracket/ngx-layout';
import {MatCardModule} from '@angular/material/card';

/**
 * shows a panel of different data types
 */
@Component({
    imports: [FlexLayoutModule, MatCardModule],
    selector: 'pharos-data-types-panel',
    templateUrl: './data-types-panel.component.html',
    styleUrls: ['./data-types-panel.component.scss']
})
export class DataTypesPanelComponent {

}
