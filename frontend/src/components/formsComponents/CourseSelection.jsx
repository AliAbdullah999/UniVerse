import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import MySelect from '../MyFormikComponents/MySelect';
import { faculties} from './resources'
import { useState } from 'react';

const CourseSelection = (props) => {
    const [, updateState] = React.useState();
    const forceUpdate = React.useCallback(() => updateState({}), []);
    const [wishesObject, setwishesObject] = useState({});
    const [wishList, setWishList] = useState([]);

    const addWish = (fac, dep) => {
        console.log('fac is', fac, 'dep is', dep);
        const temp = wishesObject;
        temp[fac] = dep;
        console.log('temp is', temp);
        setwishesObject(temp);
        console.log(wishesObject);
        addToWishList(fac,dep);
        forceUpdate();
    }

    const addToWishList = (fac, dep) => {
        let tempWish = {
            faculty: fac,
            department: dep,
        }
        let tempWishList = wishList;
        tempWishList.push(tempWish);
        setWishList(tempWishList);
        console.log(wishList);
    }

    const removeWish = (index) => {
        const newWishList = wishList.filter((_, i) => i !== index);
        setWishList(newWishList);
        
        // Update wishesObject
        const newWishesObject = {};
        newWishList.forEach(wish => {
            newWishesObject[wish.faculty] = wish.department;
        });
        setwishesObject(newWishesObject);
        forceUpdate();
    }

    const handleSubmit = (values) => {
        console.log('Values Course', values)
        let tempValues = values;
        tempValues["wishList"] = wishList
        console.log("Temp Values", tempValues)
        props.next(tempValues, true)
    }

    return (
        <div className="p-4">
            {/* Header Section */}
            <div className="text-center mb-4">
                <div className="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle mb-3" 
                     style={{width: '60px', height: '60px'}}>
                    <i className="fas fa-graduation-cap fa-2x"></i>
                </div>
                <h2 className="fw-bold text-primary mb-2">Course Selection</h2>
                <p className="text-muted">Choose your preferred courses and create your wishlist</p>
            </div>

            <Formik
                enableReinitialize={true}
                initialValues={props.data}
                validationSchema={Yup.object({
                    department: Yup.string().required('Required'),
                })}
                onSubmit={handleSubmit}
            >
                {({ values }) => (
                    <Form>
                        {/* Course Selection Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-university text-primary me-2"></i>
                                Select Faculty & Department
                            </h5>
                            <div className="row g-3">
                                <div className="col-md-6">
                                    <MySelect label="Faculty" name="faculty">
                                        <option value="">Select a faculty</option>
                                        {Object.keys(faculties).map(key => (
                                            <option key={key} value={key}>{key}</option>
                                        ))}
                                    </MySelect>
                                </div>
                                <div className="col-md-6">
                                    <MySelect label="Department" name="department">
                                        <option value="">Select a department</option>
                                        {values.faculty && faculties[values.faculty]?.map(e => (
                                            <option key={e} value={e}>{e}</option>
                                        ))}
                                    </MySelect>
                                </div>
                                <div className="col-12">
                                    <button 
                                        type='button' 
                                        onClick={() => addWish(values.faculty, values.department)} 
                                        className="btn btn-outline-primary btn-lg w-100"
                                        disabled={!values.faculty || !values.department}
                                    >
                                        <i className="fas fa-plus me-2"></i>
                                        Add to Wishlist
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Wishlist Section */}
                        <div className="mb-4">
                            <h5 className="text-dark mb-3 d-flex align-items-center">
                                <i className="fas fa-heart text-primary me-2"></i>
                                Your Wishlist
                                <span className="badge bg-primary ms-2">{wishList.length}</span>
                            </h5>
                            
                            {wishList.length === 0 ? (
                                <div className="card border-0 bg-light">
                                    <div className="card-body text-center py-5">
                                        <i className="fas fa-list-alt fa-3x text-muted mb-3"></i>
                                        <h6 className="text-muted">No courses added yet</h6>
                                        <p className="text-muted mb-0">Select a faculty and department above to add to your wishlist</p>
                                    </div>
                                </div>
                            ) : (
                                <div className="row g-3">
                                    {wishList.map((wish, index) => (
                                        <div key={index} className="col-12">
                                            <div className="card border border-primary">
                                                <div className="card-body">
                                                    <div className="d-flex justify-content-between align-items-start">
                                                        <div>
                                                            <h6 className="card-title text-primary mb-1">
                                                                <i className="fas fa-university me-2"></i>
                                                                {wish.faculty}
                                                            </h6>
                                                            <p className="card-text text-muted mb-0">
                                                                <i className="fas fa-graduation-cap me-2"></i>
                                                                {wish.department}
                                                            </p>
                                                        </div>
                                                        <button 
                                                            type="button"
                                                            onClick={() => removeWish(index)}
                                                            className="btn btn-outline-danger btn-sm"
                                                            title="Remove from wishlist"
                                                        >
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Submission Note */}
                        {wishList.length > 0 && (
                            <div className="alert alert-info d-flex align-items-center mb-4">
                                <i className="fas fa-info-circle me-2"></i>
                                <div>
                                    <strong>Ready to submit!</strong> You have {wishList.length} course{wishList.length !== 1 ? 's' : ''} in your wishlist.
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="d-flex justify-content-between pt-3 border-top">
                            <button type="button" onClick={() => props.prev(values)} className="btn btn-outline-secondary btn-lg px-4">
                                <i className="fas fa-arrow-left me-2"></i>
                                Back
                            </button>
                            <button 
                                type="submit" 
                                className="btn btn-success btn-lg px-4"
                                disabled={wishList.length === 0}
                            >
                                <i className="fas fa-check me-2"></i>
                                Submit Application
                            </button>
                        </div>
                    </Form>
                )}
            </Formik>
        </div>
    );
};

export default CourseSelection;

