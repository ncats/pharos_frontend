import { Component } from '@angular/core';

import {FlexLayoutModule} from '@ngbracket/ngx-layout';

/**
 * shows a quick list of pharos features, would be a lot cooler if the image was a gif
 * // todo make image a gif
 */
@Component({
    imports: [FlexLayoutModule],
    selector: 'pharos-about-panel',
    templateUrl: './about-panel.component.html',
    styleUrls: ['./about-panel.component.scss']
})
export class AboutPanelComponent {}
