import { Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions, ChartType } from 'chart.js';
import { DashboardService } from '../../core/services/dashboard.service';
import { TokenStorageService } from '../../core/services/token-storage.service';
import { DashboardDto } from '../../shared/models/dashboard.model';


@Component({
  selector: 'app-dashboard',
  standalone: false,
  // imports: [CommonModule,FormsModule,],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any;   // for displaying username
  dashboardData: DashboardDto | null = null;
  stats: any[] = [];

  // Revenue chart
  lineChartType: ChartType = 'line';
  lineChartOptions: ChartOptions<'line'> = { responsive: true };
  lineChartLegend = true;
  lineChartLabels: string[] = [];
  lineChartData: ChartData<'line', number[], string> = {
    labels: [],
    datasets: [{ data: [], label: 'Revenue' }]
  };

  // Top products chart
  topProductsChart: { data: any; labels: string[]; type: ChartType; options?: ChartOptions } | null = null;

  constructor(
    private dashboardService: DashboardService,
    private tokenStorageService: TokenStorageService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.tokenStorageService.getCurrentUser();
    console.log('Current User 1:', this.currentUser);
    this.loadDashboard();
  }

loadDashboard(): void {
  this.dashboardService.getDashboard('week').subscribe({
    next: (data) => {
      this.dashboardData = data;
      this.stats = [
        { title: 'Total Orders', value: data.totalOrders, icon: 'bx-cart' },
        { title: 'Pending Orders', value: data.pendingOrders, icon: 'bx-time' },
        { title: 'Total Revenue', value: data.totalRevenue, icon: 'bx-dollar' },
        { title: 'Top Products', value: data.topProducts.length, icon: 'bx-gift' }
      ];

      // ======================
      // Revenue Trend Chart
      // ======================
      this.lineChartData = {
        labels: data.revenueTrend.map(t => t.period),
        datasets: [
          {
            data: data.revenueTrend.map(t => t.totalRevenue),
            label: 'Revenue',
            borderColor: '#4CAF50',
            backgroundColor: 'rgba(76, 175, 80, 0.2)',
            pointBackgroundColor: '#4CAF50',
            pointBorderColor: '#fff',
            pointHoverBackgroundColor: '#fff',
            pointHoverBorderColor: '#4CAF50',
            fill: true,
            tension: 0.4 // smooth curve
          }
        ]
      };

      this.lineChartOptions = {
        responsive: true,
        plugins: {
          legend: {
            labels: { color: '#333', font: { size: 14, weight: 'bold' } }
          },
          tooltip: {
            backgroundColor: '#222',
            titleColor: '#fff',
            bodyColor: '#eee',
            borderColor: '#4CAF50',
            borderWidth: 1,
            padding: 10
          },
          title: {
            display: true,
            text: '📈 Revenue Trend',
            color: '#222',
            font: { size: 18, weight: 'bold' }
          }
        },
        scales: {
          x: { ticks: { color: '#555' }, grid: { display: false } },
          y: { ticks: { color: '#555' }, grid: { color: 'rgba(200,200,200,0.2)' } }
        }
      };

      // ======================
      // Top Products Chart
      // ======================
      this.topProductsChart = {
        type: 'bar',
        labels: data.topProducts.map(p => p.name),
        data: {
          labels: data.topProducts.map(p => p.name),
          datasets: [
            {
              data: data.topProducts.map(p => p.count),
              label: 'Sold',
              backgroundColor: [
                '#42A5F5',
                '#66BB6A',
                '#FFA726',
                '#AB47BC',
                '#FF7043'
              ],
              borderRadius: 8,
              barPercentage: 0.6
            }
          ]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: {
              display: true,
              text: '🏆 Top Selling Products',
              font: { size: 18, weight: 'bold' },
              color: '#333'
            }
          },
          scales: {
            x: { ticks: { color: '#444' }, grid: { display: false } },
            y: { ticks: { color: '#444' }, grid: { color: 'rgba(200,200,200,0.2)' } }
          }
        }
      };
    },
    error: (err) => console.error(err)
  });
}

}








// export class DashboardComponent implements OnInit {
//   currentUser: any;
//   dashboardData: DashboardDto | null = null;
//   stats: any[] = [];

//   // Chart.js for Revenue Trend
//   public lineChartType: ChartType = 'line';
//   public lineChartOptions: ChartOptions<'line'> = { responsive: true };
//   public lineChartLegend = true;
//   public lineChartLabels: string[] = [];
//   public lineChartData: ChartData<'line', number[], string> = {
//     labels: [],
//     datasets: [{ data: [], label: 'Revenue' }]
//   };

