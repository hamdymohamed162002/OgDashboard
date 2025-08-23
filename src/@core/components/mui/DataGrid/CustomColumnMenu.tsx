'use client'

import {
  Box,
  Pagination,
  PaginationItem,
  TextField,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  Switch,
  IconButton,
  Divider,
  Chip
} from '@mui/material'

import DragIndicatorIcon from '@mui/icons-material/DragIndicator'
import FilterListIcon from '@mui/icons-material/FilterList'
import SearchIcon from '@mui/icons-material/Search'

import {
  useGridApiContext,
  useGridSelector,
  gridVisibleColumnDefinitionsSelector,
  gridColumnVisibilityModelSelector,
  GridColumnMenuContainer,
  GridColDef
} from '@mui/x-data-grid'

import { useState, useMemo } from 'react'

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const DraggableListItem = ({ col, visibilityModel, toggleColumn }: any) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: col.field
  })

  const isVisible = visibilityModel[col.field] !== false

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    display: 'flex',
    alignItems: 'center',
    padding: '8px 16px',
    opacity: isVisible ? 1 : 0.6,
    filter: isVisible ? 'none' : 'grayscale(100%)',
    backgroundColor: isVisible ? 'transparent' : 'rgba(0, 0, 0, 0.04)'
  }

  return (
    <ListItem 
      ref={setNodeRef} 
      style={style} 
      {...attributes}
      sx={{
        '&:hover': {
          backgroundColor: isVisible ? 'rgba(0, 0, 0, 0.04)' : 'rgba(0, 0, 0, 0.08)'
        }
      }}
    >
      <IconButton 
        {...listeners} 
        edge="start" 
        size="small" 
        sx={{ 
          opacity: isVisible ? 1 : 0.5,
          color: isVisible ? 'text.primary' : 'text.disabled'
        }}
      >
        <DragIndicatorIcon fontSize="small" />
      </IconButton>
      <ListItemText 
        primary={
          <Typography 
            variant="body2" 
            sx={{ 
              fontWeight: 600, 
              textTransform: 'uppercase',
              color: isVisible ? 'text.primary' : 'text.disabled',
              opacity: isVisible ? 1 : 0.7
            }}
          >
            {col.headerName || col.field}
          </Typography>
        } 
      />
      <Switch
        edge="end"
        checked={isVisible}
        onChange={() => toggleColumn(col.field, !isVisible)}
        color="primary"
        size="small"
        sx={{
          opacity: isVisible ? 1 : 0.7
        }}
      />
    </ListItem>
  )
}

interface CustomColumnMenuProps {
  columns: GridColDef[]
  setColumns: (cols: GridColDef[]) => void
  hideMenu?: () => void
  colDef: any
  GlobalorderedFields: GridColDef[]
  GlobalsetOrderedFields: (newOrderedFields: GridColDef[]) => void
}

const CustomColumnMenu = ({ hideMenu, GlobalorderedFields, GlobalsetOrderedFields }: CustomColumnMenuProps) => {
  const apiRef = useGridApiContext()
  const columns = useGridSelector(apiRef, gridVisibleColumnDefinitionsSelector)
  const allColumns = apiRef.current.getAllColumns()
  const visibilityModel = useGridSelector(apiRef, gridColumnVisibilityModelSelector)

  const [search, setSearch] = useState('')
  const [orderedFields, setOrderedFields] = useState(
    GlobalorderedFields.filter(col => !col.disableColumnMenu).map(col => col.field)
  )

  const filteredColumns = useMemo(() => {
    return allColumns.filter(col =>
      col.headerName?.toLowerCase().includes(search.toLowerCase()) && !col.disableColumnMenu
    )
  }, [search, allColumns])

  const toggleColumn = (field: string, visible: boolean) => {
    apiRef.current.setColumnVisibility(field, visible)
  }

  const setAll = (visible: boolean) => {
    allColumns.forEach((col) => {
      if (!col.disableColumnMenu) {
        apiRef.current.setColumnVisibility(col.field, visible)
      }
    })
  }

  const sensors = useSensors(useSensor(PointerSensor))

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (!over || active.id === over.id) return

    const oldIndex = orderedFields.indexOf(active.id as string)
    const newIndex = orderedFields.indexOf(over.id as string)

    // Ensure both indexes are valid
    if (oldIndex === -1 || newIndex === -1) return

    const newOrder = arrayMove(orderedFields, oldIndex, newIndex)
    setOrderedFields(newOrder)
    
    let theNewOrderedGlobalFields = newOrder.map(field => {
      return allColumns.find(col => col.field === field) || { field, headerName: field }
    })
    
    GlobalsetOrderedFields(theNewOrderedGlobalFields)
  }

  const colDef = columns[0] || allColumns[0] || {}
  
  const handleHideMenu = (event: React.SyntheticEvent) => {
    if (hideMenu) {
      hideMenu();
    }
  };

  const visibleColumnsCount = Object.values(visibilityModel).filter(visible => visible !== false).length
  const totalColumnsCount = allColumns.filter(col => !col.disableColumnMenu).length

  return (
    <GridColumnMenuContainer hideMenu={handleHideMenu} colDef={colDef} open={true}>
      {/* Search Field */}
      <Box sx={{ p: 2, borderBottom: '1px solid #e0e0e0' }}>
        <TextField
          size="small"
          placeholder="Search columns..."
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: '#92979E', mr: 1, width: '20px', height: '20px' }} />,
          }}
          sx={{ 
            '& .MuiOutlinedInput-root': {
              height: '48px',
              borderRadius: '6px',
              border: '1px solid #C9CCCF',
              padding: '12px 16px',
              '& fieldset': {
                border: 'none'
              },
              '&:hover fieldset': {
                border: 'none'
              },
              '&.Mui-focused fieldset': {
                border: 'none'
              },
              '& input': {
                fontFamily: 'Lato, sans-serif',
                fontSize: '16px',
                fontWeight: 400,
                lineHeight: '24px',
                color: '#303336',
                '&::placeholder': {
                  color: '#A6ACB3',
                  opacity: 1
                }
              }
            }
          }}
        />
      </Box>

      {/* Column List */}
      <Box sx={{ maxHeight: '400px', overflow: 'auto' }}>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={orderedFields} strategy={verticalListSortingStrategy}>
            <List dense sx={{ p: 0 }}>
              {orderedFields.map(field => {
                const col = allColumns.find(c => c.field === field)
                if (!col || !col.headerName?.toLowerCase().includes(search.toLowerCase())) return null
                return (
                  <DraggableListItem
                    key={col.field}
                    col={col}
                    visibilityModel={visibilityModel}
                    toggleColumn={toggleColumn}
                  />
                )
              })}
            </List>
          </SortableContext>
        </DndContext>
      </Box>

      {/* Action Buttons */}
      <Box sx={{ p: 2, borderTop: '1px solid #e0e0e0', display: 'flex', gap: 1 }}>
        <Button 
          variant="outlined" 
          onClick={() => setAll(false)}
          size="small"
          sx={{ textTransform: 'uppercase', fontWeight: 600 }}
        >
          Hide All
        </Button>
        <Button 
          variant="outlined" 
          onClick={() => setAll(true)}
          size="small"
          sx={{ textTransform: 'uppercase', fontWeight: 600 }}
        >
          Show All
        </Button>
      </Box>
    </GridColumnMenuContainer>
  )
}

export default CustomColumnMenu
