import React, { useState, useEffect } from 'react'
import { DataGrid, DataGridProps, GridColDef } from '@mui/x-data-grid'
import CustomColumnMenu from './CustomColumnMenu'
import CustomPagination from './CustomPagination'
import MobileResponsiveTable from './MobileResponsiveTable'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { Box } from '@mui/material'

interface CustomDataGridProps extends DataGridProps {
  onRowClick?: (row: any) => void
  onEdit?: (row: any) => void
  onDelete?: (row: any) => void
  onView?: (row: any) => void
}

const CustomDataGrid: React.FC<CustomDataGridProps> = ({
  columns,
  onRowClick,
  onEdit,
  onDelete,
  onView,
  ...props
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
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

  // If mobile, render the mobile responsive table with horizontal scroll
  if (isMobile) {
    return (
      <Box sx={{ overflowX: 'auto', width: '100%' }}>
        <style jsx global>{`
          .mobile-data-grid .MuiDataGrid-columnHeaderTitle {
            white-space: nowrap !important;
            overflow: visible !important;
            text-overflow: clip !important;
            word-break: keep-all !important;
            hyphens: none !important;
            line-height: 1.1 !important;
            max-height: none !important;
            display: block !important;
            text-align: left !important;
          }
          .mobile-data-grid .MuiDataGrid-columnHeader {
            min-width: 180px !important;
          }
          .mobile-data-grid .MuiDataGrid-columnHeaderTitleContainer {
            height: 100% !important;
            display: flex !important;
            align-items: flex-start !important;
            justify-content: flex-start !important;
            padding-top: 8px !important;
          }
          .mobile-data-grid .MuiDataGrid-columnHeaders {
            border-right: none !important;
          }
          .mobile-data-grid .MuiDataGrid-root {
            border-right: none !important;
          }
          .mobile-data-grid .MuiDataGrid-main {
            border-right: none !important;
          }
          .mobile-data-grid .MuiDataGrid-columnSeparator {
            display: none !important;
          }
          .mobile-data-grid .MuiDataGrid-columnSeparator--resizing {
            display: none !important;
          }
          .mobile-data-grid .MuiDataGrid-columnSeparator--dragging {
            display: none !important;
          }
        `}</style>
        <Box sx={{ minWidth: '1600px' }}>
          <DataGrid
            {...props}
            className="mobile-data-grid"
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
            // Enable column selection
            disableColumnSelector={false}
            // Enable column filtering
            disableColumnFilter={false}
            // Mobile-specific settings
            autoHeight
            density="compact"
            sx={{
              '& .MuiDataGrid-cell': {
                fontSize: '0.75rem',
                padding: '6px 4px',
                minHeight: '40px !important'
              },
              '& .MuiDataGrid-columnHeader': {
                fontSize: '0.7rem',
                padding: '8px 6px',
                minHeight: '56px !important',
                '& .MuiDataGrid-columnHeaderTitle': {
                  fontSize: '0.7rem',
                  fontWeight: '600',
                  lineHeight: '1.1',
                  whiteSpace: 'nowrap',
                  wordBreak: 'keep-all',
                  minHeight: '40px',
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'flex-start',
                  textAlign: 'left',
                  padding: '8px 6px 4px 6px',
                  overflow: 'visible',
                  textOverflow: 'clip'
                }
              },
              '& .MuiDataGrid-columnHeaders': {
                minHeight: '56px !important',
                borderRight: 'none !important'
              },
              '& .MuiDataGrid-columnHeaderTitleContainer': {
                height: '100%',
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'flex-start'
              },
              '& .MuiDataGrid-root': {
                borderRight: 'none !important'
              },
              '& .MuiDataGrid-main': {
                borderRight: 'none !important'
              },
              '& .MuiDataGrid-columnSeparator': {
                display: 'none !important'
              },
              '& .MuiDataGrid-columnSeparator--resizing': {
                display: 'none !important'
              },
              '& .MuiDataGrid-columnSeparator--dragging': {
                display: 'none !important'
              }
            }}
          />
        </Box>
      </Box>
    )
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
      // disableColumnReorder={false}
      // Enable column resizing
      // disableColumnRe={false}
      // Enable column selection
      disableColumnSelector={false}
      // Enable column filtering
      disableColumnFilter={false}
    />
  )
}

export default CustomDataGrid
