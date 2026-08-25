import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { GetFleetVehicleDetails, GetFleetVehicleListing } from '../utils/api/fleets';
import { GetFleetVehicleListingParams } from '../utils/types/api.types';

export const useGetFleetVehicles = (data: GetFleetVehicleListingParams) =>
  useQuery(['fleetRequestVehicleList', data], () => GetFleetVehicleListing(data));

export const useGetFleetVehicleDetails = (data: GetFleetVehicleListingParams) =>
  useQuery(['fleetRequestVehicleDetails'], () => GetFleetVehicleDetails(data));

export const usePagination = ({
  initialPage,
  perPageItem,
  sortField,
  order,
}: {
  initialPage?: number;
  perPageItem?: number;
  sortField: string | null;
  order: 'asc' | 'desc';
}) => {
  const [pageMeta, setPageMeta] = useState<{
    currentPage: number;
    rowsPerPage: number;
    sortField: string | null;
    order: 'asc' | 'desc';
  }>({
    currentPage: initialPage ?? 1,
    rowsPerPage: perPageItem ?? 50,
    sortField: sortField,
    order,
  });

  const handleChangeRowsPerPage = (val: number) => {
    if (val !== pageMeta.rowsPerPage) {
      setPageMeta((prevVal) => ({
        ...prevVal,
        rowsPerPage: val,
        currentPage: 1,
      }));
    }
  };

  const handlePageChange = (val: number, trpcClient: any) => {
    if (val !== pageMeta.currentPage) {
      setPageMeta((prevVal) => ({
        ...prevVal,
        currentPage: val,
      }));

      val > pageMeta.currentPage ? trpcClient.fetchNextPage() : trpcClient.fetchPreviousPage();
    }
  };

  const handlePageChangeForUseQuery = (val: any) => {
    if (val !== pageMeta.currentPage) {
      setPageMeta((prevVal) => ({
        ...prevVal,
        currentPage: val,
      }));
    }
  };

  const handleSortOrder = (column: string, order: 'asc' | 'desc') => {
    setPageMeta((prevVal) => ({ ...prevVal, sortField: column, order }));
  };

  return {
    handleChangeRowsPerPage,
    handlePageChange,
    handlePageChangeForUseQuery,
    handleSortOrder,
    currentPage: pageMeta.currentPage,
    rowsPerPage: pageMeta.rowsPerPage,
    sortField: pageMeta.sortField,
    order: pageMeta.order,
  };
};
