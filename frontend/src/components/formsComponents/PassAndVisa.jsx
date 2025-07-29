import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import MyTextInput from '../MyFormikComponents/MyTextInput';
import MySelect from '../MyFormikComponents/MySelect';
import { visaTypes, str2bool, countryList } from './resources'

const PassAndVisa = (props) => {

    const handleSubmit = (values) => {
        console.log('Values Pass And Visa', values)
        props.next(values)
    }

    return (
        <div className="p-4">
            {/* Header Section */}
            <div className="text-center mb-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3" 
                     style={{width: '60px', height: '60px'}}>
                    <i className="fas fa-passport fa-2x"></i>
                </div>
                <h2 className="fw-bold text-primary mb-2">Passport & Visa Details</h2>
                <p className="text-muted">Provide your passport information and visa status</p>
            </div>

            <Formik
                enableReinitialize={true}
                initialValues={props.data}
                validationSchema={Yup.object({
                    passCountry: Yup.string().required('Required'),
                    passNumber: Yup.string().required('Required'),
                    passExpiry: Yup.date().required('Required'),
                    visaNumber: Yup.string().required('Required'),
                    visaExpiry: Yup.date().required('Required'),
                    hasVisa: Yup.boolean().required('Required'),
                })}
                onSubmit={handleSubmit}
            >
                {({ values }) => (
                    <Form>
                        {/* Passport Information Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-id-card text-primary me-2"></i>
                                Passport Information
                            </h5>
                            <div className="row g-3">
                                <div className="col-12">
                                    <MySelect label="Country of Passport" name="passCountry">
                                        <option value="">Select passport issuing country</option>
                                        {countryList.map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Passport Number"
                                        name="passNumber"
                                        type="text"
                                        placeholder="e.g., A12345678"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Passport Expiry Date"
                                        name="passExpiry"
                                        type="date"
                                    />
                                </div>
                                <div className="col-12">
                                    <div className="border rounded p-3 bg-light">
                                        <label className="form-label fw-semibold">
                                            <i className="fas fa-file-upload me-2 text-primary"></i>
                                            Upload Passport Copy
                                        </label>
                                        <Field className="form-control" type="file" name="passDoc" accept=".pdf,.jpg,.jpeg,.png" />
                                        <small className="text-muted">Accepted formats: PDF, JPG, PNG (Max 5MB)</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visa Status Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-stamp text-primary me-2"></i>
                                Visa Status
                            </h5>
                            <div className="card border-0 bg-light">
                                <div className="card-body">
                                    <p className="fw-semibold mb-3">Do you currently hold a valid visa for Germany?</p>
                                    <div className="row">
                                        <div className="col-auto">
                                            <div className="form-check">
                                                <Field type="radio" className="form-check-input" name="hasVisa" value="true" id="visaYes" />
                                                <label className="form-check-label fw-semibold" htmlFor="visaYes">
                                                    <i className="fas fa-check-circle text-success me-1"></i>
                                                    Yes, I have a valid visa
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="form-check">
                                                <Field type="radio" className="form-check-input" name="hasVisa" value="false" id="visaNo" />
                                                <label className="form-check-label fw-semibold" htmlFor="visaNo">
                                                    <i className="fas fa-times-circle text-danger me-1"></i>
                                                    No, I need to apply
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visa Details Section (Conditional) */}
                        {str2bool(values.hasVisa) && (
                            <div className="mb-4">
                                <h5 className="text-dark mb-3 d-flex align-items-center">
                                    <i className="fas fa-info-circle text-primary me-2"></i>
                                    Visa Details
                                </h5>
                                <div className="card border border-primary">
                                    <div className="card-body">
                                        <div className="row g-3">
                                            <div className="col-12">
                                                <MySelect label="Visa Type" name="visaType">
                                                    <option value="">Select visa type</option>
                                                    {visaTypes.map(e => (
                                                        <option key={e} value={e}>{e}</option>
                                                    ))}
                                                </MySelect>
                                            </div>
                                            <div className="col-md-6">
                                                <MyTextInput
                                                    label="Visa Number"
                                                    name="visaNumber"
                                                    type="text"
                                                    placeholder="e.g., V123456789"
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <MyTextInput
                                                    label="Visa Expiry Date"
                                                    name="visaExpiry"
                                                    type="date"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="d-flex justify-content-between pt-3 border-top">
                            <button type="button" onClick={() => props.prev(values)} className="btn btn-outline-secondary btn-lg px-4">
                                <i className="fas fa-arrow-left me-2"></i>
                                Back
                            </button>
                            <button type="submit" className="btn btn-primary btn-lg px-4">
                                <i className="fas fa-arrow-right me-2"></i>
                                Continue to Course Selection
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default PassAndVisa;
