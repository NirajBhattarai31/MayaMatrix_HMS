import axios from "axios";
import React, { forwardRef, useEffect, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAsyncDebounce, useGlobalFilter, usePagination, useSortBy, useTable } from "react-table";
import FooterLogin from "../../component/Footer/FooterLogin";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import PathName from "./PathName";
import { BiDownArrowAlt, BiUpArrowAlt } from "react-icons/bi";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import moment from "moment";

import "react-datepicker/dist/react-datepicker.css";
import { BsDisplay } from "react-icons/bs";
import axiosInstance from "../access/axiosInstance";
import toTitleCase from "../../utils/stringfunction";
const InventoryReports = () => {
	const [data, setData] = useState([]);
	const [initialInventoryReport, setInitialInventoryReport] = useState([])

	const [filterData, setFilterData] = useState([])

	const [transactionType] = useState('')

	const [dataToBeRendered, setDataToBeRendered] = useState([initialInventoryReport])

	const [toggleStockIN, setToggleStockIN] = useState(false)
	const [toggleStockOut, setToggleStockOut] = useState(false)


	const [startDate, setStartDate] = useState(null);
	const [endDate, setEndDate] = useState(null);

	const inventoryRepDataMapped = []

	const CalendarIconInput = forwardRef(
		({ onClick, className }, ref) => (
			<button type="button" className={className} onClick={onClick} ref={ref}>

			</button>
		),
	);








	const columns = useMemo(
		() => [
			{
				Header: "S.N",
				id: "sn",
				Cell: ({ row }) => row.index + 1,
			},
			{
				Header: "Date/Time",
				accessor: "dateTime"
			},
			{
				Header: "Items",
				accessor: "itemName",
				Cell: ({ value }) => toTitleCase(value),

			},
			{
				Header: "Vendor/Consumer",
				accessor: "vendorConsumer",
				Cell: ({ value }) => toTitleCase(value),

			},
			{
				Header: "Quantity",
				accessor: "quantity",
			},
			{
				Header: "Price",
				accessor: "price",
			},
			{
				Header: "Added By",
				accessor: "addedBy"
			},
			{
				Header: "Status",
				accessor: "status"
			}
		],
		[]
	);

	useEffect(() => {
		if (!toggleStockIN && !toggleStockOut) {

			setDataToBeRendered(initialInventoryReport)
			return

		}
		setDataToBeRendered(filterData)


	}, [filterData])

	const handleFilterData = (value) => {
		console.log(value)
		console.log(toggleStockIN, toggleStockOut)

		if (value === 'In') {

			setToggleStockIN(prev => !prev)
			setToggleStockOut(false)
			setFilterData(initialInventoryReport.filter((item) => item.status === 'In'))
			return

		}
		if (value === 'Out') {
			setToggleStockOut(prev => !prev)
			setToggleStockIN(false)
			setFilterData(initialInventoryReport.filter((item) => item.status === 'Out'))
			return
		}
	}



	useEffect(() => {
		const getInventoryReports = async () => {
			let response = ''
			console.log('api block run')
			try {
				{
					(startDate && endDate) ?
						response = await axiosInstance.get(`/inventory/inventory_report?start_date=${format(startDate, 'yyyy-MM-dd')}&end_date=${format(endDate, 'yyyy-MM-dd')}`) :
						response = await axiosInstance.get("/inventory/inventory_report")
					console.log('hello')
				}
				setData(response.data)

				response.data.map((item) => {
					inventoryRepDataMapped.push({
						dateTime: moment(item.created_at).format("YYYY-MM-DD hh-mm"),
						itemName: item.item_name,
						vendorConsumer: item.consumer_name || item.vendor_name,
						quantity: item.quantity,
						price: item.sold_rate || item.purchase_rate,
						addedBy: item.added_by,
						status: item.transaction_type === 'purchase' ? 'In' : 'Out',
					})
				}

				)
				setInitialInventoryReport(inventoryRepDataMapped)
				setDataToBeRendered(inventoryRepDataMapped)

			}
			catch (error) {
				console.error("Error fetching data:", error);
			}
		};
		getInventoryReports();
	}, [endDate]);


	const GlobalFilter = ({ filter, setFilter }) => {
		const [value, setValue] = useState(filter);
		const onChange = useAsyncDebounce((value) => {
			setFilter(value || undefined);
		}, 1000);


		return (



			<>
				<div class="form__set">
					<input
						type="text"
						placeholder="Search Reports..."
						value={value || ""}
						onChange={(e) => {
							setValue(e.target.value);
							onChange(e.target.value);
						}}
					/>
				</div>
				<button type="submit"><span class="icon-search"></span></button>
			</>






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
			data: dataToBeRendered,
			initialState: { pageSize: 10, pageIndex: 0 },
		},
		useGlobalFilter,
		useSortBy,
		usePagination
	);

	const { globalFilter, pageIndex } = state;



	// for date picker




	const handleDateChange = (e) => {
		console.log(e)
		if (startDate && endDate) {
			setEndDate(null)
			setStartDate(e)
		}

		if (!startDate && !endDate) {
			setStartDate(prev => prev = e)
			console.log('first')
			console.log(e)
		}
		else if (startDate && !endDate) {
			setEndDate(e)

		}

	}

	// const handleClickOutside = () =>{
	// 	setShowDatePicker(false)
	// }

	// useEffect(() => {
	// 	document.addEventListener("mousedown", handleClickOutside);
	// 	return () => {
	// 	  document.removeEventListener("mousedown", handleClickOutside); // Cleanup the event listener
	// 	};
	//   }, []);








	return (
		<div id="wrapper">
					<section className="workboard">
					<PathName >


						<form class="general--form invsearch__form">
							<GlobalFilter filter={globalFilter} setFilter={setGlobalFilter} />



							{



								<DatePicker
									shouldCloseOnSelect={true}
									startDate={startDate}
									endDate={endDate}
									className="icon-date"
									onSelect={(d) => handleDateChange(d)}
									customInput={<CalendarIconInput className="example-custom-input" />}
									selectsRange />

							}



						</form>



						<ul class="form__action inventorypanel__status-button">
							<li><button onClick={() => handleFilterData('In')} class={`button tag-success ${toggleStockIN ? `active` : ``}`}>Stock IN</button></li>
							<li><button onClick={() => handleFilterData('Out')} class={`button tag-danger ${toggleStockOut ? `active ` : ``}`}>Stock OUT</button></li>
						</ul>


						{data.length > 0 ?
							<>


								<div className="tbl-twrap">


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
										<tbody  {...getTableBodyProps()}>
											{page.map((row) => {
												console.log(row)
												prepareRow(row);
												return (
													<tr className={`inventorypanel__status--${row.values.status === 'In' ? 'in' : 'out'}`} {...row.getRowProps()} key={row.id}>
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
							</> : <div style={{ textAlign: "center" }}>
								<p>No Data available</p>
							</div>

						}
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
			
		</div>
	);
};

export default InventoryReports;
