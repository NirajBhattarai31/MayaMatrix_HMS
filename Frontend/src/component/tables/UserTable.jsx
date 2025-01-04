import React, { useMemo } from 'react'
import { usePagination, useSortBy, useTable } from 'react-table';
import { BiDownArrowAlt, BiUpArrowAlt } from 'react-icons/bi';
import toTitleCase from '../../utils/stringfunction';
import axiosInstance from '../../pages/access/axiosInstance';
import { toast } from 'react-toastify';

const UserTable = ({ handleFormFiller, findMeData }) => {
    const fillUpData = async (id) => {
        let apiUrl = `/front_desk/guestDetails?guest_id=${id}`; //${import.meta.env.GET_GUEST} to get api fron .env
        try {
            const response = await axiosInstance.get(apiUrl);
                handleFormFiller(response.data)
        } catch (err) {
            toast.error('Unexpected Error Occured.')
        } 
    };

    

    const columns = useMemo(
        () => [
            {
                Header: "S.N",
                id: "sn",
                Cell: ({ row }) => row.index + 1,
            },
            {
                Header: "Guest Name",
                Cell: ({ row }) => `${toTitleCase(row.original.fname)} ${toTitleCase(row.original.mname)} ${toTitleCase(row.original.lname)}`,
            },
            {
                Header: "Mobile No",
                accessor: "phone_num",
                Cell: ({ value }) => toTitleCase(value),
            },
            {
                Header: "Address",
                accessor: "address",
                Cell: ({ value }) => toTitleCase(value),
            },

            {
                Header: "View",
                Cell: ({ row }) => <ul className="actionlist">
                    <li ><button onClick={() => { fillUpData(row.original.id) }} className="action-button" type="button"><span className="icon-view"></span></button></li>
                </ul>,


            },

        ],
        []
    );


    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page,
        prepareRow,
        canPreviousPage,
        canNextPage,
        state,
        previousPage,
        nextPage,
        gotoPage,
        pageCount,
    } = useTable(
        {
            columns,
            data: findMeData,
            initialState: { pageIndex: 0, pageSize: 5 },
        },
        useSortBy,
        usePagination
    );

    const { pageIndex } = state;



    return (

        <>
            <div class="ttbl-twrap workpanel__reserveroom-tbl">
                <table {...getTableProps()} className="list-table">
                    <thead>
                        {headerGroups.map((headerGroup) => (
                            <tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
                                {headerGroup.headers.map((column) => (
                                    <th {...column.getHeaderProps(column.getSortByToggleProps())} key={column.id}>
                                        {column.render("Header")}
                                        <span>
                                            {column.isSorted ? (
                                                column.isSortedDesc ? <BiDownArrowAlt /> : <BiUpArrowAlt />
                                            ) : ""}
                                        </span>
                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody {...getTableBodyProps()}>
                        {page.map((row) => {
                            prepareRow(row);
                            return (
                                <tr {...row.getRowProps()} key={row.id}>
                                    {row.cells.map((cell) => (
                                        <td {...cell.getCellProps()} key={cell.column.id}>
                                            {cell.render("Cell")}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })}
                    </tbody>
                </table>


                <div className="pagination">
                    <ul className="paging">
                        {/* First Page Button */}
                        <li>
                            <a
                                onClick={() => gotoPage(0)}
                                disabled={!canPreviousPage}
                                style={{ cursor: "pointer" }}
                            >
                                {"|<"}
                            </a>
                        </li>

                        {/* Previous Page Button */}
                        <li>
                            <a
                                onClick={() => previousPage()}
                                disabled={!canPreviousPage}
                                style={{ cursor: "pointer" }}
                            >
                                {"<<"}
                            </a>
                        </li>

                        {/* Current Page */}
                        <li>
                            <a
                                onClick={() => gotoPage(pageIndex)}
                                style={{
                                    cursor: "pointer",
                                    fontWeight: "bold",
                                }}
                            >
                                {pageIndex + 1}
                            </a>
                        </li>

                        {/* Next Page */}
                        {pageIndex + 1 < pageCount - 1 && (
                            <li>
                                <a
                                    onClick={() => gotoPage(pageIndex + 1)}
                                    style={{
                                        cursor: "pointer",
                                        fontWeight: "normal",
                                    }}
                                >
                                    {pageIndex + 2}
                                </a>
                            </li>
                        )}

                        {/* Ellipsis */}
                        {pageIndex + 2 < pageCount - 1 && <li>...</li>}

                        {/* Last Page */}
                        {pageIndex < pageCount - 1 && (
                            <li>
                                <a
                                    onClick={() => gotoPage(pageCount - 1)}
                                    style={{
                                        cursor: "pointer",
                                        fontWeight: pageIndex === pageCount - 1 ? "bold" : "normal",
                                    }}
                                >
                                    {pageCount}
                                </a>
                            </li>
                        )}

                        {/* Next Page Button */}
                        <li>
                            <a
                                onClick={() => nextPage()}
                                disabled={!canNextPage}
                                style={{ cursor: "pointer" }}
                            >
                                {">>"}
                            </a>
                        </li>

                        {/* Last Page Button */}
                        <li>
                            <a
                                onClick={() => gotoPage(pageCount - 1)}
                                disabled={!canNextPage}
                                style={{ cursor: "pointer" }}
                            >
                                {">|"}
                            </a>
                        </li>
                    </ul>
                </div>



            </div>
        </>

    )
}

export default UserTable