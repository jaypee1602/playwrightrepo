import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DashboardSidebar } from '@app/shared/models/dashboard.model';
import { map } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class DashboardApiService {
  constructor(private http: HttpClient) {}

  getDashboardSidebarData() {
    return this.http
      .get(`${environment.api().dashboardApi}/widgets/my-tasks`)
      .pipe(map((data: DashboardSidebar) => data?.myTasksWidget));
  }
}
