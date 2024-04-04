 type ExpenseReportPermonth =  {
    MONTH: number ;
    name:String ;
    total: number;
}
 type ExpenseReportPerYear =  {
    MONTH: number ;
    total: number;
}
type UsedReportPerMonth =  {
    MONTH: number ;
    name:string;
    TotalUsed: string;
}
export { type ExpenseReportPermonth,type ExpenseReportPerYear,type UsedReportPerMonth}