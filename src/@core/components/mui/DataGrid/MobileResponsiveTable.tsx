import React from 'react'
import { Box, Card, CardContent, Typography, Chip, Stack, IconButton, Tooltip } from '@mui/material'
import { GridColDef } from '@mui/x-data-grid'
import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'

interface MobileResponsiveTableProps {
  rows: any[]
  columns: GridColDef[]
  onRowClick?: (row: any) => void
  onEdit?: (row: any) => void
  onDelete?: (row: any) => void
  onView?: (row: any) => void
  getRowId?: (row: any) => string | number
}

const MobileResponsiveTable: React.FC<MobileResponsiveTableProps> = ({
  rows,
  columns,
  onRowClick,
  onEdit,
  onDelete,
  onView,
  getRowId
}) => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  if (!isMobile) {
    return null // Only render on mobile
  }

  const renderCellValue = (column: GridColDef, row: any) => {
    if (column.renderCell) {
      return column.renderCell({ value: row[column.field], row, field: column.field } as any)
    }
    return row[column.field] || 'N/A'
  }

  const renderActionButtons = (row: any) => {
    return (
      <Stack direction="row" spacing={1} justifyContent="flex-end">
        {onView && (
          <Tooltip title="View">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation()
                onView(row)
              }}
            >
              <VisibilityOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
        {onEdit && (
          <Tooltip title="Edit">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation()
                onEdit(row)
              }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
        {onDelete && (
          <Tooltip title="Delete">
            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(row)
              }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Stack>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {rows.map((row, index) => {
        const rowId = getRowId ? getRowId(row) : row.id || index
        
        return (
          <Card
            key={rowId}
            sx={{
              cursor: onRowClick ? 'pointer' : 'default',
              '&:hover': onRowClick ? { boxShadow: 2 } : {},
              border: '1px solid',
              borderColor: 'divider'
            }}
            onClick={() => onRowClick?.(row)}
          >
            <CardContent sx={{ p: 2 }}>
              <Stack spacing={1.5}>
                {columns
                  .filter(col => col.field !== 'actions' && !col.hideInMobile)
                  .map((column) => (
                    <Box key={column.field} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 600,
                          color: 'text.secondary',
                          minWidth: '80px',
                          textTransform: 'uppercase',
                          fontSize: '0.75rem'
                        }}
                      >
                        {column.headerName}
                      </Typography>
                      <Box sx={{ flex: 1, textAlign: 'right', ml: 2 }}>
                        {renderCellValue(column, row)}
                      </Box>
                    </Box>
                  ))}
                
                {/* Action buttons row */}
                {(onView || onEdit || onDelete) && (
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                    {renderActionButtons(row)}
                  </Box>
                )}
              </Stack>
            </CardContent>
          </Card>
        )
      })}
    </Box>
  )
}

export default MobileResponsiveTable
