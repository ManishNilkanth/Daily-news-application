
import { Component } from "react";
import NewsItems from "./NewsItems";
import Loading from "./Loading";
import InfiniteScroll from "react-infinite-scroll-component";
//class based componenet
export default class NewsInfiniteScroll extends Component {

    constructor(props) {
        super(props);

        this.state = {
            newsData: [],
            loading: false,
            error: null,
            page: 1,
            hasMoreItems: false
        };
    }

    // Runs when News first appears
    componentDidMount() {
        this.fetchData();
    }

    // Runs when searchQuery changes
    componentDidUpdate(prevProps, prevState) {
        if (prevProps.searchQuery !== this.props.searchQuery ) {
            this.setState({
                page: 1,
                newsData: [],
                hasMoreItems:true
            })
            this.props.setLoadingBarProgress(0);
            this.fetchData();
            document.title = `${this.props.searchQuery} - Daily News`;
        }
        else if(prevState.page !== this.state.page)
        {
            this.props.setLoadingBarProgress(0);
            this.fetchData();
        }
    }

    fetchData = async () => {
        this.props.setLoadingBarProgress(10);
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
            this.props.setLoadingBarProgress(30);
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }
            this.props.setLoadingBarProgress(50);
            const jsonData = await response.json();
            this.props.setLoadingBarProgress(100);
            this.setState({
                newsData: this.state.newsData.concat(jsonData.articles) ?? [],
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

    fetchMoreData = () => {
        setTimeout(() => {
            this.setState(prevState => ({
                page: prevState.page + 1
            }));
        }, 1500);
    };
    render() {
        return (
            <div className="container my-3">

                <h1 className="text-center my-5">Daily News About {this.props.searchQuery}</h1>

                {this.state.error && (
                    <p className="text-danger">{this.state.error}</p>
                )}
                <div className="container">
                    <InfiniteScroll
                        dataLength={this.state.newsData.length}
                        next={this.fetchMoreData}
                        hasMore={this.state.hasMoreItems}
                        loader={<Loading />}
                    >
                        <div className="container">
                            <div className="row">
                                {this.state.newsData.map((news) => {
                                    return (
                                        <div key={news.url} className="col-md-4" >
                                            <NewsItems news={news} />
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </InfiniteScroll>
                </div>

            </div>
        );
    }
}
