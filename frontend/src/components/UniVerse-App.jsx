import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Footer from './Footer';
import './todo.css';
import ListTodos from './ListTodos';
import Login from './Login';
import Logout from './Logout';
import Welcome from './Welcome';
import Todo from './Todo';
import Header from './Header';
import SignUp from './SignUp';
import NotFound from './NotFound';
import Forms from './Forms';
import Applicant from './Applicant';
import Applicants from './Applicants';
import Student from './Student';
import ContactDetails from './formsComponents/ContactDetails';
import PassAndVisa from './formsComponents/PassAndVisa';
import CourseSelection from './formsComponents/CourseSelection';
import MainForm from './formsComponents/MainForm';
import Archive from './Archive';
import Response from './Response';
import Responses from './Responses';
import Course from './Course';
import Grades from './Grades';
import Courses from './Courses';
import Students from './Students';
import EditCourse from './EditCourse';

const UniVerse = () => {

    const [loggedIn, setIsLoggedIn] = useState(false);
    const [email, setEmail] = useState('');
    return (
        <div className="min-vh-100 d-flex flex-column">
            <Router>
                <Header loggedIn={loggedIn} setIsLoggedIn={setIsLoggedIn}/>
                <main className="flex-grow-1 bg-light">
                <Routes>
                    <Route exact path="/" element={<Login setIsLoggedIn={setIsLoggedIn} setEmail={setEmail}/>}/>
                    <Route path="/sign-up" element={<SignUp setIsLoggedIn={setIsLoggedIn} setEmail={setEmail}/>} />
                    <Route path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} setEmail={setEmail}/>}/>
                    <Route path="/logout" element={<Logout setIsLoggedIn={setIsLoggedIn}/>}/>
                    <Route path="/welcome/:name" element={<Welcome/>}/>
                    {/* <Route path="/apply" element={<Apply email={email}/>}/> */}
                    <Route path="/todos" element={<ListTodos/>}/>
                    <Route path="/response/:applicantEmail/:responseId/:applicantId" element={<Response/>}/>
                    <Route path="/todos/:id" element={<Todo/>}/>
                    {/* <Route path="/formik" element={<Sformik/>}/> */}
                    <Route path="/forms" element={<Forms/>}/>
                    <Route path="/course" element={<Course/>}/>
                    <Route path="/courses/:id" element={<EditCourse/>}/>
                    <Route path="/courses" element={<Courses/>}/>
                    <Route path="/grades" element={<Grades/>}/>
                    <Route path="/responses" element={<Responses/>}/>
                    <Route path="/archive" element={<Archive/>}/>
                    <Route path="/applicants" element={<Applicants/>}/>
                    <Route path="/students" element={<Students/>}/>
                    {/* <Route path="/multi" element={<Form/>}/> */}
                    <Route path="/main" element={<MainForm email={email}/>}/>
                    <Route path="/contact" element={<ContactDetails/>}/>
                    <Route path="/pass" element={<PassAndVisa/>}/>
                    <Route path="/course" element={<CourseSelection/>}/>
                    <Route path="/applicants/:id" element={<Applicant/>}/>
                    <Route path="/students/:id" element={<Student/>}/>
                    <Route path="*" element={<NotFound />} />
                    
                </Routes>
                </main>
            </Router>
            <Footer className="mt-auto"/>
            {/* <Footer/>  */}
        </div>
    );
}

export default UniVerse;