import { Component, OnInit } from '@angular/core';
import {UseCaseData} from '../use-cases/use-case-data';

import {FlexLayoutModule} from '@ngbracket/ngx-layout';
import {MatCardModule} from '@angular/material/card';
import {ReviewBannerService} from '../pharos-services/review-banner.service';

@Component({
    imports: [FlexLayoutModule, MatCardModule],
    selector: 'pharos-sitemap-page',
    templateUrl: './sitemap-page.component.html',
    styleUrls: ['./sitemap-page.component.scss']
})
export class SitemapPageComponent implements OnInit {

  constructor(public bannerService: ReviewBannerService) { }
  usecases: UseCaseData[];
  ngOnInit(): void {
    this.usecases = UseCaseData.getUseCases();
  }

}
