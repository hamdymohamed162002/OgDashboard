import './style.scss';

import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { PaginationItem } from '@mui/material';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import propTypes from 'prop-types';
import React, { useEffect, useMemo, useState } from 'react';
import styled from 'styled-components';



type PaginationOptions = {
  showPageIndex?: boolean;
  pageSizeOptions?: PageSizeOptions;
  showTotalResult?: boolean;
}
type PageSizeOptions = {
  selectablePageSize?: boolean;
  options?: number[];
  label?: string;
  handlePageSizeChange: (pageSize: number) => void;
}
export interface TableCompDeclarations {
  dataSource?: any;
  treeTable?: boolean;
  tableColumns?: any;
  pagination?: any;
  changePageApi?: any;
  hasModal?: any;
  height?: any;
  paginationGrid?: any;
  paddingTableData?: any;
  showPagination?: boolean;
  showHeader?: boolean;
  showNoData?: boolean;
  paginationOptions?: PaginationOptions;
  showFirstButton?: boolean;
  showLastButton?: boolean;
  filterPredicate?: (data: any) => boolean;
}

export interface RowDeclarations {
  treeTable?: boolean;
  row?: any;
  tableColumns?: any;
  getFieldValue?: any;
  paddingTableData?: any;
  showHeader?: boolean;
}
function Row({ treeTable, row, tableColumns, getFieldValue, paddingTableData, showHeader }: RowDeclarations) {

  const [open, setOpen] = useState<boolean>(false);
  useEffect(() => {
    if (!row.children || !row.children.length || row.children.length === 0)
      setOpen(false)
    else {
      row.children.forEach((element: any) => { element.isChild = true; });
    }
  }, [row.children])
  return (
    <>
      <TableRow>
        {treeTable
          ? row.children && row.children.length > 0
            ? <StyledTableData width={5}>
              <IconButton
                aria-label="expand row"
                size="small"
                onClick={() => setOpen(!open)}>
                {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
              </IconButton>
            </StyledTableData>
            : <StyledTableData width={5}>
              <IconButton
                style={{ visibility: 'hidden' }}
                aria-label="expand row"
                size="small">
                <KeyboardArrowDownIcon />
              </IconButton>
            </StyledTableData>
          : null}
        {tableColumns && tableColumns.map((column: any) => {
          if (column != null) {
            const value = row[column.id];
            return (
              typeof (value) != 'object'
                ? <Tooltip key={column.id} title={column && getFieldValue(value)} placement='top'>
                  <StyledTableData
                    key={column.id}
                    align={column.align != 'center' ? 'left' : column.align}
                    width={155}
                    className={row.isChild && tableColumns.indexOf(column) == 0 ? 'with-padding-start' : ''}
                    style={{ padding: paddingTableData }}>
                    {getFieldValue(value)}
                  </StyledTableData>
                </Tooltip>
                : <StyledTableData
                  key={column.id}
                  align={column.align}
                  width={160}
                  style={{ padding: paddingTableData }}>
                  {getFieldValue(value)}
                </StyledTableData>
            );
          }

        })}
      </TableRow>

      {treeTable &&
        <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
          <StyledTableData colSpan={tableColumns.length + tableColumns.length}>
            <Collapse in={open} timeout="auto" unmountOnExit>
              <StyledDivBorder showHeader={showHeader} open={open}>
                {/* tree */}
                <TableComp
                  treeTable={true}
                  dataSource={row.children}
                  showHeader={false}
                  tableColumns={tableColumns}
                  showPagination={false} />
              </StyledDivBorder>
            </Collapse>
          </StyledTableData>
        </TableRow>}
    </>
  );
};

export const TableComp = ({ dataSource = [], treeTable = false, tableColumns, pagination, changePageApi, hasModal, height, paginationGrid = true,
  paddingTableData = 0, showPagination = true, showHeader = true, showNoData = true, paginationOptions = { showPageIndex: true, showTotalResult: true }, showFirstButton = true, showLastButton = true, filterPredicate = (data) => true }: TableCompDeclarations) => {

  //#region :: Handlers
  const handleChangePage = (event: any, newPage: any) => {
    changePageApi(newPage);
  };

  const getFieldValue = (field: any) => {
    if (!field) return 'ـــــ';

    if (typeof (field) !== 'string') return field;

    if (!field.includes('^')) return field;

    var fieldParts = field.split('^');

    var result = fieldParts.map(part => part).reduce((a, b) => a + ' ' + ((b) || ''));

    return result;
  };
  //#endregion

  const filteredData = useMemo(() => {
    return dataSource?.filter(filterPredicate) || [];
  }, [filterPredicate])
  return (
    <Box minWidth={'100%'}
      display='flex'
      flexWrap='wrap'
      alignContent='flex-start'
      className='heading'>
      <StyledContainerGrid item xs={12} row='true'>
        <TableContainerStyle>
          <Table aria-label='sticky table' size='small'>
            {showHeader && <TableHead>
              <TableRow>
                {tableColumns && treeTable && <StyledTableRow />}
                {tableColumns !== undefined && tableColumns.map((column: any, index: number) => {
                  if (column != null)
                    return (
                      <StyledTableRow className='print-table'
                        size='small'
                        key={column && column.id}
                        align={column && column.alignHeader !== undefined ? column.alignHeader : 'center'}
                        style={{ textAlign: column.align, width: column.width, ...column.style }}
                        onClick={(e: any) => column && column.handler && column.handler(e)}>
                        {column && column.label} {column && column.icon}
                      </StyledTableRow>
                    )
                  else return <></>
                })}
              </TableRow>
            </TableHead>}
            <TableBody style={{ height: height }}>
              {filteredData.length > 0
                ? filteredData.map((row: any) => {
                  return (
                    <Row
                      key={row.Id}
                      row={row}
                      treeTable={treeTable}
                      showHeader={showHeader}
                      tableColumns={tableColumns}
                      paddingTableData={paddingTableData}
                      getFieldValue={getFieldValue} />
                  );
                })
                : showNoData && <TableRow>
                  <StyledTableData colSpan={tableColumns.length + 1}>
                    No Data
                  </StyledTableData>
                </TableRow>}
            </TableBody>
          </Table>
        </TableContainerStyle>
        {dataSource !== undefined && showPagination && dataSource?.length > 0
          ? paginationGrid && <PaginationGrid>
            {paginationOptions.showTotalResult && <Grid item xs={4}>{'Total Results'} {pagination.totalCount}</Grid>}
            <Grid container display="flex" alignItems={"center"} justifyContent="end" columnGap={1}>
              <PaginationStyle
                page={pagination.pageIndex}
                count={pagination.totalPages}
                onChange={(e: any, page: any) => handleChangePage(e, page)}
                showFirstButton={showFirstButton}
                showLastButton={showLastButton}
                size='small'
                variant='text'
                shape='rounded'
                renderItem={(item: any) => {
                  if (item.type === 'page' && !paginationOptions.showPageIndex) {
                    return <></>
                  }
                  return <PaginationItem {...item} />;
                }}
              />
            </Grid>
          </PaginationGrid>
          : null}
      </StyledContainerGrid>
      {hasModal && hasModal}
    </Box >
  );
};

//#region :: Styled Components
const StyledDivBorder: any = styled.div`
  border-bottom: ${({ showHeader, open }: any) => (showHeader && open) ? 'thin solid #d6d6d6' : 'none'};
  position: relative;
  margin-inline-start:0px;
  
/* &:after {
  padding:0;
  margin:0;
  content: "";
  width:99%;
  height:1.1px;
  background-color:white;
  position: absolute;
  left:0;
  top:-1px;
  } */

  &:before {
  padding:0;
  margin:0;
  content: "";
  width:99%;
  height:1px;
  background-color:white;
  position: absolute;
  left:0;
  bottom:-1px;
  }
`;

const StyledTableRow: any = styled(TableCell)`
    width: ${({ width }: any) => width && width + 'px'};

    &.MuiTableCell-alignCenter{
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding: 2px;
    }
    cursor: pointer;
`;

const StyledTableData: any = styled(TableCell)`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 1px 0px ;
    max-width: 155px;
    width: ${({ width }: any) => width && width + 'px'}; 
`;//padding: 1px 0px !important;

const StyledContainerGrid: any = styled(Grid)`
    width: 100%;
`;


const PaginationGrid: any = styled.div`
    display: flex;
    justify-content: space-between;
    padding-top: 0.8rem;
`;

const PaginationStyle: any = styled(Pagination)`
    display: flex;
    justify-content: center;
`;

const TableContainerStyle: any = styled(TableContainer)`
    overflow: initial;
    overflow-y: hidden !important;
    &::-webkit-scrollbar {
        height: .4rem;
    }
    &::-webkit-scrollbar-track {
        box-shadow: inset 0 0 6px rgb(0 0 0 / 30%);
    }
`;
//#endregion

//#region :: Validation PropTypes
TableComp.propTypes = {
  dataSource: propTypes.any,
  tableColumns: propTypes.array,
  pagination: propTypes.object,
  changePageApi: propTypes.func,
  hasModal: propTypes.object
};
//#endregion

export default TableComp;