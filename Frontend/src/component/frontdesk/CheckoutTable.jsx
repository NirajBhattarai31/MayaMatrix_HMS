import { useEffect, useMemo, useState } from "react";
import axiosInstance from "../../pages/access/axiosInstance";
import { useTable } from "react-table";

const CheckoutTable = ({ occupancy_id , onLateCheckoutChange}) => {
  const [checkOutList, showCheckOutList] = useState([]);
  const [advance , setAdvance]= useState()
  const [isLateCheckOut, setIsLateCheckOut] = useState(false);
  const [delayDiscount, setDelayDiscount]= useState(0)


  
  useEffect(() => {
    
    const showCheckoutList = async () => {
      try {
        const result = await axiosInstance.get(`/front_desk/check_out?occupancy_id=${occupancy_id}`);
        showCheckOutList(result.data.check_out_table);  
        setAdvance(result.data.advance)
        console.log(result.data)
    
     

      } catch (error) {
        console.log(error); 
      }
    };

    if (occupancy_id) {
      showCheckoutList(); 
    }
  }, [occupancy_id]);
  const discount = 0;
  const updateCheckOutList = checkOutList.map((item) => ({
    ...item,
    total: item.quantity * item.rate,
  }));
  console.log(updateCheckOutList)

  const subTotal = updateCheckOutList.reduce((sum, item) => sum + item.total, 0);
  const roomData = checkOutList.find(item => item.particular === 'Room Stay');
  console.log(roomData)
  const handleLateCheckoutToggle =(checked)=>{

 

  if(checked){
    if(roomData.quantity!==1)
    setDelayDiscount(roomData.rate)
     setIsLateCheckOut(true)
     onLateCheckoutChange(checked); 
  
  }
  else
  {
    setDelayDiscount(0)
  }
 
  
  }

  

// setLateCheckout(roomData.rate)
  
  

  // const delayDiscount = 0;

  const grandTotal = subTotal - discount - advance -delayDiscount;

  const columns = useMemo(() => [
    {
      Header:  <>S.N <span className="coSn"></span></>, 
      id: "index",
      Cell: ({ row }) => {
        if (!row.original.particular) {
          return null; 
        }
        return <div>{row.index + 1}</div>;
      },
      HeaderProps: {
        className: "checkoutSn",
      },
    },
    {
      Header: (
        <>Particulars <span className="icon-sorting"></span></>
      ), 
      accessor: "particular",
      HeaderProps: {
        className: "coParticulars",
      },
    },
    {
      Header: (
        <>Quantity <span className="icon-sorting"></span></>
      ), 
      accessor: "quantity",
      HeaderProps: {
        className: "coQty",
      },
    },
    {
      Header: (
        <>Rate <span className="icon-sorting"></span></>
      ), 
      accessor: "rate",
      HeaderProps: {
        className: "coRate",
      },
    },
    {
      Header: (
        <>Total <span className="icon-sorting"></span></>
      ), 
      accessor: "total",
      HeaderProps: {
        className: "coTotal",
      },
    },
  ], []);

 
  const footerRows = [
    { rate: "Sub Total", total: subTotal, className: "table-total" },
    { rate: "Advance", total: advance, className: "table-total" },
    { rate: "Discount", total: discount, className: "table-total" },
    { 
      rate: (
        <>
       
          <label htmlFor="lateCheckout">Late Checkout</label>
          <input 
            type="checkbox" 
            id="lateCheckout" 
            onChange={(e) =>{handleLateCheckoutToggle(e.target.checked)}} 
          /> 
        </>
      ),
      
      total: delayDiscount, 
      className: "table-total" 
    },
    { rate: "Grand Total", total: grandTotal, className: "table-total" },
  ];

  const tableInstance = useTable({ data: [...updateCheckOutList, ...footerRows], columns });

  if (!checkOutList || checkOutList.length === 0) {
    return <div>Loading...</div>;
  }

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
              <th {...column.getHeaderProps()}>{column.render("Header")}</th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody {...getTableBodyProps()}>
        {rows.map((row) => {
          prepareRow(row);
          const rowClassName = row.original.className || ""
          return (
            <tr {...row.getRowProps()} className={rowClassName}>
              {row.cells.map((cell, index) => {
               
                // if (cell.column.id !== "index") {
                  return <td {...cell.getCellProps()}>{cell.render("Cell")}</td>;
                // }
                return null;
              })}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default CheckoutTable;


