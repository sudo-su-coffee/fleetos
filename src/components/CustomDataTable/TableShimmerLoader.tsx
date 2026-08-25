import React, { memo } from 'react';
import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  SkeletonProps,
} from '@mui/material';
import { styled } from '@mui/material/styles';

interface TableShimmerLoaderProps {
  rows?: number;
  columns?: number;
  columnWidths?: (number | string)[];
  headerHeight?: number;
  rowHeight?: number;
  elevation?: number;
  skeletonProps?: SkeletonProps;
  className?: string;
  'data-testid'?: string;
}

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(2),
  borderBottom: 'none',
}));

const TableShimmerLoader: React.FC<TableShimmerLoaderProps> = ({
  rows = 10,
  columns = 5,
  columnWidths = [],
  headerHeight = 34,
  rowHeight = 30,
  elevation = 0,
  skeletonProps,
  className,
  'data-testid': testId,
}) => {
  const getColumnWidth = (index: number) => {
    if (columnWidths && columnWidths[index]) {
      return typeof columnWidths[index] === 'number'
        ? `${columnWidths[index]}px`
        : columnWidths[index];
    }
    return 'auto';
  };

  return (
    <TableContainer
      component={Paper}
      elevation={elevation}
      className={className}
      data-testid={testId}
    >
      <Table>
        <TableHead>
          <TableRow>
            {Array(columns).fill(0).map((_, index) => (
              <StyledTableCell
                key={`header-${index}`}
                style={{ width: getColumnWidth(index) }}
              >
                <Skeleton
                  animation="wave"
                  height={headerHeight}
                  {...skeletonProps}
                />
              </StyledTableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {Array(rows).fill(0).map((_, rowIndex) => (
            <TableRow key={`row-${rowIndex}`}>
              {Array(columns).fill(0).map((_, colIndex) => (
                <StyledTableCell
                  key={`cell-${rowIndex}-${colIndex}`}
                  style={{ width: getColumnWidth(colIndex) }}
                >
                  <Skeleton
                    animation="wave"
                    height={rowHeight}
                    {...skeletonProps}
                  />
                </StyledTableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default memo(TableShimmerLoader); 