export interface ChartDataModel {
    observed: number[];
    expected: number[];
    labels: string[];
    obsColors: string[];
    expColors: string[];
    /** По точке данных: [строка Observed, строка Expected] (см. getChartData в apply-functions.helper.ts). */
    pointLabels: string[][];
    FDRs: string[];
}
