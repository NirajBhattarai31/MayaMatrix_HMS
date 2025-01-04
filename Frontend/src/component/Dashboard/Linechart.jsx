import {
  CartesianGrid,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const Linechart = (props) => {

  const sales_data = props.data || [];
  console.log(sales_data)
  const getLast7Days = () => {
    const daysOfWeek = [
      "Sun",
      "Mon",
      "Tue",
      "Wed",
      "Thu",
      "Fri",
      "Sat",
    ];
    const today = new Date();
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      last7Days.push(daysOfWeek[date.getDay()]);
    }
    return last7Days;
  };
  const last7Days = getLast7Days();
  // console.log(last7Days);
  // console.log("sales Data", sales_data);
  //     const labeledData =sales_data.map((entry, index)=>({
  // day:last7Days[index],
  // checkIn:entry.checkin,
  // checkout:entry.checkout
  //     }))
  const labeledData =
    sales_data.length === 7
      ? sales_data.map((entry, index) => ({
          day: last7Days[index],
          checkIn: entry.check_in,
          checkOut: entry.check_out,
        }))
      : [];

  // console.log("label Data", labeledData);
  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={labeledData}>

          <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Legend />

            <Line
                           dataKey="checkIn"
              stroke="#2baa3d"
              name="Total Checkin"
            />
            <Line
                  dataKey="checkOut"
              stroke="#fa0000"
              name="Total Checkout"
            />
         
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Linechart;
