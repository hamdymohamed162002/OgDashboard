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
  IconButton
} from '@mui/material'

import DragIndicatorIcon from '@mui/icons-material/DragIndicator'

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

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    display: 'flex',
    alignItems: 'center'
  }

  return (
    <ListItem ref={setNodeRef} style={style} {...attributes}>
      <IconButton {...listeners} edge="start">
        <DragIndicatorIcon fontSize="small" />
      </IconButton>
      <ListItemText primary={col.headerName || col.field} />
      <Switch
        edge="end"
        checked={visibilityModel[col.field] !== false}
        onChange={() => toggleColumn(col.field, !(visibilityModel[col.field] !== false))}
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
  // ... include any other props you're using
}
const CustomColumnMenu = ({ hideMenu ,GlobalorderedFields, GlobalsetOrderedFields}: CustomColumnMenuProps) => {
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
    allColumns.forEach((col, index) => {
      if (!col.disableColumnMenu && (visible || index !== 0)) {
        apiRef.current.setColumnVisibility(col.field, visible || index === 0)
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
  console.log('New column order:', GlobalorderedFields,newOrder)
  let theNewOrderedGlobalFields = newOrder.map(field => {
    return allColumns.find(col => col.field === field) || { field, headerName: field }
  })
  console.log('Setting new ordered fields:', theNewOrderedGlobalFields)
  GlobalsetOrderedFields(theNewOrderedGlobalFields)
}
  const colDef = columns[0] || allColumns[0] || {}
  const handleHideMenu = (event: React.SyntheticEvent) => {
    if (hideMenu) {
      hideMenu();
    }
  };
  return (
    <GridColumnMenuContainer hideMenu={handleHideMenu} colDef={colDef} open={true}>
      <TextField
        size="small"
        placeholder="Find Column"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ mb: 1 }}
      />

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={orderedFields} strategy={verticalListSortingStrategy}>
          <List dense>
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

      <Box display="flex" justifyContent="space-between" mt={1} px={1}>
        <Button variant="text" onClick={() => setAll(false)}>Hide All</Button>
        <Button variant="text" onClick={() => setAll(true)}>Show All</Button>
      </Box>
    </GridColumnMenuContainer>
  )
}

export default CustomColumnMenu
