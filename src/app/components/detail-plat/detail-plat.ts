import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe, Location } from '@angular/common';
import { MenuService } from '../../services/menu-service';

@Component({
  selector: 'app-detail-plat',
  imports: [CurrencyPipe],
  templateUrl: './detail-plat.html',
  styleUrl: './detail-plat.css',
})
export class DetailPlat {

  private route = inject(ActivatedRoute);
  private location = inject(Location);

  menuService = inject(MenuService);

  id = computed(() => {
    return this.route.snapshot.paramMap.get('id');
  });

  plat = computed(() => {
    const menu = this.menuService.menu.value() ?? [];

    return menu.find(
      plat => plat.id === this.id()
    );
  });

  fermer() {
    this.location.back();
  }
}