import { useEffect, useState, useMemo } from "react";
import Header from "../../component/Header/Header";
import Sidebar from "../../component/navbar/Sidebar";
import axiosInstance from "../access/axiosInstance";
import FooterLogin from "../../component/Footer/FooterLogin";
import { useTable } from "react-table";
import ReactPaginate from "react-paginate";
import moment from "moment";
import { useNavigate } from "react-router-dom";

const GuestList = () => {
  const [allGuestList, setAllGuestList] = useState([]);
  const [showDate, setShowDate] = useState(new Date().toISOString().split("T")[0]);
  const [itemOffset, setItemOffset] = useState(0);
  const [filterType, setFilterType] = useState("all"); // State to store the selected filter
 const navigate = useNavigate()
  const handleDate = (e) => {
    const selectedDate = e.target.value;
    setShowDate(selectedDate);
  };

  useEffect(() => {
    if (!showDate) return;

    const showGuestList = async () => {
      try {
        const result = await axiosInstance.get(
          `/front_desk/check_in_history?qdate=${showDate}`
        );
        setAllGuestList(result.data);
        console.log("API Triggered:", result.data);
      } catch (error) {
        console.error("Error fetching guest list:", error);
      }
    };

    showGuestList();
  }, [showDate]);

 
  const filteredData = useMemo(() => {
    if (filterType === "checkin") {
      return allGuestList.filter((guest) => guest.data_type === "check_in");
    } else if (filterType === "booking") {
      return allGuestList.filter((guest) => guest.data_type === "booking");
    }
    return allGuestList; 
  }, [allGuestList, filterType]);

  const itemsPerPage = 10;
  const endOffset = itemOffset + itemsPerPage;
  console.log(`Loading items from ${itemOffset} to ${endOffset}`);
  const currentItems = filteredData.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(filteredData.length / itemsPerPage);

  const handlePageClick = (event) => {
    const newOffset = (event.selected * itemsPerPage) % filteredData.length;
    setItemOffset(newOffset);
  };

  const columns = useMemo(() => {
    const commonColumns = [
      {
        header: () => <span className="gtSn">S.N</span>,
        id: "index",
        Cell: ({ row }) => <div>{row.index + 1}</div>,
      },
      {
        header: () => (
          <span className="gtRoom-no">
            Room No <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "room_no",
      },
      {
        header: () => (
          <span className="gtName">
            Name <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "guest_name",
      },
      {
        header: () => (
          <span className="gtMnum">
            Mobile No <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "guest_mobile_no",
      },
      {
        header: () => (
          <span className="gtEmail">
            Address <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "guest_address",
      },
    ];
  
    // Always include Check In and Check Out columns
    const dataTypeColumn = [
      {
        header: () => (
          <span className="gtLcheck">
            Check In <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "check_in",
        Cell: ({ value, row }) => {
          if (row.original.data_type === "booking")  return <span className="status__reserved">Booking</span>;
          return moment(value).format("HH:mm:ss");
        },
      },
      {
        header: () => (
          <span className="gtLcheck">
            Check Out <span className="icon-sorting"></span>
          </span>
        ),
        accessor: "check_out",
        Cell: ({ value, row }) => {
          if (row.original.data_type === "booking") return  <span className="status__reserved">Booking</span>;;
          return value ? moment(value).format("HH:mm:ss") : "-";
        },
      },
      {
        header: () => (
          <span className="gtAction">
            Action <span className="icon-sorting"></span>
          </span>
        ),
        id: "action",
        Cell: ({ row }) => {
          const handleIconClick = ()=>{
            const {guest_id , occupancy_id , booking_id} = row.original
            if(occupancy_id)
            {
              window.open(`/guest-details?guestID=${guest_id}&occupancyID=${occupancy_id}`,"_blank")
              console.log(guest_id ,occupancy_id)
            }
            if(booking_id)
            {
              window.open(`/reservation-details?bookingId=${booking_id}`, "_blank")
              console.log(booking_id)
            }
            console.log("Icon Clicked")
          }
          return (
            <ul className="actionlist">
            <li>
              <button className="action-button" onClick={handleIconClick} type="button">
                <span className="icon-view">
                  </span></button>
              </li>
          </ul>
          );
        }
      }
    ];
  
    
    return [...commonColumns, ...dataTypeColumn];
  }, [allGuestList]);

  const tableInstance = useTable({ data: currentItems, columns });
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;

  
  return (
        <section className="workboard">
          <div className="workboard__heading">
            <h1 className="workboard__title">Guest List</h1>
          </div>
          <div className="guestpanel">
            <div className="general--form">
              <div className="guest__collection">
                <div className="form__set">
                  <input
                    value={showDate}
                    type="date"
                    onChange={(e) => {
                      handleDate(e);
                    }}
                  />
                </div>
                <ul className="form__action guestpanel__status-button">
                  <li>
                    <button
                      type="button"
                      className={`button tag-info ${filterType === "checkin" ? "active" : ""}`}
                      onClick={() => setFilterType((prev) => (prev === "checkin" ? "all" : "checkin"))}
                    >
                      Check IN/OUT
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className={`button tag-warning ${filterType === "booking" ? "active" : ""}`}
                      onClick={() => setFilterType((prev) => (prev === "booking" ? "all" : "booking"))}
                    >
                      Reservation
                    </button>
                  </li>
                </ul>
              </div>
              <div className="tbl-twrap">
                <table {...getTableProps()} className="list-table">
                  <thead>
                    {headerGroups.map((headerGroup) => (
                      <tr {...headerGroup.getHeaderGroupProps()}>
                        {headerGroup.headers.map((column) => (
                          <th {...column.getHeaderProps()}>
                            {column.render("header")}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody {...getTableBodyProps()}>
                    {rows.map((row) => {
                      prepareRow(row);
                      const rowClass =
                      row.original.data_type === "booking"
                        ? "status__reserved"
                        : row.original.data_type === "check_in"
                        ? "status__occupied"
                        : "";
                      return (
                        <tr {...row.getRowProps()} className={rowClass}>
                          {row.cells.map((cell) => {
                            return <td {...cell.getCellProps()}>{cell.render("Cell")}</td>;
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="pagination">
            <ReactPaginate
              breakLabel="..."
              nextLabel=">>"
              onPageChange={handlePageClick}
              pageCount={pageCount}
              previousLabel="<<"
              renderOnZeroPageCount={null}
              containerClassName="paging"
              pageLinkClassName="page-item"
              activeClassName="active"
              activeLinkClassName="active-link"
              pageClassName="page-number"
            />
          </div>
        </section>
  );
};

export default GuestList;
