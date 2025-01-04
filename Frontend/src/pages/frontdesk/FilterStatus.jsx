import React from 'react'
import axiosInstance from '../access/axiosInstance';


const FilterStatus = () => {
	const [filteredData, setFilteredData] = useState([]);
	const [selectedRoomStatus, setSelectedRoomStatus] = useState('');
	const [selectedRoom, setSelectedRoom] = useState("");
	const getData = async (date) => {
		try {
			const result = await axiosInstance.get(`/front_desk/status?qdate=${date}`);
			console.log(result.data);
			setFilteredData(result.data)
		} catch (error) {
			console.error('Error fetching data:', error);
		}
	};
	useEffect(() => {
		getData(selectedDate);
	}, [selectedDate]);
	return (
		<>

		</>
	)
}

export default FilterStatus