//   // Chart for Top Products (bar)
//   public topProductsChart: any;

//   constructor(
//     private dashboardService: DashboardService,
//     private tokenStorageService: TokenStorageService
//   ) {}

//   ngOnInit(): void {
//     this.currentUser = this.tokenStorageService.getCurrentUser();
//     this.loadDashboard();
//   }

//   loadDashboard() {
//     this.dashboardService.getDashboard('week').subscribe({
//       next: (data) => {
//         this.dashboardData = data;

//         // Stats Cards
//         this.stats = [
//           { title: 'Total Orders', value: data.totalOrders, icon: 'bx-cart' },
//           { title: 'Pending Orders', value: data.pendingOrders, icon: 'bx-time' },
//           { title: 'Total Revenue', value: data.totalRevenue, icon: 'bx-dollar' },
//           { title: 'Top Products', value: data.topProducts.length, icon: 'bx-gift' },
//         ];

//         // Revenue Trend Chart
//         this.lineChartLabels = data.revenueTrend.map(t => t.period);
//         this.lineChartData = {
//           labels: data.revenueTrend.map(t => t.period),
//           datasets: [
//             { data: data.revenueTrend.map(t => t.totalRevenue), label: 'Revenue' }
//           ]
//         };

//         // Top Products Chart
//         this.topProductsChart = {
//           type: 'bar',
//           data: {
//             labels: data.topProducts.map(p => p.name),
//             datasets: [
//               { data: data.topProducts.map(p => p.count), label: 'Sold' }
//             ]
//           },
//           options: { responsive: true }
//         };
//       },
//       error: (err) => console.error(err)
//     });
//   }
// }





// export class DashboardComponent implements OnInit {
//   dashboardData: DashboardDto | null = null;
//   selectedPeriod: 'day' | 'week' | 'month' | 'year' = 'week';

//   // Chart.js properties (strongly typed)
//   public lineChartType: ChartType = 'line';
//   public lineChartOptions: ChartOptions<'line'> = { responsive: true };
//   public lineChartLegend = true;
//   public lineChartLabels: string[] = [];
//   public lineChartData: ChartData<'line', number[], string> = {
//     labels: [],
//     datasets: [{ data: [], label: 'Revenue' }]
//   };

//   constructor(private dashboardService: DashboardService) {}

//   ngOnInit(): void {
//     this.loadDashboard();
//   }

//   loadDashboard(): void {
//     this.dashboardService.getDashboard(this.selectedPeriod).subscribe({
//       next: (data) => {
//         this.dashboardData = data;

//         // Update chart
//         this.lineChartLabels = data.revenueTrend.map(t => t.period);
//         this.lineChartData = {
//           labels: data.revenueTrend.map(t => t.period),
//           datasets: [
//             { data: data.revenueTrend.map(t => t.totalRevenue), label: 'Revenue' }
//           ]
//         };
//       },
//       error: (err) => console.error('Error fetching dashboard:', err)
//     });
//   }

//   onPeriodChange(period: 'day' | 'week' | 'month' | 'year'): void {
//     this.selectedPeriod = period;
//     this.loadDashboard();
//   }
// }






// export class DashboardComponent implements OnInit {
//   dashboardData: DashboardDto | null = null;
//   selectedPeriod: 'day' | 'week' | 'month' | 'year' = 'week';

//   // Chart.js properties
//   public lineChartData: any[] = [{ data: [], label: 'Revenue' }];
//   public lineChartLabels: string[] = [];
//   public lineChartOptions: ChartOptions = { responsive: true };
//   public lineChartLegend = true;
//   public lineChartType: ChartType = 'line';

//   constructor(
//     private dashboardService: DashboardService
//   ) {}

//   ngOnInit(): void {
//     this.loadDashboard();
//   }

//   loadDashboard(): void {
//     this.dashboardService.getDashboard(this.selectedPeriod).subscribe({
//       next: (data) => {
//         this.dashboardData = data;

//         // Populate chart data
//         this.lineChartLabels = data.revenueTrend.map(t => t.period);
//         this.lineChartData = [
//           { data: data.revenueTrend.map(t => t.totalRevenue), label: 'Revenue' }
//         ];
//       },
//       error: (err) => console.error('Error fetching dashboard:', err)
//     });
//   }

//   onPeriodChange(period: 'day' | 'week' | 'month' | 'year'): void {
//     this.selectedPeriod = period;
//     this.loadDashboard();
//   }
// }
