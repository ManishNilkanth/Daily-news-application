
import React, { Component } from "react";
import NewsItems from "./NewsItems";
import demoData from "../DemoData";
import Loading from "./Loading";

export default class News extends Component {

    constructor(props) {
        super(props);

        this.state = {
            newsData: demoData,
            loading: false,
            error: null,
            page: 1,
            hasMoreItems: true
        };
    }

    // Runs when News first appears
    componentDidMount() {
        // this.fetchData();
    }

    // Runs when searchQuery changes
    componentDidUpdate(prevProps, prevState) {
        if (prevProps.searchQuery !== this.props.searchQuery || prevState.page !== this.state.page) {
            this.fetchData();
            document.title =  `${this.props.searchQuery} - Daily News`;
        }
    }

    fetchData = async () => {

        const apiKey = process.env.REACT_APP_NEWS_API_KEY;
        const query = this.props.searchQuery ?? "world";

        const url = new URL(process.env.REACT_APP_API_URL);
        url.searchParams.set("q", query);
        url.searchParams.set("apiKey", apiKey);
        url.searchParams.set("page", this.state.page);
        url.searchParams.set("pageSize", 12);

        this.setState({
            loading: true,
            error: null
        });

        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const jsonData = await response.json();

            this.setState({
                newsData: jsonData.articles ?? [],
                loading: false,
                hasMoreItems: this.state.page * 12 < jsonData.totalResults
            });

        } catch (error) {
            console.error("News fetching error:", error);

            this.setState({
                loading: false,
                error: error.message
            });
        }
    };

    handlePreviueClick = () => {
        this.setState(prevState => ({
            page: prevState.page - 1
        }));

    }

    handleNextClick = () => {
        this.setState(prevState => ({
            page: prevState.page + 1
        }));

    }
    render() {
        return (
            <div className="container my-3">

                <h1 className="text-center my-5">Daily News About {this.props.searchQuery}</h1>

                {this.state.loading && <Loading />}

                {this.state.error && (
                    <p className="text-danger">{this.state.error}</p>
                )}

                {!this.state.loading &&
                    <div className="row">
                        {this.state.newsData.map((news) => {
                            return (
                                <div key={news.url} className="col-md-4" >
                                    <NewsItems news={news} />
                                </div>
                            );
                        })}
                    </div>
                }
                <div className="container d-flex justify-content-between">
                    <button disabled={this.state.page <= 1} type="button" onClick={this.handlePreviueClick} className="btn btn-dark">&laquo; previus</button>
                    <button disabled={!this.state.hasMoreItems || this.state.loading} type="button" onClick={this.handleNextClick} className="btn btn-dark">Next &raquo;</button>
                </div>
            </div>
        );
    }
}
