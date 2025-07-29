import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import MyTextInput from '../MyFormikComponents/MyTextInput';
import MyTextArea from '../MyFormikComponents/MyTextArea';
import MySelect from '../MyFormikComponents/MySelect';
import { countryList, degrees, degreesToApp, jobs } from './resources'
const PersonalInfo = (props) => {

    const handleSubmit = (values) => {
        console.log('Values PersonalInfo', values)
        props.next(values)
    }

    return (
        <div className="p-4">
            {/* Header Section */}
            <div className="text-center mb-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3" 
                     style={{width: '60px', height: '60px'}}>
                    <i className="fas fa-user fa-2x"></i>
                </div>
                <h2 className="fw-bold text-primary mb-2">Personal Information</h2>
                <p className="text-muted">Tell us about yourself and your educational background</p>
            </div>

            <Formik
                initialValues={props.data}
                validationSchema={Yup.object({
                    nationality: Yup.string().required('Required'),
                    degree: Yup.string().required('Required').oneOf(degrees, 'The degree you chose does not exist'),
                    applyFor: Yup.string().required('Required').oneOf(degreesToApp, 'The degree you chose does not exist'),
                    birth: Yup.date().required('Required'),
                    gender: Yup.string().required('Required'),
                    job: Yup.string().required('Required'),
                })}
                onSubmit={handleSubmit}
            >
                {({ values }) => (
                    <Form>
                        {/* Basic Info Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-info-circle text-primary me-2"></i>
                                Basic Information
                            </h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <MyTextInput
                                        label="Date of Birth"
                                        name="birth"
                                        type="date"
                                    />
                                </div>
                                <div className="col-md-6">
                                    <MySelect label="Nationality" name="nationality">
                                        <option value="">Select your nationality</option>
                                        {countryList.map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                                <div className="col-md-6">
                                    <MySelect label="Gender" name="gender">
                                        <option value="">Select gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </MySelect>
                                </div>
                                <div className="col-md-6">
                                    <MySelect label="Job Type" name="job">
                                        <option value="">Select job type</option>
                                        {jobs.map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                            </div>
                        </div>

                        {/* Education Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-graduation-cap text-primary me-2"></i>
                                Educational Background
                            </h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <MySelect label="Current Degree" name="degree">
                                        <option value="">Select your current degree</option>
                                        {degrees.map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                                <div className="col-md-6">
                                    <MySelect label="Apply For" name="applyFor">
                                        <option value="">Select degree to apply for</option>
                                        {degreesToApp.filter(e => e !== 'None').map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                            </div>
                        </div>

                        {/* Document Upload Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-file-upload text-primary me-2"></i>
                                Document Upload
                            </h5>
                            <div className="row g-3">
                                <div className="col-12">
                                    <div className="border rounded p-3 bg-light">
                                        <label className="form-label fw-semibold">
                                            <i className="fas fa-school me-2 text-primary"></i>
                                            High School Certificate
                                        </label>
                                        <Field className="form-control" type="file" name="highSchoolDoc" accept=".pdf,.jpg,.jpeg,.png" />
                                        <small className="text-muted">Accepted formats: PDF, JPG, PNG</small>
                                    </div>
                                </div>

                                {(values.degree === 'Bachelor' || values.degree === 'Master') && (
                                    <div className="col-12">
                                        <div className="border rounded p-3 bg-light">
                                            <label className="form-label fw-semibold">
                                                <i className="fas fa-university me-2 text-primary"></i>
                                                Bachelor's Degree Certificate
                                            </label>
                                            <Field className="form-control" type="file" name="bachelorDoc" accept=".pdf,.jpg,.jpeg,.png" />
                                            <small className="text-muted">Accepted formats: PDF, JPG, PNG</small>
                                        </div>
                                    </div>
                                )}

                                {values.degree === 'Master' && (
                                    <div className="col-12">
                                        <div className="border rounded p-3 bg-light">
                                            <label className="form-label fw-semibold">
                                                <i className="fas fa-medal me-2 text-primary"></i>
                                                Master's Degree Certificate
                                            </label>
                                            <Field className="form-control" type="file" name="masterDoc" accept=".pdf,.jpg,.jpeg,.png" />
                                            <small className="text-muted">Accepted formats: PDF, JPG, PNG</small>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* About Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-comment-alt text-primary me-2"></i>
                                About Yourself
                            </h5>
                            <MyTextArea
                                label="Express Yourself (max 3 lines)"
                                name="aboutApplicant"
                                type="text"
                                placeholder="Tell us about yourself, your interests, and goals..."
                                rows="3"
                            />
                        </div>

                        {/* Submit Button */}
                        <div className="d-flex justify-content-end pt-3 border-top">
                            <button type="submit" className="btn btn-primary btn-lg px-4">
                                <i className="fas fa-arrow-right me-2"></i>
                                Continue to Contact Details
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default PersonalInfo;
