import { Link, useParams } from "react-router-dom";

const Welcome = () => {
    const { name } = useParams();

    const dashboardCards = [
        {
            title: "Add Course",
            description: "Create and manage academic courses",
            link: "/course",
            icon: "fas fa-book",
            color: "primary"
        },
        {
            title: "Add Grades",
            description: "Record and manage student grades",
            link: "/grades", 
            icon: "fas fa-chart-line",
            color: "success"
        },
        {
            title: "Apply",
            description: "Submit new applications",
            link: "/main",
            icon: "fas fa-file-alt",
            color: "info"
        },
        {
            title: "View Applicants",
            description: "Manage all applicants",
            link: "/applicants",
            icon: "fas fa-users",
            color: "warning"
        },
        {
            title: "View Students",
            description: "Manage enrolled students",
            link: "/students",
            icon: "fas fa-graduation-cap",
            color: "secondary"
        },
        {
            title: "Responses",
            description: "View application responses",
            link: "/responses",
            icon: "fas fa-reply",
            color: "dark"
        }
    ];

    return (
        <div>
            <div className="page-header">
                <div className="container">
                    <h1 className="display-4 mb-0">
                        <i className="fas fa-home me-3"></i>
                        Welcome{name ? `, ${name}` : ''}!
                    </h1>
                    <p className="lead mt-2">University Management System Dashboard</p>
                </div>
            </div>
            
            <div className="container">
                <div className="row g-4">
                    {dashboardCards.map((card, index) => (
                        <div key={index} className="col-md-6 col-lg-4">
                            <Link to={card.link} className="text-decoration-none">
                                <div className={`card h-100 border-${card.color} border-2`}>
                                    <div className="card-body text-center p-4">
                                        <div className={`text-${card.color} mb-3`}>
                                            <i className={`${card.icon} fa-3x`}></i>
                                        </div>
                                        <h5 className="card-title">{card.title}</h5>
                                        <p className="card-text text-muted">{card.description}</p>
                                        <div className={`btn btn-outline-${card.color}`}>
                                            Get Started <i className="fas fa-arrow-right ms-2"></i>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Welcome;