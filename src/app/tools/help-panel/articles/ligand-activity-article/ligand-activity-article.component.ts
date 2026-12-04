import {Component} from '@angular/core';

import {FlexLayoutModule} from '@ngbracket/ngx-layout';
import {MatListModule} from '@angular/material/list';

/**
 * display ligand activity article, injected into the help panel
 */
@Component({
    imports: [FlexLayoutModule, MatListModule],
    selector: 'pharos-ligand-activity-article',
    templateUrl: './ligand-activity-article.component.html',
    styleUrls: ['./ligand-activity-article.component.scss']
})
export class LigandActivityArticleComponent {

  /**
   * no args
   */
  constructor() { }
}
