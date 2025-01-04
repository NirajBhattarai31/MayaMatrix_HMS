import axios from "axios";
import React, { useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAsyncDebounce, useGlobalFilter, usePagination, useSortBy, useTable } from "react-table";
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import PathName from "./PathName";
import { BiDownArrowAlt, BiUpArrowAlt } from "react-icons/bi";
import axiosInstance from "../access/axiosInstance";
import toTitleCase from "../../utils/stringfunction";


const InventoryStocks = () => {

	const navigate = useNavigate();
	const [data, setData] = useState([]);

	const columns = useMemo(
		() => [
			{
				Header: "S.N",
				id: "sn",
				Cell: ({ row }) => row.index + 1,
			},
			{
				Header: "Category",
				accessor: "item_category",
				Cell: ({ value }) => toTitleCase(value),
			},
			{
				Header: "Items",
				accessor: "item_name",
				Cell: ({ value }) => toTitleCase(value),
			},
			{
				Header: "Quantity",
				accessor: "quantity",
			},

			{
				Header: "Minimum Quantity",
				accessor: "required_quantity",
			},
			{
				Header: "Order Status",
				accessor: "-",
			},
		],
		[]
	);

	useEffect(() => {
		const getRoomCategoryList = async () => {
			try {
				const response = await axiosInstance.get(
					"/inventory/inventory_stock"
				);
				console.log(response.data)
				setData(response.data);
			} catch (error) {
				console.error("Error fetching data:", error);
			}
		};
		getRoomCategoryList();
	}, []);
	const GlobalFilter = ({ filter, setFilter }) => {
		const [value, setValue] = useState(filter);
		const onChange = useAsyncDebounce((value) => {
			setFilter(value || undefined);
		}, 1000);
		return (

			<form class="general--form invsearch__form">
				<div class="form__set">
					<input
						type="text"
						placeholder="Search Stocks..."
						value={value || ""}
						onChange={(e) => {
							setValue(e.target.value);
							onChange(e.target.value);
						}}
					/>
				</div>
				<button type="submit"><span class="icon-search"></span></button>
			</form>


		);
	};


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
		setGlobalFilter,
	} = useTable(
		{
			columns,
			data,
			initialState: { pageIndex: 0, pageSize: 50 },
		},
		useGlobalFilter,
		useSortBy,
		usePagination
	);

	const { globalFilter, pageIndex } = state;

	return (

				<section className="workboard">
					<PathName>
						<GlobalFilter filter={globalFilter} setFilter={setGlobalFilter} />

						{data.length > 0 ?
							<>

								<div className="tbl-wrap">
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
							</> :
							<div style={{ textAlign: "center" }}>
								<p>No Data available</p>
							</div>}
					</PathName>


					<footer className="site__tfooter">
						<span className="copy">
							&copy; All Rights Reserved. Powered By:&nbsp;
							<NavLink
								to="https://laxmisoft.com.np"
								target="_blank"
								title="Laxmi Soft Pvt. Ltd."
							>
								<img
									src="images/logo.svg"
									width="30"
									alt="Laxmi Soft Pvt. Ltd."
								/>
							</NavLink>
						</span>
					</footer>
				</section>

		

	);
};

export default InventoryStocks;
