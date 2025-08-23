import React, { useState, useEffect } from 'react'
import { DataGrid, DataGridProps, GridColDef } from '@mui/x-data-grid'
import CustomColumnMenu from './CustomColumnMenu'
import CustomPagination from './CustomPagination'

interface CustomDataGridProps extends DataGridProps {}

const CustomDataGrid: React.FC<CustomDataGridProps> = ({ columns, ...props }) => {
  const [orderedFields, setOrderedFields] = useState<GridColDef[]>(
    (columns || []).filter(col => !col.disableColumnMenu)
  )

  // Initialize the column order
  useEffect(() => {
    if (columns) {
      setOrderedFields([...columns])
    }
  }, [columns])

  // This function should be passed to CustomColumnMenu
  const handleColumnOrderChange = (newOrderedFields: GridColDef[]) => {
    setOrderedFields(newOrderedFields)
  }

  return (
    <DataGrid
      {...props}
      columns={orderedFields}
      slots={{
        pagination: CustomPagination,
        columnMenu: (menuProps) => (
          <CustomColumnMenu
            {...menuProps}
            GlobalorderedFields={orderedFields}
            GlobalsetOrderedFields={handleColumnOrderChange}
          />
        ),
      }}
      // Enable column filtering
      filterMode="client"
      // Enable column menu
      disableColumnMenu={false}
// Enable column reordering
// (No prop needed; DataGrid allows column reordering by default)
// Enable column resizing
// columnResizeMode is not supported in this DataGrid version
      // Enable column selection
      disableColumnSelector={false}
      // Enable column filtering
      disableColumnFilter={false}
    />
  )
}

export default CustomDataGrid
