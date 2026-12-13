/** Preserve palette indices while drawing the observed current year last. */
export function snowYearSeries(
  years: number[],
  chartData: { [key: string]: string | number | null }[],
  now = new Date(),
) {
  const currentYear = now.getFullYear();
  return years.map((year, colorIndex) => ({
    year,
    colorIndex,
    isCurrent: year === currentYear && chartData.some((point) =>
      typeof point[String(year)] === "number" && Number.isFinite(point[String(year)]),
    ),
  })).sort((a, b) => Number(a.isCurrent) - Number(b.isCurrent));
}