
import { useEffect, useState } from "react";
import axiosInstance, { getSaleConsumerRoomNum } from "../../pages/access/axiosInstance";
import { useFormikContext } from "formik";
import Select from "react-dropdown-select";
const GetConsumer = ({ refreshConsumer, selectedConsumer }) => {
	const { setFieldValue, errors, touched, values } = useFormikContext();
	const [consumer, setConsumer] = useState([]);
	const [consumerDropActive, setConsumerDropActive] = useState(false);

	useEffect(() => {
		const fetchConsumers = async () => {
			try {
				const response = await axiosInstance.get(getSaleConsumerRoomNum);
				const consumerList = response.data.map((item) => ({
					value: item.occupancy_id,
					label: String(item.room_number),
				}));
				setConsumer(consumerList);
			} catch (error) {
				console.error("Error fetching consumers:", error);
			}
		};
		fetchConsumers();
	}, [refreshConsumer]);

	useEffect(() => {
		if (selectedConsumer) {
			setFieldValue("occupancy_id", selectedConsumer.value);
		}
	}, [selectedConsumer, setFieldValue]);
	const handleConsumerSearch = (selectedOption) => {
		if (selectedOption.length > 0) {
			const selectedConsumer = selectedOption[0];
			setFieldValue("consumer_name", selectedConsumer.label);
			setFieldValue("occupancy_id", selectedConsumer.value);
		} else {
			setFieldValue("consumer_name", "");
			setFieldValue("occupancy_id", "");
		}
	};
	const handleOpen = () => {
		setConsumerDropActive(true);
	};

	const handleClose = () => {
		setConsumerDropActive(false);
	};

	return (
		<div className="col xs-12 sx-6 sm-4">
			<div className={`form__module${consumerDropActive ? " search--active" : ""}${errors.consumer_name && touched.consumer_name ? " form--error" : ""}`}>
				<label htmlFor="consumer_name" className="form__label">
					Consumer<sup>*</sup>
				</label>
				<div className="form__set">
					<Select
						options={consumer}
						labelField="label"
						valueField="value"
						searchBy="label"
						onChange={handleConsumerSearch}
						onDropdownOpen={handleOpen}
						onDropdownClose={handleClose}
						values={consumer.filter(cat => cat.value === values.occupancy_id)}
						placeholder="Select Consumer"
						
					/>
				</div>
			</div>
		</div>
	);
};

export default GetConsumer


