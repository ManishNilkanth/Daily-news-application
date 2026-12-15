
import React, { Component } from "react";
import { Link } from "react-router-dom";

export default class Navbar extends Component {

    constructor(props) {
        super(props);

        this.state = {
            text: props.searchQuery ?? ""
        };
    }

    handleChange = (event) => {
        this.setState({ text: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();

        const query = this.state.text.trim();

        if (query) {
            this.props.setSearchQuery(query);
        }
    };
    hanldeNavBarItemClick = (event) => {
        const query = event.target.innerText;
        if (query) {
            this.props.setSearchQuery(query);
        }
    }
    handleHomeClick = () => {
        this.props.setSearchQuery("Education");
    }

    render() {
        return (
            <>
                
                <nav className="navbar navbar-expand-lg bg-light">
                    <div className="container-fluid">

                        <Link to="/" className="navbar-brand" onClick={this.handleHomeClick}>
                            Daily News
                        </Link>

                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div
                            className="collapse navbar-collapse"
                            id="navbarSupportedContent"
                        >
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link to="/" onClick={this.handleHomeClick} className="nav-link">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/about" className="nav-link">About Us</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Sports</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Technology</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Weather</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Politics</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">World</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Health</Link>
                                </li>
                                <li className="nav-item">
                                    <Link to="/" onClick={this.hanldeNavBarItemClick} className="nav-link">Social Media</Link>
                                </li>
                            </ul>

                            <form className="d-flex" onSubmit={this.handleSubmit}>
                                <input
                                    className="form-control me-2"
                                    type="search"
                                    value={this.state.text}
                                    onChange={this.handleChange}
                                    placeholder="Search"
                                    aria-label="Search"
                                />

                                <button
                                    className="btn btn-outline-success"
                                    type="submit"
                                >
                                    Search
                                </button>
                            </form>
                        </div>
                    </div>
                </nav>
            </>

        );
    }
}
