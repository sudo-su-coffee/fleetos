import DataTable, {
    PaginationComponentProps,
    TableColumn,
    TableProps,
    TableStyles,
  } from "react-data-table-component";
  import {
    RiArrowLeftSLine,
    RiArrowRightSLine,
    RiSkipBackLine,
    RiSkipForwardLine,
  } from "react-icons/ri";
  import "./NewCustomDataTable.scss";
  import { useState, useEffect } from "react";
  import CustomLoader from "../../../../components/CustomLoader";
  import CustomDropDown from "../../../../components/CustomDropDown/CustomDropDown";
  
  const commonHeaderProps = {
    wrap: true,
  };
  
  type Props<T> = TableProps<T> & {
    customClass?: string;
    columns: TableColumn<T>[];
    data: T[];
    currentPage?: number;
    paginationServer?: boolean;
    export?: boolean;
    striped?: boolean;
    ref?: string;
    customStyles?: TableStyles;
  };
  
  function NewCustomDataTable<T extends object>(props: Props<T>) {
    const {
      columns,
      data,
      currentPage,
      paginationServer,
      customClass,
      striped,
      customStyles,
      ...otherProps
    } = props;
    const [filteredData, setFilteredData] = useState(data);
    const [rerender, setRerender] = useState(false);
    useEffect(() => {
      setFilteredData(data);
    }, [data]);
  
    return (
      <div className="new-table-parent">
        <DataTable
        className={`dataTableParent11 ${customClass}`}
        columns={columns.map((eachHeader) => ({
          ...commonHeaderProps,
          ...eachHeader,
        }))}
        data={filteredData} // Use filteredData instead of data
        responsive={true}
        striped={striped}
        highlightOnHover={true}
        pointerOnHover={false}
        fixedHeader={true}
        pagination={true}
        paginationServer={paginationServer ?? true}
        progressComponent={<CustomLoader />}
        paginationComponentOptions={{
          rowsPerPageText: "Items per page",
        }}
        paginationIconPrevious={<RiArrowLeftSLine style={{ width: 16, height: 16 }} />}
        paginationIconNext={<RiArrowRightSLine style={{ width: 16, height: 16 }} />}
        paginationIconFirstPage={<RiSkipBackLine style={{ width: 16, height: 16 }} />}
        paginationIconLastPage={<RiSkipForwardLine style={{ width: 16, height: 16 }} />}
        paginationRowsPerPageOptions={[10, 20, 30, 50, 100]}
        paginationDefaultPage={currentPage}
        onSelectedRowsChange={() => setRerender((value) => !value)}
        customStyles={customStyles} 
        {...otherProps}
      />
      </div>
    );
  }
  
  export default NewCustomDataTable;
  
  const PaginationComponent = (props: PaginationComponentProps) => {
    let maxPage = Math.ceil(props.rowCount / props.rowsPerPage);
    return (
      <nav className="rdt_Pagination paginationComponent">
        <span className="font-reg-400-12-15 color-828282 itemsPerPage">
          Items per page
        </span>
        <CustomDropDown
          valueContainerStyle={{ backgroundColor: "white" }}
          indicatorsContainerStyle={{
            backgroundColor: "white",
            div: {
              backgroundColor: "white",
              // padding: 8,
              svg: {
                width: 16,
                height: 16,
                color: "#8F8F8F",
              },
            },
          }}
          options={[
            { label: "10", value: 10 },
            { label: "20", value: 20 },
            { label: "30", value: 30 },
            { label: "50", value: 50 },
            { label: "100", value: 100 },
          ]}
          onChange={(option: any) => {
            option && props.onChangeRowsPerPage(option.value, props.currentPage);
          }}
          defaultValue={{
            label: "10",
            value: 10,
          }}
          menuPlacement="top"
        />
        <span className="font-reg-400-12-15 color-828282 totalItems">{`${
          props.currentPage * props.rowsPerPage - props.rowsPerPage + 1
        }-${
          props.rowsPerPage * props.currentPage > props.rowCount
            ? props.rowCount
            : props.rowsPerPage * props.currentPage
        } of ${props.rowCount}`}</span>
        <div className="pageNav">
          <RiSkipBackLine
            aria-disabled={props.currentPage === 1}
            onClick={() =>
              props.currentPage > 1 && props.onChangePage(1, props.rowCount)
            }
            id="pagination-first-page"
          />
          <RiArrowLeftSLine
            aria-disabled={props.currentPage === 1}
            onClick={() =>
              setTimeout(() => {
                props.currentPage !== 1 &&
                  props.onChangePage(props.currentPage - 1, props.rowCount);
              }, 1) // time delay 1ms
            }
            id="pagination-previous-page"
            style={{
              width: 16,
              height: 16,
            }}
          />
          <RiArrowRightSLine
            aria-disabled={props.currentPage >= maxPage}
            onClick={() =>
              setTimeout(() => {
                props.currentPage < maxPage &&
                  props.onChangePage(props.currentPage + 1, props.rowCount);
              }, 1)
            }
            id="pagination-next-page"
            style={{
              width: 16,
              height: 16,
            }}
          />
          <RiSkipForwardLine
            aria-disabled={props.currentPage >= maxPage}
            onClick={() =>
              props.currentPage < maxPage &&
              props.onChangePage(maxPage, props.rowCount)
            }
            id="pagination-last-page"
            style={{
              width: 16,
              height: 16,
            }}
          />
        </div>
      </nav>
    );
  };
  