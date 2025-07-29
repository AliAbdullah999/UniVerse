
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import MyTextInput from '../MyFormikComponents/MyTextInput';
import MyCheckbox from '../MyFormikComponents/MyCheckBox';
import { medicalConditionValues, hearAboutUsValues, phoneRegExp, str2bool } from './resources'

const ContactDetails = (props) => {
    const handleSubmit = (values) => {
        console.log('Values Contact', values)
        props.next(values)
    }

    return (
        <div className="p-4">
            {/* Header Section */}
            <div className="text-center mb-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3" 
                     style={{width: '60px', height: '60px'}}>
                    <i className="fas fa-address-card fa-2x"></i>
                </div>
                <h2 className="fw-bold text-primary mb-2">Contact Details</h2>
                <p className="text-muted">Provide your contact information and additional details</p>
            </div>

            <Formik
                enableReinitialize={true}
                initialValues={props.data}
                validationSchema={Yup.object({
                    address: Yup.string().required('Required'),
                    city: Yup.string().required('Required'),
                    mobile: Yup.string().required('Required').matches(phoneRegExp, 'Mobile number is not valid'),
                    phone: Yup.string().required('Required').matches(phoneRegExp, 'Phone number is not valid'),
                    hasMedicalCondition: Yup.boolean().required('Required'),
                    hearAboutUsWays: Yup.array().of(Yup.string()).required('Required'),
                })}
                onSubmit={handleSubmit}
            >
                {({ values }) => (
                    <Form>
                        {/* Contact Information Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-map-marker-alt text-primary me-2"></i>
                                Contact Information
                            </h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Address"
                                        name="address"
                                        type="text"
                                        placeholder="Enter your full address"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="City"
                                        name="city"
                                        type="text"
                                        placeholder="Enter your city"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Mobile Number"
                                        name="mobile"
                                        type="tel"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Phone Number"
                                        name="phone"
                                        type="tel"
                                        placeholder="+1 (555) 987-6543"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Medical Condition Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-heartbeat text-primary me-2"></i>
                                Medical Information
                            </h5>
                            <div className="card border-0 bg-light">
                                <div className="card-body">
                                    <p className="fw-semibold mb-3">Do you suffer from any medical condition/disability that may affect your studies?</p>
                                    <div className="row">
                                        <div className="col-auto">
                                            <div className="form-check">
                                                <Field type="radio" className="form-check-input" name="hasMedicalCondition" value="true" id="medicalYes" />
                                                <label className="form-check-label fw-semibold" htmlFor="medicalYes">
                                                    <i className="fas fa-check-circle text-success me-1"></i>
                                                    Yes
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="form-check">
                                                <Field type="radio" className="form-check-input" name="hasMedicalCondition" value="false" id="medicalNo" />
                                                <label className="form-check-label fw-semibold" htmlFor="medicalNo">
                                                    <i className="fas fa-times-circle text-danger me-1"></i>
                                                    No
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    {str2bool(values.hasMedicalCondition) && (
                                        <div className="mt-3 p-3 border rounded bg-white">
                                            <p className="fw-semibold mb-2">Please specify from the following:</p>
                                            <div className="row g-2">
                                                {medicalConditionValues.map(condition => (
                                                    <div key={condition} className="col-md-6">
                                                        <MyCheckbox name="medicalConditions" value={condition} className="form-check-input">
                                                            {condition}
                                                        </MyCheckbox>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* How did you hear about us Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-bullhorn text-primary me-2"></i>
                                How did you hear about us?
                            </h5>
                            <div className="card border-0 bg-light">
                                <div className="card-body">
                                    <div className="row g-2">
                                        {hearAboutUsValues.map(way => (
                                            <div key={way} className="col-md-6">
                                                <MyCheckbox name="hearAboutUsWays" value={way} className="form-check-input">
                                                    <i className="fas fa-info-circle text-primary me-1"></i>
                                                    {way}
                                                </MyCheckbox>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Buttons */}
                        <div className="d-flex justify-content-between pt-3 border-top">
                            <button type="button" onClick={() => props.prev(values)} className="btn btn-outline-secondary btn-lg px-4">
                                <i className="fas fa-arrow-left me-2"></i>
                                Back
                            </button>
                            <button type="submit" className="btn btn-primary btn-lg px-4">
                                <i className="fas fa-arrow-right me-2"></i>
                                Continue to Passport & Visa
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default ContactDetails;
