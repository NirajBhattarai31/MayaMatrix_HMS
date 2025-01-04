
// import { useFormikContext } from "formik";
// import React, { useEffect, useState } from "react";
// import axiosInstance from "../../pages/access/axiosInstance";
// import Select from "react-dropdown-select";

// const GetVendor = ({ refreshVendor, selectedVendor }) => {
//     const { setFieldValue, errors, touched, values } = useFormikContext();
//     const [vendor, setVendor] = useState([]);
//     const [vendorDropActive, setVendorDropActive] = useState(false);

//     useEffect(() => {
//         const getVendor = async () => {
//             try {
//                 const response = await axiosInstance.get("/inventory/get_item_vendors");
//                 const vendorList = response.data.map((item) => ({
//                     label: item.vendor_name,
//                     value: item.id,
//                 }));
//                 setVendor(vendorList);
//             } catch (error) {
//                 console.error("Error fetching vendors:", error);
//             }
//         };
//         getVendor();
//     }, [refreshVendor]);

//     useEffect(() => {
//         if (selectedVendor) {
//             setFieldValue("vendor_name", selectedVendor)
//         }
//     }, [selectedVendor, setFieldValue])

//     const handleVendorChange = (selectedOption) => {
//         if (selectedOption.length > 0) {
//             const selectedVendor = selectedOption[0];
//             setFieldValue("vendor_name", selectedVendor.label);
//         } else {
//             setFieldValue("vendor_name", "");

//         }
//     };

//     const handleOpen = () => {
//         setVendorDropActive(true);
//     };

//     const handleClose = () => {
//         setVendorDropActive(false);
//     };

//     return (
//         <div className="col xs-12 sx-6 sm-4">
//             <div className={`form__module${vendorDropActive ? " search--active" : ""}${errors.vendor_name && touched.vendor_name ? " form--error" : ""}`}>
//                 <label htmlFor="vendor_name" className="form__label">
//                     Vendor<sup>*</sup>
//                 </label>
//                 <div className="form__set">
//                     <Select
//                         options={vendor}
//                         labelField="label"
//                         valueField="value"
//                         searchBy="label"
//                         onChange={handleVendorChange}
//                         onDropdownOpen={handleOpen}
//                         onDropdownClose={handleClose}
//                         values={vendor.filter(cat => cat.label === values.vendor_name)}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default GetVendor;



import { useFormikContext } from "formik";
import React, { useEffect, useState } from "react";
import axiosInstance from "../../pages/access/axiosInstance";
import Select from "react-dropdown-select";

const GetVendor = ({ refreshVendor, selectedVendor }) => {
    const { setFieldValue, errors, touched, values } = useFormikContext();
    const [vendor, setVendor] = useState([]);
    const [vendorDropActive, setVendorDropActive] = useState(false);

    useEffect(() => {
        const getVendor = async () => {
            try {
                const response = await axiosInstance.get("/inventory/get_item_vendors");
                const vendorList = response.data.map((item) => ({
                    label: item.vendor_name,
                    value: item.id,
                }));
                setVendor(vendorList);
            } catch (error) {
                console.error("Error fetching vendors:", error);
            }
        };
        getVendor();
    }, [refreshVendor]);

    useEffect(() => {
        console.log("Selected Vendor in GetVendor:", selectedVendor); 
        if (selectedVendor) {
            setFieldValue("vendor_name", selectedVendor);
        }
    }, [selectedVendor, setFieldValue]);

    const handleVendorChange = (selectedOption) => {
        if (selectedOption.length > 0) {
            const selectedVendor = selectedOption[0];
            console.log("Vendor selected:", selectedVendor); 
            setFieldValue("vendor_name", selectedVendor.label); 

        } else {
            setFieldValue("vendor_name", "");
        }
    };

    const handleOpen = () => {
        setVendorDropActive(true);
    };

    const handleClose = () => {
        setVendorDropActive(false);
    };

    return (
        <div className="col xs-12 sx-6 sm-4">
            <div className={`form__module${vendorDropActive ? " search--active" : ""}${errors.vendor_name && touched.vendor_name ? " form--error" : ""}`}>
                <label htmlFor="vendor_name" className="form__label">
                    Vendor<sup>*</sup>
                </label>
                <div className="form__set">
                    <Select
                        options={vendor}
                        labelField="label"
                        valueField="value"
                        searchBy="label"
                        onChange={handleVendorChange}
                        onDropdownOpen={handleOpen}
                        onDropdownClose={handleClose}
                        values={vendor.filter(cat => cat.value === values.vendor_name)}
                        placeholder="Select Vendor"
                    />

                </div>
            </div>
        </div>
    );
};

export default GetVendor;
