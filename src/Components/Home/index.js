import {Component} from "react" 
import "./index.css" 


class Home extends Component{
    render(){
        return(
        <div className="bg-container">
            <nav className="navbar">
                <h1 className="logo-heading">Cogniq <span className="span-heading">AI</span></h1>
                <ul className="nav-items">
                    <li className="list-item">Home</li>
                    <li className="list-item">About Us</li>
                    <li className="list-item">Services</li>
                    <li className="list-item">Our Lab</li>
                    <li className="list-item">Blogs</li>
                    
                </ul>
                <button className="btn contact-button ">Contact Us</button>

            </nav>
            <div className="home-container">
                <h1 className="heading">Build <span className="span-heading">Intelligent</span>, Scalable AI Solutions for the <span className="span-heading">Next</span> Generation</h1>
                <p className="description">Your Premier AI & Software engineering partner - trasforming ideas into reliable, high-performance products.</p>
                <div>
                <button className="btn explore-button-styling m-3">Explore our services</button> 
                <button className="btn contact-button">Book a Strategy Call</button>
                </div>
            </div>
        </div>
        )
    }
}

export default Home 