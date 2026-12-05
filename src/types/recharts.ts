// Props that Recharts injects into a custom tooltip passed as an element
// (`<Tooltip content={<CustomTooltip />} />`). Only the fields our tooltips read.
export interface ChartTooltipProps<T> {
  active?: boolean;
  payload?: ReadonlyArray<{ payload?: T }>;
  label?: string | number;
}
