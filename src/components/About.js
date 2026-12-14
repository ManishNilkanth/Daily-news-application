
import React, { Component } from "react";

export default class About extends Component {
    render() {
        return (
            <div className="about-page">

                {/* Hero Section */}
                <section className="bg-dark text-white py-5">
                    <div className="container py-4 text-center">
                        <span className="badge bg-danger mb-3 px-3 py-2">
                            ABOUT US
                        </span>

                        <h1 className="display-3 fw-bold">
                            Stay Informed. <span className="text-warning">Stay Ahead.</span>
                        </h1>

                        <p className="lead text-white-50 mx-auto mt-3"
                           style={{ maxWidth: "700px" }}>
                            Welcome to Daily News, your destination for
                            discovering stories, exploring ideas, and
                            understanding what's happening around the world.
                        </p>

                        <a href="/" className="btn btn-warning btn-lg mt-3 fw-semibold">
                            Explore Latest News &rarr;
                        </a>
                    </div>
                </section>

                {/* Introduction */}
                <section className="container py-5">
                    <div className="row align-items-center g-4">
                        <div className="col-lg-6">
                            <span className="text-danger fw-bold text-uppercase">
                                Who We Are
                            </span>

                            <h2 className="display-6 fw-bold mt-2">
                                News that keeps you connected to the world.
                            </h2>

                            <p className="text-secondary mt-3">
                                The world is constantly changing, and staying
                                informed matters more than ever. Daily News
                                makes it easier to discover news across
                                different topics, all in one place.
                            </p>

                            <p className="text-secondary">
                                From technology and sports to business,
                                politics, and world affairs, explore the
                                stories that interest you.
                            </p>
                        </div>

                        <div className="col-lg-6">
                            <div className="bg-light rounded-4 p-5 text-center shadow-sm">
                                <div className="display-1">📰</div>
                                <h3 className="fw-bold mt-3">Daily News</h3>
                                <p className="text-secondary mb-0">
                                    Your world. Your news. Your perspective.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features */}
                <section className="bg-light py-5">
                    <div className="container">
                        <div className="text-center mb-5">
                            <span className="text-danger fw-bold">
                                WHAT WE OFFER
                            </span>
                            <h2 className="fw-bold display-6 mt-2">
                                Everything You Need to Stay Updated
                            </h2>
                            <p className="text-secondary">
                                A simple and convenient way to explore the news.
                            </p>
                        </div>

                        <div className="row g-4">

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">🌍</div>
                                        <h4 className="fw-bold">Explore News</h4>
                                        <p className="text-secondary mb-0">
                                            Discover stories from different
                                            categories and around the world.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">🔍</div>
                                        <h4 className="fw-bold">Smart Search</h4>
                                        <p className="text-secondary mb-0">
                                            Quickly find articles and topics
                                            that match your interests.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">📚</div>
                                        <h4 className="fw-bold">Easy Browsing</h4>
                                        <p className="text-secondary mb-0">
                                            Navigate through articles with a
                                            clean and simple reading experience.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">⚡</div>
                                        <h4 className="fw-bold">Stay Updated</h4>
                                        <p className="text-secondary mb-0">
                                            Discover available news and keep
                                            track of important developments.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">🎯</div>
                                        <h4 className="fw-bold">Your Interests</h4>
                                        <p className="text-secondary mb-0">
                                            Explore topics such as sports,
                                            technology, politics, and business.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 col-lg-4">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body p-4">
                                        <div className="fs-1 mb-3">📱</div>
                                        <h4 className="fw-bold">Responsive Design</h4>
                                        <p className="text-secondary mb-0">
                                            Enjoy a convenient experience
                                            across desktop, tablet, and mobile.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="container py-5">
                    <div className="bg-danger text-white rounded-4 p-5 text-center">
                        <h2 className="display-6 fw-bold">
                            Our Mission
                        </h2>

                        <p className="lead mt-3 mx-auto"
                           style={{ maxWidth: "750px" }}>
                            To make discovering news simple, accessible,
                            and enjoyable. We want to help readers stay
                            curious, informed, and connected with the world.
                        </p>

                        <h5 className="fw-bold mt-4 mb-0">
                            Thank you for being a part of Daily News!
                        </h5>
                    </div>
                </section>

            </div>
        );
    }
}
