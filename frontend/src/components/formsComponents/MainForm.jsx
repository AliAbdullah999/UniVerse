import { useState } from "react";
import PersonalInfo from './PersonalInfo';
import ContactDetails from './ContactDetails';
import PassAndVisa from './PassAndVisa';
import CourseSelection from './CourseSelection';
import { hearAboutUsValues, str2bool, degrees, degreesToApp, jobs, countryList, visaTypes, faculties } from './resources'
import moment from "moment";
import ApplicantDataService from "../../api/ApplicantDataService";
import LogDataService from "../../api/LogDataService";
import { useNavigate } from "react-router-dom";

function MainForm(props) {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const FormTitles = ["Personal Info", "Contact Details", "Passport & Visa", "Course Selection"];
    const FormIcons = ["fas fa-user", "fas fa-address-card", "fas fa-passport", "fas fa-graduation-cap"];
    
    const [data, setData] = useState({
        //PersonalInfo
        birth: moment(new Date()).format('YYYY-MM-DD'),
        nationality: countryList[215],
        degree: degrees[0],
        highSchoolDoc: undefined,
        bachelorDoc: undefined,
        MasterDoc: undefined,
        applyFor: degreesToApp[0],
        gender: 'male',
        job: jobs[1],
        aboutApplicant: 'epsom lorem',
        //Contact Details
        address: 'Damascus - City Centre',
        city: 'Damascus',
        mobile: '09901234567',
        phone: '0211234567',
        hasMedicalCondition: str2bool("false"),
        medicalConditions: undefined,
        hearAboutUsWays: hearAboutUsValues[0],
        //Pass And Visa
        passCountry: '',
        passNumber: '123456',
        passExpiry: moment(new Date()).format('YYYY-MM-DD'),
        passDoc: undefined,
        hasVisa: str2bool("false"),
        visaType: visaTypes[0],
        visaNumber: '123456',
        visaExpiry: moment(new Date()).format('YYYY-MM-DD'),
        //Course Selection
        faculty: 'Faculty of Electrical Engineering',
        department: faculties['Faculty of Electrical Engineering'][0],
        wishList: [],
    });

    const makeRequest = async (formData) => {
        try {
            console.log("MainForm Submitted", formData)

            let email = props.email;
            console.log("Email is", email);

            let createdApplicant = {
                dateApplied: new Date(),
                email: email,
                nationality: formData.nationality,
                degree: formData.degree,
                applyFor: formData.applyFor,
                birth: formData.birth,
                gender: formData.gender,
                job: formData.job,
                aboutApplicant: formData.aboutApplicant,
                //Contact Details
                address: formData.address,
                city: formData.city,
                mobile: formData.mobile,
                phone: formData.phone,
                hasMedicalCondition: formData.hasMedicalCondition,
                medicalConditions: formData.medicalConditions || [],
                hearAboutUsWays: formData.hearAboutUsWays || [],
                //Pass And Visa
                passCountry: formData.passCountry,
                passNumber: formData.passNumber,
                passExpiry: formData.passExpiry,
                hasVisa: formData.hasVisa,
                visaType: formData.visaType,
                visaNumber: formData.visaNumber,
                visaExpiry: formData.visaExpiry,
                //Course Selection
                wishList: formData.wishList,
            }

            let createdLog = {
                logType: 'Apply',
                applicant: createdApplicant,
                dateCreated: new Date(),
            }

            console.log("created", createdApplicant);

            await ApplicantDataService.updateApplicant(email, createdApplicant);
            console.log("Applicant updated successfully");
            
            await LogDataService.createLog(createdLog, "apply");
            console.log("Log created successfully");
            
            console.log("MainForm Sent - navigating to forms");
            navigate('/welcome/{}');
            
        } catch (error) {
            console.error("Error submitting form:", error);
            // You might want to show an error message to the user here
            alert("There was an error submitting your application. Please try again.");
        }
    }

    const handleNextStep = (newData, final = false) => {
        console.log('handleNextStep, newData:', newData)
        setData(prev => ({ ...prev, ...newData }))

        if (final) {
            makeRequest({ ...data, ...newData })
            return
        }

        setCurrentStep(prev => prev + 1)
    }

    const handlePrevStep = (newData) => {
        setData(prev => ({ ...prev, ...newData }))
        setCurrentStep(prev => prev - 1)
    }

    const steps = [
        <PersonalInfo next={handleNextStep} data={data} />,
        <ContactDetails next={handleNextStep} prev={handlePrevStep} data={data} />,
        <PassAndVisa next={handleNextStep} prev={handlePrevStep} data={data} />,
        <CourseSelection next={handleNextStep} prev={handlePrevStep} data={data} />
    ];

    const progressPercentage = ((currentStep + 1) / FormTitles.length) * 100;

    return (
        <div className="min-vh-100 bg-light py-4">
            <div className="container">
                {/* Header */}
                <div className="text-center mb-4">
                    <h1 className="display-6 fw-bold text-primary mb-2">Application Form</h1>
                    <p className="text-muted">Complete all steps to submit your application</p>
                </div>

                {/* Progress Bar */}
                <div className="card shadow-sm mb-4">
                    <div className="card-body p-4">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-muted fw-semibold">Progress</span>
                            <span className="badge bg-primary fs-6">{currentStep + 1} of {FormTitles.length}</span>
                        </div>
                        
                        <div className="progress mb-3" style={{height: '8px'}}>
                            <div 
                                className="progress-bar bg-primary progress-bar-striped progress-bar-animated" 
                                style={{width: `${progressPercentage}%`}}
                                role="progressbar"
                            ></div>
                        </div>

                        {/* Step Indicators */}
                        <div className="row g-0">
                            {FormTitles.map((title, index) => (
                                <div key={index} className="col">
                                    <div className="d-flex flex-column align-items-center">
                                        <div className={`rounded-circle d-flex align-items-center justify-content-center mb-2 ${
                                            index <= currentStep 
                                                ? 'bg-primary text-white' 
                                                : 'bg-light text-muted border'
                                        }`} style={{width: '40px', height: '40px'}}>
                                            {index < currentStep ? (
                                                <i className="fas fa-check"></i>
                                            ) : (
                                                <i className={FormIcons[index]}></i>
                                            )}
                                        </div>
                                        <small className={`text-center fw-semibold ${
                                            index <= currentStep ? 'text-primary' : 'text-muted'
                                        }`} style={{fontSize: '0.75rem'}}>
                                            {title}
                                        </small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Current Step Content */}
                <div className="card shadow-sm">
                    <div className="card-body p-0">
                        {steps[currentStep]}
                    </div>
                </div>

                {/* Step Navigation Info */}
                <div className="text-center mt-3">
                    <small className="text-muted">
                        Step {currentStep + 1}: {FormTitles[currentStep]}
                    </small>
                </div>
            </div>
        </div>
    );
}

export default MainForm;

