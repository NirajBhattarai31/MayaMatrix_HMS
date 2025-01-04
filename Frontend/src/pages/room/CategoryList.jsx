import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePagination, useTable } from 'react-table';

const CategoryList = () => {
	let navigate = useNavigate()
	const columns = useMemo(
		() => [
			{
				Header: 'S.N',
				accessor: (_, rowIndex) => rowIndex + 1 + pageIndex * pageSize,
				id: 'sn',
			},
			{
				Header: 'Room Category',
				accessor: 'name',
			},
			{
				Header: 'Price',
				accessor: 'price',
			},
			{
				Header: 'Description',
				accessor: 'description',
			},
			{
				Header: 'Action',
				cell: ({ row }) => (
					<div>
						<button onClick={() => {
							navigate(`/update`)
						}}>View</button>
						<button onClick={() => {
							navigate("/delete")
						}}>Delete</button>
					</div>
				)
			},
		],
		[]
	);

	const [data, setData] = useState([]);

	useEffect(() => {
		const getRoomCategoryList = async () => {
			try {
				const response = await axios.get("http://192.168.18.4:8000/api/get_category_list");
				setData(response.data);
			} catch (error) {
				console.error(error);
			}
		};
		getRoomCategoryList();
	}, []);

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
		previousPage,
		nextPage,
		gotoPage,
		pageCount
	} = useTable(
		{
			columns,
			data,
			initialState: { pageIndex: 0, pageSize: 9 },
		},
		usePagination
	);
	const { pageIndex, pageSize } = state;

	return (
		<>
			<div className="col xs-12 sm-8">
				<div className="tbl-wrap">
					<table {...getTableProps()} id="ctg__table">
						<thead>
							{headerGroups.map((headerGroup) => (
								<tr {...headerGroup.getHeaderGroupProps()}>
									{headerGroup.headers.map((column) => (
										<th {...column.getHeaderProps()}>{column.render("Header")}</th>
									))}
								</tr>
							))}
						</thead>
						<tbody {...getTableBodyProps()}>
							{page.map((row, rowIndex) => {
								prepareRow(row);
								return (
									<tr {...row.getRowProps()}>
										{row.cells.map((cell) => (
											<td {...cell.getCellProps()}>{cell.render("Cell")}</td>
										))}
									</tr>
								);
							})}

						</tbody>
					</table>
				</div>
				<div className="pagination">
					<button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
						{'|<'}
					</button>
					<button onClick={() => previousPage()} disabled={!canPreviousPage}>
						{"<<"}
					</button>

					{pageOptions.map((_, index) => (
						<button
							key={index}
							onClick={() => gotoPage(index)}
							disabled={pageIndex === index}
							style={{ fontWeight: pageIndex === index ? 'bold' : 'normal' }}
						>
							{index + 1}
						</button>
					))}
					<button onClick={() => nextPage()} disabled={!canNextPage}>
						{">>"}
					</button>
					<button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
						{'>|'}
					</button>
				</div>
			</div>
		</>
	);
};

export default CategoryList;
