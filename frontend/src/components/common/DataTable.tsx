import React from 'react';
import { DataGrid, GridColDef, GridPaginationModel } from '@mui/x-data-grid';
import { Card } from '@mui/material';

interface DataTableProps {
  columns: GridColDef[];
  rows: any[];
  loading?: boolean;
  pageSize?: number;
  onRowClick?: (row: any) => void;
  height?: number;
}

const DataTable: React.FC<DataTableProps> = ({ columns, rows, loading, pageSize = 10, onRowClick, height = 600 }) => {
  const [paginationModel, setPaginationModel] = React.useState<GridPaginationModel>({ page: 0, pageSize });

  return (
    <Card sx={{ height, width: '100%' }}>
      <DataGrid
        rows={rows}
        columns={columns}
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[5, 10, 25, 50]}
        loading={loading}
        onRowClick={onRowClick ? (params) => onRowClick(params.row) : undefined}
        disableRowSelectionOnClick
        sx={{
          border: 0,
          '& .MuiDataGrid-cell': { borderBottom: '1px solid', borderColor: 'divider' },
          '& .MuiDataGrid-columnHeaders': { bgcolor: 'action.hover' },
        }}
      />
    </Card>
  );
};

export default DataTable;
