import { useNavigate } from "react-router-dom";
import { formElementAttribute1, formElementAttribute2, formElementAttribute3 } from "../../utils/formData";
import FormField from "./FormField";
import { Form, Formik } from "formik";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const RegisterForm = ({ handleSubmit, validationSchema, formFillData, handleIdImage , isLoading, provinces, findDistrict,findLocal,districts,locals,docTypes,lastStayRoomRate }) => {
   


    const navigate = useNavigate()


    return (
        <>
            <Formik
                initialValues={formFillData}
                enableReinitialize={true}
                validationSchema={validationSchema}
                
            >


                {({setFieldValue, values, errors, touched, validateForm,setTouched }) => {
                    return (




                        <Form onSubmit={ async (e)=>{e.preventDefault()
                           
                            const formErrors = await validateForm();
                            if (Object.keys(formErrors).length > 0) {
                                // Mark all fields as touched since errors exist
                                setTouched(
                                  Object.keys(values).reduce((acc, key) => {
                                    acc[key] = true;
                                    return acc;
                                  }, {})
                                );
                                // Display errors using toast
                                for (let errorKey in formErrors) {
                                  toast.error(formErrors[errorKey]);
                                }
                              } else {
                              handleSubmit(values); 
                            }
                        }} className="general--form workpanel__form">
                            <div className="workpanel__heading">
                                <h2 className="workpanel__title">GUEST IDENTITY</h2>
                            </div>
                            <div className="row">
                                {formElementAttribute1.map((value, index) => {
                                    const x = value.lName;
                                    return <FormField setFieldValue={setFieldValue}  findDistrict={findDistrict} findLocal={findLocal} districts={districts} locals={locals} showError={errors[x] && touched[x] } key={index} provinces={provinces} {...value} />;
                                })}
                            </div>
                            <div className="workpanel__heading">
                                <h2 className="workpanel__title"> GUEST VERIFICATION</h2>
                            </div>
                            <div className="row">
                                {formElementAttribute2.map((value, index) => {
                                    const x = value.lName;

                                    return <FormField setFieldValue={setFieldValue} docTypes={docTypes} showError={errors[x] && touched[x] } key={index} checkedInBefore={formFillData.check_in_before} handleIdImage={handleIdImage} {...value} />;
                                })}

                            </div>
                            <div className="workpanel__heading">
                                <h2 className="workpanel__title">RESERVATION</h2>
                            </div>
                            <div className="row">
                                {formElementAttribute3.map((value, index) => {
                                    const x = value.lName;

                                    return <FormField lastStayRoomRate={lastStayRoomRate}  showError={errors[x] && touched[x] }  key={index} {...value} />;
                                })}
                            </div>

                            <ul className="form__action form__submit">
                                <li>
                                    <button
                                        type="button"
                                        className="button primary-line"
                                        onClick={() => {
                                            navigate("/frontdesk");
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </li>
                                <li>
                                    <button disabled={isLoading}  type="submit" onSubmit={handleSubmit} className="button primary-tint">
                                      {
                                        isLoading ? "Assigning..." : "Assign Room"

                                      }                           
                                        
                                         </button>
                                </li>
                            </ul>

                        </Form>)
                }


                }


            </Formik>
        </>
    )
}

export default RegisterForm