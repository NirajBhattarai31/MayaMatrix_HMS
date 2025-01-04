import { ErrorMessage, Field } from 'formik'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';

const FormField = ({ label, lName, lType, lHasErrorMessage, isRequired, lOther, handleIdImage, checkedInBefore, showError, selectable, provinces, findDistrict, findLocal, districts, locals, setFieldValue, docTypes,lastStayRoomRate }) => {


    const [imageData, setImageData] = useState(null);
    const location = useLocation()
    const { roomNumber } = location.state


    if (lName === 'guestGender') {
        return (



            <div className="col xs-12 sx-6 sm-4">
                <div className={`${showError ? 'form__module form--error' : 'form__module'}`}>

                    <label htmlFor={lName} className="form__label">{label}<sup>*</sup></label>
                    <div className="form__optionset">

                        {lOther.map(({ oName, oLabel }, index) => {
                            return (

                                <div key={index} className="form__option">
                                    <Field className="demo" type="radio" id={oName} name={lName} value={oName} />
                                    <label htmlFor={oName} className="form__label">{oLabel}</label>
                                </div>
                            )

                        })}
                    </div>
                    {lHasErrorMessage &&
                        <ErrorMessage name='guestGender' render={msg => <label htmlFor={lName} className="form--error">{msg}</label>}></ErrorMessage>}
                </div>
            </div>
        )
    }


    else if (lName === 'guestDocument') {
        return (

            <div className="col xs-12 sx-6 ">

                <div className={`${showError ? 'form__module insert__document form--error' : 'form__module insert__document'}`}>
                    <label htmlFor={lName} className="form__label">{label} {isRequired && <sup>*</sup>}</label>

                    <div className="form__set">
                        <input
                            onChange={(e) => { handleIdImage(e.target.files[0]); setImageData(e.target.files[0]) }}
                            type={lType} name={lName} id={lName} />

                        {checkedInBefore ? <p>Already Uploaded</p> :
                            <>
                                <label for={lName} class="form__label">Browse<span class="icon-plus"></span></label> </>}

                        {lHasErrorMessage &&
                            <ErrorMessage name={lName} render={msg => <label htmlFor={lName} className="from--error">{msg}</label>}></ErrorMessage>}
                    </div>

                </div>
                <div class="document__group">
                    {imageData &&
                        <div class="document__still">
                            <img src={URL.createObjectURL(imageData)} alt="User ID Card." width="360" height="200" onerror="this.onerror=null; this.src='images/logo.png'" />
                        </div>
                    }
                </div>
            </div>

        )
    }


    else if (selectable === true) {
        return (


            <div className="col xs-12 sx-6 sm-4">
                <div className='form__module'>
                    <label htmlFor={lName} className="form__label">{label} {isRequired && <sup>*</sup>}</label>

                    <div className="form__set">

                        {lName === 'guestProvince' && (


                            <Field name={lName} as="select" onChange={(e) => {

                                findDistrict(e.target.value)
                                setFieldValue(lName, e.target.value)

                            }} id={lName} >

                                <option value={null} >Select Province</option>
                                {provinces.map((value) => {
                                    return (
                                        <option key={value.id} value={value.id} >{value.province_name}</option>
                                    )
                                })}

                            </Field>
                        )}


                        {lName === 'guestDistrict' &&


                            <Field onChange={(e) => {
                                findLocal(e.target.value)
                                setFieldValue(lName, e.target.value)
                            }} as="select" name={lName} type={lType} id={lName} >

                                <option value={null} key="">Select District</option>
                                {districts.map((value) => {
                                    return (
                                        <option key={value.id} value={value.id} >{value.district_name}</option>
                                    )
                                })}

                            </Field>
                        }
                        {lName === 'guestLocal' &&


                            <Field as="select" onChange={
                                (e) => { setFieldValue(lName, e.target.value) }} name={lName} id={lName} >

                                <option value={null} key="">Select Locals</option>
                                {locals.map((value) => {
                                    return (
                                        <option value={value.id} key={value.id}>{value.local_body_name}</option>
                                    )
                                })}
                            </Field>
                        }
                        {lName === 'guestIdtype' &&


                            <Field as="select" name={lName} id={lName} >

                                <option value={null} key="">Select ID type</option>
                                {docTypes.map((value) => {
                                    return (
                                        <option value={value.id} key={value.id}>{value.id_type_name}</option>
                                    )
                                })}
                            </Field>
                        }

                    </div>
                </div>
            </div>

        )


    }


    else {
        return (

            <div className="col xs-12 sx-6 sm-4">
                <div className={`${showError ? 'form__module form--error' : 'form__module'}`}>
                    <label htmlFor={lName} className="form__label">{label} {isRequired && <sup>*</sup>}</label>

                    <div className="form__set">



                        {lName === 'guestRoom' ? <>
                        
                            <Field type={lType} disabled value={roomNumber} name={lName} id={lName} /> 
                            </>:
                            lName === 'guestRate' ? <>
                            <Field type={lType} name={lName} id={lName} /> 

                            {lastStayRoomRate && <span>Last Stay Room Rate: {lastStayRoomRate}</span>}
                            </>:
                                <Field type={lType} name={lName} id={lName} />
                        }



                        {lHasErrorMessage &&
                            <ErrorMessage name={lName} render={msg => <label className='form--error' htmlFor={lName} >{msg}</label>}></ErrorMessage>}
                    </div>
                </div>
            </div>

        )
    }




}



export default FormField;

