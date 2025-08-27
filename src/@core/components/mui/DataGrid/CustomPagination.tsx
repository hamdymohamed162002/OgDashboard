import {
  Box,
  Pagination,
  PaginationItem,
  TextField,
  Button,
  Typography
} from '@mui/material'
import { useState } from 'react'

import { useGridApiContext, useGridSelector, gridPageSelector, gridPageCountSelector } from '@mui/x-data-grid'

import {
  GridColumnMenuContainer,

  gridVisibleColumnDefinitionsSelector
} from '@mui/x-data-grid'
import {
  List,
  ListItem,
  ListItemText,
  Switch,

} from '@mui/material'
import {  useMemo } from 'react'


import { gridColumnVisibilityModelSelector } from '@mui/x-data-grid'



const CustomPagination = () => {
  const apiRef = useGridApiContext()
  const page = useGridSelector(apiRef, gridPageSelector)
  const pageCount = useGridSelector(apiRef, gridPageCountSelector) || (Math.ceil(apiRef.current?.getAllRowIds().length / 10) || 0)
  const [goToPage, setGoToPage] = useState(page + 1)
console.log(apiRef, gridPageCountSelector)
// .current?.getAllRowIds()
  const handlePageChange = (newPage: number) => {
    apiRef.current.setPage(newPage)
    setGoToPage(newPage + 1)
  }

  return (
    <Box display="flex" alignItems="center" justifyContent="center" gap={2} py={2} flexWrap="wrap">
      <Pagination
        count={pageCount}
        page={page + 1}
        onChange={(_, value) => {
          handlePageChange(value - 1)
        }}
        shape="rounded"
        renderItem={(item) => (
          <PaginationItem
            {...(item as React.ComponentProps<typeof PaginationItem>)}
            sx={{
              width: 40,
              height: 40,
              minWidth: 40,
              border: '1px solid #C9CCCF',
              borderRadius: '8px',
              fontWeight: 500,
              '&.Mui-selected': {
                backgroundColor: '#0071BA29',
                borderColor: '#0071BA',
              }
            }}
          />
        )}
      />

      <Typography fontSize={14}>Go To Page</Typography>
      <TextField
        size="small"
        value={goToPage}
        onChange={(e) => setGoToPage(Number(e.target.value))}
        sx={{
          width: 50,
          '& .MuiInputBase-root': {
            borderRadius: '8px',
            height: 40,
            padding: '0 8px'
          }
        }}
        inputProps={{ style: { textAlign: 'center' } }}
      />
      <Typography fontSize={14}>Of {pageCount}</Typography>
      <Button
        variant="contained"
        onClick={() => {
          const targetPage = Math.max(1, Math.min(Number(goToPage), pageCount))
          handlePageChange(targetPage - 1)
          setGoToPage(targetPage)
        }}
        sx={{
          textTransform: 'none',
          height: 40,
          minWidth: 50,
          borderRadius: '8px',
          backgroundColor: '#0071BA',
          '&:hover': {
            backgroundColor: '#005999'
          }
        }}
      >
        Go
      </Button>
    </Box>
  )
}

export default CustomPagination
