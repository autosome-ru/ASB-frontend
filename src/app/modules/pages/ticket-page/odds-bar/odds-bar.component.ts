import {ChangeDetectionStrategy, Component, Input, OnInit, ViewEncapsulation} from '@angular/core';
import {ChartDataModel} from "../../../../models/chart-data.model";
import {ChartOptions} from "chart.js";

@Component({
    selector: 'asb-odds-bar',
    templateUrl: './odds-bar.component.html',
    styleUrls: ['./odds-bar.component.less'],
    encapsulation: ViewEncapsulation.None,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class OddsBarComponent implements OnInit {

    @Input()
    public chartData: ChartDataModel;

    public chartDatasets: any[];
    public chartLabels: string[] = [];
    public chartOptions: ChartOptions;

    constructor() { }

    ngOnInit(): void {
        this.chartLabels = this.chartData?.labels;
        this.chartOptions = {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            layout: {
                padding: {
                    bottom: 20
                }
            },
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        label: (context) => {
                            const point = this.chartData?.pointLabels?.[context.dataIndex];
                            const line = Array.isArray(point) ? point[context.datasetIndex] : point;
                            return line ?? `${context.dataset.label}: ${context.formattedValue}`;
                        },
                        footer: (items) => {
                            const fdr = this.chartData?.FDRs?.[items[0]?.dataIndex];
                            return fdr ? [fdr] : [];
                        }
                    }
                }
            },
            scales: {
                x: {
                    min: 0
                },
                y: {
                }
            }
        };
        this.chartDatasets = [
            {
                data: this.chartData?.observed,
                label: 'Observed',
                backgroundColor: this.chartData?.obsColors,
                borderWidth: 2,
            },
            {
                data: this.chartData?.expected,
                label: 'Expected',
                backgroundColor: this.chartData?.expColors,
                borderWidth: 2,
            }
        ];
    }
}
