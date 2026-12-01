import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { ptBR } from "@mui/x-data-grid/locales";
import { styled } from "@mui/material/styles";

const textoPtBr = ptBR.components.MuiDataGrid.defaultProps.localeText;

const GradeDados = styled(DataGrid)(({ theme }) => ({
  border: 0,
  "& .MuiDataGrid-cell": {
    alignItems: "center",
  },
  "& .MuiDataGrid-columnHeaders": {
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.default,
    borderBottomColor: theme.palette.divider,
  },
  "& .MuiDataGrid-columnHeaderTitle": {
    fontWeight: 600,
  },
  "& .MuiDataGrid-row:hover": {
    backgroundColor: theme.palette.action.hover,
  },
  "& .MuiDataGrid-footerContainer": {
    borderTopColor: theme.palette.divider,
  },
}));

export default function BaseTable({ rows, columns, getRowId, getRowHeight, loading = false }) {
  return (
    <Box
      sx={{
        width: "100%",
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        borderRadius: 2,
        bgcolor: "background.paper",
        boxShadow: "0 2px 8px rgba(27, 45, 30, 0.04)",
      }}
    >
      <GradeDados
        autoHeight
        rows={rows}
        columns={columns}
        getRowId={getRowId}
        getRowHeight={getRowHeight}
        loading={loading}
        disableRowSelectionOnClick
        pageSizeOptions={[20]}
        initialState={{ pagination: { paginationModel: { page: 0, pageSize: 20 } } }}
        localeText={textoPtBr}
      />
    </Box>
  );
}
