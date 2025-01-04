

import React from "react";
import { useTable, useSortBy, usePagination } from "react-table";

const SaleList = ({ salesData = [], onDelete, onEdit, headerContext = "addSales" }) => {
	const columns = React.useMemo(() => {
		const consumerOrVendorHeader =
			headerContext === "addPurchase" ? "Vendor" : "Consumer";

		return [
			{
				Header: "S.N",
				Cell: ({ row, state }) => row.index + 1 + state.pageIndex * state.pageSize,
				id: "sn",
			},
			{
				Header: "Category",
				accessor: "category_name",
			},
			{
				Header: "Items",
				accessor: "item_name",
			},
			{
				Header: consumerOrVendorHeader,
				accessor: headerContext === "addPurchase" ? "vendor_name" : "consumer_name",
			},
			{
				Header: "QTY",
				accessor: "quantity",
			},
			{
				Header: "Price",
				accessor: headerContext === "addPurchase" ? "purchase_rate" : "sold_rate",
			},
			{
				Header: "Action",
				Cell: ({ row }) => (
					<div className="actionlist">
						<button onClick={() => onEdit(row.original)}>Update</button>
						<button onClick={() => onDelete(row.index)}>Delete</button>
					</div>
				),
			},
		];
	}, [headerContext, onDelete, onEdit]);

	const {
		getTableProps,
		getTableBodyProps,
		headerGroups,
		page,
		prepareRow,
		canPreviousPage,
		canNextPage,
		pageOptions,
		state,
		gotoPage,
		pageCount,
	} = useTable(
		{
			columns,
			data: salesData,
			initialState: { pageIndex: 0, pageSize: 5 },
		},
		useSortBy,
		usePagination
	);

	const { pageIndex } = state;

	return (
		<>
			<div className="tbl-wrap">
				<table {...getTableProps()} id="list-table" className="inventorypanel__table">
					<thead>
						{headerGroups.map((headerGroup) => (
							<tr {...headerGroup.getHeaderGroupProps()} key={headerGroup.id}>
								{headerGroup.headers.map((column) => (
									<th {...column.getHeaderProps(column.getSortByToggleProps())} key={column.id}>
										{column.render("Header")}
										<span>
											{column.isSorted ? (column.isSortedDesc ? " ▼" : " ▲") : ""}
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
								<tr key={row.index} {...row.getRowProps()}>
									{row.cells.map((cell) => (
										<td key={cell.column.id} {...cell.getCellProps()}>
											{cell.render("Cell")}
										</td>
									))}
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
			{/* <div className="pagination">
				<li className="paging">
					<button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
						{"|<"}
					</button>
					<button onClick={() => gotoPage(pageIndex - 1)} disabled={!canPreviousPage}>
						{"<<"}
					</button>
					{pageOptions.map((_, index) => (
						<button
							key={index}
							onClick={() => gotoPage(index)}
							disabled={pageIndex === index}
							style={{ fontWeight: pageIndex === index ? "bold" : "normal" }}
						>
							{index + 1}
						</button>
					))}
					<button onClick={() => gotoPage(pageIndex + 1)} disabled={!canNextPage}>
						{">>"}
					</button>
					<button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
						{">|"}
					</button>
				</li>
			</div> */}
		</>
	);
};

export default SaleList;



