import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { useTable } from "react-table";
import axiosInstance from "../../pages/access/axiosInstance";
import toTitleCase from "../../utils/stringfunction";

const Inventorytable = () => {
  const [inventoryList, setInventoryList] = useState([]);
  useEffect(() => {
    const showInventoryList = async () => {
      try {
        const result = await axiosInstance.get('/dashboard')
        console.log(result.data.inventory_stock_status);
        setInventoryList(result.data.inventory_stock_status);
      } catch (error) {
        console.log(error);
      }
    };
    showInventoryList();
  }, []);

  const columns = useMemo(
    () => [
      {
        header: "SN",
        id: "index",
        Cell: ({ row }) => {
          return <div>{row.index + 1}</div>;
        },
      },
      {
        header: "Category",
        accessor: "category",
				Cell: ({ value }) => toTitleCase(value),
        
      },
      {
        header: "Items",
        accessor: "items",
				Cell: ({ value }) => toTitleCase(value),

      },
      {
        header: "Quantity",
        accessor: "quantity",
      },
      {
        header: "Min_qty",
        accessor: "min_qty",
      },
      {
        header: "Order Status",
        accessor: "order_status",
				Cell: ({ value }) => toTitleCase(value),

      },
    ],
    []
  );
  const tableInstance = useTable({ data:inventoryList, columns });
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = tableInstance;
  return (
 
    <table {...getTableProps()} className="list-table">
      <thead>
        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}>
            {headerGroup.headers.map((column) => (
              <th {...column.getHeaderProps()}>{column.render('header')}</th>
            ))}
          </tr>
        ))}
      </thead> 
      <tbody {...getTableBodyProps()}>
        {rows.map((row) => {
          prepareRow(row);
          return (
            <tr {...row.getRowProps()}>
              {row.cells.map((cell) => {
                return <td {...cell.getCellProps()}>{cell.render("Cell")}</td>;
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default Inventorytable;

