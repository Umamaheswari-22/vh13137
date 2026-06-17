import {
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Paper,
} from "@mui/material";
import FilterAltOffRoundedIcon from "@mui/icons-material/FilterAltOffRounded";

const FIELDS = [
  { key: "event", label: "Event" },
  { key: "result", label: "Result" },
  { key: "placement", label: "Placement" },
];

export default function FilterBar({
  options,
  filters,
  onFilterChange,
  onClearFilters,
  viewMode,
  onViewModeChange,
}) {
  return (
    <Paper
      variant="outlined"
      sx={{ p: 2, mb: 3, borderRadius: 3, backgroundColor: "background.paper" }}
    >
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", md: "center" }}
        justifyContent="space-between"
      >
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: "wrap" }}>
          {FIELDS.map(({ key, label }) => (
            <FormControl key={key} size="small" sx={{ minWidth: 160 }}>
              <InputLabel id={`${key}-filter-label`}>{label}</InputLabel>
              <Select
                labelId={`${key}-filter-label`}
                label={label}
                value={filters[key] || "all"}
                onChange={(e) => onFilterChange(key, e.target.value)}
                disabled={viewMode === "top5"}
              >
                <MenuItem value="all">All {label.toLowerCase()}s</MenuItem>
                {options[key].map((value) => (
                  <MenuItem key={value} value={value}>
                    {value}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          ))}

          <Button
            startIcon={<FilterAltOffRoundedIcon />}
            onClick={onClearFilters}
            disabled={viewMode === "top5"}
            sx={{ color: "text.secondary" }}
          >
            Clear
          </Button>
        </Stack>

        <ToggleButtonGroup
          value={viewMode}
          exclusive
          onChange={(e, value) => value && onViewModeChange(value)}
          size="small"
          color="primary"
        >
          <ToggleButton value="filtered">Filtered view</ToggleButton>
          <ToggleButton value="top5">Top 5 latest</ToggleButton>
        </ToggleButtonGroup>
      </Stack>
    </Paper>
  );
}
